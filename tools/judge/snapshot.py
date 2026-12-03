#!/usr/bin/env python3
"""Снимки рабочего дерева для отката правок исправителя — без коммитов в ветку.

    python3 tools/judge/snapshot.py save <run> <round>     # → печатает хеш снимка
    python3 tools/judge/snapshot.py restore <run> <round>  # вернуть дерево к снимку

Снимок — объект-коммит git, собранный через временный индекс: ветка, настоящий индекс
и история не меняются. Хранится в refs/judge/<run>/r<round> (локально, не пушится).
Охват — только то, что может трогать исправитель (PATHS). Игнорируемые файлы (сборка)
не входят и не трогаются. При откате файлы, которых не было в снимке, удаляются —
но только внутри PATHS и только неигнорируемые.
"""
import os
import pathlib
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]
PATHS = ["gdx/core", "gdx/assets", "gdx/assets_src", "gdx/lwjgl3", "gdx/teavm", "gdx/tools", "tools/artlab", "tools/artgen"]


def git(*args: str, env: dict | None = None) -> str:
    return subprocess.run(["git", *args], cwd=ROOT, check=True, capture_output=True, text=True,
                          env={**os.environ, **(env or {})}).stdout.strip()


def existing() -> list[str]:
    return [p for p in PATHS if (ROOT / p).exists()]


def save(run: str, rnd: str) -> None:
    with tempfile.TemporaryDirectory() as tmp:
        env = {"GIT_INDEX_FILE": str(pathlib.Path(tmp) / "index")}
        git("read-tree", "HEAD", env=env)
        git("add", "-A", "--", *existing(), env=env)
        tree = git("write-tree", env=env)
    commit = git("commit-tree", tree, "-p", "HEAD", "-m", f"judge snapshot {run} r{rnd}")
    git("update-ref", f"refs/judge/{run}/r{rnd}", commit)
    print(commit)


def restore(run: str, rnd: str) -> None:
    ref = f"refs/judge/{run}/r{rnd}"
    paths = existing()
    in_snap = set(git("ls-tree", "-r", "--name-only", ref, "--", *paths).splitlines())
    now = set(git("ls-files", "-co", "--exclude-standard", "--", *paths).splitlines())
    git("restore", f"--source={ref}", "--worktree", "--", *paths)
    removed = sorted(now - in_snap)
    for f in removed:
        (ROOT / f).unlink(missing_ok=True)
    print(f"восстановлено из {ref}; удалено новых файлов: {len(removed)}")
    for f in removed:
        print("  -", f)


if __name__ == "__main__":
    if len(sys.argv) != 4 or sys.argv[1] not in ("save", "restore"):
        sys.exit(__doc__)
    {"save": save, "restore": restore}[sys.argv[1]](sys.argv[2], sys.argv[3])
