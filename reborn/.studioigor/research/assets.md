# Assets — research (2026-12-28)
## Findings
- Картинки: FLUX.2 klein локально через ../sculta (выбор Rail), сборка `art/export.py` → webp, 1,5 МБ.
- Звук сейчас: синтез `art/sound/make.py` (numpy), 20 файлов AAC, 1,6 МБ, чужих записей нет. Предел — «живость» огня и камня.
- Запас, если синтеза мало: MOSS-SoundEffect, локально, на карточке MLX-версии Apache 2.0, загрузка ~8,4 ГБ (UNVERIFIED, условия исходной модели прочитать); Kenney casino и RPG packs — CC0 на OpenGameArt.
- Не подходят: Sony Woosh (некоммерческая), Stable Audio Open Small (своя лицензия Stability).
- AAC в .m4a пишет системный afconvert; ffmpeg не нужен.
## What this changes
- Blender, Mixamo и покупные наборы не нужны.
## Sources
- https://huggingface.co/mlx-community/MOSS-SoundEffect-MLX-4bit · https://opengameart.org/content/54-casino-sound-effects-cards-dice-chips · https://opengameart.org/content/50-rpg-sound-effects · https://ai.sony/blog/introducing-woosh-sony-ais-sound-effect-foundation-model
