"""Вырезка предметов из картины стола по разнице с чистой подложкой."""
import cv2, numpy as np, json, sys, os

def fill_small_holes(m, max_area):
    """Закрыть только мелкие дырки: крупные — это дерево между ногами и посохом, его в спрайт не берём."""
    inv = (1 - m).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(inv, connectivity=4)
    out = m.copy()
    for i in range(1, n):
        x, y, w, h, a = st[i]
        touches = x == 0 or y == 0 or x + w >= m.shape[1] or y + h >= m.shape[0]
        if a <= max_area and not touches:
            out[lab == i] = 1
    return out

def fill_holes(m):
    h, w = m.shape
    ff = m.copy()
    pad = np.zeros((h + 2, w + 2), np.uint8)
    cv2.floodFill(ff, pad, (0, 0), 1)
    return m | (1 - ff)

def run(orig_p, clean_p, objects, out_dir, bg_out, bg_size, prefix):
    o = cv2.imread(orig_p).astype(np.float32)
    c = cv2.imread(clean_p).astype(np.float32)
    H, W = o.shape[:2]
    diff = np.abs(o - c).sum(2)
    diff = cv2.GaussianBlur(diff, (3, 3), 0)
    r = o / np.maximum(c, 8)
    rm = r.mean(2)
    rs = r.std(2) / np.maximum(rm, 1e-3)
    shadow = (rm < 0.9) & (rm > 0.4) & (rs < 0.13)
    yy, xx = np.mgrid[0:H, 0:W]
    patch = np.zeros((H, W), np.float32)
    meta = {}
    os.makedirs(out_dir, exist_ok=True)
    for name, spec in objects.items():
        x0, y0, x1, y1 = spec["box"]
        region = (xx >= x0) & (xx < x1) & (yy >= y0) & (yy < y1)
        if "exclude" in spec:
            for ex in spec["exclude"]:
                ex0, ey0, ex1, ey1 = ex
                region &= ~((xx >= ex0) & (xx < ex1) & (yy >= ey0) & (yy < ey1))
        changed = (diff > spec.get("thr", 60)) & region
        changed = cv2.morphologyEx(changed.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
        sh = shadow
        if spec.get("strict"):
            # Фигурки: тень и подсвеченное дерево вокруг подставки — тоже не предмет.
            pass
        body = changed & (~sh).astype(np.uint8)
        body = cv2.morphologyEx(body, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        # Только крупные куски: мелкая рябь подложки — не предмет.
        n, lab, st, _ = cv2.connectedComponentsWithStats(body)
        keep = np.zeros_like(body)
        minA = spec.get("min", 300)
        for i in range(1, n):
            if st[i, 4] >= minA:
                keep[lab == i] = 1
        if spec.get("strict"):
            # Сначала цельный силуэт, потом из него убирается видимое насквозь дерево:
            # там картина совпадает с подложкой (между посохом и телом, под шляпой).
            body = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
            body = fill_holes(body) & region.astype(np.uint8)
            same = (diff < spec.get("same", 34)).astype(np.uint8)
            same = cv2.morphologyEx(same, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
            body = body & (1 - same)
            n2, lab2, st2, _ = cv2.connectedComponentsWithStats(body)
            big = np.zeros_like(body)
            for i in range(1, n2):
                if st2[i, 4] >= 200:
                    big[lab2 == i] = 1
            body = fill_small_holes(big, 150)
            # Ореол у подставки: оранжевое дерево в тени по краю диска — не предмет.
            ys, xs = np.nonzero(body)
            top, bot = ys.min(), ys.max()
            hsv = cv2.cvtColor(o.clip(0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV)
            woody = (hsv[:, :, 0] >= 8) & (hsv[:, :, 0] <= 24) & (hsv[:, :, 1] > 110)
            low = np.zeros_like(body, dtype=bool)
            low[int(bot - (bot - top) * 0.35):, :] = True
            rim = (body - cv2.erode(body, np.ones((9, 9), np.uint8))).astype(bool)
            body = body & (1 - (woody & low & rim).astype(np.uint8))
            body = cv2.morphologyEx(body, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
        else:
            body = cv2.morphologyEx(keep, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
            body = fill_holes(body) & region.astype(np.uint8)
        if spec.get("hull"):
            pts = cv2.findNonZero(body)
            hull = cv2.convexHull(pts)
            body = np.zeros_like(body)
            cv2.fillPoly(body, [hull], 1)
        if "shape" in spec:
            body = np.zeros_like(body)
            for sh in spec["shape"]:
                if sh[0] == "e":
                    cv2.ellipse(body, (sh[1], sh[2]), (sh[3], sh[4]), 0, 0, 360, 1, -1)
                else:
                    cv2.fillPoly(body, [np.array(sh[1], np.int32)], 1)
            changed = changed | body
        # «drop» — куски, которые в спрайт не идут, но латаются (магия, чужие края).
        for dx0, dy0, dx1, dy1 in spec.get("drop", []):
            body[max(dy0, 0):dy1, max(dx0, 0):dx1] = 0
        # «dehue» — в рамке убрать пиксели заданного тона (зелёная магия у ладони).
        if "dehue" in spec:
            hsv_all = cv2.cvtColor(o.clip(0, 255).astype(np.uint8), cv2.COLOR_BGR2HSV)
            for hx0, hy0, hx1, hy1, h0, h1 in spec["dehue"]:
                zone = np.zeros_like(body, dtype=bool)
                zone[hy0:hy1, hx0:hx1] = True
                tone = (hsv_all[:, :, 0] >= h0) & (hsv_all[:, :, 0] <= h1) & (hsv_all[:, :, 1] > 50)
                body = body & (1 - (zone & tone).astype(np.uint8))
        if spec.get("drop") or "dehue" in spec:
            n3, lab3, st3, _ = cv2.connectedComponentsWithStats(body)
            body = np.isin(lab3, [i for i in range(1, n3) if st3[i, 4] >= 200]).astype(np.uint8)
        if spec.get("erode"):
            body = cv2.erode(body, np.ones((3, 3), np.uint8), iterations=spec["erode"])
        parts = [body]
        if spec.get("split"):
            n, lab, st, _ = cv2.connectedComponentsWithStats(body)
            parts = [(lab == i).astype(np.uint8) for i in range(1, n) if st[i, 4] >= 300]
            parts.sort(key=lambda m: (np.nonzero(m)[0].mean() // 60, np.nonzero(m)[1].mean()))
        for k, body in enumerate(parts):
            nm = f"{name}{k + 1}" if spec.get("split") else name
            ys, xs = np.nonzero(body)
            bx0, by0, bx1, by1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3
            alpha = cv2.GaussianBlur(body.astype(np.float32), (3, 3), 0.8)
            crop = o[by0:by1, bx0:bx1]
            rgba = np.dstack([crop, alpha[by0:by1, bx0:bx1] * 255]).clip(0, 255).astype(np.uint8)
            cv2.imwrite(f"{out_dir}/{prefix}{nm}.png", rgba)
            meta[nm] = [int(bx0), int(by0), int(bx1), int(by1)]
            print(nm, meta[nm], int(body.sum()))
        body = np.max(parts, axis=0)
        # Латка фона: предмет и его нарисованная тень, с запасом и мягким краем.
        p = (changed | body).astype(np.uint8)
        p = cv2.dilate(p, np.ones((spec.get("grow", 11),) * 2, np.uint8))
        patch = np.maximum(patch, p.astype(np.float32) * region.astype(np.float32) if spec.get("clip") else p.astype(np.float32))
    # Подгонка тона подложки к картине: свой коэффициент на каждую латку по кольцу вокруг неё.
    cm = c.copy()
    pm = (patch > 0).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(pm)
    for i in range(1, n):
        one = (lab == i).astype(np.uint8)
        ring = (cv2.dilate(one, np.ones((31, 31), np.uint8)) - cv2.dilate(one, np.ones((5, 5), np.uint8))).astype(bool)
        if ring.sum() < 50: continue
        g = o[ring].mean(0) / np.maximum(c[ring].mean(0), 1)
        g = np.clip(g, 0.8, 1.25)
        zone = cv2.dilate(one, np.ones((25, 25), np.uint8)).astype(bool)
        cm[zone] = c[zone] * g
    soft = cv2.GaussianBlur(patch, (0, 0), 5)
    soft = np.clip(soft * 1.4, 0, 1)[:, :, None]
    bg = o * (1 - soft) + cm * soft
    bg = cv2.resize(bg.clip(0, 255).astype(np.uint8), bg_size, interpolation=cv2.INTER_AREA)
    cv2.imwrite(bg_out, bg, [cv2.IMWRITE_JPEG_QUALITY, 92])
    return meta

if __name__ == "__main__":
    cfg = json.load(open(sys.argv[1]))
    meta = run(cfg["orig"], cfg["clean"], cfg["objects"], cfg["out_dir"], cfg["bg_out"], tuple(cfg["bg_size"]), cfg["prefix"])
    json.dump(meta, open(cfg["meta"], "w"), indent=1)
