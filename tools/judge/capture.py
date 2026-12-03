#!/usr/bin/env python3
"""Съёмка всей игры для судьи визуала.

    python3 tools/judge/capture.py OUT_DIR [--seeds 7,11] [--portrait-seed 23] [--skip-build]

Что делает:
1. Собирает десктопный jar (если не --skip-build).
2. Записывает сценарии одной и той же игры (сид фиксирован, шаг кадра ровно 1/60 с):
   - match_land_<сид>   — автопартия 1280×720 целиком, в match.mp4 (каждый кадр);
   - match_port_<сид>   — автопартия в портретном окне 450×800 (больше не влезает в экран);
   - screens/           — меню, правила, настройки, пауза, выбор жетонов, экран загрузки (PNG).
3. Раскладывает видео для глаз модели (она видит картинки, не видео):
   - overview_NN.jpg — обзор: 1 кадр в секунду (у второй и портретной партии — раз в 2 с), 20 на лист;
   - ev_NNN_<событие>.jpg — раскадровка ПЕРВОГО события своего вида (сторона; буква — только у
     розыгрыша; вид — у выбора). Вторая горизонтальная партия добавляет только новые виды, портрет —
     первые 8. От 0.1 с до события и до следующего (не дольше 3 с), 24 кадра: 15 к/с, у длинных реже;
   - key_NNN.jpg — полный кадр 1280×720 в середине каждого такого события (детали);
   - glitches.md + glitch_NNN.jpg — подозрительные места, найденные автоматически по stats.tsv:
     вспышки чаще 1.5/с, одиночные скачки кадра (телепорт/хлопок), замирание во время анимации,
     чёрные кадры. Каждый — тройка кадров «до / кадр / после». Одинаковые схлопываются (2 примера).
   - screens/sheet_N.jpg — экраны вне стола листами.
4. Пишет INDEX.md — что где лежит и сколько всего.

Числа и пороги — в константах ниже, судья их не меняет.
"""
from __future__ import annotations

import argparse
import json
import pathlib
import re
import shutil
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parents[2]
GDX = ROOT / "gdx"
JAR = GDX / "lwjgl3" / "build" / "libs" / "first-game-2.0.0.jar"
FPS = 60

TILE = (320, 180)          # плитка раскадровки и обзора
OVERVIEW_PER_SHEET = 20    # 5×4
STRIP_TILES = 36           # кадров в раскадровке события (6×6)
STRIP_MAX_S = 4.0          # раскадровка идёт до следующего события, но не дольше
ZOOM_S = 1.2               # крупный лист удара: первые секунды события по 10 к/с
STRIP_DENSE_S = 1.2        # первые секунды — 15 к/с (удар), дальше 5 к/с (след)
MAX_GLITCHES = 12          # бюджет внимания судьи: по 2 на вид подозрения × событие
FLASH_JUMP = 0.06          # скачок средней яркости за кадр, считающийся вспышкой
FLASH_RATE = 1.5           # вспышек в секунду — предел (ART-PIPELINE)
SPIKE_K = 6.0              # скачок разницы кадра во столько раз выше медианы анимации
FREEZE_FRAMES = 40         # столько кадров подряд без изменений, пока «идёт анимация»
BLACK_LUMA = 0.03


def run(cmd: list[str], cwd: pathlib.Path | None = None, log: pathlib.Path | None = None) -> None:
    out = open(log, "w") if log else subprocess.DEVNULL
    r = subprocess.run(cmd, cwd=cwd, stdout=out, stderr=subprocess.STDOUT)
    if r.returncode != 0:
        tail = log.read_text()[-2000:] if log else ""
        sys.exit(f"не удалось: {' '.join(cmd)}\n{tail}")


def java(out: pathlib.Path, props: dict[str, str]) -> None:
    out.mkdir(parents=True, exist_ok=True)
    args = ["java", "-XstartOnFirstThread"] + [f"-Dfirst.{k}={v}" for k, v in props.items()]
    run(args + ["-jar", str(JAR)], cwd=GDX / "assets", log=out / "run.log")


def font(size: int) -> ImageFont.ImageFont:
    for p in ["/System/Library/Fonts/Supplemental/Arial.ttf", "/Library/Fonts/Arial.ttf"]:
        if pathlib.Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


