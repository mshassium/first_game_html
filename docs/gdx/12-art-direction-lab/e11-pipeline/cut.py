#!/usr/bin/env python3
"""Нарезка E11 по правилам ART-PIPELINE.

    python3 docs/gdx/12-art-direction-lab/e11-pipeline/cut.py [--report]

- Фигурки: серый фон убирается заливкой от края; масштаб у всех поз одного персонажа
  один — по ширине подставки (подставка = общий для всех поз предмет, как голова и ботинок
  у бойцов Brassfight). Точка опоры — центр низа подставки. Пишется poses.json.
- Карты: хромакей заливкой от края (как в E10), без букв — буквы набираются шрифтом.
- Эффекты: белый рисунок на чёрном → яркость в прозрачность, лист режется на спрайты.
- Зерно интерфейса: зеркальная склейка 2×2, чтобы не было шва.
"""
import json
import pathlib
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

HERE = pathlib.Path(__file__).resolve().parent
SRC = HERE / "out"
OUT = HERE / "proto" / "assets"
OUT.mkdir(parents=True, exist_ok=True)
E10 = HERE.parent / "e10-nano-banana" / "proto" / "assets"

# выбранные попытки: имя → номер попытки (после отбраковки)
PICK = {
    "M_PROF": 1, "M_LISA": 2,
    "PROF_CAST": 1, "PROF_HIT": 1, "PROF_SMUG": 1, "PROF_WIN": 1, "PROF_LOSE": 1, "PROF_TAUNT": 1,
    "LISA_CAST": 1, "LISA_HIT": 2, "LISA_SMUG": 1, "LISA_WIN": 1, "LISA_LOSE": 1, "LISA_TAUNT": 1,
}
# посох у PROF в ЕГО левой руке; в обеих попытках HIT модель переложила его в правую —
# отзеркаливаем (фигурка почти фронтальная, лицо от этого не страдает)
MIRROR = {"PROF_HIT"}
BASE_W = 200  # ширина подставки в готовом спрайте, px


def src(name: str, n: int = 1) -> pathlib.Path:
    return SRC / f"{name}_gemini-nano-banana-2.1_{n}.png"


def cut_grey(path: pathlib.Path) -> Image.Image:
    rgb = np.asarray(Image.open(path).convert("RGB")).astype(np.int16)
    h, w, _ = rgb.shape
    edge = np.concatenate([rgb[:8].reshape(-1, 3), rgb[-8:].reshape(-1, 3), rgb[:, :8].reshape(-1, 3), rgb[:, -8:].reshape(-1, 3)])
    bg = np.median(edge, axis=0)
    dist = np.abs(rgb - bg).max(axis=2)
    sat = rgb.max(axis=2) - rgb.min(axis=2)
    cand = (dist < 26) & (sat < 18)
    labels, _ = ndimage.label(cand)
    border = np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]]))
    mask = np.isin(labels, border[border > 0])
    # замкнутые просветы фона (между ногами, у посоха): крупные и почти точно цвета фона
    holes, n = ndimage.label(cand & ~mask & (dist < 14))
    if n:
        sizes = ndimage.sum(np.ones((h, w)), holes, range(1, n + 1))
        mask |= np.isin(holes, np.flatnonzero(sizes > 250) + 1)
    mask = ndimage.binary_opening(mask, iterations=1) | (mask & ndimage.binary_erosion(mask, iterations=2))
    band = ndimage.binary_dilation(mask, iterations=2) & ~mask
    alpha = np.full((h, w), 255.0)
    alpha[mask] = 0
    alpha[band] = 255 * np.clip((dist[band] - 6) / 30.0, 0, 1)
    img = Image.fromarray(np.dstack([rgb.astype(np.uint8), alpha.astype(np.uint8)]), "RGBA")
    return img.crop(img.getbbox())


def base_metrics(img: Image.Image) -> tuple[float, float, float]:
    """Ширина подставки (по самой широкой строке нижних 18 % силуэта), её центр x и низ y."""
    a = np.asarray(img)[..., 3] > 128
    h = a.shape[0]
    rows = a[int(h * 0.82):]
    widths = []
    for r in rows:
        xs = np.flatnonzero(r)
        widths.append((xs[-1] - xs[0], (xs[-1] + xs[0]) / 2) if len(xs) else (0, 0))
    i = int(np.argmax([w for w, _ in widths]))
    bottom = np.flatnonzero(a.any(axis=1))[-1]
    return float(widths[i][0]), float(widths[i][1]), float(bottom)


