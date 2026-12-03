# E11 — прототип по правилам ART-PIPELINE (без fal.ai)

Решения судьи (02.12.2026): мир клуба остаётся, из ART-PIPELINE берём процесс; фигурки получают
позы на события («одно событие — одна поза»); бюджет до $5. Модель — `google/gemini-nano-banana-2.1`
через OpenRouter (`tools/artlab/concept.py`).

Правила, перенесённые из ART-PIPELINE:
- **Один эталон на персонажа.** Всё остальное рисуется только с него (refs: мастер).
- **Приметы** вписаны в начало каждого промпта персонажа.
- **Текста в картинках нет.** Буквы карт, надписи меню и баннера набираются шрифтом.
- **NO coloured rim light, no effects.** Свечение и эффекты добавляет движок.
- **Цвета движка не в костюмах.** Словарь подсветок (зелёный, голубой, жёлтый, красный) принадлежит движку,
  поэтому подставки фигурок нейтральные (дерево и латунь), без цветных ободков и магического свечения.
- **Каждая картина сцены — правка предыдущей.** Раскладка стола и меню не меняется.
- **Эффекты рисует та же модель**: белые мазки на чёрном → яркость в прозрачность.

Приметы:
- PROF (соперник, ИИ): коренастый мужчина около 40 лет, густая каштановая борода, круглые очки,
  высокая фиолетовая остроконечная шляпа с тёмной лентой, фиолетовое худи со шнурками, синие джинсы,
  коричневые ботинки; деревянный посох с прозрачным кристаллом в ЕГО ЛЕВОЙ руке.
- LISA (игрок): девушка около 21 года, взрослые пропорции; каштаново-рыжие волосы в высоком растрёпанном
  пучке с выбившимися прядями; зелёные накладные наушники на шее или голове; фиолетовое худи нараспашку
  поверх тёмной футболки; рваные синие джинсы; белые высокие кеды.

## Партия A — эталоны, сцены, материалы

### M_PROF — эталон соперника
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/refs/mage_crop.png, docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE2_gemini-nano-banana-2.1_1.png
The same painted miniature figurine as in the first reference image, redrawn large and clean as a standalone character sheet master: a stocky bearded man of about 40, thick brown beard, round glasses, tall purple pointed wizard hat with a dark band, purple hoodie with drawstrings, blue jeans, brown boots, a wooden staff with a CLEAR UNLIT quartz crystal on top held in HIS LEFT hand. Same face, same proportions, same colours, same friendly smile.
POSE: relaxed ready stance, both boots planted on the base, free right hand loosely open at waist height, staff upright.
He stands on a round miniature base: dark stained wood with a thin brass rim, a few flat grey stones on top. The base is neutral — NO blue, NO green, no coloured ring.
STYLE: whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the second reference image: clean thin dark painted outline, soft volume, warm key light from front-top. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, ONE character only.
```

### M_LISA — эталон игрока
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/refs/girl_crop.png, docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE2_gemini-nano-banana-2.1_1.png
The same painted miniature figurine as in the first reference image, redrawn large and clean as a standalone character sheet master: a young woman of about 21 with adult proportions, auburn hair in a high messy bun with loose strands, green over-ear headphones on her head, an open purple hoodie over a dark t-shirt, ripped blue jeans, white high-top sneakers. Same face, same proportions, same colours, same cheerful look.
POSE: relaxed ready stance, both sneakers planted on the base, hands loosely at her sides slightly away from the body, weight on one leg.
She stands on a round miniature base: dark stained wood with a thin brass rim, a few flat grey stones on top. The base is neutral — NO green, NO blue, no coloured ring, no moss.
STYLE: whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the second reference image: clean thin dark painted outline, soft volume, warm key light from front-top. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, ONE character only.
```

### PLATE3 — стол без фигурок (правка PLATE2)
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE2_gemini-nano-banana-2.1_1.png
Edit this exact image. Remove the two miniature figurines together with their round bases completely: the bearded wizard above the play mat and the girl below the play mat. Where they stood, continue the wooden table surface naturally with the same wood grain, the same warm lighting and soft shadows, as if nothing ever stood there.
Everything else stays EXACTLY identical, pixel for pixel where possible: same camera, same composition, same play mat size and position, same card decks, wooden trays, dice box, coffee cup, snack bowl, shelves, card packs, lamps and people in the background. No new objects. No text, no letters, no logos.
```

### MENU3 — меню без фигурок (правка MENU2)
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/MENU2_gemini-nano-banana-2.1_1.png
Edit this exact image. Remove the two miniature figurines together with their round bases completely (the bearded wizard and the girl at the left side). Where they stood, continue the wooden table surface naturally with the same wood grain and the same warm lighting. Keep the little green dragon.
Everything else stays EXACTLY identical: same camera, same open notebook, pencil, decks, cards, tray, dice box, coffee cup, snack bowl, shelves, lamps and people in the background. No new objects. No text, no letters, no logos.
```

