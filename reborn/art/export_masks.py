"""Маски-эмоции: public/art/mask_*.webp. Запуск: python export_masks.py"""
import pathlib
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
A = pathlib.Path(__file__).resolve().parent; OUT = A.parent / "public/art"
for f in sorted((A / "r8-masks/out").glob("*_s7.png")):
    im = Image.open(f).convert("RGB"); a = np.asarray(im).astype(int)
    m = ImageOps.expand(Image.fromarray(np.where((a.min(2) > 205) & (a.max(2) - a.min(2) < 24), 255, 0).astype("uint8")), 1, 255); ImageDraw.floodfill(m, (0, 0), 128)
    al = Image.fromarray(np.where(np.asarray(m)[1:-1, 1:-1] == 128, 0, 255).astype("uint8")).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
    im.putalpha(al); im = im.crop(al.point(lambda v: 255 * (v > 128)).getbbox()); s = max(im.size); sq = Image.new("RGBA", (s, s)); sq.paste(im, ((s - im.width) // 2, (s - im.height) // 2))
    sq.resize((288, 288), Image.LANCZOS).save(OUT / f"mask_{f.stem[:-3]}.webp", quality=88, method=6); print(f.stem)
