# Stack — research (2026-12-28)
Игра: карточная дуэль 2.5D, вид сверху, веб, телефон вертикально; живопись + много света и вспышек, текста почти нет.
## Findings
- Three.js 0.188.0 (2026-12-21), MIT: ~199 КБ gzip (core 107 + module 92, без tree-shaking). Настоящий 3D: наклон и переворот карты, normalMap, точечный свет по камню.
- PixiJS 8.24.0 (2026-12-18), MIT: 258 КБ gzip (полный min). Есть PerspectiveMesh (наклон карты); света по рельефу из коробки нет — писать шейдер.
- Phaser 4.3.0 (2026-12-10), MIT: 411 КБ gzip. Сцены, звук, частицы, свет с картами нормалей; Mesh удалён в 4.0, «Proper 3D support is planned» — наклон карты только своим шейдером.
- Правила и ИИ уже собираются в JS (`../gdx/rules`, js(IR), ~217 КБ без сжатия); фасад сейчас сетевой, для партии против ИИ нужна тонкая обёртка в reborn/.
- Vite 8.4.6, TypeScript 7.1.2; Playwright уже есть на машине (кадры без человека).
- UNVERIFIED: частота кадров на реальных телефонах — проверить на look-dev.
## What this changes
- Стиль держится на объёме карты и на свете от эффекта по камню: это родное для Three.js, в остальных дописывать.
- Цена Three.js: меню, звук и ввод собираем сами; меню — обычный HTML, экранов мало.
## Sources
- https://registry.npmjs.org (версии, даты), https://unpkg.com и https://cdn.jsdelivr.net (вес min-файлов), 2026-12-28
- https://raw.githubusercontent.com/phaserjs/phaser/HEAD/changelog/v4/4.0/CHANGELOG-v4.0.0.md
- https://github.com/pixijs/pixijs/releases