F_SMALL = font(15)


def short(event: str) -> str:
    """CardPlayed(side=AI, letter=T, handIndex=1) → CardPlayed AI T."""
    name = event.split("(")[0]
    side = re.search(r"side=(\w+)", event) or re.search(r"\bon=(\w+)", event)
    letter = re.search(r"letter=(\w)", event)
    kind = re.search(r"kind=(\w+)", event)
    parts = [name] + [m.group(1) for m in (side, letter, kind) if m]
    return " ".join(parts)


def strip_key(event: str) -> str:
    """Вид события для раскадровки: буква важна только у розыгрыша, у выбора — вид выбора."""
    name = event.split("(")[0]
    side = (re.search(r"side=(\w+)", event) or re.search(r"\bon=(\w+)", event))
    side = side.group(1) if side else ""
    letter = re.search(r"letter=(\w)", event)
    kind = re.search(r"kind=(\w+)", event)
    if name == "CardPlayed" and letter:
        return f"{name} {side} {letter.group(1)}"
    if name == "ChoiceRequired" and kind:
        return f"{name} {side} {kind.group(1)}"
    return f"{name} {side}".strip()


def extract(video: pathlib.Path, frames: list[int], size: tuple[int, int] | None) -> dict[int, Image.Image]:
    """Нужные кадры видео одним проходом ffmpeg (номер кадра видео = номер кадра игры)."""
    want = sorted(set(frames))
    if not want:
        return {}
    tmp = video.parent / "_x"
    shutil.rmtree(tmp, ignore_errors=True)
    tmp.mkdir()
    got: dict[int, Image.Image] = {}
    for i in range(0, len(want), 400):  # длинное выражение select ffmpeg не любит
        chunk = want[i:i + 400]
        expr = "+".join(f"eq(n\\,{f})" for f in chunk)
        vf = f"select='{expr}'" + (f",scale={size[0]}:{size[1]}" if size else "")
        run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(video), "-vf", vf, "-vsync", "0",
             "-q:v", "3", str(tmp / "%06d.jpg")])
        files = sorted(tmp.glob("*.jpg"))
        for f, path in zip(chunk, files):
            got[f] = Image.open(path).convert("RGB").copy()
            path.unlink()
    shutil.rmtree(tmp, ignore_errors=True)
    return got


def label(img: Image.Image, text: str) -> Image.Image:
    """Подпись — полосой ПОД кадром: на самом кадре она закрывала бы интерфейс игры."""
    out = Image.new("RGB", (img.width, img.height + 20), (0, 0, 0))
    out.paste(img, (0, 0))
    ImageDraw.Draw(out).text((4, img.height + 1), text, fill=(255, 255, 0), font=F_SMALL)
    return out


def sheet(tiles: list[Image.Image], cols: int, title: str) -> Image.Image:
    rows = (len(tiles) + cols - 1) // cols
    tw, th = tiles[0].size
    img = Image.new("RGB", (cols * tw + (cols + 1) * 4, rows * th + (rows + 1) * 4 + 28), (40, 40, 40))
    ImageDraw.Draw(img).text((6, 5), title, fill=(255, 255, 255), font=font(18))
    for i, t in enumerate(tiles):
        r, c = divmod(i, cols)
        img.paste(t, (4 + c * (tw + 4), 32 + r * (th + 4)))
    return img


def load_tsv(path: pathlib.Path) -> list[list[str]]:
    lines = path.read_text().strip().splitlines()[1:]
    return [ln.split("\t", 1) if path.name == "events.tsv" else ln.split("\t") for ln in lines]


def strip_key_at(events: list[tuple[int, str]], frame: int) -> str:
    cur = ""
    for f, e in events:
        if f > frame:
            break
        cur = strip_key(e)
    return cur


def event_at(events: list[tuple[int, str]], frame: int) -> str:
    cur = ""
    for f, e in events:
        if f > frame:
            break
        cur = short(e)
    return cur


