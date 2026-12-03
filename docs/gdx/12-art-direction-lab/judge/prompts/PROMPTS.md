# Промпты исправителя визуала (цикл судья → исправитель)

Генерация: `python3 tools/artlab/concept.py docs/gdx/12-art-direction-lab/judge/prompts/PROMPTS.md --only <ID> --aspect 9:16 --model google/gemini-nano-banana-2.1 --ref-max 1536`.
Стоимость каждого запроса — поле `cost` в `out/runs.jsonl`.

## Круг 1 (2026-12-02-2102)

### P1 — Портретный стол клуба
```prompt
refs: assets_src/bg/bg_table_landscape.jpg
Repaint this exact cozy board-game club scene as a VERTICAL 9:16 portrait image, same painterly style, same warm lighting, same camera height looking down at the table at a steep angle (almost top-down), same objects. Composition from top to bottom:
1) Top 13%: the softly blurred club background exactly like the reference: wooden shelves with colourful foil booster packs, two black pendant lamps with warm light, blurred people at tables. Not sharp.
2) Then the far edge of the warm honey-coloured wooden table. On the far wood strip, at the LEFT: the wizard miniature figurine (bearded man, round glasses, purple pointed hat with a gold band, purple hoodie, holding a staff with a glowing blue crystal, standing on a round cobblestone base with a blue rim). At the RIGHT of the far strip: a face-down deck of cards (navy card backs with a light compass-rose emblem). The middle of the far strip is empty wood.
3) Then the dark navy-black playmat with a thin pale-blue ornamental border and small diamond marks in the middle of each edge, exactly like the reference mat but rotated so it is a WIDE HORIZONTAL rectangle spanning almost the full image width (about 4% wood margin on each side), about twice as wide as it is tall. The mat is completely empty: no cards, no slots, no markings inside.
4) Below the mat, the near wood strip: at the LEFT the girl miniature figurine (curly brown hair in a ponytail, headphones, purple hoodie, jeans, sneakers, a wisp of magic in her hand, round mossy base with a green rim). At the RIGHT: a second face-down deck of the same navy compass-rose cards, and next to it the paper cup of coffee seen from above.
5) Bottom 40% of the image: mostly clear empty warm wooden table surface (this is where the player's hand of cards will be laid by the game), with only small props cut by the bottom and side edges: the corner of the wooden dice tray with polyhedral dice at bottom-left, the bowl of pretzels at bottom-right, the open spiral notepad with a pen at the very bottom centre, half cut off by the image edge.
No text, no letters, no numbers, no logos anywhere. No cards on the mat. No dragon. Keep every object the same design and colours as in the reference.
```

## Круг 1 прогона 2026-12-03-1126 — чистые подложки под вырезку (§7)

Правка картины по образцу: «та же картина без предметов». Подложка нужна только
там, где стояли предметы; в игру идёт исходная картина, а залатанные места берутся
из подложки по мягкой маске. Сами предметы вырезаются из исходной картины.

### C1 — Альбомный стол без фигурок и мелких предметов
```prompt
refs: assets_src/bg/bg_table_landscape.jpg
Return this exact same painting, pixel-aligned, same size, same framing, same painterly style and warm light, with ONLY these objects removed and the area behind them repainted as the continuous warm honey-coloured wooden table with the same wood grain:
1) the wizard miniature figurine on its round blue-rimmed base (upper left) - remove it completely, including its base and shadow;
2) the girl miniature figurine on its round green-rimmed base (left middle) - remove it completely, including its base, its green magic wisp and shadow;
3) the six polyhedral dice inside the wooden dice tray (bottom left) - remove only the dice, keep the empty tray with its plain purple felt;
4) the blue bowl of pretzels and crackers (bottom right) - remove the whole bowl, show wood;
5) the paper cup of coffee (bottom right) - remove it, show wood;
6) the spiral notepad and the pen lying on it (bottom centre) - remove both, show wood.
Everything else stays exactly as it is: the dark playmat, the wooden card tray, the two navy card decks, the purple and green deck boxes, the card binder, the club background with shelves, lamps and people. No new objects. No text, no letters, no numbers.
```

### C2 — Портретный стол без фигурок и мелких предметов
```prompt
refs: assets_src/bg/bg_club_portrait.jpg
Return this exact same painting, pixel-aligned, same size, same framing, same painterly style and warm light, with ONLY these objects removed and the area behind them repainted as the continuous warm honey-coloured wooden table with the same wood grain:
1) the wizard miniature figurine on its round blue-rimmed base (upper left, above the mat) - remove it completely, including its base and shadow;
2) the girl miniature figurine on its round green-rimmed base (left, below the mat) - remove it completely, including its base, the green magic wisp and shadow;
3) the polyhedral dice inside the wooden dice tray (bottom left) - remove only the dice, keep the empty tray with its plain purple felt;
4) the blue bowl of pretzels and crackers (bottom right) - remove the whole bowl, show wood;
5) the paper cup of coffee (right, below the lower deck) - remove it, show wood;
6) the spiral notepad and the pen (bottom centre) - remove both, show wood.
Everything else stays exactly as it is: the dark playmat, the two navy card decks, the club background with shelves, lamps and people. No new objects. No text, no letters, no numbers.
```
