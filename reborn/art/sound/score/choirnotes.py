"""Набор хоровых нот для эффектов: эскиз → модель поёт → out/choirnotes.wav. Берётся вариант, где больше нот попало в строй."""
import numpy as np, synth as Y, perform as P
from scipy.io import wavfile
CH = (45, 50, 53, 55, 57, 58, 62, 66, 67, 69, 70, 74, 78, 82); SR = Y.SR; O = P.D
def tune(p):
    x = wavfile.read(p)[1].mean(1) / 32768; ok = []
    for i, m in enumerate(CH): s = x[int((i * 4 + .8) * SR):int((i * 4 + 2.8) * SR)]; F = abs(np.fft.rfft(s * np.hanning(len(s)), SR * 4)); f = Y.hz(m); on = sum(F[int(f * k * 4 * .985):int(f * k * 4 * 1.015)].max() for k in (1, 2, 3)); off = np.max([F[int(f * 4 * r * .985):int(f * 4 * r * 1.015)].max() for r in (1.19, 1.26, 1.335, 1.682, .84, .75)]); ok.append(round(float(on / (off + 1e-9)), 1))
    return ok
if __name__ == "__main__":
    t = Y.Tape(len(CH) * 4)
    for i, m in enumerate(CH):
        for k in (m, m) + ((m - 12,) if m > 60 else ()): t.put(i * 4 + .1, Y.choir(k, 3., "a", .06, .5), .5)
    x = Y.hall(t.x, 1.6, .2); wavfile.write(O / "choirnotes.sketch.wav", SR, (x / abs(x).max() * 26000).astype("<i2")); best = None
    for s in (1, 2):
        for k in (.4, .6):
            P.perform("choirnotes", O / "choirnotes.sketch.wav", f"choirnotes.{k}_s{s}", 60, "D minor", P.STEM["choir"], "cover-nofsq", k, 0, s); q = tune(O / f"choirnotes.{k}_s{s}.wav"); print(k, s, q, flush=True)
            if best is None or min(q) > best[0]: best = (min(q), f"choirnotes.{k}_s{s}.wav")
    (O / "choirnotes.wav").write_bytes((O / best[1]).read_bytes()); print("взят", best)
