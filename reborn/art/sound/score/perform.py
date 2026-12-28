"""Модель переигрывает эскиз живым составом (ACE-Step 1.5, режим cover).
python perform.py main --task cover --keep .6 --seeds 1,2  →  out/<имя>.<метка>.wav"""
import argparse, json, pathlib, subprocess, time
D = pathlib.Path(__file__).resolve().parent / "out"; H = pathlib.Path.home() / ".cache/acestep"
FILM = "Epic cinematic film score, hybrid orchestral. Huge concert hall, deep dynamics, wide and dark, rich professional mix, modern blockbuster science-fiction desert epic. "
CAPTION = {
    "main": (72, "D minor", FILM + "Starts with a lone haunting female voice over a deep drone, wordless ethnic lament. Then low strings ostinato, giant taiko drums, massive brass braams, full choir, soaring violins. Heart-wrenching, monumental, slow build to an overwhelming climax."),
    "court": (76, "D minor", FILM + "Ritual desert ambience: Armenian duduk solo, deep frame drums and taiko, low cello ostinato, wordless female vocal, breathy textures, dark synth bass. Mysterious, tense, hypnotic, ancient."),
    "sands": (66, "D minor", FILM + "Slow and mournful: solo cello and low strings, duduk, dark male choir, deep sub bass, distant war drums, swelling brass. Emotional, solemn, vast."),
    "edge": (112, "D minor", FILM + "Relentless battle cue: pounding taiko ensemble, aggressive staccato string ostinato, roaring brass, Latin-style epic choir, wailing female voice, distorted bass. Urgent, thrilling, unstoppable momentum."),
}
STEM = {
    "voice": "A cappella solo female vocalist, haunting wordless ethnic lament, raw and emotional Middle Eastern melisma, long sustained Aah notes, cathedral reverb, no instruments, film score vocal, intimate and powerful.",
    "choir": "A cappella epic cinematic choir, large mixed choir of eighty singers, wordless sustained Aah chords, deep basses and soaring sopranos, cathedral reverb, no instruments, no drums, dark and sacred film score.",
    "duduk": "Solo Armenian duduk, warm breathy double-reed woodwind, mournful slow melody with expressive vibrato, vast reverb, no accompaniment, no drums, desert film score.",
    "sketch": FILM + "Real symphonic orchestra, low strings ostinato, giant taiko drums, massive brass braams, epic choir, wordless female vocal. Heart-wrenching and monumental.",
}
def perform(name, src, tag, bpm, key, caption, task, keep, noise, seed, dur=None):
    f = D / f"{tag}.json"
    if f.with_suffix(".wav").exists(): return
    r = dict(task_type=task, caption=caption, lyrics="[Instrumental]", vocal_language="en", bpm=bpm, keyscale=key, timesignature="4", seed=seed, inference_steps=8, guidance_scale=1.0, shift=3.0, audio_cover_strength=keep, cover_noise_strength=noise, output_format="wav16", synth_model="acestep-v15-turbo-Q8_0.gguf")
    if dur: r["duration"] = dur
    f.write_text(json.dumps(r)); t = time.time()
    p = subprocess.run([H / "src/build/ace-synth", "--models", H / "models", *(["--src-audio", src] if src else []), "--request", f], capture_output=True, text=True)
    for w in D.glob(f"{tag}0.wav"): w.rename(f.with_suffix(".wav"))
    print(tag, "ok" if f.with_suffix(".wav").exists() else p.stderr[-800:], f"{time.time() - t:.0f} c", flush=True)
if __name__ == "__main__":
    a = argparse.ArgumentParser(); a.add_argument("names", nargs="*"); a.add_argument("--task", default="cover"); a.add_argument("--keep", default=".6"); a.add_argument("--noise", type=float, default=0); a.add_argument("--seeds", default="1"); a.add_argument("--stems", default="voice,choir,duduk"); a = a.parse_args()
    for s in a.seeds.split(","):
        for k in a.keep.split(","):
            for n in a.names or CAPTION:
                for st in a.stems.split(","):
                    src = D / (f"{n}.sketch.wav" if st == "sketch" else f"{n}.{st}.sketch.wav")
                    if src.exists(): perform(n, src, f"{n}.{st}.{'n' if a.task == 'cover-nofsq' else 'c'}{k}_s{s}", *CAPTION[n][:2], STEM[st], a.task, float(k), a.noise, int(s))
