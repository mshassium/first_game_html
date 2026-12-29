"""Общее для export.py и export_wide.py: сохранение, рельеф, тени, предметы."""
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
