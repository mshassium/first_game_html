"""Звук «Древнего двора»: живые записи из src/ (CC0) и мягкая арфа. Музыка отдельно: themes/gen.py и themes/pack.py.
Запуск: python make.py sounds|ambience  →  public/sound/*.m4a"""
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


SRC = pathlib.Path(__file__).resolve().parent / "src"


def rec(name, lo=60, hi=6500, gain=1.0, rate=1.0):
    """Живая запись (Kenney, rubberduck — CC0): верх срезан, чтобы не цыкало."""
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        subprocess.run(["afconvert", "-f", "WAVE", "-d", f"LEI16@{SR}", "-c", "1", str(SRC / f"{name}.ogg"), f.name], check=True)
        w = wave.open(f.name); x = np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32768
    if rate != 1: x = np.interp(np.arange(0, len(x) - 1, rate), np.arange(len(x)), x)
    x = band(np.pad(x, (200, 2000)), lo, hi); return x / abs(x).max() * gain


N = {n: 440 * 2 ** ((k - 9) / 12) for n, k in dict(D3=-10, Fs3=-6, A3=-3, B3=-1, D4=2, E4=4, Fs4=6, G4=7, A4=9, B4=11, D5=14, E5=16, Fs5=18, A5=21, B5=23, D6=26).items()}  # ре мажор, как у музыки


def harp(note, d=1.8, soft=.004):
    """Мягкая арфа: обертоны быстро гаснут, атака без щелчка."""
    f = N[note]; t = T(d); x = sum(np.sin(2 * np.pi * f * h * (1 + .0002 * h * h) * t) * a * np.exp(-t / (d * .34 / h ** .8)) for h, a in ((1, 1), (2, .42), (3, .16), (4, .08), (5, .03)))
    return x * np.clip(t / soft, 0, 1) * np.clip((d - t) / .1, 0, 1)


def run(notes, gap, d=1.8): notes = notes.split(); return mix(d + gap * len(notes), *[(i * gap, harp(n, d), .4) for i, n in enumerate(notes)])
def swell(d, lo, hi, at=.5): t = T(d); return band(noise(d), lo, hi) * np.where(t < d * at, t / (d * at), np.clip((d - t) / (d * (1 - at)), 0, 1)) ** 1.7
def thud(f=70, d=.35): t = T(d); return np.sin(2 * np.pi * (f * t + 1.6 * (1 - np.exp(-t * 30)))) * np.exp(-t / .08) * np.clip(t / .003, 0, 1)


