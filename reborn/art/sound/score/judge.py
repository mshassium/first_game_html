"""Приборы вместо ушей: держится ли гармония и мотив эскиза, тембр, размах. python judge.py out/x.wav ..."""
import sys, pathlib, numpy as np
from scipy.io import wavfile
from scipy.signal import stft
def spec(p):
    sr, x = wavfile.read(p); x = x.astype(float) / 32768; m = x.mean(1); f, t, Z = stft(m[::3], sr / 3, nperseg=8192, noverlap=4096); return sr, x, f, t, abs(Z)
def chroma(f, S, lo, hi):
    C = np.zeros((12, S.shape[1])); k = (f > lo) & (f < hi); pc = np.round(69 + 12 * np.log2(f[k] / 440)).astype(int) % 12
    for i in range(12): C[i] = S[k][pc == i].sum(0)
    C /= C.sum(0) + 1e-9; return C - C.mean(0)
def corr(a, b): n = min(a.shape[1], b.shape[1]); a, b = a[:, :n], b[:, :n]; return ((a * b).sum(0) / np.sqrt((a ** 2).sum(0) * (b ** 2).sum(0) + 1e-12)).mean()
if __name__ == "__main__":
    ref = {}
    for p in map(pathlib.Path, sys.argv[1:]):
        n = p.name.split(".")[0]; sk = p.parent / f"{n}.sketch.wav"
        if sk.exists() and n not in ref: _, _, f, t, S = spec(sk); ref[n] = [chroma(f, S, *b) for b in ((90, 400), (260, 1300))]
        sr, x, f, t, S = spec(p); c = [corr(chroma(f, S, *b), r) for b, r in zip(((90, 400), (260, 1300)), ref.get(n, []))]
        k = sr * 5; e = [20 * np.log10(np.sqrt((x[i:i + k] ** 2).mean()) + 1e-6) for i in range(0, len(x) - k // 2, k)]
        F = np.fft.rfftfreq(sr, 1 / sr); P = sum(abs(np.fft.rfft(x[i:i + sr].mean(1))) ** 2 for i in range(0, len(x) - sr, sr)); b = [P[(F >= a) & (F < z)].sum() for a, z in ((20, 80), (80, 300), (300, 1200), (1200, 5000), (5000, 16000))]; b = 10 * np.log10(np.array(b) / sum(b))
        w = np.corrcoef(x[:, 0], x[:, 1])[0, 1]
        print(f"{p.name:30s} бас/мелодия {' '.join(f'{v:.2f}' for v in c)}  полосы {' '.join(f'{v:4.0f}' for v in b)}  стерео {w:.2f}  дБ {' '.join(f'{v:.0f}' for v in e)}", flush=True)
