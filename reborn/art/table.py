"""Экраны раунда 2: партия и момент эффекта. python table.py r2-tables мир"""
import pathlib, sys
from PIL import Image, ImageChops, ImageEnhance, ImageFilter
from compose import W, H, cut, put

# Эффект: на какую карту (ряд, место), размер, поворот. Карта-цель и её участь - в effect().
FX = {"forge": (0, 1, 1000, 0), "ruins": (1, 1, 1060, 0), "astral": (0, 1, 760, 0)}
ROWS = [("TRF", 545), ("SIR", 990)]
CH, GAP = 405, 312


def pick(o, n):
    return next((f for s in (11, 7) if (f := (o.parent / "fix/out" if s == 11 else o) / f"{n}_s{s}.png").exists()), None)


def glow(bg, x, y, r, col, k=.55):
    """Мягкий свет карты на столе: цвет стихии."""
    g = Image.new("L", (W, H)); m = Image.radial_gradient("L").resize((2 * r, 2 * r))
    g.paste(ImageChops.invert(m).point(lambda v: int(max(0, v - 75) * k)), (x - r, y - r))
    bg.paste(ImageChops.screen(bg, Image.merge("RGB", [g.point(lambda v, c=c: v * c // 255) for c in col])))


COL = {"F": (120, 200, 255), "I": (255, 200, 70), "R": (255, 110, 30), "S": (170, 80, 255), "T": (60, 230, 110)}


def screen(d, w, fx=False):
    o = pathlib.Path(d) / "out"
    bg = Image.open(pick(o, f"{w}_board")).convert("RGB").resize((W, H), Image.LANCZOS)
    C = {c: cut(pick(o, f"{w}_{c}")) for c in "FIRST"}
    back = cut(pick(o, f"{w}_back"))
    for i in range(5):  # рука соперника
        u = i - 2; put(bg, back, W / 2 + u * 120, 60 - u * u * 6, 250, 180 + u * 5, 12)
    for i in range(3):  # колода справа
        put(bg, back, 1010 - i * 3, 1330 - i * 5, 200, 0, 6)
    tr, ti, size, _ = FX[w]
    for r, (row, y) in enumerate(ROWS):
        for i, c in enumerate(row):
            x = round(W / 2 + (i - 1) * GAP)
            if fx and (r, i) == (tr, ti): continue
            glow(bg, x, y, 260, COL[c]); put(bg, C[c], x, y, CH, 0, 12)
    if fx:  # всё, кроме цели, гаснет
        bg = ImageEnhance.Brightness(bg).enhance(.5)
        x, y = round(W / 2 + (ti - 1) * GAP), ROWS[tr][1]; c = ROWS[tr][0][ti]
        glow(bg, x, y, 420, COL["SRF"[list(FX).index(w)]], .9)
        put(bg, C[c], x, y - 14, round(CH * 1.18), -4 if w == "forge" else 0, 26)
        e = Image.open(pick(o, f"{w}_fx")).convert("RGB").resize((size, size), Image.LANCZOS)
        e = e.point(lambda v: max(0, v - 14) * 255 // 241)
        L = Image.new("RGB", (W, H)); L.paste(e, (x - size // 2, y - size // 2))
        bg = ImageChops.screen(bg, L.filter(ImageFilter.GaussianBlur(26)).point(lambda v: v // 2))
        bg = ImageChops.screen(bg, L)
    for i, c in enumerate("FTSRI"):
        u = i - 2; card = C[c]
        if fx: card = Image.merge("RGBA", [*ImageEnhance.Brightness(card.convert("RGB")).enhance(.5).split(), card.getchannel("A")])
        put(bg, card, W / 2 + u * 186, 1655 + u * u * 14, 440, -u * 5.5, 22)
    return bg


if __name__ == "__main__":
    for fx in (False, True):
        screen(sys.argv[1], sys.argv[2], fx).save(pathlib.Path(sys.argv[1]) / "out" / f"screen_{sys.argv[2]}{'_fx' if fx else ''}.jpg", quality=92)
