#!/usr/bin/env python3
"""Превью позы скелетной фигурки без запуска игры (та же математика, что в Rig.kt).

    python3 tools/artlab/rigpose.py wizard "ARM_O=150,ELBOW_O=-15" out.png
    python3 tools/artlab/rigpose.py girl "ARM_M=150,ARM_O=150,PELVIS_Y=-30" out.png

Нужно, чтобы подбирать разметку суставов и веса в rigbuild.py по крупной
картинке, а не по скриншоту стола, где фигурка — 230 px.
"""
from __future__ import annotations

import json
import math
import pathlib
import sys

import numpy as np
from PIL import Image, ImageDraw

ROOT = pathlib.Path(__file__).resolve().parents[2]
RIG = json.loads((ROOT / "gdx/assets/rig/rig.json").read_text())
SRC = ROOT / "assets_src/rig"


def mat(tx=0.0, ty=0.0, rot=0.0, sx=1.0, sy=1.0):
    c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot))
    return np.array([[c * sx, -s * sy, tx], [s * sx, c * sy, ty], [0, 0, 1]])


def about(px, py, rot, sy=1.0):
    return mat(px, py) @ mat(rot=rot, sy=sy) @ mat(-px, -py)


def solve(rig, p):
    bones = rig["bones"]
    idx = {b["name"]: i for i, b in enumerate(bones)}
    world = [np.eye(3) for _ in bones]
    for i, b in enumerate(bones):
        m = np.eye(3) if b["parent"] < 0 else world[b["parent"]].copy()
        n = b["name"]
        if n == "root":
            m = m @ mat(p.get("PELVIS_X", 0), -p.get("PELVIS_Y", 0))
        elif n in ("spine", "head", "extra", "upper_m", "fore_m", "upper_o", "fore_o"):
            angle = {"spine": p.get("SPINE", 0), "head": p.get("HEAD", 0), "extra": p.get("EXTRA", 0),
                     "upper_m": p.get("ARM_M", 0), "fore_m": p.get("ELBOW_M", 0),
                     "upper_o": -p.get("ARM_O", 0), "fore_o": -p.get("ELBOW_O", 0)}[n]
            sy = 1 + p.get("BREATH", 0) if n == "spine" else 1
            m = m @ about(b["x"], b["y"], -angle, sy)
        else:
            continue
        world[i] = m

    def leg(th, sh, foot, outward, dx, dy):
        tb, sb = bones[idx[th]], bones[idx[sh]]
        hip = np.array([tb["x"], tb["y"], 1.0])
        l1 = math.dist((tb["x"], tb["y"]), (tb["tx"], tb["ty"]))
        l2 = math.dist((sb["x"], sb["y"]), foot)

        def ik(h, f):
            d = min(max(math.dist(h, f), 1), (l1 + l2) * 0.9995)
            base = math.atan2(f[1] - h[1], f[0] - h[0])
            a = math.acos(max(-1, min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))))
            ta = base + outward * a
            k = (h[0] + math.cos(ta) * l1, h[1] + math.sin(ta) * l1)
            return ta, k, math.atan2(f[1] - k[1], f[0] - k[0])
        rt, rk, rs = ik(hip[:2], foot)
        hw = world[idx["root"]] @ hip
        t, k, s = ik(hw[:2], (foot[0] + dx, foot[1] - dy))
        world[idx[th]] = mat(hw[0], hw[1]) @ mat(rot=math.degrees(t - rt)) @ mat(-hip[0], -hip[1])
        world[idx[sh]] = mat(k[0], k[1]) @ mat(rot=math.degrees(s - rs)) @ mat(-rk[0], -rk[1])
    leg("thigh_l", "shin_l", rig["feet"]["l"], 1, p.get("FOOT_LX", 0), p.get("FOOT_LY", 0))
    leg("thigh_r", "shin_r", rig["feet"]["r"], -1, p.get("FOOT_RX", 0), p.get("FOOT_RY", 0))
    return world, idx


