"""Русла для текущей воды: src/data/water.ts. Запуск: python water.py
Каждая точка русла: центр, полуширина, путь вдоль течения (в ширинах русла), доля падения (водопад 1, ровная вода 0)."""
import pathlib
import numpy as np
from PIL import Image
A = pathlib.Path(__file__).resolve().parent; ART = A.parent / "public/art"; N = 96
smooth = lambda x, n: np.convolve(np.pad(x, n, mode="edge"), np.hanning(2 * n + 1) / np.hanning(2 * n + 1).sum(), "valid")



def cascade(name, K):
    """Ручей по ступеням: русло ищем по цвету построчно. K — коридор, заданный глазами (y, лево, право)."""
    im = np.asarray(Image.open(ART / f"{name}.webp").convert("RGB")).astype(float); H, W = im.shape[:2]; K = np.array(K, float)
    mask = (im[..., 2] - im[..., 0] > 38) & (im[..., 1] - im[..., 0] > 38); y0, y1 = int(K[0, 0]), int(K[-1, 0]); rows = np.arange(y0, y1)
    # точные края — по цвету в окне строк: одна строка шумит из-за бликов
    kl, kr = np.interp(rows, K[:, 0], K[:, 1]), np.interp(rows, K[:, 0], K[:, 2]); lo, hi = [], []
    for y, l, r in zip(rows, kl, kr):
        xs = np.where(mask[max(y0, y - 7):y + 8, max(0, int(l) - 14):int(r) + 14])[1]; lo.append(np.percentile(xs, 2) + int(l) - 14 if len(xs) > 40 else l); hi.append(np.percentile(xs, 98) + int(l) - 14 if len(xs) > 40 else r)
    lo, hi = np.array(lo), np.array(hi); c, w = smooth((lo + hi) / 2, 9), smooth((hi - lo) / 2, 9)
    g = im.mean(2); vert = np.array([np.abs(np.diff(g[y, int(a):int(b) + 1])).mean() if b - a > 6 else 0 for y, a, b in zip(rows, lo, hi)])  # отвесные струи: много вертикальных штрихов
    horiz = np.array([np.abs(g[y + 1, int(a):int(b) + 1] - g[y, int(a):int(b) + 1]).mean() if b - a > 6 else 0 for y, a, b in zip(rows, lo, hi)])
    r = smooth(vert, 3) / (smooth(vert, 3) + smooth(horiz, 3) + 1e-6); fall = smooth(1 / (1 + np.exp(-(r - smooth(r, 40)) * 38)), 3)
    s = np.cumsum(1 / np.maximum(w, 6) * (1 - .45 * fall)); at = np.linspace(0, len(rows) - 1, N)
    p = np.stack([np.interp(at, range(len(rows)), v) for v in (c / W, w / W, s, fall)], 1); return f"{{ from: {y0 / H:.4f}, to: {y1 / H:.4f}, points: {f(p)} }}"


def river(pts, W, H, hw):
    """Река на столе: ось задана точками, полуширина одна."""
    pts = np.array(pts, float); x = np.linspace(0, W, N); cy = smooth(np.interp(np.arange(W + 1), pts[:, 0], pts[:, 1]), 60)[np.round(x).astype(int)]; slope = np.gradient(cy, x)
    return f(np.stack([cy / H, np.full(N, hw / H), np.cumsum(np.hypot(1, slope) * np.gradient(x)) / hw, slope], 1))


f = lambda a: "[" + ", ".join(f"{v:.4f}" for v in a.ravel()) + "]"
TALL = [(752, 268, 300), (795, 252, 288), (836, 228, 270), (888, 208, 258), (940, 188, 252), (1000, 168, 254), (1052, 156, 238), (1104, 126, 234), (1166, 100, 206), (1208, 92, 190), (1300, 60, 150)]
Q = 1472 / 1400  # точки широких картин сняты с уменьшенного кадра 1400×791
wide = lambda K: [(y * Q, l * Q, r * Q) for y, l, r in K]
STEPS = wide([(427, 585, 612), (459, 562, 606), (499, 536, 596), (539, 524, 582), (579, 508, 576), (619, 498, 566), (659, 460, 562), (689, 444, 540), (730, 380, 500), (788, 330, 470)])
SIDE = wide([(508, 172, 262), (539, 196, 300), (574, 240, 335), (609, 246, 365), (649, 244, 368), (689, 244, 366), (725, 215, 350), (788, 160, 330)])
AXIS = [(-40, 1716), (0, 1744), (94, 1792), (206, 1880), (318, 1944), (438, 1976), (558, 1960), (654, 1912), (758, 1864), (878, 1824), (982, 1760), (1080, 1696), (1120, 1670)]
one = [(0, 530), (100, 560), (200, 612), (300, 655), (400, 690), (500, 710), (600, 718), (700, 722), (800, 718), (900, 700), (1000, 680), (1100, 640), (1200, 590), (1300, 545), (1400, 510)]
K = 2200 / 1400; art = [(220 + x * K, 115 + y * K) for x, y in one]; axis = [(440 - x, y) for x, y in art[::-1] if x < 480] + art + [(4840 - x, y) for x, y in art[::-1] if x > 2160]  # по краям картина отражена
(A.parent / "src/data/water.ts").write_text(f"""// Собрано art/water.py, руками не править. По четыре числа на точку русла.
/** Ручьи на картинах меню, точки равномерно по y между from и to. */
export const STAIRS = [{cascade("menu", TALL)}];
export const STAIRS_WIDE = [{cascade("menu_wide", STEPS)}, {cascade("menu_wide", SIDE)}];
/** Центр y, полуширина, путь, наклон русла; точки равномерно по x. top — выше реки нет, seam — ниже картина отражена, ratio — ширина к высоте. */
export const RIVER = {{ top: 0.68, seam: 0.9004, ratio: 0.4576, points: {river(AXIS, 1080, 2360, 96)} }};
export const RIVER_WIDE = {{ top: 0.55, seam: 0.9213, ratio: 1.7910, points: {river(axis, 2640, 1474, 100)} }};
""")
