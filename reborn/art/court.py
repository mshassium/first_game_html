"""«Древний двор»: партия на пять гнёзд, начало, моменты F I R S T и победа. python court.py [сцена ...] -> r3-court/out/scene_*.jpg"""
import io, pathlib, sys
from functools import lru_cache

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageOps
from compose import W, H, cut, put
from table import COL, glow

A = pathlib.Path(__file__).parent
O, R2 = A / "r3-court/out", A / "r2-tables"
# Окно с рисунком внутри рамы у каждой исходной карты; все сцены встают в раму R.
WIN = {"F": (66, 74, 446, 630), "I": (86, 88, 426, 608), "R": (88, 86, 427, 603), "S": (97, 98, 417, 594), "T": (90, 90, 420, 604)}
SLOT_X = [540 + (i - 2) * 204 for i in range(5)]
FOE_Y, MID_Y, ME_Y = 505, 752, 1005
SLOT_H, CARD_H, STEP = 296, 266, 46


STYLE = "now"  # now - яркие карты раунда 3, mute - они же приглушённые, c - каменные буквы, r - барельеф (раунд 4)


def mute(im):
    """Общая яркость и насыщенность: цвет -38%, света притушены, средняя яркость у всех одна."""
    a = np.asarray(im.convert("RGB")).astype(float); g = a.mean(2, keepdims=True)
    a = g + (a - g) * .62; m = a.mean(); a = np.where(a > m, m + (a - m) * .74, a) * (74 / m)
    o = Image.fromarray(a.clip(0, 255).astype("uint8")); o.putalpha(im.getchannel("A")); return o


def card(c):
    return _card(c, STYLE)


REST, WAKE = (1.35, 1.08, .5), (1.75, 1.1, 1.0)  # насыщенность, яркость, сила света трещин: карта лежит / действует


def light(im, c, sat, val, power):
    """Цвет и свет трещин каменной карты. Рама (по краям) не светится."""
    a = np.asarray(im.convert("RGB")).astype(float); g = a.mean(2, keepdims=True); ch = a.max(2) - a.min(2)
    k = np.clip((ch - 42) / 70, 0, 1) * power; h, w = k.shape
    k[int(h * .88):] = 0; k[:int(h * .08)] = 0; k[:, :int(w * .11)] = 0; k[:, int(w * .89):] = 0
    L = Image.fromarray((k[..., None] * np.array(COL[c])).astype("uint8")); o = Image.fromarray(((g + (a - g) * sat) * val).clip(0, 255).astype("uint8"))
    for r, m in ((22, 2.4), (7, 1.4), (1, 1.0)): o = ImageChops.screen(o, L.filter(ImageFilter.GaussianBlur(r)).point(lambda v, m=m: min(255, int(v * m))))
    o.putalpha(im.getchannel("A")); return o


def wake(c):
    """Карта в момент действия: трещины горят в полную силу. Для ярких карт ничего не меняет."""
    return light(_card(c, "raw"), c, *WAKE) if STYLE == "c" else card(c)


@lru_cache(None)
def _card(c, style):
    if style in ("c", "r", "raw"):
        name = "c" if style == "raw" else style
        o = A / "r4-calm/out"; f = next(f for s in (11, 7) if (f := o / f"{name}_{c}_s{s}.png").exists()); im = cut(f)
        im.putalpha(im.getchannel("A").filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(.7)))  # без светлой каймы
        return light(im, c, *REST) if style == "c" else im
    return mute(bright(c)) if style == "mute" else bright(c)


@lru_cache(None)
def bright(c):
    fr = Image.open(R2 / "out/ruins_R_s7.png").convert("RGB")
    if c != "R":
        src = Image.open(R2 / ("fix/out/ruins_F_s11.png" if c == "F" else f"out/ruins_{c}_s7.png")).convert("RGB")
        x0, y0, x1, y1 = WIN["R"]; art = src.crop(WIN[c]).resize((x1 - x0, y1 - y0), Image.LANCZOS)
        m = Image.new("L", art.size, 0); ImageDraw.Draw(m).rectangle((2, 2, art.width - 3, art.height - 3), fill=255)
        fr.paste(art, (x0, y0), m.filter(ImageFilter.GaussianBlur(1)))
    t = io.BytesIO(); fr.save(t, "png"); return cut(t)


