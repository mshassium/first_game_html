"""Звук «Древнего двора»: камень, бронза, вода, огонь. Всё синтезировано здесь, чужих записей нет.
Запуск: python make.py  →  public/sound/*.m4a"""
import pathlib, subprocess, sys, tempfile, wave
import numpy as np
SR = 44100; rng = np.random.default_rng(7)
OUT = pathlib.Path(__file__).resolve().parents[2] / "public/sound"; OUT.mkdir(parents=True, exist_ok=True)


def T(d): return np.arange(int(SR * d)) / SR
def noise(d): return rng.standard_normal(int(SR * d))
def env(t, a, d): return np.clip(t / a, 0, 1) * np.exp(-np.clip(t - a, 0, None) / d)


def band(x, lo, hi, soft=.35):
    """Полосовой фильтр через спектр, края мягкие в октавах."""
    f = np.fft.rfftfreq(len(x), 1 / SR); l = np.log2(np.maximum(f, 1))
    g = 1 / (1 + np.exp(-(l - np.log2(lo)) / soft * 3)) / (1 + np.exp((l - np.log2(hi)) / soft * 3))
    return np.fft.irfft(np.fft.rfft(x) * g, len(x))


def sweep(d, lo0, lo1, width=1.6, steps=24):
    """Шум с движущейся полосой: взмах, порыв."""
    n = int(SR * d); x = rng.standard_normal(n); out = np.zeros(n); c = np.linspace(0, n, steps); t = np.arange(n)
    for i in range(steps):
        k = i / (steps - 1); f = lo0 * (lo1 / lo0) ** k
        out += band(x, f, f * width) * np.clip(1 - abs(t - c[i]) / (n / (steps - 1)), 0, 1)
    return out / (abs(out).max() + 1e-9)


def modes(d, freqs, decays, amps):
    t = T(d); return sum(a * np.sin(2 * np.pi * f * t + rng.random() * 6) * np.exp(-t / k) for f, k, a in zip(freqs, decays, amps))


def stone(d=.7, f=92, weight=1.0):
    t = T(d); body = np.sin(2 * np.pi * (f * t + 26 * (1 - np.exp(-t * 32)) / 32 * 8)) * np.exp(-t / .11) * weight
    knock = modes(d, [f * r for r in (2.7, 4.1, 6.3, 9.2, 13.1)], [.06, .045, .03, .022, .014], [.5, .4, .3, .22, .15])
    grit = band(noise(d), 700, 5200) * np.exp(-t / .035) * .16 + band(noise(d), 1800, 7000) * env(t, .05, .12) * .025
    return body + knock * .6 + grit


def bronze(d, f, bright=1.0): return modes(d, [f * r for r in (1, 2.02, 2.74, 4.07, 5.43, 6.8)], [d * k for k in (.42, .3, .22, .14, .1, .07)], [1, .6 * bright, .45, .3 * bright, .2 * bright, .12 * bright])


def crackle(d, rate, lo=900, hi=7000):
    x = np.zeros(int(SR * d)); n = rng.poisson(rate * d); i = rng.integers(0, len(x), n); x[i] = rng.exponential(1, n) * rng.choice([-1, 1], n); return band(x, lo, hi)


def pluck(f, d=2.6, tone=.5):
    n = int(SR * d); p = int(SR / f); b = band(rng.standard_normal(p * 4), 80, 5000)[:p]; out = np.empty(n)
    for i in range(0, n, p): m = min(p, n - i); out[i:i + m] = b[:m]; b = (b * tone + np.roll(b, 1) * (1 - tone)) * .996
    t = np.arange(n) / SR; out = np.interp(np.arange(n) * (f * p / SR), np.arange(n), out)  # точный строй
    return out / abs(out).max() * np.exp(-t / (d * .4)) * np.clip((d - t) / .05, 0, 1)


def mix(d, *parts):
    out = np.zeros(int(SR * d))
    for at, x, v in parts:
        i = int(at * SR); m = min(len(x), len(out) - i); out[i:i + m] += x[:m] * v
    return out


