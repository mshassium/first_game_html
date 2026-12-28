"""Картинка сведения: спектр и громкость по времени. python look.py a.wav b.wav → out/look.png"""
import sys, numpy as np; from scipy.io import wavfile; import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
P = sys.argv[1:]; f, ax = plt.subplots(len(P), 1, figsize=(18, 3 * len(P)), squeeze=False)
for a, p in zip(ax[:, 0], P):
    sr, x = wavfile.read(p); m = x.mean(1) / 32768 + 1e-9; a.specgram(m, NFFT=4096, Fs=sr, noverlap=2048, vmin=-140, vmax=-40, cmap="magma"); a.set_yscale("symlog", linthresh=200); a.set_ylim(25, 16000); a.set_title(p, fontsize=9); k = sr // 4; e = [20 * np.log10(np.sqrt((m[i:i + k] ** 2).mean()) + 1e-6) for i in range(0, len(m) - k, k)]; b = a.twinx(); b.plot(np.arange(len(e)) / 4, e, "w", lw=1.2); b.set_ylim(-60, 0)
plt.tight_layout(); plt.savefig("out/look.png", dpi=60)
