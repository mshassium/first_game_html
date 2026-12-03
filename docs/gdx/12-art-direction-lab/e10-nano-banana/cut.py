#!/usr/bin/env python3
"""Нарезка E10: хромакей заливкой от края + ужатие под прототип.

    python3 docs/gdx/12-art-direction-lab/e10-nano-banana/cut.py

out/*.png → proto/assets/*.png|jpg. Фон убирается только там, где он связан с краем
картинки, поэтому зелёные/пурпурные детали внутри предмета не прозрачнеют.
"""
import pathlib

import numpy as np
from PIL import Image
from scipy import ndimage

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE / "proto" / "assets"
OUT.mkdir(parents=True, exist_ok=True)

# имя → (ширина результата, ключ)
ITEMS = {
    "C_F": (420, "green"), "C_I": (420, "magenta"), "C_R": (420, "green"), "C_S": (420, "green"),
    "C_T": (420, "green"), "C_BACK": (420, "green"),
    "T_LOCK": (220, "green"), "T_SPROUT": (220, "magenta"), "T_FEATHER": (220, "green"),
    "T_HAND": (200, "green"), "T_TRAP_OPEN": (220, "green"), "T_TRAP_SHUT": (220, "green"),
    "T_MARKER": (200, "green"), "U_TAG": (200, "green"), "U_BANNER": (900, "green"),
}
SCENES = {"PLATE": ("PLATE2", 1920), "MENU": ("MENU2", 1920)}  # имя ассета → (исходник, ширина)


def keyness(rgb: np.ndarray, key: str) -> np.ndarray:
    r, g, b = (rgb[..., i].astype(np.int16) for i in range(3))
    return (g - np.maximum(r, b)) if key == "green" else (np.minimum(r, b) - g)


def cut(src: pathlib.Path, key: str) -> Image.Image:
    rgb = np.asarray(Image.open(src).convert("RGB"))
    k = keyness(rgb, key)
    candidate = k > 40
    labels, _ = ndimage.label(candidate)
    border = np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]]))
    bg = np.isin(labels, border[border > 0])
    # замкнутые «дырки» фона (дужка замка, пасть капкана): почти чистый хромакей, крупные
    holes, n = ndimage.label((k > 150) & ~bg)
    if n:
        sizes = ndimage.sum(np.ones_like(k), holes, range(1, n + 1))
        big = np.flatnonzero(sizes > 150) + 1
        bg |= ndimage.binary_dilation(np.isin(holes, big), iterations=1) & (k > 40)
    # мягкий край: полоса в 3 px вокруг фона получает альфу по «ключевости»
    band = ndimage.binary_dilation(bg, iterations=3) & ~bg
    alpha = np.full(k.shape, 255, np.float32)
    alpha[bg] = 0
    soft = np.clip(1 - (k[band] - 10) / 60.0, 0, 1)
    alpha[band] = 255 * soft
    out = rgb.astype(np.float32).copy()
    # подавить зелёный/пурпурный ореол на кромке
    if key == "green":
        out[..., 1][band] = np.minimum(out[..., 1][band], np.maximum(out[..., 0], out[..., 2])[band])
    else:
        m = out[..., 1][band]
        out[..., 0][band] = np.minimum(out[..., 0][band], m + 20)
        out[..., 2][band] = np.minimum(out[..., 2][band], m + 20)
    img = Image.fromarray(np.dstack([out, alpha]).astype(np.uint8), "RGBA")
    return img.crop(img.getbbox())


def main() -> None:
    for name, (width, key) in ITEMS.items():
        src = next((HERE / "out").glob(f"{name}_*_1.png"))
        img = cut(src, key)
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
        img.save(OUT / f"{name.lower()}.png", optimize=True)
        print(f"{name}: {img.size}")
    for name, (srcname, width) in SCENES.items():
        src = next((HERE / "out").glob(f"{srcname}_*_1.png"))
        img = Image.open(src).convert("RGB")
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
        img.save(OUT / f"{name.lower()}.jpg", quality=86, optimize=True)
        print(f"{name}: {img.size}")


if __name__ == "__main__":
    main()
