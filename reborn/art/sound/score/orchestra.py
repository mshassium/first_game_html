"""Настоящий оркестр: записи VSCO-2-CE и VCSL (обе CC0) из ~/.cache/orchestra. Высота каждой записи проверена по звуку, а не по имени."""
import json, pathlib, re, functools
import numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly, butter, sosfilt
SR = 48000; R = pathlib.Path.home() / ".cache/orchestra"; rng = np.random.default_rng(5)
V, C = R / "VSCO-2-CE", R / "VCSL"
SET = {"cello": V / "Strings/Cello Section/susvib", "cello_sp": V / "Strings/Cello Section/spic", "vln": V / "Strings/Violin Section/susVib", "vln_sp": V / "Strings/Violin Section/Spic", "vln_tr": V / "Strings/Violin Section/Trem",
       "bass": V / "Strings/Solo Contrabass/SusVib", "bass_sp": V / "Strings/Solo Contrabass/Spic", "solo": V / "Strings/Solo Violin/Arco Vib", "horn": V / "Brass/F Horn/sus", "tbn": V / "Brass/Tenor Trombone/sus", "tbn_st": V / "Brass/Tenor Trombone/stac", "tuba": V / "Brass/Tuba/sus", "tpt": V / "Brass/Trumpet/sus", "oboe": V / "Woodwinds/Oboe/Vib",
       "rec": C / "Aerophones/Edge-blown Aerophones/Baroque Bass Recorder/SusVib", "trec": C / "Aerophones/Edge-blown Aerophones/Baroque Tenor Recorder/SusVib", "organ": C / "Aerophones/Edge-blown Aerophones/Pipe Organ/Loud Pedal", "harp": C / "Chordophones/Composite Chordophones/Folk Harp", "tranh": C / "Chordophones/Zithers/Dan Tranh/Vibrato", "bow": C / "Chordophones/Zithers/Psaltery, Bowed and Plucked/LongBow",
       "glass": C / "Idiophones/Friction Idiophones/Wine Glasses/Sustains/Slow", "chimes": C / "Idiophones/Struck Idiophones/Tubular Bells 1", "vibes": C / "Idiophones/Struck Idiophones/Vibraphone/Bowed"}