def hall(x, d=1.3, wet=.22, lo=200, hi=5000, seed=3):
    r = np.random.default_rng(seed); n = int(SR * d); t = np.arange(n) / SR; L = len(x) + n; sides = []
    for _ in range(2):
        ir = band(r.standard_normal(n), lo, hi) * np.exp(-t / (d * .22)); ir /= np.sqrt((ir ** 2).sum())
        sides.append(np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(ir, L), L))
    dry = np.pad(x, (0, n)); return np.stack([dry + s * wet for s in sides], 1)


def save(name, x, peak=.8, rate=96000):
    if x.ndim == 1: x = np.stack([x, x], 1)
    x = np.tanh(x / abs(x).max() * 1.25) / np.tanh(1.25) * peak
    if name not in ("ambience", "music"):
        k = min(len(x), int(.03 * SR)); x[-k:] *= np.linspace(1, 0, k)[:, None]; big = np.where(abs(x).max(1) > .002)[0]; x = x[:big[-1] + 1]
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        w = wave.open(f.name, "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype("<i2").tobytes()); w.close()
        subprocess.run(["afconvert", f.name, str(OUT / f"{name}.m4a"), "-f", "m4af", "-d", "aac", "-b", str(rate)], check=True)
    print(f"{name:9s} {len(x) / SR:5.2f} c  rms {np.sqrt((x ** 2).mean()):.3f}")


def chime(d, notes, gap=.06): return mix(d, *[(i * gap, bronze(d - i * gap, f, .5), .5) for i, f in enumerate(notes)])


def sounds():
    t = T(.12); save("hover", band(noise(.12), 2500, 7000) * env(t, .01, .03) * .5 + modes(.12, [340], [.03], [.3]), .22)
    save("pick", hall(mix(.4, (0, sweep(.22, 500, 2400) * env(T(.22), .05, .08), .7), (.0, stone(.3, 210, .3), .35)), .5, .12), .42)
    save("draw", hall(mix(.45, (0, sweep(.3, 900, 3200) * env(T(.3), .08, .1), .8), (.2, stone(.2, 260, .2), .25)), .5, .12), .36)
    save("whoosh", hall(sweep(.42, 260, 1500) * np.sin(np.linspace(0, np.pi, int(SR * .42))) ** 1.6, .5, .12), .4)
    save("land", hall(mix(.9, (0, stone(.8, 78, 1.2), 1), (.045, stone(.4, 150, .4), .3), (.1, crackle(.5, 60) * np.exp(-T(.5) / .15), .5)), .9, .22), .82)
    save("turn", hall(mix(1.5, (0, band(noise(.6), 140, 900) * np.sin(np.linspace(0, np.pi, int(SR * .6))) * (1 + .6 * np.sin(2 * np.pi * 17 * T(.6))), .5), (.52, stone(.5, 120, .6), .5), (.55, bronze(.95, 294, .4), .28)), 1.2, .3), .46)
    save("choose", hall(mix(.5, (0, stone(.3, 240, .4), .5), (.01, bronze(.45, 587, .5), .3)), .7, .22), .4)
    ice = sum(np.pad(modes(.9, [rng.uniform(2200, 7800)], [rng.uniform(.05, .3)], [rng.uniform(.3, 1)]), (int(i), 0))[:int(SR * .9)] for i in np.sort(rng.exponential(.12, 26)).clip(0, .6) * SR)
    save("ice", hall(mix(1.3, (0, ice, .22), (.0, crackle(.5, 500, 2500, 11000) * np.exp(-T(.5) / .12), .5), (.0, stone(.6, 105, .8), .55), *[(.06 + i * .05, bronze(.3, 900 + 130 * (i % 3), 1.2), .13) for i in range(5)]), 1.3, .34), .66)
    save("icebreak", hall(mix(1.1, (0, ice[::-1], .1), (.05, crackle(.8, 900, 2200, 12000) * np.exp(-T(.8) / .16), .8), (.0, stone(.4, 180, .4), .5), (.08, ice, .2)), 1.1, .3), .6)
    save("gold", hall(mix(1.7, (0, sweep(.4, 400, 3600) * env(T(.4), .3, .06), .35), (.24, chime(1.4, [587, 740, 880, 1175, 1480], .045), .4), (.24, stone(.4, 98, .6), .4)), 1.6, .4), .62)
    fire = band(noise(1.9), 90, 900) * (1 + .5 * np.interp(T(1.9), np.linspace(0, 1.9, 40), rng.standard_normal(40)))
    t = T(1.9); wings = sum(np.exp(-((t - c) / .085) ** 2) for c in (.28, .62, .98, 1.32)); cry = T(.8); f = 1250 + 620 * np.sin(np.pi * np.clip(cry / .8, 0, 1)) + 22 * np.sin(2 * np.pi * 27 * cry)
    save("phoenix", hall(mix(2.1, (0, fire * env(t, .18, .75), .8), (0, band(noise(1.9), 160, 1300) * wings, .8), (.0, crackle(1.9, 130) * env(t, .1, .8), .9),
         (.42, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(cry, .1, .25) + .4 * np.sin(4 * np.pi * np.cumsum(f) / SR) * env(cry, .1, .2), .17)), 1.8, .42), .74)
    save("blade", hall(mix(1.3, (0, sweep(.16, 1200, 9000) * env(T(.16), .1, .05), .9), (.11, modes(1.1, [1870, 3110, 4730, 6290, 8010], [.4, .3, .22, .15, .1], [.5, .6, .5, .4, .3]), .3), (.11, stone(.6, 86, 1), .8), (.13, crackle(.6, 260) * np.exp(-T(.6) / .16), .8)), 1.2, .3), .8)
    save("embers", hall(mix(1.1, (0, band(noise(1.), 2200, 9000) * env(T(1.), .02, .22), .35), (0, crackle(1., 150) * env(T(1.), .02, .35), 1), (0, stone(.4, 70, .6), .4)), .8, .2), .5)
    save("water", hall(mix(.9, *[(.02 + i * .07, np.sin(2 * np.pi * np.cumsum(np.linspace(420 + 90 * i, 980 + 160 * i, int(SR * .11))) / SR) * env(T(.11), .008, .03), .5) for i in range(4)], (0, band(noise(.6), 700, 4200) * env(T(.6), .02, .12), .22)), 1., .3), .42)
    save("jaws", hall(mix(1.2, (0, band(noise(.3), 300, 1900) * np.linspace(0, 1, int(SR * .3)) ** 2 * (1 + np.sign(np.sin(2 * np.pi * 34 * T(.3)))), .22), (.29, stone(.6, 66, 1.3), 1), (.29, modes(.8, [410, 733, 1190, 1874, 2660, 3900], [.2, .17, .12, .09, .06, .04], [.7, .7, .6, .5, .4, .3]), .34), (.34, stone(.3, 180, .4), .4)), .9, .24), .82)
    save("fizzle", hall(mix(.7, (0, stone(.4, 130, .5), .5), (.05, sweep(.45, 900, 220) * env(T(.45), .03, .14), .4)), .6, .2), .38)
    save("ready", hall(chime(1.5, [440, 659], .16), 1.6, .5), .34)
    pad = lambda notes, d: sum(np.sin(2 * np.pi * f * (1 + .0016 * k) * T(d)) / (1 + abs(k)) for f in notes for k in (-1, 0, 1))
    save("win", hall(mix(4.6, *[(i * .21, bronze(2.4, f, .6), .34) for i, f in enumerate([294, 370, 440, 587, 740])], (1.05, stone(.9, 60, 1.4), .9), (1.05, pad([147, 220, 294, 370, 440, 587], 3.4) * env(T(3.4), .25, 1.3), .12), (1.05, chime(3, [1175, 1480, 1760, 2349], .11), .16)), 2.4, .5), .85, 128000)
    save("lose", hall(mix(4.2, *[(i * .24, bronze(2.2, f, .2), .34) for i, f in enumerate([294, 262, 233, 220, 147])], (1.2, stone(1., 46, 1.5), 1), (1.2, pad([73.4, 110, 146.8, 174.6], 2.9) * env(T(2.9), .2, 1.1), .2), (1.2, crackle(1.6, 60) * np.exp(-T(1.6) / .6), .5)), 2.4, .5), .8, 128000)


def loop(x, fade):  # хвост вливается в начало: шов не слышен
    n = int(fade * SR); k = np.linspace(0, 1, n)[:, None]; body = x[:-n].copy(); body[:n] = body[:n] * np.sqrt(k) + x[-n:] * np.sqrt(1 - k)
    pad = int(.3 * SR); return np.concatenate([body[-pad:], body, body[:pad]])  # запас по краям: в игре петля от .3 до конца минус .3


def ambience():
    d = 27; t = T(d); L = []
    for s in range(2):
        gust = np.interp(t, np.linspace(0, d, 14), rng.uniform(.35, 1, 14)); wind = band(noise(d), 120, 620) * gust * .5; leaves = band(noise(d), 2600, 7800) * np.interp(t, np.linspace(0, d, 22), rng.uniform(0, 1, 22) ** 3) * .11
        brook = band(noise(d), 500, 2400) * (.7 + .3 * np.interp(t, np.linspace(0, d, 300), rng.standard_normal(300))) * .09
        x = wind + leaves + brook + crackle(d, 5, 500, 5000) * (.9 if s else .5)
        for _ in range(30):  # капли
            i = rng.uniform(0, d - .3); f = rng.uniform(600, 1500); q = T(.1); x += mix(d, (i, np.sin(2 * np.pi * (f * q + 2600 * q * q)) * env(q, .004, .022), rng.uniform(.05, .2)))
        L.append(x)
    save("ambience", loop(np.stack(L, 1), 3), .5, 80000)


def music():
    """Ре-дорийский, медленный, почти пустой: струна, низкий гул, дальняя бронза. 64 с."""
    beat = .8; bars = 20; d = bars * 4 * beat + 4; s = {n: 146.83 * 2 ** (k / 12) for n, k in dict(D=0, E=2, F=3, G=5, A=7, B=9, C=10, d=12, e=14, f=15, g=17, a=19, c=22).items()}
    roots = "D D C D F G A D D D C D F C A D G F A D".split(); parts = []
    lines = ["D A d . f e d .", "A . d e f . e d", "G . C e . d C .", "A . F . D . . .", "F A C . e d C .", "G B d . g . f d", "A . e . g f e .", "d . A . F . D ."]
    order = [0, 1, 2, 3, 4, 5, 6, 7, 1, 0, 2, 3, 4, 2, 6, 7, 5, 4, 6, 3]
    for b in range(bars):
        at = b * 4 * beat; r = s[roots[b]] / 2
        parts += [(at + .012 * k, pluck(r * m, 3.6, .42), .34) for k, m in enumerate((1, 1.5, 2))]
        for i, n in enumerate(lines[order[b]].split()):
            if n != ".": parts.append((at + i * beat / 2 + rng.uniform(0, .018), pluck(s[n] * (2 if b % 4 == 3 and b > 8 else 1), 2.4, .5), .26 * rng.uniform(.75, 1.05)))
        if b % 2 == 0: parts.append((at, np.sin(2 * np.pi * r / 2 * T(6.4)) * np.sin(np.linspace(0, np.pi, int(SR * 6.4))) ** 1.2, .2))
        if b % 4 == 2: parts.append((at + 2 * beat, bronze(4, s["D"] * 2 if b % 8 == 2 else s["A"], .3), .05))
        if b >= 8 and b % 2 == 0: parts.append((at, band(noise(.3), 60, 160) * np.exp(-T(.3) / .08), .9))
    x = hall(mix(d, *[p for p in parts if p[0] < d]), 2.6, .5, 180, 4200)[:int(d * SR)]
    save("music", loop(x, 4), .6, 112000)


if __name__ == "__main__":
    {"sounds": sounds, "ambience": ambience, "music": music}[sys.argv[1]]()
