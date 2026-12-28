"""Сведение: настоящий оркестр + голоса модели + «киношное» исполнение всей партитуры моделью. python master.py [имя ...] → public/sound/<имя>.m4a и out/<имя>.mix.wav"""
import sys, pathlib, subprocess, numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfiltfilt
from scipy.ndimage import maximum_filter1d, uniform_filter1d
D = pathlib.Path(__file__).resolve().parent; O = D / "out"; PUB = D.parents[2] / "public/sound"; SR = 48000
# какое исполнение взято: голос, дудук, хор, вся партитура (файл, доля)
TAKE = {n: dict(voice=("voice.n.6_s1", 1.), duduk=("duduk.n.6_s1", 1.), choir=("choir.n.6_s1", 1.), film=("sketch.n.6_s2", .6)) for n in ("main", "court", "sands", "edge")}
TAKE["edge"].update(voice=("voice.n.6_s1", .55), film=("sketch.n.6_s2", 1.))      # в погоне живой оркестр модели громче, синтетики меньше
# драматургия: такт → громкость оркестра. Перед ударом — провал, на ударе — всё сразу
ARC = {"main": [(0, .02), (2, .16), (4, .28), (5, .4), (8.4, .5), (8.8, .25), (9, .8), (13, .85), (16.7, .75), (17, .34), (19, .45), (20.6, .75), (20.85, .3), (21, 1.15), (25, 1.2), (28.7, 1.15), (28.85, .5), (29, 1.4), (32, 1.25), (32.8, .4), (36, .25)],
       "court": [(0, .12), (1.5, .28), (4, .34), (8, .42), (12, .66), (19.7, .7), (20, .4), (26, .5), (27.6, .65), (27.85, .3), (28, 1.05), (32, 1.15), (35.8, 1.1), (36.3, .4), (38, .3)],
       "sands": [(0, .08), (1.5, .3), (2, .45), (6, .5), (9.8, .55), (10, .4), (14, .5), (17.5, .7), (17.85, .3), (18, 1.1), (22, 1.25), (25.8, 1.1), (26.2, .42), (30, .34), (33, .25)],
       "edge": [(0, .9), (7.8, .9), (8, 1.), (15.6, 1.05), (15.85, .45), (16, .7), (19.8, .7), (20, .62), (23.5, .95), (23.85, .4), (24, 1.1), (31.8, 1.15), (32, 1.25), (39.8, 1.25), (40, 1.), (48, .85)]}
BPM = dict(main=72, court=76, sands=66, edge=112)
def load(p, n): sr, x = wavfile.read(p); x = x.astype(np.float32) / (32768 if x.dtype == np.int16 else 1); assert sr == SR; return np.pad(x, ((0, max(0, n - len(x))), (0, 0)))[:n]
def hp(x, f): return sosfiltfilt(butter(2, f, "high", fs=SR, output="sos"), x, axis=0)
def lp(x, f): return sosfiltfilt(butter(2, f, fs=SR, output="sos"), x, axis=0)
def rms(x): return np.sqrt((x ** 2).mean() + 1e-12)
def env(x, w=.05): return np.sqrt(np.maximum(0, uniform_filter1d((x ** 2).mean(1).astype(np.float64), int(w * SR))))
def lag(a, b):
    a, b = (np.diff(np.log(env(x)[::240] + 1e-3)) for x in (a, b)); c = np.fft.irfft(np.fft.rfft(a, 65536) * np.conj(np.fft.rfft(b, 65536))); c = np.r_[c[-60:], c[:60]]; return (int(np.argmax(c)) - 60) * 240, c.max() / np.sqrt((a ** 2).sum() * (b ** 2).sum())
def fit(model, ref, gate=True):
    """Исполнение модели ставится ровно на место эскиза: сдвиг, громкость, тишина в паузах."""
    k, q = lag(ref, model); k = k if q > .2 and abs(k) < 9600 else 0; m = np.roll(model, k, 0); e = env(ref, .12); g = np.clip(e / (e.max() * .035), 0, 1) if gate else 1.
    if gate: g = uniform_filter1d(maximum_filter1d(g, int(.3 * SR)), int(.25 * SR)); m = m * g[:, None]
    on = e > e.max() * .1; return m * rms(ref[on]) / rms(m[on]), k / SR * 1000, q
