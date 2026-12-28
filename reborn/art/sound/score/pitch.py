"""Точность пения: доля времени, когда исполнение в той же ноте, что эскиз (±60 центов, октава не важна), и спектрограммы."""
import sys, numpy as np, pathlib
from scipy.io import wavfile
import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
def track(p):
    sr, x = wavfile.read(p); x = x.mean(1).astype(float); x /= abs(x).max(); x = x[::4]; sr //= 4; N, H = 4096, 600; out = []; w = np.hanning(N)
    for i in range(0, len(x) - N, H):
        s = x[i:i + N] * w; e = np.sqrt((s ** 2).mean()); F = np.fft.rfft(s, 2 * N); a = np.fft.irfft(abs(F) ** 2); lo, hi = sr // 1100, sr // 180; k = lo + np.argmax(a[lo:hi]); out.append((69 + 12 * np.log2(sr / k / 440), a[k] / (a[0] + 1e-9), e))
    return np.array(out), x, sr
ps = sys.argv[1:]; fig, ax = plt.subplots(len(ps), 1, figsize=(18, 3.2 * len(ps)), squeeze=False)
for a, p in zip(ax[:, 0], ps):
    p = pathlib.Path(p); n, st = p.name.split(".")[:2]; r, _, _ = track(p.parent / f"{n}.{st}.sketch.wav"); t, x, sr = track(p); m = min(len(r), len(t)); r, t = r[:m], t[:m]
    on = (r[:, 2] > .03) & (r[:, 1] > .5); d = (t[on, 0] - r[on, 0] + 6) % 12 - 6; print(p.name, f"в ноте {np.mean(abs(d) < .6):.2f}, звучит там, где надо {np.mean(t[on, 2] > .02):.2f}, лишнее в паузах {np.mean(t[~on, 2] > .05):.2f}")
    a.specgram(x, NFFT=2048, Fs=sr, noverlap=1024, vmin=-130, cmap="magma"); a.set_ylim(0, 5000); a.set_title(p.name, fontsize=9)
plt.tight_layout(); plt.savefig("out/spec.png", dpi=60)
