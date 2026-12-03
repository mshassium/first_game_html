# E10 — клуб, перерисованный под гайдлайн visual-direction (Nano Banana 2.1)

Модель — `google/gemini-nano-banana-2.1` (OpenRouter). Мир — светлый игровой клуб (M9_3/M14), но по законам
скилла `.claude/skills/visual-direction`: центр стола светлый и тихий, периметр насыщенный и объёмный,
ось «противник сверху — игрок снизу», служебные зоны по краям, свет тёплый сверху-справа.
Предметы (карты, жетоны, баннер) — на плоском хромакей-фоне, вырезаются `cut.py` заливкой от края.

## Партия 1 — сцены

### PLATE — стол партии
```prompt
refs: docs/gdx/12-art-direction-lab/e8-one-canvas/out/M9_gpt-5.4-image-2_3.png, docs/gdx/12-art-direction-lab/e9-club-game/out/M14_gpt-image-2.5-sunburst_1.png
Hand-painted stylized digital painting for a premium digital collectible card game board, landscape 16:9. Same world, characters and warm daylight mood as the attached images: a bright, cozy tabletop-game club with a honey-toned oak table, bookshelves of colorful board games and blurred players in the background, warm pendant lamps.
Camera: high top-down view, about 75 degrees, looking down at the table, no fisheye.
CENTER (the play area): a large, LIGHT cream-colored felt playmat with a very subtle parchment texture, quiet and low-contrast, softly rounded corners, a thin stitched border in muted gold, and one barely visible soft horizontal fold line across its middle. The playmat is completely EMPTY: no cards, no printed slots, no symbols, no text. It occupies about 60 percent of the frame width and 58 percent of the frame height, centered horizontally, its top edge at about 13 percent and bottom edge at about 71 percent of the frame height.
TOP CENTER, standing on the table just above the playmat's top edge: a painted miniature figurine of a bearded wizard in a purple hoodie and pointed wizard hat holding a glowing blue staff, on a round blue base, facing the camera. Height about 16 percent of the frame.
BOTTOM CENTER, standing on the table just below the playmat's bottom edge: a painted miniature figurine of a young woman with headphones and a purple jacket, on a round green base, facing the camera. Height about 14 percent of the frame. Below her the table continues to the bottom edge (free wooden space, the player's hand of cards will be drawn there later).
RIGHT SIDE on the wood: near the top right, a face-down deck of cards (dark blue backs with a gold compass rose) and next to it an empty shallow wooden tray; near the bottom right, a second identical face-down deck and a second empty wooden tray.
LEFT SIDE on the wood: keep a calm, empty strip of oak table about 15 percent of the frame wide (a big card preview will be shown there later).
CORNERS (rich, saturated, chunky, three-dimensional decor that frames the scene and slightly overlaps the edges of the frame): top-left a stack of colorful board game boxes and booster packs, top-right pendant lamps and a sunny window with a plant, bottom-left a wooden dice tray lined with purple velvet holding colorful polyhedral dice, bottom-right a ceramic coffee cup and a blue bowl of pretzels.
The decor is more saturated and slightly darker than the calm bright playmat, so the eye always returns to the center. Soft warm key light from the upper right, soft shadows toward the lower left, gentle vignette.
No text, no letters, no numbers, no logos, no UI, no watermark.
```

### MENU — сцена главного меню
```prompt
refs: docs/gdx/12-art-direction-lab/e8-one-canvas/out/M9_gpt-5.4-image-2_3.png, docs/gdx/12-art-direction-lab/e9-club-game/out/M14_gpt-image-2.5-sunburst_1.png
Hand-painted stylized digital painting, landscape 16:9, the title/menu screen of a cozy digital card game. Same world, characters and warm mood as the attached images: a bright tabletop-game club, honey-toned oak table, shelves of colorful board games, warm pendant lamps, blurred friendly players in the background.
Camera: high top-down view about 70 degrees over the table.
CENTER: a large open spiral-bound notebook lying flat on the table, two cream pages with faint blue lines, completely BLANK (no writing at all), taking about 52 percent of the frame width and 70 percent of the height, centered. A pencil lies diagonally on the right page edge.
Around the notebook, rich saturated chunky decor framing the scene: left side the two painted miniature figurines from the reference (bearded wizard in purple hoodie with blue base, young woman with headphones on green base) standing together; top right a face-down deck of cards with dark blue backs and a gold compass rose plus a few scattered cards; bottom left a wooden dice tray with colorful dice; bottom right a coffee cup with a little steam and a bowl of pretzels; a small sleeping green dragon figurine curled near the top-left corner.
The notebook pages are the brightest, calmest area; the surroundings are more saturated and slightly darker. Soft warm key light from the upper right, gentle vignette.
No text, no letters, no numbers, no logos, no UI, no watermark.
```