def master(n):
    r = {k: wavfile.read(O / f"{n}.{k}.raw.wav")[1] for k in ("ork", "drum", "voice", "choir", "duduk")}; N = min(map(len, r.values())); r = {k: x[:N] for k, x in r.items()}; note = []
    arc = np.interp(np.arange(N) / SR / 240 * BPM[n], *zip(*ARC[n]))[:, None]; hit = env(r["drum"], .03); duck = 1 - .4 * np.clip(uniform_filter1d(maximum_filter1d(hit, 2400), 4800) / np.percentile(hit, 99.5), 0, 1)[:, None]
    d = r["drum"]; at = np.clip(env(d, .008) / (env(d, .15) + .004), .7, 2.2)[:, None]; mix = r["ork"] * .72 * arc * duck + d * at * dict(main=2.6, court=2.4, sands=2.3, edge=3.2)[n] *  (.45 + .55 * arc)      # оркестр чуть уступает удару, у барабанов острее атака
    for k, lvl in (("voice", .8), ("duduk", .5), ("choir", 2.6)):
        f, w = TAKE[n][k]; p = O / f"{n}.{f}.wav"
        if abs(r[k]).max() < .001: continue
        if p.exists(): m, ms, q = fit(load(p, N), r[k]); note.append(f"{k} {ms:+.0f} мс/{q:.2f}"); a_ = arc if k == "choir" else .55 + .45 * arc; mix = mix + (hp(m, 110) * w + r[k] * (0 if n == "edge" else .1)) * lvl * a_
        else: print("НЕТ", p.name); mix = mix + r[k] * lvl * .6
    f, w = TAKE[n]["film"]; p = O / f"{n}.{f}.wav"
    if p.exists() and w: m, ms, q = fit(load(p, N), mix, False); e, em = env(mix, 1.5), env(m, 1.5); m = m * np.clip((e + .01) / (em + .01), .25, 1.6)[:, None]; note.append(f"вся {ms:+.0f} мс/{q:.2f}"); mix = mix + hp(m, 130) * w
    lo = lp(mix, 120); mid = mix - lo; mix = lo.mean(1, keepdims=True) * .92 + mid; mix = mix + hp(mix, 3500) * .5      # бас в центре, воздух сверху
    e = env(mix, .4); t = np.percentile(e, 90); g = np.where(e > t, (np.maximum(e, 1e-6) / t) ** -.3, 1.); quiet = np.clip((t * .5 / np.maximum(e, t * .12)), 1, 1.5) ** .4; mix = mix * uniform_filter1d(g * quiet, int(.3 * SR))[:, None]
    mix = mix * .15 / rms(mix[e > np.percentile(e, 70)]); pk = maximum_filter1d(abs(mix).max(1), 480); lim = uniform_filter1d(np.minimum(1, .84 / np.maximum(pk, 1e-6)), 480); mix = mix * lim[:, None]; a = int(.02 * SR); mix[:a] *= np.linspace(0, 1, a)[:, None]; z = int(3 * SR); mix[-z:] *= np.linspace(1, 0, z)[:, None]
    # после последнего такта — ровно 6 с хвоста: игра кладёт на них следующую дорожку
    end = int(LEN[n] * SR) + 6 * SR; mix = np.pad(mix, ((0, max(0, end - len(mix))), (0, 0)))[:end]; q = int(1.5 * SR); mix[-q:] *= np.linspace(1, 0, q)[:, None]
    wavfile.write(O / f"{n}.mix.wav", SR, (np.clip(mix, -1, 1) * 32767).astype("<i2")); subprocess.run(["afconvert", str(O / f"{n}.mix.wav"), str(PUB / f"{n}.m4a"), "-f", "m4af", "-d", "aac", "-b", "144000"], check=True); print(n, f"{end / SR:.1f} c", " ".join(note), f"срез пиков {np.mean(lim < .7) * 100:.1f}%", flush=True)
LEN = dict(main=36 * 4 * 60 / 72, court=38 * 4 * 60 / 76, sands=33 * 4 * 60 / 66, edge=48 * 4 * 60 / 112)
if __name__ == "__main__":
    for n in sys.argv[1:] or LEN: master(n)
