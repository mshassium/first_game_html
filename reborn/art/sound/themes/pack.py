"""Выбранные темы → public/sound/theme_N.m4a: тишина по краям убрана, громкость ровная. python pack.py имя_s1 имя_s2 имя_s3"""
import pathlib, subprocess, sys, tempfile, wave
import numpy as np
D = pathlib.Path(__file__).resolve().parent; OUT = D.parents[2] / "public/sound"
for i, n in enumerate(sys.argv[1:], 1):
    w = wave.open(str(D / f"out/{n}.wav")); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, w.getnchannels()) / 32768
    k = sr // 10; e = np.sqrt((x[:len(x) // k * k] ** 2).mean(1).reshape(-1, k).mean(1)); on = np.where(e > e.max() * .02)[0]; x = x[on[0] * k:(on[-1] + 1) * k]
    f = int(.02 * sr); x[:f] *= np.linspace(0, 1, f)[:, None]; x = x * (.09 / np.sqrt((x ** 2).mean())); peak = abs(x).max(); x = np.tanh(x * 1.1) / 1.1 if peak > .9 else x
    with tempfile.NamedTemporaryFile(suffix=".wav") as t:
        o = wave.open(t.name, "wb"); o.setnchannels(x.shape[1]); o.setsampwidth(2); o.setframerate(sr); o.writeframes((x * 32767).clip(-32767, 32767).astype("<i2").tobytes()); o.close()
        subprocess.run(["afconvert", t.name, str(OUT / f"theme_{i}.m4a"), "-f", "m4af", "-d", "aac", "-b", "112000"], check=True)
    print(n, "→", i, f"{len(x) / sr:.0f} c, пик {peak:.2f}")