def sounds():
    """Карты и предметы — живые записи, волшебство — арфа в тональности музыки. Ничего резкого."""
    save("hover", rec("cloth2", 200, 3000), .12)
    save("pick", hall(mix(.6, (0, rec("card-slide-5"), .8)), .4, .08), .34)
    save("draw", hall(mix(.7, (0, rec("card-slide-1"), .9)), .4, .08), .36)
    save("whoosh", hall(mix(.7, (0, swell(.42, 180, 1100, .45), .5), (0, rec("cloth1", 100, 2500), .5)), .5, .1), .26)
    save("land", hall(mix(.9, (0, rec("card-place-3", 60, 5000), .8), (.01, rec("bookPlace3", 50, 1800), .55), (.01, thud(74), .55)), .6, .12), .5)
    save("turn", hall(mix(1.9, (0, rec("wooden_02", 80, 2600), .4), (.06, harp("D4", 1.5), .3), (.16, harp("A4", 1.5), .26)), 1.2, .25), .3)
    save("choose", hall(mix(.6, (0, rec("chip-lay-3", 80, 3600), .5), (.01, harp("D5", .5), .22)), .5, .12), .3)
    ice = lambda: mix(1.7, *[(i * .045, harp(n, .9), .17) for i, n in enumerate("B5 A5 Fs5 D6 B5 E5".split())])
    save("ice", hall(mix(1.9, (0, swell(.5, 900, 4200, .8), .16), (.12, rec("glass_04", 300, 5200, rate=.85), .3), (.1, ice(), .9), (.1, thud(82), .5), (.1, rec("pot_01", 90, 2400), .22)), 1.4, .3), .46)
    save("icebreak", hall(mix(1.6, (0, rec("glass_05", 300, 5200, rate=.9), .5), (.03, rec("dishes_04", 300, 4600), .2), (.05, run("D5 Fs5 A5 D6", .05, .9), .7)), 1.2, .28), .42)
    save("gold", hall(mix(2.6, (0, swell(.5, 400, 2600, .8), .14), (.1, run("D4 Fs4 A4 D5 Fs5 A5 D6", .06, 1.6), 1), (.1, rec("card-fan-1", 200, 4500), .22)), 1.6, .32), .46)
    t = T(2.0); wings = sum(np.exp(-((t - k) / .1) ** 2) for k in (.3, .68, 1.08, 1.5)); fire = band(noise(2.), 80, 700)
    save("phoenix", hall(mix(3.0, (0, fire * np.sin(np.pi * np.clip(t / 2, 0, 1)) ** 1.2, .5), (0, band(noise(2.), 140, 1000) * wings, .4), (.25, run("D4 A4 D5 E5 Fs5 A5 D6", .13, 1.8), .95), (.25, thud(58, .5), .5), (.0, crackle(2., 26, 500, 3200) * np.sin(np.pi * np.clip(t / 2, 0, 1)), .35)), 2., .36), .56)
    save("blade", hall(mix(1.3, (0, rec("drawKnife3", 300, 4800), .3), (.1, rec("knifeSlice", 200, 4800), .6), (.2, rec("dropLeather", 50, 2200), .5), (.2, thud(76), .6), (.2, harp("D4", 1.), .16)), .9, .18), .46)
    save("embers", hall(mix(1.2, (0, swell(.9, 150, 1300, .15), .4), (0, crackle(1., 50, 500, 3800) * env(T(1.), .02, .3), .5)), .7, .14), .3)
    save("water", hall(mix(1.3, (0, rec("splash_01", 150, 4200), .45), (.04, run("A4 D5 E5", .07, .9), .55)), 1., .25), .34)
    save("jaws", hall(mix(1.2, (0, rec("creak3", 100, 2600), .2), (.24, rec("doorClose_4", 50, 2400), .65), (.24, rec("metal_07", 80, 2800), .28), (.24, thud(62, .45), .8), (.26, rec("metalLatch", 300, 4200), .14)), .9, .18), .54)
    save("fizzle", hall(mix(.9, (0, rec("bookClose", 60, 2200), .5), (.02, harp("A3", .7), .3), (.14, harp("Fs3", .7), .3)), .7, .16), .3)
    save("ready", hall(run("A4 D5", .13, 1.4), 1.4, .3), .26)
    save("win", hall(mix(5.2, (0, run("D4 Fs4 A4 D5", .15, 2.2), .9), (.62, run("Fs4 A4 D5 Fs5 A5 D6", .1, 2.6), 1), (1.3, mix(3.2, *[(0, harp(n, 3.2, .02), .3) for n in "D3 A3 D4 Fs4 A4 D5".split()]), 1), (1.3, thud(60, .6), .7), (1.3, swell(2.2, 300, 1800, .1), .06)), 2.4, .4), .62, 128000)
    save("lose", hall(mix(4.4, *[(i * .3, harp(n, 2.4, .012), .4) for i, n in enumerate("A4 Fs4 E4 D4 B3".split())], (1.5, mix(2.6, *[(0, harp(n, 2.6, .02), .3) for n in "D3 A3 B3 Fs4".split()]), .8), (1.5, thud(54, .6), .5)), 2.4, .4), .5, 128000)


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


if __name__ == "__main__":
    {"sounds": sounds, "ambience": ambience}[sys.argv[1]]()
