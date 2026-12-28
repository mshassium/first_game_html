"""Инструменты эскиза: струнные, хор, голос, медь, барабаны. Чистый numpy; живое звучание потом даёт модель."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR = 48000; rng = np.random.default_rng(11)
def hz(m): return 440 * 2 ** ((m - 69) / 12)
def filt(x, f, kind="low", order=2): return sosfilt(butter(order, f, kind, fs=SR, output="sos"), x, axis=0)
def adsr(n, a, r):
    e = np.ones(n); a = min(int(a * SR), n // 2); r = min(int(r * SR), n - a)
    if a: e[:a] = np.sin(np.linspace(0, np.pi / 2, a)) ** 2
    if r: e[-r:] *= np.cos(np.linspace(0, np.pi / 2, r)) ** 2
    return e
def saw(f, n, vib=.0, rate=5.2, det=0.):
    t = np.arange(n) / SR; c = f * 2 ** (det / 1200) * (1 + vib * np.clip(t / .5, 0, 1) * np.sin(2 * np.pi * rate * t + rng.random() * 6))
    p = (np.cumsum(c) / SR + rng.random()) % 1; dt = f / SR; y = 2 * p - 1
    a = p < dt; y[a] -= (2 * p[a] / dt - (p[a] / dt) ** 2 - 1); b = p > 1 - dt; q = (p[b] - 1) / dt; y[b] -= q * q + 2 * q + 1
    return y
def pan(x, p): return np.stack([x * np.cos((p + 1) * np.pi / 4), x * np.sin((p + 1) * np.pi / 4)], 1)
def section(m, d, a=.25, r=.5, cut=2200, voices=7, vib=.004):
    n = int((d + r) * SR); f = hz(m); y = sum(pan(saw(f, n, vib, 4.6 + rng.random() * 1.4, rng.normal(0, 7)), u) for u in np.linspace(-.8, .8, voices)) / voices
    return filt(y, min(cut, f * 9)) * adsr(n, a, r)[:, None]
def spicc(m, d, v=1.):
    n = int(.34 * SR); t = np.arange(n) / SR; y = section(m, .2, .006, .14, 2600, 4, 0)[:n]; return y * np.exp(-t[:len(y)] / .11)[:, None] * v
VOWEL = {"a": ((800, 1), (1150, .6), (2900, .25)), "o": ((450, 1), (800, .5), (2830, .12)), "u": ((325, 1), (700, .25), (2700, .05))}
def formant(y, v):
    F = np.fft.rfftfreq(len(y), 1 / SR); g = sum(a / (1 + ((F - f) / (70 + f * .06)) ** 2) for f, a in VOWEL[v]) + .03; return np.fft.irfft(np.fft.rfft(y, axis=0) * (g if y.ndim == 1 else g[:, None]), len(y), axis=0)
def choir(m, d, v="a", a=.7, r=1.): return formant(section(m, d, a, r, 6000, 9, .006), v) * 2.4
def voice(m, d, prev=None, v="a", a=.16, r=.35):
    """Один голос: подтягивается к ноте, вибрато приходит позже."""
    n = int((d + r) * SR); t = np.arange(n) / SR; f0 = hz(prev) if prev else hz(m) * .96; f = hz(m) * (f0 / hz(m)) ** np.exp(-t / .055) * (1 + .011 * np.clip((t - .5) / .9, 0, 1) * np.sin(2 * np.pi * 5.3 * t))
    p = 2 * np.pi * np.cumsum(f) / SR; y = sum(np.sin(p * h) / h ** 1.1 for h in range(1, 22)); return pan(formant(y + filt(rng.standard_normal(n), 3000) * .04, v) * adsr(n, a, r), 0) * 1.4
def brass(m, d, a=.12, r=.6, open_=2600):
    n = int((d + r) * SR); y = sum(pan(saw(hz(m), n, .002, 5, c), u) for c, u in ((-6, -.5), (0, 0), (7, .5), (-12, .2))) / 3; t = np.arange(n) / SR; k = np.clip(t / (a * 3), 0, 1)[:, None]
    return np.tanh((filt(y, 500) * (1 - k) + filt(y, open_) * k) * 1.5) * adsr(n, a, r)[:, None]
def braam(m, d=4.): return brass(m, d, .05, 2.4, 1500) + brass(m + 12, d, .1, 2.4, 1800) * .5 + brass(m - 12, d, .03, 2.4, 700)
def taiko(v=1., f=58, d=1.4):
    n = int(d * SR); t = np.arange(n) / SR; y = np.sin(2 * np.pi * (f * t + 2.6 * (1 - np.exp(-t * 26)))) * np.exp(-t / .3) + filt(rng.standard_normal(n), (180, 900), "band") * np.exp(-t / .05) * .9 + np.sin(2 * np.pi * f * 1.59 * t) * np.exp(-t / .16) * .4
    return pan(np.tanh(y * 1.5) * v, rng.uniform(-.25, .25))
def rim(v=1.): n = int(.25 * SR); t = np.arange(n) / SR; return pan((filt(rng.standard_normal(n), (900, 3500), "band") * np.exp(-t / .02) + np.sin(2 * np.pi * 420 * t) * np.exp(-t / .03) * .5) * v, rng.uniform(-.6, .6))
def sub(m, d, a=.3, r=.8): n = int((d + r) * SR); t = np.arange(n) / SR; return pan((np.sin(2 * np.pi * hz(m) * t) + .25 * np.sin(4 * np.pi * hz(m) * t)) * adsr(n, a, r), 0)
def rise(d): n = int(d * SR); k = np.linspace(0, 1, n); x = np.stack([rng.standard_normal(n) for _ in "ab"], 1); return (filt(x, (300, 1500), "band") * (1 - k)[:, None] + filt(x, (1200, 6000), "band") * k[:, None]) * (k ** 3)[:, None]
def hall(x, d=4., wet=.35, seed=5, damp=1.):
    r = np.random.default_rng(seed); n = int(d * SR); t = np.arange(n) / SR; ir = np.stack([r.standard_normal(n) for _ in "ab"], 1); ir = filt(ir, 900 * damp) * np.exp(-t / (d * .28))[:, None] * 1.6 + filt(ir, (900 * damp, 6000), "band") * np.exp(-t / (d * .13))[:, None]
    p = int(.024 * SR); ir[:p] *= np.linspace(0, 1, p)[:, None]; ir = filt(ir, 90, "high"); ir /= np.sqrt((ir ** 2).sum(0)); y = np.pad(x, ((0, n), (0, 0)))
    return y + fftconvolve(y, ir, axes=0)[:len(y)] * wet
class Tape:
    def __init__(s, sec): s.x = np.zeros((int(sec * SR), 2))
    def put(s, at, y, v=1.):
        i = int(at * SR)
        if i < 0: y = y[-i:]; i = 0
        m = min(len(y), len(s.x) - i)
        if m > 0: s.x[i:i + m] += y[:m] * v