## Партия 2 — карты, жетоны, UI (хромакей)

### C_F — карта F
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
A single playing card for a cozy hand-painted digital card game, in the same painterly style, palette and warm lighting as the attached table scene. Seen exactly from the front, perfectly flat, no perspective, no tilt, centered, taking about 80 percent of the frame height.
Card design: portrait 2:3, rounded corners, thick cream card stock with a soft parchment texture; an ornate painted frame of warm brass with small corner flourishes and a thin inner border in ice blue; at the top center a small faceted ice blue gem set in brass. In the middle one huge, bold, hand-brushed capital letter F in ice blue, with a subtle painted highlight and soft inner shading so it feels rich and slightly embossed. Beneath the letter, a small illustrated emblem of a small padlock, painted in the same ice blue tones with brass accents.
Background: a perfectly flat, uniform, pure chroma-key green (#00FF00), edge to edge, with NO shadow, NO gradient, NO texture, NO vignette around the card.
Aspect ratio 2:3. No other text, no numbers, no logos, no watermark.
```

### C_I — карта I
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
A single playing card for a cozy hand-painted digital card game, in the same painterly style, palette and warm lighting as the attached table scene. Seen exactly from the front, perfectly flat, no perspective, no tilt, centered, taking about 80 percent of the frame height.
Card design: portrait 2:3, rounded corners, thick cream card stock with a soft parchment texture; an ornate painted frame of warm brass with small corner flourishes and a thin inner border in jade green; at the top center a small faceted jade green gem set in brass. In the middle one huge, bold, hand-brushed capital letter I in jade green, with a subtle painted highlight and soft inner shading so it feels rich and slightly embossed. Beneath the letter, a small illustrated emblem of a small sprouting seedling, painted in the same jade green tones with brass accents.
Background: a perfectly flat, uniform, pure chroma-key magenta (#FF00FF), edge to edge, with NO shadow, NO gradient, NO texture, NO vignette around the card.
Aspect ratio 2:3. No other text, no numbers, no logos, no watermark.
```

### C_R — карта R
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
A single playing card for a cozy hand-painted digital card game, in the same painterly style, palette and warm lighting as the attached table scene. Seen exactly from the front, perfectly flat, no perspective, no tilt, centered, taking about 80 percent of the frame height.
Card design: portrait 2:3, rounded corners, thick cream card stock with a soft parchment texture; an ornate painted frame of warm brass with small corner flourishes and a thin inner border in warm amber; at the top center a small faceted warm amber gem set in brass. In the middle one huge, bold, hand-brushed capital letter R in warm amber, with a subtle painted highlight and soft inner shading so it feels rich and slightly embossed. Beneath the letter, a small illustrated emblem of a small quill feather, painted in the same warm amber tones with brass accents.
Background: a perfectly flat, uniform, pure chroma-key green (#00FF00), edge to edge, with NO shadow, NO gradient, NO texture, NO vignette around the card.
Aspect ratio 2:3. No other text, no numbers, no logos, no watermark.
```

### C_S — карта S
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
A single playing card for a cozy hand-painted digital card game, in the same painterly style, palette and warm lighting as the attached table scene. Seen exactly from the front, perfectly flat, no perspective, no tilt, centered, taking about 80 percent of the frame height.
Card design: portrait 2:3, rounded corners, thick cream card stock with a soft parchment texture; an ornate painted frame of warm brass with small corner flourishes and a thin inner border in crimson red; at the top center a small faceted crimson red gem set in brass. In the middle one huge, bold, hand-brushed capital letter S in crimson red, with a subtle painted highlight and soft inner shading so it feels rich and slightly embossed. Beneath the letter, a small illustrated emblem of a small armored gauntlet hand, painted in the same crimson red tones with brass accents.
Background: a perfectly flat, uniform, pure chroma-key green (#00FF00), edge to edge, with NO shadow, NO gradient, NO texture, NO vignette around the card.
Aspect ratio 2:3. No other text, no numbers, no logos, no watermark.
```

### C_T — карта T
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
A single playing card for a cozy hand-painted digital card game, in the same painterly style, palette and warm lighting as the attached table scene. Seen exactly from the front, perfectly flat, no perspective, no tilt, centered, taking about 80 percent of the frame height.
Card design: portrait 2:3, rounded corners, thick cream card stock with a soft parchment texture; an ornate painted frame of warm brass with small corner flourishes and a thin inner border in royal violet; at the top center a small faceted royal violet gem set in brass. In the middle one huge, bold, hand-brushed capital letter T in royal violet, with a subtle painted highlight and soft inner shading so it feels rich and slightly embossed. Beneath the letter, a small illustrated emblem of a small open bear-trap, painted in the same royal violet tones with brass accents.
Background: a perfectly flat, uniform, pure chroma-key green (#00FF00), edge to edge, with NO shadow, NO gradient, NO texture, NO vignette around the card.
Aspect ratio 2:3. No other text, no numbers, no logos, no watermark.
```

### C_BACK — рубашка
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
The back of a single playing card for the same cozy hand-painted digital card game, matching the face-down decks in the attached table scene: deep navy blue with a fine gold compass rose in the center, an ornate thin gold border with corner flourishes, subtle painted texture. Seen exactly from the front, perfectly flat, centered, about 80 percent of the frame height, portrait 2:3, rounded corners.
Background: a perfectly flat, uniform, pure chroma-key green (#00FF00), edge to edge, NO shadow, NO gradient.
Aspect ratio 2:3. No text, no logos, no watermark.
```

### T_LOCK — жетон
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
One single tabletop game piece for the same cozy hand-painted digital card game, in the same painterly style and warm lighting as the attached table scene: a chunky brass padlock token with an ice-blue enamel inlay, like a heavy game piece. Seen from a high top-down three-quarter view (about 70 degrees, like the camera of the attached scene), centered, taking about 70 percent of the frame. Chunky readable shapes, rich saturated colors, soft painted highlights.
Background: a perfectly flat, uniform, pure chroma-key green (#00FF00), edge to edge, NO shadow under the object, NO gradient, NO texture.
Square 1:1. No text, no logos, no watermark.
```

### T_SPROUT — жетон
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
One single tabletop game piece for the same cozy hand-painted digital card game, in the same painterly style and warm lighting as the attached table scene: a round wooden game token with a small living jade-green sprout growing out of it. Seen from a high top-down three-quarter view (about 70 degrees, like the camera of the attached scene), centered, taking about 70 percent of the frame. Chunky readable shapes, rich saturated colors, soft painted highlights.
Background: a perfectly flat, uniform, pure chroma-key magenta (#FF00FF), edge to edge, NO shadow under the object, NO gradient, NO texture.
Square 1:1. No text, no logos, no watermark.
```

### T_FEATHER — жетон
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
One single tabletop game piece for the same cozy hand-painted digital card game, in the same painterly style and warm lighting as the attached table scene: an amber quill feather lying on a small round wooden game token. Seen from a high top-down three-quarter view (about 70 degrees, like the camera of the attached scene), centered, taking about 70 percent of the frame. Chunky readable shapes, rich saturated colors, soft painted highlights.
Background: a perfectly flat, uniform, pure chroma-key green (#00FF00), edge to edge, NO shadow under the object, NO gradient, NO texture.
Square 1:1. No text, no logos, no watermark.
```

### T_HAND — жетон
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
One single tabletop game piece for the same cozy hand-painted digital card game, in the same painterly style and warm lighting as the attached table scene: a small crimson-and-steel armored gauntlet hand game piece, fingers slightly open, grabbing. Seen from a high top-down three-quarter view (about 70 degrees, like the camera of the attached scene), centered, taking about 70 percent of the frame. Chunky readable shapes, rich saturated colors, soft painted highlights.
Background: a perfectly flat, uniform, pure chroma-key green (#00FF00), edge to edge, NO shadow under the object, NO gradient, NO texture.
Square 1:1. No text, no logos, no watermark.
```

### T_TRAP_OPEN — жетон
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
One single tabletop game piece for the same cozy hand-painted digital card game, in the same painterly style and warm lighting as the attached table scene: a small violet-and-iron bear trap game piece, jaws wide open. Seen from a high top-down three-quarter view (about 70 degrees, like the camera of the attached scene), centered, taking about 70 percent of the frame. Chunky readable shapes, rich saturated colors, soft painted highlights.
Background: a perfectly flat, uniform, pure chroma-key green (#00FF00), edge to edge, NO shadow under the object, NO gradient, NO texture.
Square 1:1. No text, no logos, no watermark.
```

### T_TRAP_SHUT — жетон
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
One single tabletop game piece for the same cozy hand-painted digital card game, in the same painterly style and warm lighting as the attached table scene: the same small violet-and-iron bear trap game piece, jaws snapped shut. Seen from a high top-down three-quarter view (about 70 degrees, like the camera of the attached scene), centered, taking about 70 percent of the frame. Chunky readable shapes, rich saturated colors, soft painted highlights.
Background: a perfectly flat, uniform, pure chroma-key green (#00FF00), edge to edge, NO shadow under the object, NO gradient, NO texture.
Square 1:1. No text, no logos, no watermark.
```

### T_MARKER — жетон
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
One single tabletop game piece for the same cozy hand-painted digital card game, in the same painterly style and warm lighting as the attached table scene: a round chunky wooden turn-marker token with a carved brass sun symbol on top. Seen from a high top-down three-quarter view (about 70 degrees, like the camera of the attached scene), centered, taking about 70 percent of the frame. Chunky readable shapes, rich saturated colors, soft painted highlights.
Background: a perfectly flat, uniform, pure chroma-key green (#00FF00), edge to edge, NO shadow under the object, NO gradient, NO texture.
Square 1:1. No text, no logos, no watermark.
```

### U_BANNER — баннер хода (пустой)
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
A wide decorative turn banner for the same cozy hand-painted digital card game, same painterly style and warm lighting as the attached scene: a horizontal cream parchment ribbon scroll with curled ends and brass end caps, with a polished wooden plaque in the middle framed in brass, and a small brass sunburst ornament rising above the plaque's top center. The plaque face is EMPTY (no text). Seen exactly from the front, centered, about 90 percent of the frame width.
Background: a perfectly flat, uniform, pure chroma-key green (#00FF00), edge to edge, NO shadow, NO glow, NO gradient.
Aspect ratio 3:1 wide. No text, no letters, no logos, no watermark.
```

### U_TAG — бирка-знак результата (пустая)
```prompt
refs: docs/gdx/12-art-direction-lab/e10-nano-banana/out/PLATE_gemini-nano-banana-2.1_1.png
A small round paper game marker for the same cozy hand-painted digital card game: a round cream paper badge with a scalloped edge and a thin brass rim, like a sticker-seal, EMPTY center (no text, no symbol). Seen exactly from the front, centered, about 80 percent of the frame.
Background: a perfectly flat, uniform, pure chroma-key green (#00FF00), edge to edge, NO shadow, NO gradient.
Square 1:1. No text, no logos, no watermark.
```

## Партия 3 — правки по самооценке

### PLATE2 — стол партии, фигурки вне коврика
```prompt
refs: docs/gdx/12-art-direction-lab/e8-one-canvas/out/M9_gpt-5.4-image-2_3.png, docs/gdx/12-art-direction-lab/e9-club-game/out/M14_gpt-image-2.5-sunburst_1.png
Hand-painted stylized digital painting for a premium digital collectible card game board, landscape 16:9. Same world, characters and warm daylight mood as the attached images: a bright, cozy tabletop-game club with a honey-toned oak table, bookshelves of colorful board games and blurred players in the background, warm pendant lamps.
Camera: high top-down view, about 75 degrees, looking down at the table, no fisheye.
CENTER (the play area): a large, LIGHT cream-colored felt playmat with a very subtle parchment texture, quiet and low-contrast, softly rounded corners, a thin stitched border in muted gold, and one barely visible soft horizontal fold line across its middle. The playmat is completely EMPTY: no cards, no printed slots, no symbols, no text. It occupies about 62 percent of the frame width and about 48 percent of the frame height, centered horizontally, its top edge at about 17 percent and its bottom edge at about 65 percent of the frame height. NOTHING stands or lies on the playmat.
TOP CENTER, standing on the bare wooden table ABOVE the playmat, its round base fully off the playmat (a clear gap of wood between base and mat): a painted miniature figurine of a bearded wizard in a purple hoodie and pointed wizard hat holding a glowing blue staff, on a round blue base, facing the camera. Height about 15 percent of the frame, its base bottom at about 15 percent of the frame height.
BOTTOM CENTER, standing on the bare wooden table BELOW the playmat, its round base fully off the playmat (a clear gap of wood between mat and figurine): a painted miniature figurine of a young woman with headphones and a purple jacket, on a round green base, facing the camera. Height about 15 percent of the frame, standing between about 67 and 82 percent of the frame height. Below her the table continues to the bottom edge (free wooden space, the player's hand of cards will be drawn there later).
RIGHT SIDE on the wood: near the top right, a face-down deck of cards (dark blue backs with a gold compass rose) and next to it an empty shallow wooden tray; near the bottom right, a second identical face-down deck and a second empty wooden tray.
LEFT SIDE on the wood: keep a calm, empty strip of oak table about 15 percent of the frame wide (a big card preview will be shown there later).
CORNERS (rich, saturated, chunky, three-dimensional decor that frames the scene and slightly overlaps the edges of the frame): top-left a stack of colorful board game boxes and booster packs, top-right pendant lamps and a sunny window with a plant, bottom-left a wooden dice tray lined with purple velvet holding colorful polyhedral dice, bottom-right a ceramic coffee cup and a blue bowl of pretzels.
The decor is more saturated and slightly darker than the calm bright playmat, so the eye always returns to the center. Soft warm key light from the upper right, soft shadows toward the lower left, gentle vignette.
No text, no letters, no numbers, no logos, no UI, no watermark.
```


### MENU2 — меню без лишних предметов
```prompt
refs: docs/gdx/12-art-direction-lab/e8-one-canvas/out/M9_gpt-5.4-image-2_3.png, docs/gdx/12-art-direction-lab/e9-club-game/out/M14_gpt-image-2.5-sunburst_1.png
Hand-painted stylized digital painting, landscape 16:9, the title/menu screen of a cozy digital card game. Same world, characters and warm mood as the attached images: a bright tabletop-game club, honey-toned oak table, shelves of colorful board games, warm pendant lamps, blurred friendly players in the background.
Camera: high top-down view about 70 degrees over the table.
CENTER: a large open spiral-bound notebook lying flat on the table, two cream pages with faint blue lines, completely BLANK (no writing at all), taking about 52 percent of the frame width and 70 percent of the height, centered. A pencil lies diagonally on the right page edge.
Around the notebook, rich saturated chunky decor framing the scene: left side the two painted miniature figurines from the reference (bearded wizard in purple hoodie with blue base, young woman with headphones on green base) standing together; top right a face-down deck of cards with dark blue backs and a gold compass rose plus a few scattered cards; bottom left a wooden dice tray with colorful dice; the bottom center of the table is EMPTY bare wood (no binders, no boxes, no card albums); bottom right a coffee cup with a little steam and a bowl of pretzels; a small sleeping green dragon figurine curled near the top-left corner.
The notebook pages are the brightest, calmest area; the surroundings are more saturated and slightly darker. Soft warm key light from the upper right, gentle vignette.
No text, no letters, no numbers, no logos, no UI, no watermark.
```

