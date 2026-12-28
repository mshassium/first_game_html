# Technology — F!RST Reborn

ENGINE: web
ENGINE VERSION: three 0.188.0, vite 8.4.6
DIMENSION: 3D
LANGUAGE: TypeScript
PLATFORMS: веб; телефон вертикально главный, компьютер поддержан

## Decision
- context: карточная дуэль 2.5D, вид сверху; стиль держится на объёме карты и свете эффекта по камню
- options: Three.js — настоящий 3D, ~200 КБ gzip / меню и звук собираем сами; PixiJS — 2D и PerspectiveMesh, 258 КБ / свет имитировать; Phaser 4 — готовый набор, 411 КБ / объёмных карт нет
- choice and why: Three.js — наклон, переворот и свет по рельефу родные (выбор Rail)
- consequences: ассеты — плоские картины и карты нормалей на простых плоскостях, Blender не нужен; меню — HTML

## Budgets
60 к/с на среднем телефоне в худший момент; до 60 вызовов отрисовки; первая загрузка до 6 МБ; старт до 3 с на 4G

## Project structure
- `src/core/` правила и ИИ (обёртка над gdx/rules), без Three.js
- `src/view/` стол, карты, эффекты; `src/data/` тайминги и цвета
- `public/art/` готовые картинки (собирает `art/export.py`); `art/` исходная генерация
