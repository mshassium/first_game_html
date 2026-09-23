#!/usr/bin/env python3
"""Собирает скелетную фигурку из цельного рисунка (E9 р.6).

    python3 tools/artlab/rigbuild.py

Вход — цельная нейтральная поза персонажа на хромакее (APOSE_*) и варианты той же
картинки с другим выражением лица (FACE_*). Выход — слои для атласа `rig`
(assets_src/rig/<герой>_<слой>.png) и `gdx/assets/rig/rig.json`: кости и сетки
слоёв с весами, как у mesh-вложений Spine.

Почему так, а не лист отдельных частей (р.5): части, нарисованные порознь, не
сходятся по масштабу и анатомии — фигурка выходила без шеи, с руками в стороны и
короткими ногами. Здесь всё берётся из одного рисунка правильной фигуры:

* руки, предмет и магия вырезаются в свои слои по многоугольникам и цвету;
* то, что было закрыто рукой, дорисовывается (inpaint) — при подъёме руки у тела
  нет дыры;
* каждый слой покрыт сеткой, вершины привязаны к 1–3 костям весами по расстоянию
  до кости — сгибы (локоть, колено, шея) плавные, без швов;
* выражения лица — заплатки из той же позы, выровненные по окрестности лица.

Кости и суставы размечены вручную в пикселях обрезанного рисунка (SPEC ниже).
"""
from __future__ import annotations

import json
import pathlib

import cv2
import numpy as np
from PIL import Image, ImageDraw

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "docs/gdx/12-art-direction-lab/e9-club-game/out"
SRC = ROOT / "assets_src/rig"
JSON_OUT = ROOT / "gdx/assets/rig/rig.json"
CELL = 22  # шаг сетки слоя, px рисунка

SPEC = {
    "wizard": dict(
        pose="APOSE_W_gpt-image-2.5-sunburst_1.png", key="green",
        faces={"happy": "FACE_W_happy", "angry": "FACE_W_angry", "closed": "FACE_W_closed"},
        face=(365, 300, 120, 112),
        # Суставы (x, y) в пикселях обрезанного рисунка.
        joints=dict(
            hip=(365, 780), waist=(365, 640), neck=(365, 385), top=(365, 60),
            sh_o=(200, 420), el_o=(155, 530), wr_o=(100, 595), hand_o=(90, 605),
            sh_m=(505, 420), el_m=(560, 560), wr_m=(620, 680), hand_m=(662, 700),
            hip_l=(295, 800), knee_l=(275, 1000), ankle_l=(250, 1200), foot_l=(225, 1340),
            hip_r=(440, 800), knee_r=(460, 1000), ankle_r=(480, 1200), foot_r=(525, 1340),
            extra=(245, 150), extra_tip=(175, 130),
        ),
        # Руки: O — рука с посохом (слева на экране), M — рука с магией (справа).
        # Контуры рук сняты по увеличенной сетке: весь рукав до шва с телом, кисть.
        arm_o=[(235, 380), (190, 388), (160, 420), (135, 470), (120, 520), (110, 545), (50, 545),
               (40, 600), (50, 652), (120, 672), (150, 682), (185, 672), (205, 640), (208, 580),
               (208, 520), (212, 460), (228, 420)],
        arm_m=[(468, 380), (520, 388), (556, 428), (574, 490), (588, 550), (605, 600), (650, 640),
               (734, 640), (734, 738), (640, 742), (580, 747), (548, 737), (525, 692), (512, 640),
               (506, 580), (500, 520), (492, 460), (478, 420)],
        hem=770,
        prop="staff",
        magic="blue",
        extra_box=(150, 90, 300, 175),  # кончик колпака
    ),
    "girl": dict(
        pose="APOSE_G_gpt-image-2.5-sunburst_1.png", key="cyan",
        faces={"happy": "FACE_G_happy", "angry": "FACE_G_angry", "closed": "FACE_G_closed"},
        face=(282, 318, 95, 92),
        joints=dict(
            hip=(262, 770), waist=(262, 650), neck=(270, 420), top=(270, 120),
            sh_o=(145, 460), el_o=(85, 600), wr_o=(55, 730), hand_o=(35, 830),
            sh_m=(400, 465), el_m=(455, 585), wr_m=(500, 680), hand_m=(560, 730),
            hip_l=(190, 780), knee_l=(160, 1010), ankle_l=(130, 1240), foot_l=(105, 1440),
            hip_r=(330, 780), knee_r=(385, 1010), ankle_r=(420, 1240), foot_r=(470, 1440),
            extra=(185, 170), extra_tip=(90, 60),
        ),
        arm_o=[(165, 425), (130, 430), (105, 470), (80, 540), (55, 610), (30, 670), (18, 700),
               (15, 750), (0, 790), (0, 905), (72, 905), (70, 840), (66, 780), (95, 760), (100, 700),
               (120, 650), (138, 590), (148, 530), (158, 470)],
        arm_m=[(372, 425), (410, 440), (440, 480), (460, 530), (480, 580), (500, 615), (520, 650),
               (525, 690), (560, 690), (600, 700), (628, 720), (622, 762), (560, 777), (510, 772),
               (480, 752), (460, 722), (440, 692), (420, 652), (405, 612), (392, 562), (385, 512),
               (378, 470)],
        hem=720,
        prop=None,
        magic="green",
        extra_box=(40, 0, 235, 215),  # пучок волос
    ),
}

