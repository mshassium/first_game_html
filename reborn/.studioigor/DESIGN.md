# Design — F!RST Reborn

A living document. Changes after playtests — with a line in "Changelog".

## Mechanics
<!-- Statuses: idea → spec → gym → playtest → locked, or cut. tier: mvp — needed
for the vertical slice; full — later. Before a mechanic — research research/mech-<id>.md. -->
| id | mechanic | tier | pillar | status | scene | notes |
|---|---|---|---|---|---|---|
| M01 | Рука, розыгрыш карты и выход существа | mvp | Буква — это характер | idea | — | 30-секундный цикл |
| M02 | S: кража из ряда соперника | mvp | Буква — это характер | idea | — | баланс: 33% всех розыгрышей |
| M03 | F: скрытый запрет и блеф | mvp | Честный блеф | idea | — | ИИ не должен знать букву |
| M04 | T: ловушка и сброс | mvp | Понятно без слов | idea | — | |
| M05 | I и R: добор и возврат | mvp | Одна карта — два смысла | idea | — | |
| M06 | Победа: пять разных или пять одинаковых | mvp | Одна карта — два смысла | idea | — | |
| M07 | Соперник-ИИ: 3 уровня, честная информация | mvp | Честный блеф | idea | — | обёртка над ../gdx/rules |
| M09 | Соперник выдаёт себя (и блефует) | mvp | Честный блеф | idea | — | не должен превращаться в точную подсказку |
| M10 | Одинаковые срастаются | mvp | Понятно без слов | idea | — | условие Rail: точное количество карт понятно всегда |
| M11 | Команда зовёт пятого | mvp | Буква — это характер | idea | — | |
| M08 | Игра по сети | full | Честный блеф | idea | — | готовый ../server |

## Game designer ideas
<!-- references/gamedesigner.md. Statuses: proposed → approved → M## | rejected (why) | deferred.
Do not propose rejected ideas again. Do not implement unapproved ones. -->
| id | idea | why it's fun | cost S/M/L | point (phase) | status |
|---|---|---|---|---|---|
| G1 | Соперник выдаёт себя: косится, когда поднимаешь букву; иногда блефует | читаешь соперника, а не только стол | M | 1 | approved → M09 |
| G2 | Одинаковые срастаются в одно крупное существо | второй путь к победе виден сразу | M | 1 | approved → M10 |
| G3 | Команда зовёт пятого: за карту до победы меняются свет и музыка | пик напряжения | M | 1 | approved → M11 |
| G4 | Новичка нельзя украсть один ход | ослабляет S | S | 1 | rejected (Rail не выбрал) |

## Content
<!-- phase 8 (references/production.md): one line per unit. Statuses: sketch → blockout → art → final. -->
| id | new | signature moment | difficulty 1–10 | axes of difference from the neighbor | story beat | status |
|---|---|---|---|---|---|---|

## Progression and meta
- три уровня ИИ; накоплений нет

## Baseline (симуляция движка, 4000 партий, NORMAL–NORMAL, 2026-12-28)
- ходов: медиана 18, p10–p90 11–28; первый ход выигрывает 51,2%
- победы: набор 75,8%, пять одинаковых 24,2%; проигравший был в карте от победы в 68,8% партий
- розыгрыши: S 32,8, R 22,9, F 17,8, I 13,3, T 13,3%
- запретов F 3,31 за партию, сработало 0,02: NormalAi и HardAi читают `traps.forbidOn(me)`

## Economy
<!-- resource: sources → sinks, rate (a guess is fine) -->
- 

## Difficulty
- philosophy: 
- axes: 

## Mechanic specs
<!-- ### M01 — Name
what · why (pillar) · controls · rules · parameters (in data files) ·
acceptance criteria · "feel" (targets) · research: research/mech-M01.md -->

## Changelog
| date | what | why |
|---|---|---|
