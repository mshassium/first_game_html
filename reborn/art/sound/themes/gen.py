"""Темы таверны: ACE-Step 1.5 локально (~/.cache/acestep: acestep.cpp + модели GGUF, MIT).
python gen.py [имя ...] [--seeds 1,2]  →  out/<имя>_s<seed>.wav. Готовые пропускаются."""
import argparse, json, pathlib, subprocess, time
D = pathlib.Path(__file__).resolve().parent; OUT = D / "out"; OUT.mkdir(exist_ok=True); H = pathlib.Path.home() / ".cache/acestep"
LIVE = " Live acoustic folk ensemble recorded in a wooden room, real instruments, organic human performance, warm and intimate, moderate steady dynamics, instrumental only."
THEMES = {
    "dance": dict(bpm=112, keyscale="D major", timesignature="4", caption="Upbeat Celtic folk dance, cheerful reel. Lead fiddle, bodhran and tambourine groove, strummed acoustic guitar and mandolin, tin whistle. Joyful, bouncy, rhythmic, medieval tavern band." + LIVE),
    "band": dict(bpm=100, keyscale="G major", timesignature="4", caption="Medieval folk band in a tavern: hand drums and tambourine from the first bar, plucked lute riff, lively violin melody, accordion chords, upright bass. Mischievous, swinging, good-humoured." + LIVE),
    "inn": dict(bpm=96, keyscale="D major", timesignature="4", caption="Medieval tavern folk music, Celtic and Renaissance. Acoustic lute and steel-string guitar fingerpicking, expressive fiddle lead melody, bodhran frame drum, upright bass, cittern strums." + LIVE),
    "jig": dict(bpm=108, keyscale="G major", timesignature="6", caption="Irish folk jig at an easy pace in a medieval inn. Fiddle and wooden flute play the tune in unison, acoustic guitar and bouzouki accompaniment, bodhran, a bit of accordion." + LIVE),
    "hearthside": dict(bpm=80, keyscale="D major", timesignature="4", caption="Slow Renaissance folk ballad by the fireplace. Solo lute fingerpicking, warm cello and viola da gamba melody, soft wooden recorder, sparse hand drum." + LIVE),
}
a = argparse.ArgumentParser(); a.add_argument("names", nargs="*"); a.add_argument("--seeds", default="1,2"); a.add_argument("--direct", action="store_true", help="без языковой модели: звук прямо из описания"); a = a.parse_args()
for seed in map(int, a.seeds.split(",")):
    for n in a.names or THEMES:
        f = OUT / f"{n}{'d' if a.direct else ''}_s{seed}"
        if f.with_suffix(".wav").exists(): continue
        t = time.time(); r = f.with_suffix(".json"); r.write_text(json.dumps(dict(THEMES[n], lyrics="[Instrumental]", vocal_language="en", duration=120, seed=seed, inference_steps=8, guidance_scale=1.0, shift=3.0, output_format="wav16", lm_model="acestep-5Hz-lm-1.7B-Q8_0.gguf", synth_model="acestep-v15-turbo-Q8_0.gguf")))
        for exe, req in [("ace-synth", r)] if a.direct else [("ace-lm", r), ("ace-synth", OUT / f"{f.name}0.json")]:
            p = subprocess.run([H / "src/build" / exe, "--models", H / "models", "--request", req], capture_output=True, text=True)
            if p.returncode: print(n, seed, exe, "FAIL", p.stderr[-600:]); break
        for w in OUT.glob(f"{f.name}0.wav" if a.direct else f"{f.name}00.wav"): w.rename(f.with_suffix(".wav"))
        print(n, seed, f.with_suffix(".wav").exists(), f"{time.time() - t:.0f} c", flush=True)