def key_cut(path: pathlib.Path, key: str) -> Image.Image:
    rgb = np.asarray(Image.open(path).convert("RGB"))
    r, g, b = (rgb[..., i].astype(np.int16) for i in range(3))
    k = (g - np.maximum(r, b)) if key == "green" else (np.minimum(r, b) - g)
    labels, _ = ndimage.label(k > 40)
    border = np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]]))
    bg = np.isin(labels, border[border > 0])
    band = ndimage.binary_dilation(bg, iterations=3) & ~bg
    alpha = np.full(k.shape, 255, np.float32)
    alpha[bg] = 0
    alpha[band] = 255 * np.clip(1 - (k[band] - 10) / 60.0, 0, 1)
    out = rgb.astype(np.float32).copy()
    if key == "green":
        out[..., 1][band] = np.minimum(out[..., 1][band], np.maximum(out[..., 0], out[..., 2])[band])
    else:
        m = out[..., 1][band]
        out[..., 0][band] = np.minimum(out[..., 0][band], m + 20)
        out[..., 2][band] = np.minimum(out[..., 2][band], m + 20)
    img = Image.fromarray(np.dstack([out, alpha]).astype(np.uint8), "RGBA")
    return img.crop(img.getbbox())


def figures(report: bool) -> None:
    meta = {}
    for name, n in PICK.items():
        p = src(name, n)
        if not p.exists():
            print(f"нет {p.name}")
            continue
        img = cut_grey(p)
        if name in MIRROR:
            img = img.transpose(Image.FLIP_LEFT_RIGHT)
        bw, bx, by = base_metrics(img)
        k = BASE_W / bw
        img = img.resize((round(img.width * k), round(img.height * k)), Image.LANCZOS)
        out = name.lower().replace("m_", "") + ("_ready" if name.startswith("M_") else "")
        img.save(OUT / f"{out}.png", optimize=True)
        meta[out] = {"w": img.width, "h": img.height, "ax": round(bx * k, 1), "ay": round(by * k, 1),
                     "fig_h": img.height, "scale": round(k, 4)}
        if report:
            print(f"{out:12s} подставка {bw:6.1f}px → ×{k:.3f}; спрайт {img.size}; рост/подставка {img.height / BASE_W:.2f}")
    (OUT / "poses.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1))


def cards() -> None:
    for L, key in zip("FIRST", ["green", "magenta", "green", "green", "green"]):
        img = key_cut(src(f"C_{L}0"), key).resize((420, 645), Image.LANCZOS)
        img.save(OUT / f"c_{L.lower()}.png", optimize=True)
    for name in ["c_back", "t_lock", "t_sprout", "t_feather", "t_hand", "t_trap_open", "t_trap_shut", "t_marker", "u_banner", "u_tag"]:
        (OUT / f"{name}.png").write_bytes((E10 / f"{name}.png").read_bytes())


def fx() -> None:
    """Лист 3×2: каждая ячейка — один спрайт; яркость → прозрачность."""
    im = np.asarray(Image.open(src("FX")).convert("L")).astype(np.float32)
    h, w = im.shape
    names = ["star", "smear", "shards", "puff", "ring", "sparkles"]
    for i, name in enumerate(names):
        r, c = divmod(i, 3)
        cell = im[r * h // 2:(r + 1) * h // 2, c * w // 3:(c + 1) * w // 3]
        ys, xs = np.nonzero(cell > 24)
        crop = cell[max(0, ys.min() - 8):ys.max() + 9, max(0, xs.min() - 8):xs.max() + 9]
        a = np.clip((crop - 14) / 200.0, 0, 1) ** 0.9 * 255
        white = np.full(crop.shape, 255)
        img = Image.fromarray(np.dstack([white, white, white, a]).astype(np.uint8), "RGBA")
        img.thumbnail((512, 512), Image.LANCZOS)
        img.save(OUT / f"fx_{name}.png", optimize=True)
        print("fx", name, img.size)


def scenes() -> None:
    for name, s in [("plate", "PLATE3"), ("menu", "MENU3")]:
        img = Image.open(src(s)).convert("RGB").resize((1920, 1072), Image.LANCZOS)
        img.save(OUT / f"{name}.jpg", quality=86, optimize=True)
    t = Image.open(src("TEX")).convert("L").resize((256, 256), Image.LANCZOS)
    tile = Image.new("L", (512, 512))
    tile.paste(t, (0, 0)); tile.paste(t.transpose(Image.FLIP_LEFT_RIGHT), (256, 0))
    tile.paste(t.transpose(Image.FLIP_TOP_BOTTOM), (0, 256)); tile.paste(t.rotate(180), (256, 256))
    tile.save(OUT / "tex_paint.png", optimize=True)


if __name__ == "__main__":
    figures("--report" in sys.argv)
    cards()
    fx()
    scenes()
