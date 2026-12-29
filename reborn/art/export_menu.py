"""Картинки меню: public/art/{menu,logo,slab,panel,panel_wide,medal}.webp. Запуск: python export_menu.py"""
import pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
A = pathlib.Path(__file__).resolve().parent; SRC = A / "r5-menu/out"; OUT = A.parent / "public/art"


def save(im, n, w): im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS); im.save(OUT / f"{n}.webp", quality=88, method=6); print(n, im.size)


def cut(n, bg, holes=False):
    """Убрать фон: заливка от края; holes — ещё и просветы внутри букв."""
    im = Image.open(SRC / f"{n}_s7.png").convert("RGB"); a = np.asarray(im).astype(int)
    m = Image.fromarray(np.where(bg(a), 255, 0).astype("uint8")); m = ImageOps.expand(m, 1, 255); ImageDraw.floodfill(m, (0, 0), 128)
    if holes:
        px = np.asarray(m.filter(ImageFilter.MinFilter(9)))
        for y, x in zip(*np.where(px == 255)):
            if m.getpixel((int(x), int(y))) == 255: ImageDraw.floodfill(m, (int(x), int(y)), 128)
    al = Image.fromarray(np.where(np.asarray(m)[1:-1, 1:-1] == 128, 0, 255).astype("uint8")).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
    im.putalpha(al); return im.crop(al.point(lambda v: 255 * (v > 128)).getbbox())


white = lambda a: (a.min(2) > 150) & (a.max(2) - a.min(2) < 22)
Image.open(SRC / "gate_s7.png").convert("RGB").save(OUT / "menu.webp", quality=88, method=6)
save(cut("logo", lambda a: a.max(2) < 16, True), "logo", 900)
save(cut("slab", white), "slab", 760); save(cut("panel", white), "panel", 760); save(cut("panel_wide", white), "panel_wide", 1200)
im = Image.open(SRC / "medal_s7.png").convert("RGB"); a = np.asarray(im).astype(int); ys, xs = np.where(a.max(2) - a.min(2) > 45)
x0, x1, y0, y1 = *np.percentile(xs, [.2, 99.8]), *np.percentile(ys, [.2, 99.8]); m = Image.new("L", (im.width * 4, im.height * 4)); ImageDraw.Draw(m).ellipse([x0 * 4, y0 * 4, x1 * 4, y1 * 4], fill=255)
im.putalpha(m.resize(im.size, Image.LANCZOS)); save(im.crop((round(x0), round(y0), round(x1) + 1, round(y1) + 1)), "medal", 200)
