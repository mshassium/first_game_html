# Assets — F!RST Reborn

## Inventory
| asset | category | style | budget | source | status |
|---|---|---|---|---|---|
| двор, 5 карт, рубашка, 7 предметов, 6 эффектов | картинки | «Древний двор» | 1,5 МБ | art/export.py | в игре |
| меню: врата, логотип, плита, рамка, значок | картинки | «Древний двор» | 0,4 МБ | art/export_menu.py | в игре |
| 18 эффектов, фон двора | звук | камень, бронза, вода, огонь | 0,7 МБ | art/sound/make.py | черновик, ждёт отзыва |
| мелодия двора, 64 с | музыка | струна и низкий гул | 0,9 МБ | art/sound/make.py | черновик, ждёт отзыва |

## Strategy by category
| category | source (pack / Blender / procedural / generation / user) | why | status |
|---|---|---|---|
| картинки | generation: FLUX.2 klein локально (../sculta) | выбор Rail, бесплатно | принято |
| эффекты | живопись + шейдер и частицы | живопись держит стиль | принято |
| звук и музыка | procedural: синтез numpy | бесплатно, без чужих прав | предложено |

## Conventions
Мир в пикселях эталона 1080×1890, x вправо, y вверх, центр стола в нуле. Картинки webp, нормали `_n`, свет трещин `_g`. Звук .m4a (AAC). Всё пересобирается скриптами из art/.

## Requests to the user
- none

## License registry
| asset / pack | source (URL) | license | author | path | attribution |
|---|---|---|---|---|---|
| картинки | FLUX.2 klein, локально | условия модели проверить перед выпуском | сгенерировано здесь | public/art | — |
| звук | свой синтез | своё | — | public/sound | — |
| правила | ../gdx/rules | своё | — | vendor/rules.mjs | — |
| шрифт Forum | https://www.npmjs.com/package/@fontsource/forum | OFL-1.1 | см. пакет | npm | в титры |
| three.js | https://github.com/mrdoob/three.js | MIT | three.js authors | npm | в титры |
