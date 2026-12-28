"""Раскадровка кражи и срастания в лесном мире из сгенерированных частей."""
import pathlib
from PIL import Image, ImageOps
from compose import cut, put, W, H
R = pathlib.Path("r1-worlds"); o, x, st = R/"out", R/"fix/out", R/"story/out"
C = {c: cut(o/f"forest_p_{c}_s7.png") for c in "FIRST"}; E = cut(st/"empty_s5.png"); F = {n: cut(x/f"fox_{n}_s11.png") for n in ("a_leap","b_pull","c_run")}
F["a_leap"] = F["a_leap"].crop((0,0,F["a_leap"].width,int(F["a_leap"].height*.93))); F["c_run"]=F["c_run"].crop((0,0,F["c_run"].width,int(F["c_run"].height*.95)))
calm, angry = (Image.open(p).convert("RGB").resize((W,H), Image.LANCZOS) for p in (o/"forest_board_s7.png", st/"angry_s5.png"))
X = lambda i: W/2+(i-1)*250
def base(bg, op="FTI", me="R", hand="FTRI"):
    b = bg.copy()
    for i, c in enumerate(op):
        if c != "_": put(b, C[c], X(i), 790, 300)
    for i, c in enumerate(me):
        if c != "_": put(b, C[c], X(i), 1130, 300)
    for i, c in enumerate(hand): u=i-(len(hand)-1)/2; put(b, C[c], W/2+u*205, 1650+u*u*13, 430, -u*5.5, 22)
    return b
f = []
b = base(calm); put(b, C["S"], X(1), 1230, 560, 4, 46); f.append(b)
b = base(calm); put(b, E, X(1), 1130, 300); put(b, F["a_leap"], X(1)+110, 960, 400, 8, 40); f.append(b)
b = base(angry, "FT_"); put(b, E, X(1), 1130, 300); put(b, C["I"], X(2)+25, 775, 310, -13, 26); put(b, F["b_pull"], X(2)-190, 850, 380, 0, 20); f.append(b)
b = base(angry, "FT_"); put(b, E, X(1), 1130, 300); put(b, C["I"], X(2)-15, 560, 270, 24, 30); put(b, F["c_run"], X(2)+45, 640, 340, 6, 22); f.append(b)
b = base(calm, "FT_", "R", "FTRI")
for i in (2,1,0): put(b, C["S"], X(1), 1090+i*74, 320, 0, 12)
f.append(b)
for i, b in enumerate(f, 1): b.save(R/"out"/f"story_{i}.jpg", quality=92)
w = 540; s = Image.new("RGB", (w*4+30, H//2), "#14141c")
for i in range(4): s.paste(f[i].resize((w, H//2), Image.LANCZOS), (i*(w+10), 0))
s.save(R/"out/story_theft.jpg", quality=92)
