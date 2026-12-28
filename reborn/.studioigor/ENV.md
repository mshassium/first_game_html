# Environment — F!RST Reborn

<!-- Phase 4 (references/environment.md). Commands verified by a real run.
VERIFIED is switched only by `studio.py verify`. CAPTURE writes images to
.studioigor/captures/. -->
VERIFIED: yes

## Installed
| tool | version | why |
|---|---|---|
| node | 24.19.0 | сборка |
| three | 0.188.0 | картинка |
| vite / typescript | 8.4.6 / 6.0.3 | сборка и типы |
| vitest / eslint / prettier | 5 / 10 / 3 | правила, порядок в коде |
| playwright | 1.66.1 | кадры без человека |

## Agent integrations
Claude in Chrome — живой браузер; Playwright MCP не ставили: кадры снимает tools/film.mjs

## Commands
RUN: npx vite --host 127.0.0.1 --port 5190 --strictPort --open
TEST: npm test
BUILD: npm run build
CAPTURE: npx vite build && node tools/film.mjs S I R F T win
EDITOR: код в src/, отдельного редактора нет

## Pitfalls
- headless без `--use-angle=metal --enable-gpu` рисует процессором: в 30 раз медленнее
- картинки игры собирает `art/export.py` (окружение ../sculta/stack/env.sh)
