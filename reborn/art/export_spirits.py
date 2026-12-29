"""Духи стихий для эффектов: art/r7-spirits/out → public/art/*.webp. Запуск: python export_spirits.py"""
import pathlib
import numpy as np
from PIL import Image, ImageFilter
A = pathlib.Path(__file__).resolve().parent; S = A / "r7-spirits/out"; OUT = A.parent / "public/art"
PICK = {"dragon": ("F_dragon_s7", 900), "stag": ("I_stag_s7", 900), "panther": ("S_panther_s7", 900), "viper": ("T_viper_s7", 900), "frost": ("F_frost_s7", 640), "jaw": ("T_upper_s7", 900), "chain": ("F_chain_s7", 1024)}
total = 0
for name, (src, w) in PICK.items():
    im = Image.open(S / f"{src}.png").convert("RGB"); e = np.clip(np.asarray(im).astype(float) - 14, 0, None) * 255 / 241
    if name == "chain": rows = np.where((e.max(2) > 60).mean(1) > .12)[0]; e = e[max(0, rows[0] - 14):rows[-1] + 15]  # только сама цепь
    if name == "jaw":  # верхняя половина капкана до кончиков зубьев; низ рамы тает, там встретится вторая половина
        e = 255 * (e / 255) ** .68; half = e.shape[1] // 2; e[:, half:] = e[:, :half][:, ::-1]  # сталь светлее, правая сторона как левая
        n = e.shape[0]; e = e[int(n * .18):int(n * .62)]; e *= np.clip((1 - np.linspace(0, 1, len(e))) * 6, 0, 1)[:, None, None]
    h = e.shape[0]; yy, xx = np.mgrid[-1:1:h * 1j, -1:1:e.shape[1] * 1j]
    if name not in ("chain", "frost", "jaw"): e *= np.clip((1 - np.maximum(abs(xx), abs(yy))) * 18, 0, 1)[..., None]  # край картинки не виден
    if name == "chain":  # стык повторения: правый край плавно переходит в левый
        n = e.shape[1] // 10; k = np.linspace(0, 1, n)[None, :, None]; e[:, :n] = e[:, :n] * k + e[:, -n:] * (1 - k); e = e[:, :-n]
    o = Image.fromarray(e.clip(0, 255).astype("uint8")); o = o.resize((w, round(w * o.height / o.width)), Image.LANCZOS)
    # тело духа непрозрачное, даже где картинка тёмная: щели внутри силуэта закрыты, дым остаётся лёгким
    m = Image.fromarray(np.asarray(o).max(2)); lo, gain = (22, 7) if name == "jaw" else (10, 3.4)
    if name not in ("chain", "jaw"):  # закрываем только щели между яркими местами; одиночные искры силуэта не дают
        big = m.filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.MaxFilter(11)).filter(ImageFilter.MinFilter(11)).filter(ImageFilter.GaussianBlur(3)); m = Image.fromarray(np.maximum(np.asarray(m), np.asarray(big)))
    o.putalpha(m.point(lambda v: min(255, max(0, int((v - lo) * gain)))).filter(ImageFilter.GaussianBlur(1.2)))
    f = OUT / f"{name}.webp"; o.save(f, quality=82, method=6, exact=True); total += f.stat().st_size; print(name, o.size)
print(total // 1024, "КБ")
