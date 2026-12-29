"""Картины широкого экрана: public/art/{board_wide,board_wide_n,menu_wide}.webp. Числа — раскладка WIDE в src/data/tuning.ts.
Запуск: python export_wide.py <зерно двора> <зерно врат>; затем python water.py"""
import sys
import numpy as np
from PIL import Image, ImageOps
import court
from compose import put
from export_lib import item, relief, save, shadow
SEED = dict(zip(("board", "gate"), sys.argv[1:3]))
W, H, BW, BH = 1780, 1000, 2640, 1474  # видимое поле и вся картина
AW, AH = 2200, 1243                    # сама картина закрывает весь телефон; дальше отражение, для планшетов и совсем вытянутых окон
ox, oy = (BW - W) // 2, (BH - H) // 2

art = Image.open(court.O / f"board_wide_s{SEED['board']}.png").convert("RGB").resize((AW, AH), Image.LANCZOS)
px, py = (BW - AW) // 2, (BH - AH) // 2; big = Image.new("RGB", (BW, BH))
for i in (-1, 0, 1):
    for j in (-1, 0, 1):
        t = ImageOps.mirror(art) if i else art; t = ImageOps.flip(t) if j else t; big.paste(t, (px + i * AW, py + j * AH))
for y, k in ((262, .55), (562, 1)):
    for i, c in enumerate("FIRST"): put(big, court.lum(court.item(f"slot_{c}"), k), ox + W // 2 + (i - 2) * 240, oy + y, 264, 0, 5)
for n, x, y, h in (("bowl_foe", 96, 118, 190), ("altar_foe", 1690, 126, 200), ("bowl_me", 96, 712, 200), ("altar_me", 1690, 712, 220), ("sundial", 100, 412, 176)): shadow(big, item(n), ox + x, oy + y, h)
a = np.asarray(big).astype(float)
edge = lambda n, p: np.interp(np.arange(n), [0, p, n - p, n], [.3, 1, 1, .3])
big = Image.fromarray((a * edge(BW, px)[None, :, None] * edge(BH, py)[:, None, None]).astype("uint8"))
save(big.resize((2048, round(2048 * BH / BW)), Image.LANCZOS), "board_wide", 84); save(relief(big).resize((BW // 2, BH // 2)), "board_wide_n", 78)
Image.open(court.A / f"r5-menu/out/gate_wide_s{SEED['gate']}.png").convert("RGB").save(court.A.parent / "public/art/menu_wide.webp", quality=88, method=6)
