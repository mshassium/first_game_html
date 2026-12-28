# Environment — research (2026-12-28)
## Findings
- Node 24.19.0, Vite 8.4.6, Three.js 0.188, Vitest 5, ESLint 10, Playwright 1.66.1 (chromium-1260) — стоят локально в reborn/.
- TypeScript 6.0.3, а не 7.1.2: с 6-й работает typescript-eslint 8.77 (совместимость с 7 UNVERIFIED).
- Playwright headless по умолчанию рисует WebGL процессором (SwiftShader). С `--use-angle=metal --enable-gpu` — видеокарта: проверено запуском.
- Playwright MCP не ставим: кадры снимает `tools/film.mjs`, живой браузер даёт Claude in Chrome. Общие настройки Claude не трогаем.
- git-lfs и Blender не нужны: 1,5 МБ webp, сцена из плоскостей.
- ffmpeg в системе сломан (нет libx265), чинить только с согласия Rail; пока хватает листов кадров.
## What this changes
- Съёмка эффектов идёт с управляемым временем (`?film`), кадры ровные при любой нагрузке.
## Sources
- https://registry.npmjs.org; запуск на этой машине 2026-12-28
