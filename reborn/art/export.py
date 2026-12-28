"""Готовит картинки для игры: public/art/*.webp. Запуск: python export.py"""
import pathlib
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps
import court
from compose import W, H, put
court.STYLE = "c"
OUT = court.A.parent / "public/art"; OUT.mkdir(parents=True, exist_ok=True)
PAD = 235  # запас сверху и снизу для вытянутых телефонов


def save(im, n, q=88): im.save(OUT / f"{n}.webp", quality=q, method=6)


def relief(im, k=2.2, blur=1.2):
    """Карта нормалей из светотени картины: чтобы вспышка эффекта ложилась по сколам камня."""
    g = np.asarray(im.convert("L").filter(ImageFilter.GaussianBlur(blur))).astype(float) / 255
    dy, dx = np.gradient(g); n = np.dstack([-dx * k * 8, dy * k * 8, np.ones_like(g)]); n /= np.linalg.norm(n, axis=2, keepdims=True)
    return Image.fromarray(((n * .5 + .5) * 255).astype("uint8"))


def shadow(bg, im, x, y, h):  # только тень предмета: сам предмет в игре отдельный и умеет вздрагивать
    s = im.copy(); base = bg.copy(); put(base, s, x, y, h, 0, 10)
    a = s.getchannel("A").resize((round(s.width * h / s.height), h)); m = Image.new("L", bg.size, 255)
    m.paste(0, (round(x - a.width / 2), round(y - h / 2)), a); bg.paste(base, (0, 0), m)


def disc():  # печать круглая: ровный круг вместо вырезания по цвету, лёд там белый, как фон
    im = Image.open(court.O / "seal_s7.png").convert("RGB"); w = im.width; x, y, r = .487 * w, .513 * w, .308 * w
    m = Image.new("L", (w * 4, w * 4), 0); ImageDraw.Draw(m).ellipse([(x - r) * 4, (y - r) * 4, (x + r) * 4, (y + r) * 4], fill=255)
    im.putalpha(m.resize(im.size, Image.LANCZOS)); return im.crop(m.resize(im.size).getbbox())


def cracks(raw, c):
    """Свет трещин отдельно: игра сама решает, спит карта или действует."""
    a = np.asarray(raw.convert("RGB")).astype(float); k = np.clip((a.max(2) - a.min(2) - 42) / 70, 0, 1); h, w = k.shape
    k[int(h * .88):] = 0; k[:int(h * .08)] = 0; k[:, :int(w * .11)] = 0; k[:, int(w * .89):] = 0
    L = Image.fromarray((k[..., None] * np.array(court.COL[c])).astype("uint8")); o = Image.new("RGB", raw.size)
    for r, m in ((13, 2.2), (4, 1.3), (1, .8)): o = ImageChops.screen(o, L.filter(ImageFilter.GaussianBlur(r)).point(lambda v, m=m: min(255, int(v * m))))
    return o


def item(n):  # место колоды — такая же каменная ниша, как гнёзда букв; у соперника притушена, как его ряд
    return court.lum(court.item("slot_deck"), .55 if n == "altar_foe" else 1) if n.startswith("altar") else court.item(n)


def back():
    """Рубашка: светлый камень притушен до тона плит стола, бронза спокойнее."""
    im = court.back(); a = np.asarray(im.convert("RGB")).astype(float); g = a.mean(2, keepdims=True); a = g + (a - g) * .8
    a = np.where(a > 88, 88 + (a - 88) * .5, a); o = Image.fromarray(a.clip(0, 255).astype("uint8")); o.putalpha(im.getchannel("A")); return o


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