def analyse_match(d: pathlib.Path, portrait: bool, seen: set[str], max_strips: int = 999, overview_step: int = FPS) -> dict:
    """seen — виды событий, уже раскадрованные в прошлых партиях: повторно их не режем."""
    video = d / "match.mp4"
    events = [(int(f), e) for f, e in load_tsv(d / "events.tsv")]
    st = np.array([[float(x) for x in row] for row in load_tsv(d / "stats.tsv")])
    total = len(st)
    tile = (180, 320) if portrait else TILE  # портрет снимается окном 450×800

    # --- обзор: 1 к/с
    ov_frames = list(range(0, total, overview_step))
    imgs = extract(video, ov_frames, tile)
    sheets = []
    for n, i in enumerate(range(0, len(ov_frames), OVERVIEW_PER_SHEET)):
        chunk = ov_frames[i:i + OVERVIEW_PER_SHEET]
        tiles = [label(imgs[f], f"{f / FPS:5.1f}s  {event_at(events, f)}") for f in chunk if f in imgs]
        name = f"overview_{n + 1:02d}.jpg"
        sheet(tiles, 10 if portrait else 5, f"{d.name}: обзор, кадр раз в {overview_step / FPS:.0f} с, {chunk[0] / FPS:.0f}–{chunk[-1] / FPS:.0f} с").save(d / name, quality=82)
        sheets.append(name)

    # --- раскадровки первых событий каждого вида
    strips = []
    plan: list[tuple[int, str, list[int], int]] = []
    for k, (f, e) in enumerate(events):
        key = strip_key(e)
        if key in seen or len(plan) >= max_strips:
            continue
        seen.add(key)
        nxt = events[k + 1][0] if k + 1 < len(events) else total
        end = min(nxt, f + int(STRIP_MAX_S * FPS), total - 1)
        start = max(0, f - 6)
        dense_end = min(end, start + int(STRIP_DENSE_S * FPS))
        fr = list(range(start, max(dense_end, start + 24), 4)) + list(range(max(dense_end, start + 24), end, 12))
        fr = fr[:STRIP_TILES]
        plan.append((len(plan) + 1, key, fr, (f + end) // 2))
    need = [x for _, _, fr, _ in plan for x in fr]
    imgs = extract(video, need, tile)
    # крупный лист удара: 12 кадров каждые 0.1 с от начала события, плитка вдвое крупнее —
    # на мелкой раскадровке не различить толчок стола, вздрагивание фигурок и предметов
    def peak(fr: list[int]) -> int:
        """Кадр с самым сильным движением внутри события — там удар."""
        a, b = fr[0], max(fr[-1], fr[0] + 1)
        return a + int(np.argmax(st[a:b, 3]))
    zoom_fr = {n: [x for x in range(max(0, peak(fr) - int(ZOOM_S * FPS / 2)), peak(fr) + int(ZOOM_S * FPS / 2), FPS // 10) if x < total][:12]
               for n, _, fr, _ in plan}
    big = (tile[0] * 2, tile[1] * 2)
    zimgs = extract(video, [x for v in zoom_fr.values() for x in v], big)
    keys = extract(video, [mid for *_, mid in plan], None)
    for n, key, fr, mid in plan:
        tiles = [label(imgs[f], f"{f / FPS:6.2f}s  f{f}") for f in fr if f in imgs]
        slug = re.sub(r"[^A-Za-z0-9]+", "_", key).strip("_")
        name = f"ev_{n:03d}_{slug}.jpg"
        sheet(tiles, 8 if portrait else 6, f"{d.name}: {key} — {fr[0] / FPS:.2f}–{fr[-1] / FPS:.2f} с, 15 к/с первые {STRIP_DENSE_S} с, дальше 5 к/с").save(d / name, quality=82)
        if mid in keys:
            label(keys[mid], f"{key}  {mid / FPS:.2f}s").save(d / f"key_{n:03d}.jpg", quality=88)
        zt = [label(zimgs[f], f"{f / FPS:6.2f}s  f{f}") for f in zoom_fr[n] if f in zimgs]
        if zt:
            sheet(zt, 4 if portrait else 3, f"{d.name}: {key} крупно — 10 к/с, {ZOOM_S} с вокруг самого сильного движения (удар, толчок стола, реакции фигурок и предметов)").save(d / f"zoom_{n:03d}.jpg", quality=84)
        strips.append({"file": name, "key": f"key_{n:03d}.jpg", "zoom": f"zoom_{n:03d}.jpg", "event": key, "from_s": round(fr[0] / FPS, 2)})

    # --- автоматический поиск подозрительных мест
    busy, luma, diff = st[:, 1], st[:, 2], st[:, 3]
    found: list[tuple[int, str]] = []
    jumps = np.flatnonzero(np.abs(np.diff(luma)) > FLASH_JUMP) + 1
    for s0 in range(0, total, FPS):
        n = int(((jumps >= s0) & (jumps < s0 + FPS)).sum()) / 2  # вспышка = вверх и вниз
        if n > FLASH_RATE:
            found.append((s0 + FPS // 2, f"вспышек {n:.1f} за секунду (предел {FLASH_RATE})"))
    moving = diff[(busy > 0) & (diff > 0)]
    med = float(np.median(moving)) if len(moving) else 0.0
    if med > 0:
        for f in np.flatnonzero(diff > SPIKE_K * med):
            if 0 < f < total - 1 and diff[f - 1] < SPIKE_K * med / 2 and diff[f + 1] < SPIKE_K * med / 2:
                found.append((int(f), f"одиночный скачок кадра: разница {diff[f]:.3f} при медиане анимации {med:.4f} (телепорт/хлопок?)"))
    run_len = 0
    for f in range(total):
        run_len = run_len + 1 if (busy[f] > 0 and diff[f] == 0) else 0
        if run_len == FREEZE_FRAMES:
            found.append((f, f"анимация идёт, а картинка стоит {FREEZE_FRAMES}+ кадров (замирание)"))
    for f in np.flatnonzero(luma < BLACK_LUMA):
        found.append((int(f), "почти чёрный кадр"))
    idle = diff[busy == 0]
    idle_static = float((idle == 0).mean()) if len(idle) else 0.0
    # одинаковые подозрения на одном виде события — не больше двух примеров
    kinds: dict[tuple[str, str], int] = {}
    total_found = len(found)
    kept = []
    for f, why in sorted(found):
        k = (why.split(":")[0], strip_key_at(events, f))
        kinds[k] = kinds.get(k, 0) + 1
        if kinds[k] <= 2:
            kept.append((f, why))
    found = kept[:MAX_GLITCHES]
    trip = extract(video, [x for f, _ in found for x in (f - 1, f, f + 1) if 0 <= x < total], None)
    lines = [f"# Подозрительные места: {d.name}\n", f"Найдено {total_found}, показано {len(found)} (по 2 примера на вид × событие). "
             f"Сколько раз сработал каждый вид: " + ", ".join(f"{a} @ {b} ×{n}" for (a, b), n in kinds.items()) + ".\n",
             f"Медиана разницы кадров в анимации: {med:.4f}. "
             f"Доля полностью неподвижных кадров в покое: {idle_static:.0%} (мир «не дышит», если близко к 100 %).\n"]
    for n, (f, why) in enumerate(found, 1):
        trio = [trip[x] for x in (f - 1, f, f + 1) if x in trip]
        if trio:
            tiles = [label(t.resize((640, 360)), f"f{f - 1 + i}") for i, t in enumerate(trio)]
            sheet(tiles, 3, f"{d.name}: {why}").save(d / f"glitch_{n:03d}.jpg", quality=86)
        lines.append(f"- `glitch_{n:03d}.jpg` — {f / FPS:.2f} с (кадр {f}), событие «{event_at(events, f)}»: {why}")
    if not found:
        lines.append("Автоматика ничего не нашла. Это не значит, что гличей нет — смотри раскадровки.")
    (d / "glitches.md").write_text("\n".join(lines) + "\n")

    # события с секундами — для чтения глазами
    (d / "timeline.md").write_text("\n".join(f"- {f / FPS:7.2f} с (кадр {f}): {e}" for f, e in events) + "\n")
    return {"dir": d.name, "seconds": round(total / FPS, 1), "events": len(events), "overview": sheets,
            "strips": strips, "glitches": len(found), "idle_static": round(idle_static, 3)}


SCREENS = [
    ("menu", {"frames": "30,240,600"}),
    ("rules", {"overlay": "rules", "frames": "60,240"}),
    ("settings", {"overlay": "settings", "frames": "60,240"}),
    ("loading", {"boot": "loading", "frames": "20,50,80"}),
    ("pause", {"boot": "game", "overlay": "pause", "frames": "400"}),
    ("choice_steal", {"boot": "game", "autoplay": "true", "overlay": "steal", "frames": "1800"}),
    ("choice_recover", {"boot": "game", "autoplay": "true", "overlay": "recover", "frames": "1800"}),
]


def screens(out: pathlib.Path, seed: int) -> list[str]:
    done = []
    for name, props in SCREENS:
        d = out / "screens" / name
        base = {"profile": "judge", "size": "1280x720", "seed": str(seed), "fixedstep": "1", "shots": str(d)}
        try:
            java(d, base | props)
        except SystemExit as e:
            print(f"экран {name} не снят: {e}")
            continue
        for p in sorted(d.glob("*.png")):
            dst = out / "screens" / f"{name}_{p.stem}.jpg"
            Image.open(p).convert("RGB").resize((1280, 720)).save(dst, quality=88)
            done.append(dst.name)
        shutil.rmtree(d, ignore_errors=True)
    # все экраны — на два листа: судье хватает 640×360 на экран, крупно — по файлу
    files = [out / "screens" / x for x in done]
    for n, i in enumerate(range(0, len(files), 8), 1):
        tiles = [label(Image.open(f).resize((640, 360)), f.stem) for f in files[i:i + 8]]
        sheet(tiles, 4, "Экраны вне стола").save(out / "screens" / f"sheet_{n}.jpg", quality=85)
    return done


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("out")
    ap.add_argument("--seeds", default="7,11", help="сиды горизонтальных автопартий")
    ap.add_argument("--portrait-seed", type=int, default=23, help="сид портретной автопартии; 0 — не снимать")
    ap.add_argument("--skip-build", action="store_true")
    a = ap.parse_args()
    out = pathlib.Path(a.out).resolve()
    out.mkdir(parents=True, exist_ok=True)
    if not a.skip_build:
        print("сборка jar…")
        run([str(GDX / "gradlew"), "-q", "lwjgl3:jar"], cwd=GDX, log=out / "build.log")

    summary = {"matches": [], "screens": []}
    seen_land: set[str] = set()
    jobs = [(f"match_land_{s}", int(s), "1280x720", False) for s in a.seeds.split(",") if s]
    if a.portrait_seed:
        # 720×1280 не влезает в экран ноутбука: система ужимает окно до почти квадрата
        jobs.append((f"match_port_{a.portrait_seed}", a.portrait_seed, "450x800", True))
    for name, seed, size, portrait in jobs:
        d = out / name
        print(f"запись {name}…")
        java(d, {"boot": "game", "autoplay": "true", "fixedstep": "1", "seed": str(seed), "profile": "judge",
                 "size": size, "shots": str(d), "frames": "auto:240"})
        print(f"разбор {name}…")
        # портрет — проверка раскладки: обзор целиком и раскадровки первых 8 видов событий
        first = not summary["matches"]
        summary["matches"].append(analyse_match(d, portrait, set() if portrait else seen_land, 8 if portrait else 999,
                                                FPS if first else 2 * FPS))
    print("экраны…")
    summary["screens"] = screens(out, int(a.seeds.split(",")[0]))
    (out / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=1))

    idx = ["# Съёмка для судьи\n", "Все кадры сняты с фиксированным шагом 1/60 с и фиксированным сидом: "
           "повторная съёмка той же сборки даёт ту же партию.\n"]
    for m in summary["matches"]:
        idx.append(f"## {m['dir']} — {m['seconds']} с, событий {m['events']}, подозрений {m['glitches']}\n")
        idx.append(f"- `match.mp4` — полное видео (для людей; модель его не видит)")
        idx.append(f"- `timeline.md` — все события с секундами; `glitches.md` — автоматические подозрения")
        idx.append(f"- обзор: " + ", ".join(f"`{x}`" for x in m["overview"]))
        for s in m["strips"]:
            idx.append(f"- `{s['file']}` + `{s['key']}` + `{s.get('zoom', '')}` — {s['event']} (с {s['from_s']} с)")
        idx.append("")
    idx.append("## Экраны\n")
    idx.append("Сначала `screens/sheet_*.jpg` (все экраны листами), крупно — отдельные файлы:")
    idx += [f"- `screens/{x}`" for x in summary["screens"]]
    (out / "INDEX.md").write_text("\n".join(idx) + "\n")
    print(f"готово: {out}/INDEX.md")


if __name__ == "__main__":
    main()
