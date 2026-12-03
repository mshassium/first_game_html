#!/usr/bin/env python3
"""Достать текст из JSON агента в .md: субагентам запрещено писать .md напрямую.

    python3 tools/judge/unpack.py scores.json report report.md
    python3 tools/judge/unpack.py fix-notes.json notes fix-notes.md
"""
import json
import pathlib
import sys

src, field, dst = sys.argv[1:4]
text = json.loads(pathlib.Path(src).read_text()).get(field)
if not text:
    sys.exit(f"в {src} нет поля «{field}»")
pathlib.Path(dst).write_text(text.rstrip() + "\n")
print(f"{dst}: {len(text.splitlines())} строк")