### C_F0 — карта F без буквы
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/C_F_gemini-nano-banana-2.1_1.png
Edit this exact image. Remove the big letter in the middle of the card completely: the centre of the card becomes plain empty cream paper with the same subtle paper texture. Keep EVERYTHING else exactly identical: the card shape, the frame, the corner ornaments, the gem at the top, the small emblem at the bottom, the flat bright green background around the card. No text, no letters anywhere.
```

### C_I0 — карта I без буквы
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/C_I_gemini-nano-banana-2.1_1.png
Edit this exact image. Remove the big letter in the middle of the card completely: the centre of the card becomes plain empty cream paper with the same subtle paper texture. Keep EVERYTHING else exactly identical: the card shape, the frame, the corner ornaments, the gem at the top, the small emblem at the bottom, the flat magenta background around the card. No text, no letters anywhere.
```

### C_R0 — карта R без буквы
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/C_R_gemini-nano-banana-2.1_1.png
Edit this exact image. Remove the big letter in the middle of the card completely: the centre of the card becomes plain empty cream paper with the same subtle paper texture. Keep EVERYTHING else exactly identical: the card shape, the frame, the corner ornaments, the gem at the top, the small emblem at the bottom, the flat bright green background around the card. No text, no letters anywhere.
```

### C_S0 — карта S без буквы
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/C_S_gemini-nano-banana-2.1_1.png
Edit this exact image. Remove the big letter in the middle of the card completely: the centre of the card becomes plain empty cream paper with the same subtle paper texture. Keep EVERYTHING else exactly identical: the card shape, the frame, the corner ornaments, the gem at the top, the small emblem at the bottom, the flat bright green background around the card. No text, no letters anywhere.
```

### C_T0 — карта T без буквы
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/C_T_gemini-nano-banana-2.1_1.png
Edit this exact image. Remove the big letter in the middle of the card completely: the centre of the card becomes plain empty cream paper with the same subtle paper texture. Keep EVERYTHING else exactly identical: the card shape, the frame, the corner ornaments, the gem at the top, the small emblem at the bottom, the flat bright green background around the card. No text, no letters anywhere.
```

### FX — лист эффектов (белым по чёрному)
```prompt
A sheet of six separate hand-painted 2D game effect sprites on a pure flat black background, arranged in a 3 by 2 grid with wide empty black gaps between them so that none of them touch:
1) a comic impact star burst with eight sharp uneven rays and a solid bright core;
2) a long horizontal dry-brush smear stroke, thick at the left and breaking into bristle streaks at the right;
3) a cluster of small sharp shards and wood splinters flying outward from a centre;
4) a soft round dust puff cloud with a few curls;
5) a thin round shockwave ring with a painted brush texture;
6) five small four-pointed sparkle stars of different sizes.
Painterly brush texture, MONOCHROME white and light grey only, no colour at all, no text, no frame, no labels.
```

### TEX — живописное зерно для интерфейса
```prompt
A seamless tileable square texture of subtle painterly brush grain on mid grey (about 50% grey): soft overlapping short brush strokes and faint canvas tooth, uniform density everywhere, low contrast, no objects, no shapes, no vignette, no text. Flat even lighting.
```

## Партия B — позы с эталона (только refs: мастер)

### PROF_CAST — поза
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/out/M_PROF_gemini-nano-banana-2.1_1.png
The same character as in the reference image, drawn in a new pose: a stocky bearded man of about 40, thick brown beard, round glasses, tall purple pointed wizard hat with a dark band, purple hoodie with drawstrings, blue jeans, brown boots, a wooden staff with a clear unlit quartz crystal held in HIS LEFT hand, standing on the same round dark-wood base with a thin brass rim and flat grey stones. Same face, same body proportions, same colours, same base.
POSE: he thrusts his free RIGHT hand forward toward the viewer at the height of his own chest, palm open and fingers spread as if releasing a spell, the staff in his left hand swung back behind him, torso leaning forward, mouth open in a confident shout. The leading arm is clearly forward of the body. He stays on his feet. Both boots on the base.
Whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the reference. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, no other characters, ONE character only.
```