@lru_cache(None)
def item(n):
    """Предмет без белого фона и без нарисованной тени: заливка от края по светлым холодным пикселям (камень тёплый, тень сиреневая)."""
    f = next(f for s in (11, 7) if (f := O / f"{n}_s{s}.png").exists()); im = Image.open(f).convert("RGB")
    a = np.asarray(im).astype(int); lo = a.min(2); cold = a[..., 2] >= a[..., 0] - (45 if n.endswith("foe") else 3)
    bg = (lo > 238) | (cold & (lo > (192 if n == "seal" else 105)) & (a.max(2) - lo < (50 if n.endswith("foe") else 34)))
    m = Image.fromarray(np.where(bg, 255, 0).astype("uint8")); m = ImageOps.expand(m, 1, 255); ImageDraw.floodfill(m, (0, 0), 128)
    al = Image.fromarray(np.where(np.asarray(m)[1:-1, 1:-1] == 128, 0, 255).astype("uint8"))
    al = al.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1))
    if n == "trap" and f.stem.endswith("s7"):  # белая середина -> тёмная яма с ядовитым светом
        w = np.clip(lo / 200, 0, 1)[..., None]; yy, xx = np.mgrid[:512, :512]; k = (np.hypot(xx - 256, yy - 256) < 150)[..., None]
        a = np.where(k, a * (1 - w) + np.array([6, 34, 16]) * w, a); im = Image.fromarray(a.clip(0, 255).astype("uint8"))
    im.putalpha(al); return im.crop(al.point(lambda v: 255 * (v > 128)).getbbox())


@lru_cache(None)
def back():
    return cut(R2 / "out/ruins_back_s7.png")


def lum(im, k):
    return Image.merge("RGBA", [*ImageEnhance.Brightness(im.convert("RGB")).enhance(k).split(), im.getchannel("A")])


