"""Эффекты «Древнего двора»: каждый — маленькая сцена. Слои: предвкушение → удар → предмет → саб → нота буквы → хвост зала.
Записи: ../src (Kenney, rubberduck, CC0) и оркестр VSCO-2-CE / VCSL (CC0). python sfx.py [имя ...] → public/sound/*.m4a"""
import pathlib, subprocess, sys, tempfile, wave
import numpy as np
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D / "score"))
import synth as Y, orchestra as O
from synth import SR, filt, fftconvolve
from scipy.io import wavfile
from scipy.signal import resample_poly
OUT = D.parents[1] / "public/sound"; rng = np.random.default_rng(4)
def st(x): return np.stack([x, x], 1) if x.ndim == 1 else x
def rec(n, rate=1., lo=None, hi=None, p=0.):
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        subprocess.run(["afconvert", "-f", "WAVE", "-d", f"LEI16@{SR}", "-c", "1", str(D / f"src/{n}.ogg"), f.name], check=True); w = wave.open(f.name); x = np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32768
    x = np.interp(np.arange(0, len(x) - 1, rate), np.arange(len(x)), x); x = np.pad(x, (0, 1500))
    if hi: x = filt(x, hi)
    if lo: x = filt(x, lo, "high")
    return Y.pan(x / abs(x).max(), p) * 1.41
def fade(x, a=.005, r=.2): return x * Y.adsr(len(x), a, r)[:, None]
def cut(x, a, b, r=.2): return fade(x[int(a * SR):int(b * SR)].copy(), .004, r)
def back(x, d, k=2.): x = x[:int(d * SR)][::-1].copy(); return x * (np.linspace(0, 1, len(x)) ** k)[:, None]  # наоборот: звук втягивается в удар
def noise(d, f, kind="band"): return np.stack([filt(rng.standard_normal(int(d * SR)), f, kind) for _ in "ab"], 1)
def whoosh(d, lo, hi, peak=.6, p0=-.4, p1=.4):
    n = int(d * SR); k = np.linspace(0, 1, n); b = [noise(d, (f, f * 2)) for f in np.geomspace(lo, hi, 5)]; c = np.where(k < peak, k / peak, (1 - k) / (1 - peak)); y = sum(x / x.std() * np.exp(-((c * 4 - i) ** 2))[:, None] for i, x in enumerate(b)) * (c ** 1.8)[:, None]; q = np.linspace(p0, p1, n)
    return y / abs(y).max() * np.stack([np.cos((q + 1) * np.pi / 4), np.sin((q + 1) * np.pi / 4)], 1) * 1.41
def drop(f0, f1, d): n = int(d * SR); t = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-t * 9); return st(np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * 1.6) * np.exp(-t / (d * .3)) * np.clip(t / .004, 0, 1))
def boom(v=1., deep=.75): return mix(3.2, (0, O.one("bd", 1, deep, 3), 1.), (0, O.one("big", 5, .6), .8), (0, drop(95, 36, 2.2), .75), (0, noise(.05, (900, 4000)) / 3 * np.linspace(1, 0, int(.05 * SR))[:, None] ** 2, .25)) * v
def mix(d, *L):
    y = np.zeros((int(d * SR), 2))
    for at, x, v in L: i = int(at * SR); x = st(x); m = min(len(x), len(y) - i); y[i:i + m] += x[:m] * v
    return y
def rain(d, n, f, lo=0., spread=.8): return mix(d, *[(rng.uniform(lo, d * .75), f(i), rng.uniform(.25, 1.)) for i in range(n)])
def crackle(d, rate): x = np.zeros((int(d * SR), 2)); n = rng.poisson(rate * d); x[rng.integers(0, len(x), n), rng.integers(0, 2, n)] = rng.exponential(1, n) * rng.choice([-1, 1], n); y = filt(x, (500, 5200), "band"); return y / abs(y).max()
def fire(d): n = noise(d, (60, 700)); g = np.interp(np.arange(len(n)), np.linspace(0, len(n), int(d * 14)), rng.uniform(.4, 1, int(d * 14))); return n / abs(n).max() * g[:, None]
def save(name, x, peak=.8, hall=(3.2, .3), rate=112000, soft=1.25):
    if hall: x = Y.hall(x, hall[0], hall[1], 8, 1.3)
    x = filt(x, 28, "high"); x = np.tanh(x / abs(x).max() * soft) / np.tanh(soft) * peak; big = np.where(abs(x).max(1) > .0018)[0]; x = fade(x[:big[-1] + 1], .001, min(.5, len(x) / SR / 4))
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        wavfile.write(f.name, SR, (x * 32767).astype("<i2")); subprocess.run(["afconvert", f.name, str(OUT / f"{name}.m4a"), "-f", "m4af", "-d", "aac", "-b", str(rate)], check=True)
    print(f"{name:9s} {len(x) / SR:5.2f} c", flush=True)
