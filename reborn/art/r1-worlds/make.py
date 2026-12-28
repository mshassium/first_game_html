"""scenes.json первого раунда: 5 миров; стол с соперником + 5 карт в двух подачах (p: персонаж и буква, l: буква-персонаж)."""
import json, pathlib
W = json.loads(pathlib.Path(__file__).with_name("worlds.json").read_text())
S = {}
for k, w in W.items():
    S[f"{k}_board"] = dict(w=768, h=1344, prompt=f"Empty game board background for a vertical mobile card game, professional AAA collectible card game art, high three-quarter top-down camera. In the top quarter the opponent, {w['opp']}, seen from the chest up, leans over the far edge of the board and looks at the viewer. One single continuous flat playing surface, seen almost from directly above, stretches without steps or gaps from below the opponent all the way down to the bottom edge of the image and fills the whole width: {w['board']}. It is calm, evenly lit and slightly darker than the opponent. Decorations stay only along the thin left and right borders. The surface is completely empty: no cards, no text, no letters, no frames. {w['style']} Rich detail, layered depth, focal lighting.")
    for c in "FIRST":
        base = f"A single game card, front view, perfectly upright and straight, whole card visible and centered with a small even margin, isolated on a plain flat pure white background, no shadow. Thick ornate rounded rectangular frame sculpted from {w['frame']}. "
        S[f"{k}_p_{c}"] = dict(w=512, h=704, prompt=base + f"Inside the frame a dynamic detailed character illustration: {w[c]}, full of personality, large, slightly breaking out of the frame. At the bottom center of the frame a big ornate emblem with exactly one bold capital letter \"{c}\". No other text anywhere. {w['style']}")
        S[f"{k}_l_{c}"] = dict(w=512, h=704, prompt=base + f"Inside the frame one giant bold three-dimensional capital letter \"{c}\" brought to life as a living creature. The letter IS the body: two big expressive eyes and a mouth sit directly on the surface of the letter itself, small arms and legs grow out of the letter's sides, and the letter wears the skin, colours, costume and props of {w[c]}. There is only the living letter, alone. The shape \"{c}\" is thick, unmistakable and fills the card. Simple blurred scenery behind it. No other text anywhere. {w['style']}")
pathlib.Path(__file__).with_name("scenes.json").write_text(json.dumps(S, ensure_ascii=False, indent=1)); print(len(S), "сцен")

# Переделки: брак первого прогона (генерировать с --seed 11)
def frame(k): return f"A single game card, front view, perfectly upright, whole card visible and centered with a small even margin, isolated on a plain flat pure white background, no shadow. Thick ornate rounded rectangular frame sculpted from {W[k]['frame']}. "
LET = {
 "forest_I": "covered in brown bark and soft hare fur, two long hare ears on top, a green sprout, tiny paws", "toybox_S": "made of glossy black, white and blue enamel feathers with brass rivets, a small beak, holding a pink gem",
 "neon_F": "made of grey rhino hide with one horn on its face, wearing a small navy tie", "neon_I": "covered in fluffy violet and gold moth fuzz, two feathery antennae on top, wide moth wings, glowing", "neon_T": "made of glossy black and purple spider shell, eight thin spider legs, a silver web stretched under its top bar",
 "sky_I": "covered in brown owl feathers, small wings at its sides, ear tufts on top, holding a blue crystal", "sky_S": "covered in brown monkey fur, with a pirate bandana, a long curly tail, holding a gold coin bag"}
R = {}
for n, d in LET.items():
    k, c = n.split("_"); R[f"{k}_l_{c}"] = dict(w=512, h=704, prompt=frame(k) + f"Inside the frame there is only one object: a thick chunky three-dimensional block capital letter \"{c}\" {'with wide horizontal serif bars at the top and bottom ' if c=='I' else ''}filling the card, like a cartoon alphabet mascot. The surface of the letter is {d}. Two big eyes and a grinning mouth are placed directly on the letter. Simple blurred scenery behind. No other text. {W[k]['style']}")
R["neon_p_I"] = dict(S["neon_p_I"], prompt=S["neon_p_I"]["prompt"].replace(W["neon"]["I"], "a fluffy round glowing moth creature with huge patterned wings, feathery antennae, a top hat and a sparkling cane, an animal, not a human"))
for k, o in {"toybox": "a giant clockwork robot owl built entirely of polished brass plates, copper feathers, rivets, visible gears in its chest and round glowing glass lens eyes, clearly a machine, not a real bird", "neon": "a towering grinning trickster cat with purple fur wearing a jester hat with golden bells and a ruffled collar"}.items():
    R[f"{k}_board"] = dict(S[f"{k}_board"], prompt=S[f"{k}_board"]["prompt"].replace(W[k]["opp"], o))
FOX = "The same sly fox thief character as in the reference picture: same face, black mask, brown jacket, blue shorts, sack. Full body, isolated on a plain flat pure white background, no card, no frame, no text, no shadow. "
for n, d in {"a_leap": "He leaps up and forward through the air to the upper right, arms stretched out, sly grin.", "b_pull": "He leans back with all his weight and pulls hard with both hands on something at the right, teeth clenched, feet braced.", "c_run": "He runs away to the right on tiptoes, looking back over his shoulder and laughing, a full sack on his back."}.items():
    R[f"fox_{n}"] = dict(w=640, h=640, ref="out/forest_p_S_s7.png", prompt=FOX + d + " " + W["forest"]["style"])
pathlib.Path(__file__).with_name("fix").mkdir(exist_ok=True)
for v in R.values():
    if v.get("ref"): v["ref"] = "../" + v["ref"]
pathlib.Path(__file__).with_name("fix").joinpath("scenes.json").write_text(json.dumps(R, ensure_ascii=False, indent=1)); print(len(R), "переделок")
