"""Русла для текущей воды: src/data/water.ts. Запуск: python water.py [отладочная картинка]
Каждая точка русла: центр, полуширина, путь вдоль течения (в ширинах русла), доля падения (водопад 1, ровная вода 0)."""
import pathlib, sys
import numpy as np
from PIL import Image
A = pathlib.Path(__file__).resolve().parent; ART = A.parent / "public/art"; N = 96
smooth = lambda x, n: np.convolve(np.pad(x, n, mode="edge"), np.hanning(2 * n + 1) / np.hanning(2 * n + 1).sum(), "valid")

# лестница: русло ищем по цвету построчно
im = np.asarray(Image.open(ART / "menu.webp").convert("RGB")).astype(float); H, W = im.shape[:2]
mask = (im[..., 2] - im[..., 0] > 38) & (im[..., 1] - im[..., 0] > 38); y0, y1 = 752, 1300; rows = np.arange(y0, y1)
# примерный коридор задан глазами, точные края — по цвету в окне строк: одна строка шумит из-за бликов
K = np.array([(752, 268, 300), (795, 252, 288), (836, 228, 270), (888, 208, 258), (940, 188, 252), (1000, 168, 254), (1052, 156, 238), (1104, 126, 234), (1166, 100, 206), (1208, 92, 190), (1300, 60, 150)], float)
kl, kr = np.interp(rows, K[:, 0], K[:, 1]), np.interp(rows, K[:, 0], K[:, 2]); lo, hi = [], []
for y, l, r in zip(rows, kl, kr):
    xs = np.where(mask[max(y0, y - 7):y + 8, int(l) - 14:int(r) + 14])[1]; lo.append(np.percentile(xs, 2) + int(l) - 14 if len(xs) > 40 else l); hi.append(np.percentile(xs, 98) + int(l) - 14 if len(xs) > 40 else r)
lo, hi = np.array(lo), np.array(hi)
c, w = smooth((lo + hi) / 2, 9), smooth((hi - lo) / 2, 9)
g = im.mean(2); vert = np.array([np.abs(np.diff(g[y, int(a):int(b) + 1])).mean() if b - a > 6 else 0 for y, a, b in zip(rows, lo, hi)])  # отвесные струи: много вертикальных штрихов
horiz = np.array([np.abs(g[y + 1, int(a):int(b) + 1] - g[y, int(a):int(b) + 1]).mean() if b - a > 6 else 0 for y, a, b in zip(rows, lo, hi)])
r = smooth(vert, 3) / (smooth(vert, 3) + smooth(horiz, 3) + 1e-6); base = smooth(r, 40); fall = smooth(1 / (1 + np.exp(-(r - base) * 38)), 3)
s = np.cumsum(1 / np.maximum(w, 6) * (1 - .45 * fall)); at = np.linspace(0, len(rows) - 1, N)
stairs = np.stack([np.interp(at, range(len(rows)), v) for v in (c / W, w / W, s, fall)], 1)

# река на столе: ось задана точками, ширина — по цвету вокруг оси
pts = np.array([(-40, 1716), (0, 1744), (94, 1792), (206, 1880), (318, 1944), (438, 1976), (558, 1960), (654, 1912), (758, 1864), (878, 1824), (982, 1760), (1080, 1696), (1120, 1670)], float)
x = np.linspace(0, 1080, N); cy = smooth(np.interp(np.linspace(0, 1080, 1081), pts[:, 0], pts[:, 1]), 60)[np.round(x).astype(int)]; slope = np.gradient(cy, x); hw = np.full(N, 96.0)
river = np.stack([cy / 2360, hw / 2360, np.cumsum(np.hypot(1, slope) * np.gradient(x)) / 96, slope], 1)
f = lambda a: "[" + ", ".join(f"{v:.4f}" for v in a.ravel()) + "]"
(A.parent / "src/data/water.ts").write_text(f"""// Собрано art/water.py, руками не править. По четыре числа на точку русла.
export const STAIRS = {{ from: {y0 / H:.4f}, to: {y1 / H:.4f}, points: {f(stairs)} }};
/** центр y, полуширина, путь, наклон русла; точки равномерно по x */
export const RIVER = {{ points: {f(river)} }};
""")
if len(sys.argv) > 1:
    d = im.copy()
    for i, y in enumerate(rows): d[y, int(c[i] - w[i])] = d[y, int(c[i] + w[i])] = (255, 0, 0); d[y, 310:310 + int(60 * fall[i])] = (255, 255, 0)
    b = np.asarray(Image.open(ART / "board.webp").convert("RGB")).copy()
    for X, Y in zip(x, cy): b[int(Y) - 3:int(Y) + 3, min(1079, int(X)) - 3:int(X) + 3] = (255, 0, 0)
    L = Image.fromarray(d.astype("uint8")).crop((40, 730, 400, 1310)); R = Image.fromarray(b).crop((0, 1600, 1080, 2140)); o = Image.new("RGB", (360 + 1080, 580)); o.paste(L, (0, 0)); o.paste(R, (360, 0)); o.save(sys.argv[1])