PC = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
@functools.lru_cache(256)
def raw(p):
    sr, x = wavfile.read(p); x = x.astype(np.float32) / (np.iinfo(x.dtype).max if x.dtype.kind == "i" else 1); x = np.stack([x, x], 1) if x.ndim == 1 else x[:, :2]
    if sr != SR: g = np.gcd(sr, SR); x = resample_poly(x, SR // g, sr // g, axis=0)
    e = abs(x).max(1); x = x[max(0, np.argmax(e > e.max() * .03) - 96):]; return x / abs(x).max()
def octave(x, pc):
    """Октава по звуку: у какой ноты с этим именем сильнее весь ряд обертонов."""
    s = x[SR // 5:SR // 5 + SR * 3 // 2].mean(1); s = s * np.hanning(len(s)); F = abs(np.fft.rfft(s, SR * 4)); best = (-1, 0)
    for m in range(pc + 12, 109, 12):
        f = 440 * 2 ** ((m - 69) / 12); h = [F[int(f * k * 4 * .985):int(f * k * 4 * 1.015) + 2].max() for k in range(1, 9) if f * k < 12000]; odd = sum(h[0::2]); 
        v = sum(np.sqrt(h) / np.arange(1, len(h) + 1) ** .5) * (1 if h[0] > .06 * max(h) or m < 48 else .4) + 0 * odd
        if v > best[0]: best = (v, m)
    return best[1]
def off(x, m):
    """На сколько центов запись мимо строя: по самым сильным обертонам ровной части."""
    s = x[SR // 4:SR // 4 + SR * 2].mean(1); s = s * np.hanning(len(s)); N = SR * 8; F = abs(np.fft.rfft(s, N)); f = 440 * 2 ** ((m - 69) / 12); c = []
    for k in (1, 2, 3, 4):
        lo, hi = int(f * k * 8 * .965), int(f * k * 8 * 1.036); i = lo + int(np.argmax(F[lo:hi])); c.append((F[i], 1200 * np.log2(i / 8 / (f * k))))
    c = [v for w, v in c if w > .2 * max(c)[0]]; v = float(np.median(c)); return v if abs(v) < 55 else 0.
def index():
    f = R / "pitch.json"
    if f.exists(): return {k: [(m, pathlib.Path(p)) for m, p in v] for k, v in json.loads(f.read_text()).items()}
    out = {}
    for n, d in SET.items():
        L = []
        for p in sorted(d.glob("*.wav")):
            m = re.search(r"(?:^|_)([A-G]#?)(\d)(?=_|\.)", p.name)
            if m: named = 12 * (int(m[2]) + 1) + PC[m[1][0]] + ("#" in m[1]); L.append((octave(raw(p), named % 12), named, str(p)))
        shift = int(np.median([a - b for a, b, _ in L]) // 12 * 12) if L else 0; bad = sum(a - b != shift for a, b, _ in L); print(n, len(L), "сдвиг имён", shift, "спорных", bad, flush=True)
        out[n] = [(b + shift + off(raw(p), b + shift) / 100, p) for a, b, p in L]
    f.write_text(json.dumps(out)); return {k: [(m, pathlib.Path(p)) for m, p in v] for k, v in out.items()}
IDX = index()
def note(inst, m, d, a=.02, r=.4, cents=0., alt=0):
    """Нота нужной длины: длинные дотягиваются смычок к смычку, внахлёст."""
    L = sorted(IDX[inst], key=lambda e: abs(e[0] - m)); near = [e for e in L if abs(e[0] - m) <= abs(L[0][0] - m) + (2.2 if alt else .3)]; b, p = near[alt % len(near)]; x = raw(p); k = 2 ** ((m - b + cents / 100) / 12)
    n = int((d + r) * SR); i = np.arange(0, len(x) - 1, k); j = i.astype(int); y = x[j] * (1 - (i - j))[:, None] + x[j + 1] * (i - j)[:, None]
    e = np.sqrt((y ** 2).mean(1)); c = np.convolve(e, np.ones(2400) / 2400, "same"); live = np.where(c > c.max() * .35)[0]; end = live[-1] if len(live) else len(y)
    if len(y) < n and end > SR:
        body, f = y[:end], int(min(.6 * SR, end * .3)); out = np.zeros((n + end, 2)); out[:end] = body; at = end - f; s = min(int(.25 * SR), end // 6)
        while at < n: seg = body[s:].copy(); u = np.linspace(0, np.pi / 2, f)[:, None]; out[at:at + f] *= np.cos(u); seg[:f] *= np.sin(u); out[at:at + len(seg)] += seg[:len(out) - at]; at += len(seg) - f
        y = out
    y = y[:n].copy(); a, q = min(int(a * SR), len(y)), min(int(r * SR), len(y)); y[:a] *= np.sin(np.linspace(0, np.pi / 2, a))[:, None] ** 2; y[-q:] *= np.cos(np.linspace(0, np.pi / 2, q))[:, None] ** 2; return y
def place(y, p, w=.6): m, s = y.mean(1), (y[:, 0] - y[:, 1]) / 2 * w; return np.stack([m * np.cos((p + 1) * np.pi / 4) * 1.41 + s, m * np.sin((p + 1) * np.pi / 4) * 1.41 - s], 1)
def desk(inst, m, d, n=2, a=.1, r=.5, p=0., spread=.3):
    """Группа: несколько пультов, чуть врозь по строю и времени."""
    out = np.zeros((int((d + r + .06) * SR), 2))
    for i in range(n): y = place(note(inst, m, d, a, r, rng.normal(0, 5), i), p + (i - (n - 1) / 2) * spread); s = int(rng.uniform(0, .03) * SR) if i else 0; out[s:s + len(y)] += y[:len(out) - s]
    return out / n ** .6
def strings(m, d, a=.25, r=.7, n=2):
    if m < 43: return desk("bass", m, d, n, a, r, .4) + desk("cello", m + 12 if m < 36 else m, d, n, a, r, .3) * .7
    if m < 60: return desk("cello", m, d, n + 1, a, r, .3)
    return desk("vln", m, d, n + 1, a, r, -.35) + (desk("cello", m, d, 1, a, r, .3) * .5 if m < 70 else 0)
def spicc(m, v=1.):
    y = desk("cello_sp" if m < 60 else "vln_sp", m, .3, 2, .002, .15, .25 if m < 60 else -.35)
    if m < 50: b = desk("bass_sp", m, .3, 1, .002, .15, .4) * .6; k = min(len(y), len(b)); y[:k] += b[:k]
    return y * v
def low_brass(m, d, a=.05, r=.7): return desk("tbn", m, d, 3, a, r, .3) + (desk("tuba", m - 12 if m > 45 else m, d, 1, a, r, .15) * .8)[:int((d + r + .06) * SR)]
def horns(m, d, a=.05, r=.6): return desk("horn", m, d, 4, a, r, -.3, .15) + desk("tbn", m, d, 1, a, r, .3) * .35
def kit(d, pat): return [p for p in sorted((R / d).glob("*.wav")) if re.search(pat, p.name)]
G = "VSCO-2-CE/VSCO 1 Percussion/drums/other/ethnic/giant/"; SI = "VCSL/Idiophones/Struck Idiophones/"; SM = "VCSL/Membranophones/Struck Membranophones/"
KIT = {"big": kit(G + "mallet", "_ff_|_f_") + kit(G + "sticks", "fff|_f_"), "hand": kit(G + "hand", "_f_|_ff_|_mp_"), "bd": kit(SM + "Bass Drum 2", "hit_f"), "frame": kit(SM + "Frame Drum", "Hit_v|Hand"), "mute": kit(SM + "Frame Drum", "Muted"), "darb": kit(SM + "Darbuka", "."), "timp": kit(SM + "Timpani 1/Hit", "."), "roll": kit(SM + "Timpani 1/Roll", "."),
       "gong": kit(SI + "Gong 1", "_fff|2_f|gong_f"), "gongp": kit(SI + "Gong 1", "_p|_mf|_mp"), "scrape": kit(SI + "Gong 1", "scrape"), "swell": kit(SI + "Suspended Cymbal 1", "cresc"), "bowc": kit(SI + "Suspended Cymbal 1", "bow"), "anvil": kit(SI + "Anvil", "v3|v2"), "brake": kit(SI + "Brake Drum", "Hammer_v3|Hammer_v2"), "bowb": kit(SI + "Brake Drum", "Bowed"), "tree": kit(SI + "Bell Tree/Stroke", "."), "mark": kit(SI + "Mark Trees/Legacy", "."), "hb": kit(SI + "Hand Bells, Nepalese", "."),
       "didg": kit("VCSL/Aerophones/Lip Aerophones/Didgeridoo", "Phrase|Sus|Drone"), "bark": kit("VCSL/Aerophones/Lip Aerophones/Didgeridoo", "Bark"), "ocean": kit("VCSL/Membranophones/Other Membranophones/Ocean Drum", "."), "gliss": kit("VCSL/Chordophones/Zithers/Dan Tranh/Gliss", ".")}
def one(k, i=None, rate=1., d=None, p=0., lo=None):
    L = KIT[k]; x = raw(L[(rng.integers(len(L)) if i is None else i) % len(L)])
    if rate != 1: t = np.arange(0, len(x) - 1, rate); x = np.stack([np.interp(t, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1)
    if lo: x = sosfilt(butter(2, lo, fs=SR, output="sos"), x, axis=0)
    if d and len(x) > d * SR: x = x[:int(d * SR)].copy(); q = min(len(x), int(.3 * SR)); x[-q:] *= np.cos(np.linspace(0, np.pi / 2, q))[:, None] ** 2
    return place(x, p, 1.)
if __name__ == "__main__":
    for k, v in KIT.items(): print(k, len(v), [f"{p.name}:{len(raw(p)) / SR:.1f}" for p in v][:9])
