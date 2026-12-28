"""Собирает экран партии из сгенерированных стола и карт. python compose.py r1-worlds мир [p|l]"""
import sys, pathlib
from PIL import Image, ImageDraw, ImageFilter, ImageChops
W, H = 1080, 1890
def cut(f):
    im = Image.open(f).convert("RGB"); w, h = im.size; m = im.copy()
    for p in [(0,0),(w-1,0),(0,h-1),(w-1,h-1),(w//2,0),(w//2,h-1),(0,h//2),(w-1,h//2)]: ImageDraw.floodfill(m, p, (255,0,255), thresh=42)
    r, g, b = m.split(); bg = ImageChops.multiply(ImageChops.multiply(r.point(lambda v:255*(v==255)), g.point(lambda v:255*(v==0))), b.point(lambda v:255*(v==255)))
    a = ImageChops.invert(bg).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8)); im.putalpha(a); return im.crop(a.point(lambda v:255*(v>128)).getbbox())
def put(bg, c, x, y, h, rot=0, lift=14):
    c = c.resize((round(c.width*h/c.height), h), Image.LANCZOS).rotate(rot, Image.BICUBIC, expand=True); P = 60
    s = Image.new("L", (c.width+2*P, c.height+2*P)); s.paste(c.getchannel("A").point(lambda v: v*6//10), (P,P)); s = s.filter(ImageFilter.GaussianBlur(lift))
    x0, y0 = round(x-c.width/2), round(y-c.height/2); bg.paste((12,8,20), (x0-P+lift//3, y0-P+lift), s); bg.paste(c, (x0,y0), c)
def screen(d, w, k):
    o = pathlib.Path(d)/"out"; g = lambda n: next((f for f in [o.parent/"fix/out"/f"{w}_{n}_s11.png", o/f"{w}_{n}_s7.png"] if f.exists()), o/"none")
    bg = Image.open(g("board")).convert("RGB").resize((W,H), Image.LANCZOS)
    C = {c: cut(g(f"{k}_{c}")) for c in "FIRST" if g(f"{k}_{c}").exists()}; got = lambda c: C.get(c) or next(iter(C.values()))
    for i, c in enumerate("FTI"): put(bg, got(c), W/2+(i-1)*250, 790, 300)
    for i, c in enumerate("RSI"): put(bg, got(c), W/2+(i-1)*250, 1130, 300)
    for i, c in enumerate("FTSRI"):
        u = i-2; put(bg, got(c), W/2+u*188, 1620+u*u*13, 440, -u*5.5, 22)
    return bg
if __name__ == "__main__":
    for k in (sys.argv[3] if len(sys.argv)>3 else "pl"): screen(sys.argv[1], sys.argv[2], k).save(pathlib.Path(sys.argv[1])/"out"/f"screen_{sys.argv[2]}_{k}.jpg", quality=92)