nt = lambda i, m, d, r=1.5, a=.004: O.note(i, m, d, a, r)
def choir(m, d, v="a", a=.05, r=2.):
    """Живой хор: ноты спела модель (score/perform.py choirnotes), здесь только длина и плавный уход."""
    f = D / "score/out/choirnotes.wav"
    if not f.exists(): return Y.choir(m, d, v, a, r)
    b, i = min((abs(k - m), i) for i, k in enumerate(CH)); x = wavfile.read(f)[1].astype(np.float32) / 32768; x = x[int((i * 4 + .12) * SR):int((i * 4 + 3.6) * SR)]; k = 2 ** ((m - CH[i]) / 12); t = np.arange(0, len(x) - 1, k); y = np.stack([np.interp(t, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)
    return fade(y[:int((d + r) * SR)] / abs(y).max(), a, min(r, len(y) / SR * .7)) * .55
CH = (45, 50, 53, 55, 57, 58, 62, 66, 67, 69, 70, 74, 78, 82)
N = dict(F=62, I=69, R=70, S=67, T=74)

def hover(): save("hover", mix(.5, (0, rec("cloth2", .8, 150, 2600), .6), (0, nt("harp", 74, .1, .3), .10)), .11, (1., .15))
def pick(): save("pick", mix(1., (0, rec("card-slide-5", .9, 120, 6000), .7), (.02, whoosh(.35, 200, 1200, .3), .25), (.03, O.one("mute", 4, .8), .3)), .34, (1.4, .2))
def draw(): save("draw", mix(1., (0, whoosh(.3, 300, 1800, .5, -.5, .1), .25), (.05, rec("card-slide-1", .92, 120, 6500), .9), (.16, rec("card-place-1", .85, 80, 4500), .5), (.16, O.one("mute", 0, .9), .22)), .36, (1.5, .18))
def whoosh_(): save("whoosh", mix(1.2, (0, whoosh(.7, 120, 900, .55), .8), (.05, rec("cloth1", .8, 100, 2500), .4), (.1, back(O.one("bowc", 0, .5, 3), .6), .25)), .3, (2., .25))
def land():
    """Каменная плита: карта, удар, гул двора, пыль."""
    save("land", mix(2.4, (0, rec("card-place-3", .85, 60, 6000), .5), (.012, rec("bookPlace3", .7, None, 2200), .7), (.014, boom(.62, .95), 1.), (.014, O.one("frame", 3, .7), .5), (.02, rec("wooden_01", .6, 80, 2000), .3), (.05, crackle(.5, 60) * np.linspace(1, 0, int(.5 * SR))[:, None], .12)), .62, (3., .26))
def turn(): save("turn", mix(4., (0, back(O.one("swell", 0, .8, 6), .5), .12), (0, rec("wooden_02", .55, 60, 1800), .5), (.12, rec("creak3", .6, 80, 1600), .16), (.42, O.one("timp", 8, .8, 3), .55), (.42, nt("chimes", 74, 3, 1.5), .22), (.42, nt("harp", 50, 3), .3), (.42, O.one("gongp", 2, .9, 3.5), .2)), .4, (3.4, .32))
def choose(): save("choose", mix(1.2, (0, rec("chip-lay-3", .7, 100, 5000), .8), (0, O.one("mute", 6, 1.), .8), (0, nt("harp", 62, .5, .6, .001), .22), (0, nt("harp", 74, .5, .6, .001), .16)), .32, (2., .22))
def ice():
    """F. Воздух втягивается → цепи и лёд схлопываются → низкий удар → стеклянный хор звенит нотой ре."""
    H = .24; chain = [(.1 + i * .05, O.one("anvil", i, .55 + .1 * (i % 3), .9, (-1) ** i * .5), .22) for i in range(4)]
    save("ice", mix(5., (0, back(nt("glass", 74, 2, .3), H), .5), (0, whoosh(H, 400, 3200, .95, -.7, 0), .4), (H, boom(.9, .7), 1.), *chain, (H, rec("glass_04", .55, 200, 6500), .7), (H + .02, rec("glass_05", .7, 300, 8000, .4), .45), (H, O.one("bowb", 0, .6, 3), .2), (H + .03, nt("glass", 74, 3, 2), .35), (H + .03, nt("vibes", 62, 3, 2), .3), (H + .06, rain(1.6, 16, lambda i: nt("bow", [74, 81, 82, 86][i % 4], .25, .5)), .13), (H, O.low_brass(38, .9, .01, 1.6), .28)), .74, (4.2, .36), 128000)
def icebreak(): save("icebreak", mix(4., (0, boom(.8, .9), .8), (0, rec("glass_05", .75, 200), .9), (.02, rec("dishes_04", .7, 200, 7500, -.4), .5), (.05, rec("glass_02", .8, 200, None, .5), .6), (.1, rain(1.4, 16, lambda i: rec("glass_02", rng.uniform(1.1, 1.9), 800, 9000, rng.uniform(-.8, .8))), .15), (.04, O.one("anvil", 1, .7), .3), (.1, nt("harp", 62, 2), .3), (.2, nt("harp", 69, 2), .3), (.3, nt("harp", 74, 2), .35), (.12, O.strings(62, 1.2, .2, 1.4), .18)), .62, (3.6, .32), 128000)
def gold():
    """I. Солнце встаёт: звон ветра, разбег арфы, хор струнных раскрывается квинтой."""
    run = [(.1 + i * .055, nt("harp", m, 2, 1.5), .3 + .03 * i) for i, m in enumerate((50, 57, 62, 65, 69, 74, 77, 81, 86))]
    save("gold", mix(5.5, (0, cut(O.one("mark", 2, 1.), 0, 3.5, 1.5), .22), (0, back(O.one("swell", 1, 1., 7), .55), .2), *run, (.58, boom(.45, 1.), .7), (.58, nt("chimes", 81, 4, 2), .3), (.58, nt("chimes", 74, 4, 2), .25), *[(.5, O.strings(m, 1.6, .25, 2.), .22) for m in (50, 57, 62, 69, 74, 81)], (.5, choir(69, 1.6, "a", .3, 1.8), .5), (.5, choir(74, 1.6, "a", .3, 1.8), .35), (.5, O.horns(57, 1.4, .15, 1.5), .25)), .66, (4.4, .38), 128000)
def phoenix():
    """R. Взмахи огненных крыльев, рёв пламени, крик — скольжение скрипок к си-бемоль, полный оркестр."""
    wings = [(t, whoosh(.5, 90, 700, .45, -.6 * s, .6 * s), .55 + .12 * i) for i, (t, s) in enumerate(((0, 1), (.3, -1), (.72, 1), (1.15, -1)))]
    x = O.raw(min(O.IDX["solo"], key=lambda e: abs(e[0] - 70))[1]); r = 2 ** ((np.clip(np.arange(int(1.3 * SR)) / SR / .6, 0, 1) ** 1.6 * 12 - 12) / 12); q = np.cumsum(r); cry = fade(np.stack([np.interp(q, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1), .15, .6)
    save("phoenix", mix(6.5, (0, fade(fire(3.), .5, 1.6), .8), (0, fade(crackle(3.2, 60), .3, 1.5), .22), *wings, (0, back(O.one("gong", 1, .8, 9), 0.6, 3), .3), (.02, cry, .3), (.05, cry, .15), (.64, boom(1., .7), 1.), (.64, O.one("gong", 2, .7, 5), .35), *[(.6, O.strings(m, 1.5, .12, 2.), .26) for m in (43, 55, 62, 67, 70, 74, 82)], (.61, O.horns(58, 1.6, .06, 1.6), .5), (.61, O.low_brass(43, 1.5, .04, 1.8), .5), *[(.61, choir(m, 1.5, "a", .12, 1.8), .5) for m in (55, 62, 67, 70, 82)], (.64, nt("chimes", 82, 4, 2), .25)), .82, (4.6, .36), 144000)
def blade(): H = .11; save("blade", mix(4., (0, rec("drawKnife3", 1.1, 300, 9000), .6), (0, back(O.one("bowc", 1, 1., 4), H), .3), (0, whoosh(.2, 700, 5600, .6, -.9, .9), .9), (0, rec("knifeSlice", 1.6, 150, 9000), 1.1), (H, O.one("anvil", 3, .8, 2), .5), (H, boom(.9, 1.), 1.), (H, rec("dropLeather", .9, None, 3000), .5), (H, nt("bow", 79, 1.2, 1.5), .16), (H, O.desk("vln_tr", 67, .4, 2, .005, 1.2), .12), (H, O.low_brass(43, .25, .005, 1.), .16)), .7, (3.4, .3), 128000)
def jaws():
    """T. Скрип пружины → железная пасть → удар по земле."""
    save("jaws", mix(4., (0, rec("creak3", .55, 60, 3000), .45), (0, O.one("bowb", 1, .7, .3), .2), (.08, back(O.one("roll", 0, .8, 3), .2), .5), (.28, rec("metalLatch", .7, 150, 7000), .5), (.28, O.one("brake", 1, .45, 2), .7), (.285, O.one("anvil", 5, .5, 2), .5), (.28, rec("doorClose_4", .6, None, 3000), .8), (.28, boom(1.1, .65), 1.), (.29, rec("metal_07", .6, 60, 4000), .4), (.29, O.low_brass(38, .5, .01, 1.6), .5), (.29, O.low_brass(39, .35, .01, 1.2), .2)), .82, (3.4, .28), 128000)
def fizzle(): save("fizzle", mix(2.6, (0, rec("bookClose", .7, None, 2200), .6), (0, nt("cello", 57, .5, .6), .22), (.2, nt("cello", 51, .9, 1.), .26), (0, O.one("mute", 2, .7), .5), (.05, fade(noise(1., (200, 1500)), .02, .9), .05)), .36, (2.6, .26))
def embers(): save("embers", mix(3., (0, whoosh(.9, 100, 1100, .2), .5), (0, fade(fire(1.8), .02, 1.4), .6), (0, fade(crackle(1.8, 90), .02, 1.4), .4), (0, O.one("timp", 2, .7, 2), .4), (.05, O.strings(38, .8, .2, 1.2), .2)), .42, (3., .26))
def water(): save("water", mix(3.4, (0, rec("splash_01", .75, 80, 6000), .6), (.08, rec("splash_02", .9, 120, 6000, .4), .3), (.02, nt("vibes", 74, 2, 1.5), .35), (.05, nt("harp", 69, 2), .3), (.14, nt("harp", 74, 2), .3), (0, O.one("timp", 6, .9, 2), .3), (.1, rain(1.2, 8, lambda i: rec("plop_01", rng.uniform(.8, 1.6), 200, None, rng.uniform(-.7, .7))), .15)), .46, (3.4, .32))
def ready(): save("ready", mix(3.6, (0, nt("bow", 74, 1.2, 1.5, .3), .25), (0, nt("chimes", 69, 3, 1.5), .2), (.16, nt("chimes", 74, 3, 1.5), .25), (0, choir(62, 1.2, "u", .4, 1.4), .35), (0, back(O.one("tree", 1, .9, 4), .4), .1)), .3, (4., .4))
def notes():
    """Пять букв — пять нот главной темы. Один и тот же колокол, но у каждой буквы свой голос."""
    own = dict(F=lambda m: [(0, nt("glass", m + 12, 1.6, 1.8), .16), (0, nt("vibes", m, 2, 2), .12), (0, nt("tranh", m + 12, 2, 1.5), .3)], I=lambda m: [(i * .03, nt("harp", m + k, 2, 1.5), .35) for i, k in enumerate((-12, 0, 12))], R=lambda m: [(0, O.strings(m, .8, .02, 1.8), .24), (0, O.strings(m + 12, .8, .03, 1.8), .14), (0, O.spicc(m), .5)], S=lambda m: [(0, nt("bow", m + 12, 1., 1.6), .22), (0, O.desk("vln_tr", m, .7, 2, .01, 1.4), .2), (0, O.spicc(m), .6)], T=lambda m: [(0, O.horns(m - 12, .8, .01, 1.6), .26), (0, O.note("tpt", m, .7, .01, 1.4), .16), (0, O.note("tbn_st", m - 12, .5, .002, .3), .6)])
    for l, m in N.items(): save(f"note_{l}", mix(4.5, (0, nt("chimes", m + 12, 3.5, 2, .001), .55), (0, nt("harp", m, 3, 1.5, .001), .6), (0, nt("harp", m - 12, 3, 1.5, .001), .5), (0, choir(m, .7, "a", .04, 2.), .22), (0, O.note("cello", m - 12, .8, .02, 1.8), .18), (0, O.one("timp", 8, .75, 2.5), .3), *own[l](m)), .5, (4.2, .42), 128000)
def win():
    """Пять карт только что спели мотив — хор и медь отвечают ре мажором."""
    T = 1.35; ch = lambda at, L, d, v: [(at, O.strings(m, d, .05, 2.4), .2 * v) for m in L] + [(at, choir(m, d, "a", .06, 2.4), .4 * v) for m in L if m > 49]
    fan = [(t, f(m, d, .03, .5), v) for t, d, m in ((0, .42, 62), (.45, .42, 69), (.9, .42, 70), (T, 4.2, 78)) for f, v in ((lambda *a: O.horns(*a), .5), (lambda m, d, a, r: O.desk("tpt", m, d, 2, a, r), .35), (lambda m, d, a, r: O.desk("vln", m + 12 if m < 78 else m, d, 3, a, r), .45))]
    save("win", mix(10., (0, boom(.8, .8), .9), *ch(0, (38, 50, 58, 62, 65), 1.2, .9), *fan, (.6, back(O.one("swell", 2, 1., 8), .75), .3), *[(T - .45 + i * .112, O.one("big", i, .8), .5 + .1 * i) for i in range(4)], (T, boom(1.2, .65), 1.1), (T, O.one("gong", 1, 1., 7), .4), *ch(T, (38, 50, 57, 62, 66, 69, 74, 78, 81), 4., 1.1), (T, O.low_brass(38, 3.6, .03, 2.4), .6), *[(T + .1 + i * .07, nt("harp", m, 3, 2), .3) for i, m in enumerate((62, 66, 69, 74, 78, 81, 86, 90))], *[(T + i * .45, nt("chimes", m, 4, 2), .28) for i, m in enumerate((74, 81, 78, 86))], (T, Y.sub(26, 4.), .4)), .88, (5., .4), 160000)
def lose():
    """Мотив рассыпается вниз: виолончель одна, гонг, тёмный хор."""
    fall = [(i * .55, O.desk("cello", m, .6 if i < 4 else 3.2, 3, .05, .7), .55) for i, m in enumerate((62, 58, 57, 51, 50))]
    save("lose", mix(9., (0, boom(.8, .7), .8), *fall, (0, O.low_brass(38, 1.6, .03, 1.4), .4), (2.2, boom(1., .55), 1.), (2.2, O.one("gong", 2, .6, 6), .45), *[(2.2, O.strings(m, 2.8, .15, 2.6), .2) for m in (26 + 12, 45, 50, 53)], *[(2.2, choir(m, 2.8, "o", .3, 2.6), .5) for m in (45, 50, 53, 57)], (2.2, nt("chimes", 74, 4, 2), .22), (1.9, fade(fire(4.), .4, 3.), .35), (2., fade(crackle(4., 40), .3, 3.), .14)), .8, (5., .4), 144000)
def ambience():
    d = 30; g = lambda k: np.interp(np.arange(d * SR), np.linspace(0, d * SR, k), rng.uniform(.25, 1, k))[:, None]; w = noise(d, (110, 520)); h = noise(d, (420, 700)); x = w / w.std() * g(12) * .2 + h / h.std() * g(16) ** 3 * .05
    x += mix(d, *[(rng.uniform(0, 24), Y.pan(O.one(k, i, r, 6).mean(1), rng.uniform(-.7, .7)), v) for k, i, r, v in (("mark", 3, .7, .02), ("hb", 0, .5, .03), ("gongp", 2, .6, .05), ("bowc", 2, .5, .03), ("mark", 1, .6, .015), ("hb", 2, .45, .03))], *[(t, O.note("vibes", m, 4, 1.5, 2.), .035) for t, m in ((3, 62), (11, 57), (19, 69))])
    x = Y.hall(x, 4., .3)[:d * SR]; n = 3 * SR; k = np.linspace(0, np.pi / 2, n)[:, None]; b = x[:-n].copy(); b[:n] = b[:n] * np.sin(k) + x[-n:] * np.cos(k); q = int(.3 * SR); x = np.concatenate([b[-q:], b, b[:q]]); x = x / abs(x).max() * .5
    with tempfile.NamedTemporaryFile(suffix=".wav") as f: wavfile.write(f.name, SR, (x * 32767).astype("<i2")); subprocess.run(["afconvert", f.name, str(OUT / "ambience.m4a"), "-f", "m4af", "-d", "aac", "-b", "80000"], check=True)
ALL = dict(hover=hover, pick=pick, draw=draw, whoosh=whoosh_, land=land, turn=turn, choose=choose, ice=ice, icebreak=icebreak, gold=gold, phoenix=phoenix, blade=blade, jaws=jaws, fizzle=fizzle, embers=embers, water=water, ready=ready, notes=notes, win=win, lose=lose, ambience=ambience)
if __name__ == "__main__":
    for n in sys.argv[1:] or ALL: ALL[n]()