# Кости: имя → (родитель, от сустава, до сустава). Порядок — родители раньше детей.
BONES = [
    ("root", None, "hip", "waist"),
    ("spine", "root", "waist", "neck"),
    ("head", "spine", "neck", "top"),
    ("extra", "head", "extra", "extra_tip"),
    ("upper_o", "spine", "sh_o", "el_o"),
    ("fore_o", "upper_o", "el_o", "hand_o"),
    ("upper_m", "spine", "sh_m", "el_m"),
    ("fore_m", "upper_m", "el_m", "hand_m"),
    ("magic", "fore_m", "hand_m", "hand_m"),
    ("thigh_l", "root", "hip_l", "knee_l"),
    ("shin_l", "thigh_l", "knee_l", "foot_l"),
    ("thigh_r", "root", "hip_r", "knee_r"),
    ("shin_r", "thigh_r", "knee_r", "foot_r"),
]
BONE_INDEX = {b[0]: i for i, b in enumerate(BONES)}


def keyed(path: pathlib.Path, mode: str) -> np.ndarray:
    a = np.asarray(Image.open(path).convert("RGB")).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    k = g - np.maximum(r, b) if mode == "green" else np.minimum(g, b) - r
    al = np.where(k > 90, 0, np.where(k > 30, (255 * (1 - (k - 30) / 60)).astype(int), 255))
    if mode == "green":
        g = np.where(al < 255, np.minimum(g, np.maximum(r, b) + 10), g)
    else:
        lim = r + 10
        g = np.where(al < 255, np.minimum(g, lim), g)
        b = np.where(al < 255, np.minimum(b, lim), b)
    return np.dstack([r, g, b, al]).astype(np.uint8)


def poly_mask(shape, pts) -> np.ndarray:
    im = Image.new("L", (shape[1], shape[0]), 0)
    ImageDraw.Draw(im).polygon(pts, fill=255)
    return np.asarray(im) > 0


def seg_dist(px, py, a, b):
    ax, ay = a
    bx, by = b
    dx, dy = bx - ax, by - ay
    l2 = dx * dx + dy * dy
    t = np.zeros_like(px) if l2 == 0 else np.clip(((px - ax) * dx + (py - ay) * dy) / l2, 0, 1)
    return np.hypot(px - (ax + t * dx), py - (ay + t * dy))