def fx(bg, f, x, y, size, k=1.0, rot=0):
    e = Image.open(f).convert("RGB").resize((size, size), Image.LANCZOS).rotate(rot, Image.BICUBIC)
    e = e.point(lambda v: int(max(0, v - 14) * 255 / 241 * k))
    L = Image.new("RGB", (W, H)); L.paste(e, (x - size // 2, y - size // 2))
    bg = ImageChops.screen(bg, L.filter(ImageFilter.GaussianBlur(28)).point(lambda v: v // 2))
    return ImageChops.screen(bg, L)


def rows(bg, side, state):
    y = FOE_Y if side == "foe" else ME_Y
    for x, c in zip(SLOT_X, "FIRST"):
        s = item(f"slot_{c}"); put(bg, lum(s, .55) if side == "foe" else s, x, y, SLOT_H, 0, 5)
        for i in range(state.get(c, 0)):
            if i == 0: glow(bg, x, y, 210, COL[c], .5 if STYLE == "now" else .18)
            put(bg, card(c), x, y + i * STEP * (-1 if side == "foe" else 1), CARD_H, 0, 9)


def table(foe, me, hand="FTSRI", foe_hand=5, seal=True, trap=True, deck=4):
    bg = Image.open(O / "board_a_s7.png").convert("RGB").resize((W, H), Image.LANCZOS)
    put(bg, item("bowl_foe"), 128, 205, 215, 0, 12); put(bg, item("altar_foe"), 945, 205, 235, 0, 12)
    for i in range(deck): put(bg, back(), 945 - i * 2, 208 - i * 4, 158, 0, 4)
    for i in range(foe_hand):
        u = i - (foe_hand - 1) / 2; put(bg, back(), W / 2 + u * 96, 78 - u * u * 6, 240, 180 + u * 5, 10)
    rows(bg, "foe", foe); rows(bg, "me", me)
    d = item("sundial"); h = d.height // 2; mine = d.crop((0, h, d.width, d.height)); d = lum(d, .5); d.paste(lum(mine, 1.35), (0, h))
    glow(bg, 540, MID_Y + 40, 230, (60, 230, 220), .7); put(bg, d, 540, MID_Y, 200, 0, 10)  # светится половина того, чей ход
    if seal: put(bg, item("seal"), 250, MID_Y, 142, 0, 9)
    if trap:  # взведённая ловушка: те же зелёные челюсти, что в эффекте T
        put(bg, lum(item("trap"), .6), 830, MID_Y, 140, 0, 9); bg = fx(bg, O / "fx_T_s7.png", 830, MID_Y, 172, 1.5)
    put(bg, item("bowl_me"), 128, 1325, 225, 0, 12); put(bg, item("altar_me"), 950, 1325, 245, 0, 12)
    for i in range(deck): put(bg, back(), 950 - i * 2, 1328 - i * 4, 165, 0, 4)
    n = len(hand)
    for i, c in enumerate(hand):
        u = i - (n - 1) / 2; put(bg, card(c), W / 2 + u * 186, 1662 + u * u * 15, 430, -u * 5.5, 22)
    return bg


FOE, ME = {"F": 1, "I": 1, "R": 2, "S": 1}, {"F": 1, "I": 1, "S": 2, "T": 1}
dim = lambda b, k=.45: ImageEnhance.Brightness(b).enhance(k)


def s_party(): return table(FOE, ME)
def s_busy(): return table({"F": 1, "I": 2, "R": 2, "S": 1}, {"F": 2, "I": 1, "S": 3, "T": 2})  # плотный стол для проверки ряби


def s_start(): return table({}, {}, seal=False, trap=False)


def s_F():  # соперник выложил запрещённую T: цепи схлопнулись
    b = dim(table(FOE, ME, foe_hand=4, seal=False)); x, y = 700, 560
    glow(b, x, y, 480, COL["F"], .8); put(b, wake("T"), x, y, 400, 3, 26); return fx(b, R2 / "out/astral_fx_s7.png", x, y, 740)


def s_I():  # новая карта вырывается из колоды
    b = dim(table(FOE, ME, hand="FTSR")); x, y = 720, 1130
    b = fx(b, O / "fx_I_s7.png", x, y, 1000); put(b, wake("R"), x, y, 440, -8, 28); return b


def s_R():  # феникс поднимает карту из чаши сброса
    b = dim(table(FOE, ME, hand="FTSI")); x, y = 540, 1090
    b = fx(b, R2 / "fix/out/ruins_fx_s11.png", x, y - 60, 1080); put(b, wake("S"), x, y + 40, 400, 0, 28); return b


def s_S():  # клинок рассекает карту соперника
    b = dim(table({**FOE, "R": 1}, ME, hand="FTRI")); x, y = SLOT_X[2], FOE_Y + 30
    glow(b, x, y, 460, COL["S"], .8); c = wake("R").resize((258, 370), Image.LANCZOS)
    for up in (1, 0):
        m = Image.new("L", c.size, 0); w, h = c.size; ln = [(0, h * .72), (w, h * .28)]
        ImageDraw.Draw(m).polygon(ln + ([(w, 0), (0, 0)] if up else [(w, h), (0, h)]), fill=255)
        p = c.copy(); p.putalpha(ImageChops.multiply(m, c.getchannel("A"))); put(b, p, x + (-26 if up else 26), y + (-24 if up else 24), h, 5 if up else -5, 20)
    return fx(b, R2 / "out/forge_fx_s7.png", x, y, 1000)


def s_T():  # капкан захлопнулся на карте из руки соперника
    b = dim(table(FOE, ME, foe_hand=4, trap=False)); x, y = 540, 470
    glow(b, x, y, 480, COL["T"], .8); put(b, back(), x, y, 380, 6, 26); return fx(b, O / "fx_T_s7.png", x, y, 820)


def s_win():  # пять разных: гнёзда зажглись, буквы поднялись
    b = dim(table(FOE, {"F": 1, "I": 1, "R": 1, "S": 2, "T": 1}, hand="FTSI", seal=False, trap=False), .4)
    b = fx(b, O / "fx_win_s7.png", 540, 860, 1500)
    for x, c in zip(range(-2, 3), "FIRST"):
        X, Y = 540 + x * 188, 860 + x * x * 26; glow(b, X, Y, 330, COL[c], .7); put(b, wake(c), X, Y, 370, -x * 6, 26)
    return b


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1].startswith("--style="): STYLE = sys.argv.pop(1)[8:]
    for n in sys.argv[1:] or ["party", "start", "F", "I", "R", "S", "T", "win"]:
        globals()["s_" + n]().save((O if STYLE == "now" else A / "r4-calm/out") / f"scene_{n}{'' if STYLE == 'now' else '_' + STYLE}.jpg", quality=92)
