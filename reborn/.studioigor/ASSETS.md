# Assets — F!RST Reborn

## Inventory
| asset | category | style | budget | source | status |
|---|---|---|---|---|---|
| двор, 5 карт, рубашка, 7 предметов, 6 эффектов | картинки | «Древний двор» | 1,5 МБ | art/export.py | в игре |
| меню: врата, логотип, плита, рамка, значок | картинки | «Древний двор» | 0,4 МБ | art/export_menu.py | в игре |
| 25 эффектов и нот букв, фон двора | звук | удары, лёд, огонь, хор, гонг | 3 МБ | art/sound/sfx.py | черновик, ждёт отзыва |

## Strategy by category
| category | source (pack / Blender / procedural / generation / user) | why | status |
|---|---|---|---|
| картинки | generation: FLUX.2 klein локально (../sculta) | выбор Rail, бесплатно | принято |
| эффекты | живопись + шейдер и частицы | живопись держит стиль | принято |
| звук и музыка | партитура своя (art/sound/score/compose.py); оркестр — записи CC0; голоса — ACE-Step 1.5 локально | бесплатно | решено, ждёт отзыва на слух |

## Conventions
Мир в пикселях эталона 1080×1890, x вправо, y вверх, центр стола в нуле. Картинки webp, нормали `_n`, свет трещин `_g`. Звук .m4a (AAC). Всё пересобирается скриптами из art/.

## Requests to the user
- none

## License registry
| asset / pack | source (URL) | license | author | path | attribution |
|---|---|---|---|---|---|
| картинки | FLUX.2 klein 4B, локально (huggingface.co/black-forest-labs/FLUX.2-klein-4B) | Apache 2.0 | сгенерировано здесь | public/art | — |
| звук | свой синтез | своё | — | public/sound | — |
| правила | ../gdx/rules | своё | — | vendor/rules.mjs | — |
| музыка: четыре темы | своя партитура; голоса и общий слой — ACE-Step 1.5 + acestep.cpp (локально) | модель и программа MIT | public/sound/{main,court,sands,edge}.m4a | art/sound/score | в титры |
| оркестр и этника | github.com/sgossner/VSCO-2-CE, github.com/sgossner/VCSL (Versilian Studios) | CC0 | ~/.cache/orchestra, 0,8 ГБ | orchestra.py | по желанию |
| записи карт, дерева, металла | opengameart.org: 54 casino sounds и 50 RPG sounds (Kenney), 100 CC0 SFX (rubberduck) | CC0 | art/sound/src | sfx.py | по желанию |
| шрифт Forum | https://www.npmjs.com/package/@fontsource/forum | OFL-1.1 | см. пакет | npm | в титры |
| three.js | https://github.com/mrdoob/three.js | MIT | three.js authors | npm | в титры |