def render(name: str, p: dict, out: str, grid: bool = False):
    rig = RIG[name]
    world, idx = solve(rig, p)
    W, H = int(rig["width"] * 1.6), int(rig["height"] * 1.25)
    ox, oy = (W - rig["width"]) / 2, H - rig["height"] - 10
    canvas = Image.new("RGBA", (W, H), (70, 70, 70, 255))
    order = ["legs", "body", "prop", "arm_o", "arm_m", "magic"]
    layers = {l["name"]: l for l in rig["layers"]}
    for ln in order:
        l = layers.get(ln)
        if not l:
            continue
        tex = Image.open(SRC / f"{name}_{ln}.png").convert("RGBA")
        cols, rows = l["cols"], l["rows"]
        n = (cols + 1) * (rows + 1)
        rx = np.array([l["x"] + l["w"] * (v % (cols + 1)) / cols for v in range(n)])
        ry = np.array([l["y"] + l["h"] * (v // (cols + 1)) / rows for v in range(n)])
        pts = np.stack([rx, ry, np.ones(n)])
        if ln in ("prop", "magic"):
            fo = world[idx["fore_o" if ln == "prop" else "fore_m"]]
            b = rig["bones"][idx["fore_o"]] if ln == "prop" else rig["bones"][idx["magic"]]
            rest = np.array([b["tx"], b["ty"], 1]) if ln == "prop" else np.array([b["x"], b["y"], 1])
            hand = fo @ rest
            m = mat(hand[0], hand[1] - p.get("PROP_Y" if ln == "prop" else "MAGIC_Y", 0)) @ \
                mat(rot=-p.get("PROP_ROT", 0) if ln == "prop" else 0) @ mat(-rest[0], -rest[1])
            outp = m @ pts
        else:
            outp = np.zeros_like(pts)
            for v in range(n):
                acc = np.zeros(3)
                for bi, w in l["weights"][v]:
                    acc += w * (world[bi] @ pts[:, v])
                outp[:, v] = acc
        # отрисовка клеток аффинно по двум треугольникам через PIL — достаточно для превью
        tw, th = tex.size
        for c in l["cells"]:
            i, j = c % (cols + 1), c // (cols + 1)
            quad_src = [(tw * i / cols, th * j / rows), (tw * (i + 1) / cols, th * j / rows),
                        (tw * (i + 1) / cols, th * (j + 1) / rows), (tw * i / cols, th * (j + 1) / rows)]
            vs = [c, c + 1, c + cols + 2, c + cols + 1]
            quad_dst = [(outp[0, v] + ox, outp[1, v] + oy) for v in vs]
            xs = [q[0] for q in quad_dst]
            ys = [q[1] for q in quad_dst]
            bx0, by0 = int(min(xs)) - 1, int(min(ys)) - 1
            bx1, by1 = int(max(xs)) + 2, int(max(ys)) + 2
            if bx1 - bx0 > 400 or by1 - by0 > 400:
                continue
            src = tex.crop((int(quad_src[0][0]), int(quad_src[0][1]), int(math.ceil(quad_src[2][0])), int(math.ceil(quad_src[2][1]))))
            if src.width < 1 or src.height < 1:
                continue
            # перспективная подгонка четырёхугольника
            coeffs = find_coeffs([(q[0] - bx0, q[1] - by0) for q in quad_dst],
                                 [(0, 0), (src.width, 0), (src.width, src.height), (0, src.height)])
            piece = src.transform((bx1 - bx0, by1 - by0), Image.PERSPECTIVE, coeffs, Image.BILINEAR)
            canvas.alpha_composite(piece, (max(0, bx0), max(0, by0)) if bx0 >= 0 and by0 >= 0 else (0, 0))
    if grid:
        d = ImageDraw.Draw(canvas)
        for b in rig["bones"]:
            m = world[idx[b["name"]]]
            a = m @ np.array([b["x"], b["y"], 1])
            d.ellipse([a[0] + ox - 5, a[1] + oy - 5, a[0] + ox + 5, a[1] + oy + 5], outline=(255, 255, 0))
    canvas.convert("RGB").save(out)


def find_coeffs(dst, src):
    matrix = []
    for (x, y), (X, Y) in zip(dst, src):
        matrix.append([x, y, 1, 0, 0, 0, -X * x, -X * y])
        matrix.append([0, 0, 0, x, y, 1, -Y * x, -Y * y])
    A = np.array(matrix, dtype=float)
    B = np.array(src, dtype=float).reshape(8)
    return np.linalg.lstsq(A, B, rcond=None)[0]


if __name__ == "__main__":
    name, spec, out = sys.argv[1], sys.argv[2], sys.argv[3]
    p = {k: float(v) for k, v in (kv.split("=") for kv in spec.split(",") if kv)}
    render(name, p, out, grid="--grid" in sys.argv)