def build(name: str, spec: dict):
    full = keyed(OUT / spec["pose"], spec["key"])
    ys, xs = np.nonzero(full[..., 3] > 20)
    x0, y0 = xs.min(), ys.min()
    img = full[y0:ys.max() + 1, x0:xs.max() + 1].copy()
    H, W = img.shape[:2]
    alpha = img[..., 3] > 25
    rgb = img[..., :3]
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV).astype(int)

    # --- слои ---------------------------------------------------------------------
    magic_hue = (np.abs(hsv[..., 0] - 105) < 18) if spec["magic"] == "blue" else (np.abs(hsv[..., 0] - 50) < 16)
    magic = alpha & magic_hue & (hsv[..., 1] > 90) & (hsv[..., 2] > 120)
    jm = spec["joints"]["hand_m"]
    near = np.zeros_like(alpha)
    near[max(0, jm[1] - 280):jm[1] + 60, max(0, jm[0] - 170):] = True
    magic &= near
    magic = cv2.morphologyEx(magic.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)) > 0

    arm_o = poly_mask(alpha.shape, spec["arm_o"]) & alpha
    arm_m = (poly_mask(alpha.shape, spec["arm_m"]) & alpha) & ~magic

    prop = np.zeros_like(alpha)
    if spec["prop"] == "staff":
        # Посох: всё не-фиолетовое и не-кожа в левой колонке; кисть, держащая его, — в руке.
        col = np.zeros_like(alpha)
        col[:, :175] = True
        purple = (np.abs(hsv[..., 0] - 140) < 16) & (hsv[..., 1] > 60)
        skin = (hsv[..., 0] < 20) & (hsv[..., 1] > 70) & (hsv[..., 2] > 150)
        hand_zone = np.zeros_like(alpha)
        hand_zone[520:670, 30:150] = True
        prop = alpha & col & ~purple & ~(skin & hand_zone)
        prop &= ~(poly_mask(alpha.shape, spec["arm_o"]) & (purple | (skin & hand_zone)))
        prop = cv2.morphologyEx(prop.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)) > 0
        arm_o &= ~prop

    legs = alpha & ~arm_o & ~arm_m & ~magic & ~prop
    legs[: spec["hem"] - 45] = False
    body = alpha & ~arm_o & ~arm_m & ~magic & ~prop
    body[spec["hem"] + 10:] = False

    # Тело — основной связный силуэт (без обрывков посоха и магии по краям).
    n, lab, stats, _ = cv2.connectedComponentsWithStats(body.astype(np.uint8), 8)
    main = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    body = lab == main

    # Под руками тело дорисовывается: закрытые рукой места рядом с силуэтом
    # заполняются, чтобы при подъёме руки не открывалась дыра. Только в пределах
    # силуэта тела по строке и в 26 px от видимого тела — дальше это уже фон.
    hull = np.zeros_like(alpha)
    for yy in range(H):
        row = np.nonzero(body[yy])[0]
        if len(row) > 1:
            hull[yy, row.min():row.max() + 1] = True
    near_body = cv2.dilate(body.astype(np.uint8), np.ones((53, 53), np.uint8)) > 0
    hidden = (arm_o | arm_m) & near_body & (hull | (cv2.dilate(hull.astype(np.uint8), np.ones((1, 41), np.uint8)) > 0))
    hidden &= ~body
    body_rgb = cv2.inpaint(rgb.copy(), hidden.astype(np.uint8) * 255, 9, cv2.INPAINT_TELEA)
    body_a = np.where(body, img[..., 3], 0).astype(np.uint8)
    body_a[hidden] = 255
    # Слой тела слегка «заходит» под руки у плеч — стык прячется под рукавом.

    layers = {
        "legs": (np.dstack([rgb, np.where(legs, img[..., 3], 0)]).astype(np.uint8), legs),
        "body": (np.dstack([body_rgb, body_a]).astype(np.uint8), body | hidden),
        "arm_o": (np.dstack([rgb, np.where(arm_o, img[..., 3], 0)]).astype(np.uint8), arm_o),
        "arm_m": (np.dstack([rgb, np.where(arm_m, img[..., 3], 0)]).astype(np.uint8), arm_m),
        "magic": (np.dstack([rgb, np.where(magic, img[..., 3], 0)]).astype(np.uint8), magic),
    }
    if spec["prop"]:
        layers["prop"] = (np.dstack([rgb, np.where(prop, img[..., 3], 0)]).astype(np.uint8), prop)

    # --- кости и веса -----------------------------------------------------------
    J = spec["joints"]
    allowed = {
        "legs": ["root", "thigh_l", "shin_l", "thigh_r", "shin_r"],
        "body": ["root", "spine", "head", "extra"],
        "arm_o": ["spine", "upper_o", "fore_o"],
        "arm_m": ["spine", "upper_m", "fore_m"],
        "magic": ["magic"],
        "prop": ["fore_o"],
    }
    ex = spec["extra_box"]

    def weights(layer: str, px: np.ndarray, py: np.ndarray):
        names = list(allowed[layer])
        dists = []
        for n in names:
            _, _, a, b = BONES[BONE_INDEX[n]]
            d = seg_dist(px, py, J[a], J[b])
            if layer == "legs" and n != "root":
                side = "l" if n.endswith("_l") else "r"
                mid = (J["hip_l"][0] + J["hip_r"][0]) / 2
                wrong = (px > mid) if side == "l" else (px < mid)
                d = np.where(wrong, d + 400, d)
            if n == "root" and layer == "legs":
                d = np.where(py > spec["hem"] + 40, d + 400, d)
            if n == "spine" and layer.startswith("arm"):
                sh = J["sh_o"] if layer == "arm_o" else J["sh_m"]
                d = np.hypot(px - sh[0], py - sh[1]) + 55
            if n == "extra":
                inside = (px >= ex[0]) & (px <= ex[2]) & (py >= ex[1]) & (py <= ex[3])
                d = np.where(inside, d, d + 500)
            dists.append(np.maximum(d, 1.0))
        dists = np.stack(dists, -1)
        w = 1.0 / dists ** 4
        order = np.argsort(-w, axis=-1)[..., :3]
        top = np.take_along_axis(w, order, -1)
        top = top / top.sum(-1, keepdims=True)
        k = top.shape[-1]
        return [[(names[order[i, j]], float(top[i, j])) for j in range(k) if top[i, j] > 0.02] for i in range(len(px))]

    rig_layers = []
    for lname, (rgba, mask) in layers.items():
        if not mask.any():
            continue
        yy, xx = np.nonzero(rgba[..., 3] > 8)
        lx0, ly0, lx1, ly1 = xx.min(), yy.min(), xx.max() + 1, yy.max() + 1
        crop = rgba[ly0:ly1, lx0:lx1]
        Image.fromarray(crop).save(SRC / f"{name}_{lname}.png")
        cw, ch = lx1 - lx0, ly1 - ly0
        cols, rows = max(1, int(np.ceil(cw / CELL))), max(1, int(np.ceil(ch / CELL)))
        gx = np.linspace(lx0, lx1, cols + 1)
        gy = np.linspace(ly0, ly1, rows + 1)
        vx, vy = np.meshgrid(gx, gy)
        vw = weights(lname, vx.ravel(), vy.ravel())
        occ = rgba[..., 3] > 8
        cells = []
        for j in range(rows):
            for i in range(cols):
                ya, yb = int(gy[j]), int(np.ceil(gy[j + 1]))
                xa, xb = int(gx[i]), int(np.ceil(gx[i + 1]))
                if occ[ya:yb, xa:xb].any():
                    cells.append(j * (cols + 1) + i)
        rig_layers.append(dict(
            name=lname, x=int(lx0), y=int(ly0), w=int(cw), h=int(ch), cols=cols, rows=rows,
            weights=[[[BONE_INDEX[n], round(v, 4)] for n, v in vw_i] for vw_i in vw],
            cells=cells,
        ))

    # --- выражения лица -----------------------------------------------------------
    fx, fy, rx, ry = spec["face"]
    base = img
    faces = []
    for fname, stem in spec["faces"].items():
        path = OUT / f"{stem}_gpt-image-2.5-sunburst_1.png"
        other = keyed(path, spec["key"])
        # Выравнивание по окрестности лица: кольцо вокруг эллипса, где картинки совпадают.
        wx0, wy0, wx1, wy1 = fx - int(rx * 1.7), fy - int(ry * 1.7), fx + int(rx * 1.7), fy + int(ry * 1.7)
        ref = base[wy0:wy1, wx0:wx1, :3].astype(float)
        Y, X = np.mgrid[wy0:wy1, wx0:wx1]
        ring = (((X - fx) / rx) ** 2 + ((Y - fy) / ry) ** 2) > 1.1
        best = None
        for dx in range(-40, 41, 2):
            for dy in range(-40, 41, 2):
                oy, ox = wy0 + y0 + dy, wx0 + x0 + dx
                if oy < 0 or ox < 0 or oy + ref.shape[0] > other.shape[0] or ox + ref.shape[1] > other.shape[1]:
                    continue
                e = np.abs(other[oy:oy + ref.shape[0], ox:ox + ref.shape[1], :3].astype(float) - ref).mean(2)[ring].mean()
                if best is None or e < best[0]:
                    best = (e, dx, dy)
        e, dx, dy = best
        for ddx in (-1, 0, 1):
            for ddy in (-1, 0, 1):
                oy, ox = wy0 + y0 + dy + ddy, wx0 + x0 + dx + ddx
                ee = np.abs(other[oy:oy + ref.shape[0], ox:ox + ref.shape[1], :3].astype(float) - ref).mean(2)[ring].mean()
                if ee < e:
                    e, best = ee, (ee, dx + ddx, dy + ddy)
        _, dx, dy = best
        py0, px0 = fy - ry + y0 + dy, fx - rx + x0 + dx
        patch = other[py0:py0 + 2 * ry, px0:px0 + 2 * rx].astype(float)
        yy, xx = np.mgrid[0:2 * ry, 0:2 * rx]
        d = ((xx - rx) / rx) ** 2 + ((yy - ry) / ry) ** 2
        patch[..., 3] *= np.clip((1 - d) / 0.45, 0, 1)
        Image.fromarray(patch.astype(np.uint8)).save(SRC / f"{name}_face_{fname}.png")
        yy2, xx2 = np.meshgrid(np.linspace(fy - ry, fy + ry, 5), np.linspace(fx - rx, fx + rx, 5), indexing="ij")
        faces.append(dict(
            name=fname, x=int(fx - rx), y=int(fy - ry), w=int(2 * rx), h=int(2 * ry), cols=4, rows=4,
            weights=[[[BONE_INDEX["head"], 1.0]] for _ in range(25)], cells=list(range(0, 24)),
        ))
        print(f"  лицо {fname}: сдвиг {dx},{dy}, расхождение {e:.1f}")
    # клетки лица 4×4: индексы левых верхних вершин
    for f in faces:
        f["cells"] = [j * 5 + i for j in range(4) for i in range(4)]

    bones = []
    for bname, parent, a, b in BONES:
        bones.append(dict(name=bname, parent=BONE_INDEX[parent] if parent else -1, x=J[a][0], y=J[a][1], tx=J[b][0], ty=J[b][1]))
    feet = dict(l=J["foot_l"], r=J["foot_r"])
    print(f"{name}: {W}×{H}, слоёв {len(rig_layers)}, клеток {sum(len(l['cells']) for l in rig_layers)}")
    return dict(width=int(W), height=int(H), bones=bones, layers=rig_layers, faces=faces,
                floor=int(max(J["foot_l"][1], J["foot_r"][1])), feet=feet)


def main():
    SRC.mkdir(parents=True, exist_ok=True)
    for f in SRC.glob("*.png"):
        f.unlink()
    (ROOT / "docs/gdx/12-art-direction-lab/e9-club-game/rig").mkdir(exist_ok=True)
    JSON_OUT.parent.mkdir(parents=True, exist_ok=True)
    rig = {name: build(name, spec) for name, spec in SPEC.items()}
    JSON_OUT.write_text(json.dumps(rig, separators=(",", ":")))
    print("→", JSON_OUT.relative_to(ROOT), f"{JSON_OUT.stat().st_size // 1024} КБ")


if __name__ == "__main__":
    main()
