"""Лечение маски вырезанных фигурок (после cut.py).

Цвет спрайта — это кусок исходной картины по всей рамке, поэтому лечится только альфа:
  * дыры внутри силуэта (наушник девочки, поля шляпы волшебника) заливаются;
  * «keep» — точки настоящих просветов (дерево между посохом и шляпой), их не трогаем;
  * «base» — доля высоты, ниже которой лежит подставка: диск выпуклый, поэтому его
    выеденные куски закрывает выпуклая оболочка; «cut» — строка, ниже которой в спрайт
    попало дерево стола (полоска под подставкой портретного волшебника);
  * «wood» — рамки, где из маски убирается тёплое дерево стола (у дымки в ладони,
    между лицом и посохом).

Запуск из gdx/:  python3 tools/props/heal.py  (правит assets/props/*/fig_*.png на месте,
прежде чем писать, проверяет, что в силуэте не осталось дыр).
"""
import cv2, numpy as np

SPECS = {
    "landscape/fig_you": dict(base=0.62),
    "landscape/fig_ai": dict(base=0.62, keep=[(129, 64)], wood=[(0, 50, 45, 125)]),
    "portrait/fig_you": dict(base=0.62),
    "portrait/fig_ai": dict(base=0.62, cut=401, keep=[], wood=[(0, 70, 60, 175), (180, 60, 224, 136)]),
}


def holes(m, keep=()):
    """Дыры: компоненты фона (4-связность), не касающиеся рамки и не отмеченные keep."""
    inv = (1 - m).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(inv, connectivity=4)
    keep_ids = {lab[y, x] for x, y in keep}
    out = np.zeros_like(m)
    H, W = m.shape
    for i in range(1, n):
        x, y, w, h, a = st[i]
        if x == 0 or y == 0 or x + w >= W or y + h >= H or i in keep_ids:
            continue
        out[lab == i] = 1
    return out


def heal(path, spec):
    im = cv2.imread(path, cv2.IMREAD_UNCHANGED)
    rgb = im[:, :, :3]
    m = (im[:, :, 3] >= 128).astype(np.uint8)
    H, W = m.shape
    if spec.get("cut"):
        m[spec["cut"]:, :] = 0
    if spec.get("base"):
        y0 = int(H * spec["base"])
        pts = cv2.findNonZero(m[y0:])
        hull = np.zeros_like(m[y0:])
        cv2.fillPoly(hull, [cv2.convexHull(pts)], 1)
        m[y0:] |= hull
    hsv = cv2.cvtColor(rgb, cv2.COLOR_BGR2HSV)
    woody = (hsv[:, :, 0] >= 6) & (hsv[:, :, 0] <= 26) & (hsv[:, :, 1] > 95) & (hsv[:, :, 2] > 120)
    for x0, y0, x1, y1 in spec.get("wood", []):
        zone = np.zeros_like(m, dtype=bool)
        zone[y0:y1, x0:x1] = True
        m[zone & woody] = 0
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
    m = m | holes(m, spec.get("keep", []))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m)
    biggest = 1 + int(np.argmax(st[1:, 4]))
    m = np.isin(lab, [i for i in range(1, n) if i == biggest or st[i, 4] >= 120]).astype(np.uint8)
    m = m | holes(m, spec.get("keep", []))
    left = holes(m, spec.get("keep", []))
    assert left.sum() == 0, f"{path}: в силуэте остались дыры"
    alpha = cv2.GaussianBlur(m.astype(np.float32), (3, 3), 0.8)
    # Внутри силуэта альфа ровно 1: никаких полупрозрачных пятен.
    alpha[cv2.erode(m, np.ones((3, 3), np.uint8)) > 0] = 1.0
    im[:, :, 3] = (alpha * 255).clip(0, 255).astype(np.uint8)
    cv2.imwrite(path, im)
    print(path, "ok", int(m.sum()))


if __name__ == "__main__":
    for name, spec in SPECS.items():
        heal(f"assets/props/{name}.png", spec)