### PROF_HIT — поза
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/out/M_PROF_gemini-nano-banana-2.1_1.png
The same character as in the reference image, drawn in a new pose: a stocky bearded man of about 40, thick brown beard, round glasses, tall purple pointed wizard hat with a dark band, purple hoodie with drawstrings, blue jeans, brown boots, a wooden staff with a clear unlit quartz crystal held in HIS LEFT hand, standing on the same round dark-wood base with a thin brass rim and flat grey stones. Same face, same body proportions, same colours, same base.
POSE: comic recoil as if something just bonked him: torso leans back, hat knocked crooked and tipping off his head, glasses askew, eyes squeezed shut, cheeks puffed, free right hand flung up beside his head, staff tilted. Slapstick cartoon humour, no injuries, no blood. He stays on his feet. Both boots on the base.
Whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the reference. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, no other characters, ONE character only.
```

### PROF_SMUG — поза
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/out/M_PROF_gemini-nano-banana-2.1_1.png
The same character as in the reference image, drawn in a new pose: a stocky bearded man of about 40, thick brown beard, round glasses, tall purple pointed wizard hat with a dark band, purple hoodie with drawstrings, blue jeans, brown boots, a wooden staff with a clear unlit quartz crystal held in HIS LEFT hand, standing on the same round dark-wood base with a thin brass rim and flat grey stones. Same face, same body proportions, same colours, same base.
POSE: smug and satisfied: he leans on the upright staff with both hands stacked on it at the height of his own chest, chin raised, eyes half closed, a wide self-satisfied grin. He stays on his feet. Both boots on the base.
Whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the reference. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, no other characters, ONE character only.
```

### PROF_WIN — поза
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/out/M_PROF_gemini-nano-banana-2.1_1.png
The same character as in the reference image, drawn in a new pose: a stocky bearded man of about 40, thick brown beard, round glasses, tall purple pointed wizard hat with a dark band, purple hoodie with drawstrings, blue jeans, brown boots, a wooden staff with a clear unlit quartz crystal held in HIS LEFT hand, standing on the same round dark-wood base with a thin brass rim and flat grey stones. Same face, same body proportions, same colours, same base.
POSE: victory cheer: both arms raised high above his own head, the staff held high in his left hand, mouth wide open laughing, one knee lifted a little in a happy hop but the other boot firmly on the base. He stays on his feet. Both boots on the base.
Whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the reference. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, no other characters, ONE character only.
```

### PROF_LOSE — поза
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/out/M_PROF_gemini-nano-banana-2.1_1.png
The same character as in the reference image, drawn in a new pose: a stocky bearded man of about 40, thick brown beard, round glasses, tall purple pointed wizard hat with a dark band, purple hoodie with drawstrings, blue jeans, brown boots, a wooden staff with a clear unlit quartz crystal held in HIS LEFT hand, standing on the same round dark-wood base with a thin brass rim and flat grey stones. Same face, same body proportions, same colours, same base.
POSE: defeated on ONE knee: his right knee on the base, left boot flat on the base, head hanging down, hat drooping over his eyes, the staff lying across his lap, shoulders slumped. Comic and sad, not hurt. He stays on his feet. Both boots on the base.
Whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the reference. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, no other characters, ONE character only.
```

### PROF_TAUNT — поза
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/out/M_PROF_gemini-nano-banana-2.1_1.png
The same character as in the reference image, drawn in a new pose: a stocky bearded man of about 40, thick brown beard, round glasses, tall purple pointed wizard hat with a dark band, purple hoodie with drawstrings, blue jeans, brown boots, a wooden staff with a clear unlit quartz crystal held in HIS LEFT hand, standing on the same round dark-wood base with a thin brass rim and flat grey stones. Same face, same body proportions, same colours, same base.
POSE: an exaggerated bored yawn: free right hand patting his wide open mouth, eyes closed, head tilted back, the staff leaning lazily against his left shoulder. He stays on his feet. Both boots on the base.
Whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the reference. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, no other characters, ONE character only.
```

### LISA_CAST — поза
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/out/M_LISA_gemini-nano-banana-2.1_2.png
The same character as in the reference image, drawn in a new pose: a young woman of about 21 with adult proportions, auburn hair in a high messy bun with loose strands, green over-ear headphones on her head, an open purple hoodie over a dark t-shirt, ripped blue jeans, white high-top sneakers, standing on the same round dark-wood base with a thin brass rim and flat grey stones. Same face, same body proportions, same colours, same base.
POSE: she flicks her RIGHT hand forward toward the viewer at the height of her own chest like a card dealer throwing a card, fingers just opened, the hands are EMPTY, left arm swung back for balance, torso leaning forward, determined grin. She stays on her feet. Both sneakers on the base.
Whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the reference. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, no other characters, ONE character only.
```

