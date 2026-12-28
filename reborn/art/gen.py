"""Генерация кадров через локальный стек ../sculta (AssetFurnace, FLUX.2 klein).
Запуск: source <sculta>/stack/env.sh; python gen.py <папка со scenes.json> [--only id,id] [--seed N] [--steps N]
В scenes.json: {id: {prompt, w?, h?, ref?}}. Уже готовые кадры пропускаются."""
import argparse, json, pathlib, subprocess, sys, time
AF = pathlib.Path(__file__).resolve().parents[4] / "personal/sculta/stack/assetfurnace"
sys.path[:0] = [str(AF), str(AF / "viewer")]
import image_api as api  # noqa: E402

a = argparse.ArgumentParser(); a.add_argument("dir"); a.add_argument("--only"); a.add_argument("--seed", type=int, default=7); a.add_argument("--steps", type=int, default=8)
a = a.parse_args(); d = pathlib.Path(a.dir).resolve(); out = d / "out"; out.mkdir(exist_ok=True)
scenes = json.loads((d / "scenes.json").read_text()); only = set(a.only.split(",")) if a.only else None
api.check_ready(api.FLUX); weights = api.resolve_weights(api.FLUX)
for k, s in scenes.items():
    f = out / f"{k}_s{a.seed}.png"
    if (only and k not in only) or f.exists(): continue
    st = api.clean_settings({"width": s.get("w", 832), "height": s.get("h", 1472), "steps": a.steps, "seed": a.seed}, api.FLUX)
    t = time.time(); r = subprocess.run(api.build_command(s["prompt"], st, f, weights, reference=(d / s["ref"]) if s.get("ref") else None, engine=api.FLUX), capture_output=True, text=True)
    print(k, "ok" if f.exists() else "FAIL " + (r.stderr or r.stdout)[-400:], f"{time.time()-t:.0f} c", flush=True)
