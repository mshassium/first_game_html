"""Готовит картинки для игры: public/art/*.webp. Запуск: python export.py"""
import numpy as np
from PIL import Image, ImageFilter, ImageOps
import court
from compose import W, H, put
from export_lib import OUT, PAD, back, cracks, disc, item, relief, save, shadow

bg = Image.open(court.O / "board_a_s7.png").convert("RGB").resize((W, H), Image.LANCZOS)
for y, k in ((court.FOE_Y, .55), (court.ME_Y, 1)):
    for x, c in zip(court.SLOT_X, "FIRST"): put(bg, court.lum(court.item(f"slot_{c}"), k), x, y, court.SLOT_H, 0, 5)
PROPS = {"bowl_foe": (128, 205, 215), "altar_foe": (945, 205, 226), "bowl_me": (128, 1325, 225), "altar_me": (950, 1325, 240), "sundial": (540, 752, 200)}
for n, (x, y, h) in PROPS.items(): shadow(bg, item(n), x, y, h)
tall = Image.new("RGB", (W, H + 2 * PAD)); tall.paste(bg, (0, PAD))
tall.paste(ImageOps.flip(bg.crop((0, 0, W, PAD))), (0, 0)); tall.paste(ImageOps.flip(bg.crop((0, H - PAD, W, H))), (0, H + PAD))
a = np.asarray(tall).astype(float); r = np.ones(a.shape[0]); r[:PAD] = np.linspace(.35, 1, PAD); r[-PAD:] = np.linspace(1, .35, PAD)
tall = Image.fromarray((a * r[:, None, None]).astype("uint8"))
save(tall, "board", 86); save(relief(tall).resize((W // 2, tall.height // 2)), "board_n", 80)
save(tall.resize((135, 295)).filter(ImageFilter.GaussianBlur(5)), "board_far", 70)

for n, (_, _, h) in {**PROPS, "seal": (0, 0, 142), "trap": (0, 0, 140)}.items():
    im = court.lum(court.item(n), .6) if n == "trap" else disc() if n == "seal" else item(n)
    save(im.resize((round(im.width * h * 1.6 / im.height), round(h * 1.6)), Image.LANCZOS), n)

for c in "FIRST":
    raw = court._card(c, "raw").resize((400, 572), Image.LANCZOS)
    calm = court.light(raw, c, court.REST[0], court.REST[1], 0); save(calm, f"card_{c}"); save(relief(calm.convert("RGB")), f"card_{c}_n", 80)
    save(cracks(raw, c), f"card_{c}_g", 80)
save(back().resize((400, 572), Image.LANCZOS), "back")

for n, f in {"slash": court.R2 / "out/forge_fx_s7.png", "ring": court.R2 / "out/astral_fx_s7.png", "phoenix": court.R2 / "fix/out/ruins_fx_s11.png",
             "burst": court.O / "fx_I_s7.png", "jaws": court.O / "fx_T_s7.png", "sun": court.O / "fx_win_s7.png"}.items():
    e = np.asarray(Image.open(f).convert("RGB")).astype(float); e = np.clip(e - 14, 0, None) * 255 / 241
    yy, xx = np.mgrid[-1:1:768j, -1:1:768j]; e *= np.clip((1 - np.maximum(abs(xx), abs(yy))) * 18, 0, 1)[..., None]  # край квадрата не виден
    save(Image.fromarray(e.astype("uint8")), n, 82)
print(sum(f.stat().st_size for f in OUT.glob("*")) // 1024, "КБ,", len(list(OUT.glob("*"))), "файлов")
