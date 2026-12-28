#!/usr/bin/env bash
# Правила из ../gdx/rules (готовая JS-сборка) -> один ES-модуль для браузера. ../gdx не меняется.
set -euo pipefail
cd "$(dirname "$0")/.."
npx rolldown ../gdx/rules/build/dist/js/productionLibrary/first-game-rules.js --format esm --file vendor/rules.mjs