### LISA_HIT — поза
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/out/M_LISA_gemini-nano-banana-2.1_2.png
The same character as in the reference image, drawn in a new pose: a young woman of about 21 with adult proportions, auburn hair in a high messy bun with loose strands, green over-ear headphones on her head, an open purple hoodie over a dark t-shirt, ripped blue jeans, white high-top sneakers, standing on the same round dark-wood base with a thin brass rim and flat grey stones. Same face, same body proportions, same colours, same base.
POSE: comic recoil as if something just bonked her: torso leans back, headphones knocked crooked, loose strands of hair flying, eyes squeezed shut, both hands flung up near her shoulders, mouth in a surprised 'O'. Slapstick cartoon humour, no injuries, no blood. She stays on her feet. Both sneakers on the base.
Whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the reference. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, no other characters, ONE character only.
```

### LISA_SMUG — поза
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/out/M_LISA_gemini-nano-banana-2.1_2.png
The same character as in the reference image, drawn in a new pose: a young woman of about 21 with adult proportions, auburn hair in a high messy bun with loose strands, green over-ear headphones on her head, an open purple hoodie over a dark t-shirt, ripped blue jeans, white high-top sneakers, standing on the same round dark-wood base with a thin brass rim and flat grey stones. Same face, same body proportions, same colours, same base.
POSE: smug and satisfied: arms crossed over her chest, hip popped to one side, chin raised, one eyebrow up, a sly grin. She stays on her feet. Both sneakers on the base.
Whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the reference. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, no other characters, ONE character only.
```

### LISA_WIN — поза
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/out/M_LISA_gemini-nano-banana-2.1_2.png
The same character as in the reference image, drawn in a new pose: a young woman of about 21 with adult proportions, auburn hair in a high messy bun with loose strands, green over-ear headphones on her head, an open purple hoodie over a dark t-shirt, ripped blue jeans, white high-top sneakers, standing on the same round dark-wood base with a thin brass rim and flat grey stones. Same face, same body proportions, same colours, same base.
POSE: victory cheer: both fists raised high above her own head, mouth wide open laughing, eyes closed happily, a small hop with one heel lifted but the other sneaker firmly on the base. She stays on her feet. Both sneakers on the base.
Whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the reference. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, no other characters, ONE character only.
```

### LISA_LOSE — поза
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/out/M_LISA_gemini-nano-banana-2.1_2.png
The same character as in the reference image, drawn in a new pose: a young woman of about 21 with adult proportions, auburn hair in a high messy bun with loose strands, green over-ear headphones on her head, an open purple hoodie over a dark t-shirt, ripped blue jeans, white high-top sneakers, standing on the same round dark-wood base with a thin brass rim and flat grey stones. Same face, same body proportions, same colours, same base.
POSE: defeated on ONE knee: her right knee on the base, left sneaker flat on the base, head hanging down, one hand covering her face, the other hand resting on her knee, shoulders slumped. Comic and sad, not hurt. She stays on her feet. Both sneakers on the base.
Whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the reference. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, no other characters, ONE character only.
```

### LISA_TAUNT — поза
```prompt
refs: docs/gdx/12-art-direction-lab/e11-pipeline/out/M_LISA_gemini-nano-banana-2.1_2.png
The same character as in the reference image, drawn in a new pose: a young woman of about 21 with adult proportions, auburn hair in a high messy bun with loose strands, green over-ear headphones on her head, an open purple hoodie over a dark t-shirt, ripped blue jeans, white high-top sneakers, standing on the same round dark-wood base with a thin brass rim and flat grey stones. Same face, same body proportions, same colours, same base.
POSE: playful challenge: she beckons toward the viewer with the fingers of her right hand ('come on'), left hand on her hip, a cheeky grin with the tip of her tongue out. She stays on her feet. Both sneakers on the base.
Whole figure and the whole base completely inside the frame with empty margin on every side. Three-quarter view seen from slightly above, like a miniature standing on a table, facing the viewer. Hand-painted cozy board-game illustration in exactly the same style, brushwork and colours as the reference. Flat plain light-grey background (#cfcfcf), soft neutral light, NO coloured rim light, NO glow, NO magic effects, no cast shadow on the background, no floor, no text, no motion lines, no other characters, ONE character only.
```
