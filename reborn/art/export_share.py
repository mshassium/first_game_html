"""Значки приложения и картинка для ссылки в мессенджере: public/{icon-512,icon-192,apple-touch-icon}.png, public/share.jpg. Запуск: python export_share.py"""
import pathlib
from PIL import Image, ImageDraw, ImageFilter
P = pathlib.Path(__file__).resolve().parent.parent / "public"; A = P / "art"
card = lambda c, h: (lambda im: im.resize((round(im.width * h / im.height), h), Image.LANCZOS))(Image.open(A / f"card_{c}.webp").convert("RGBA"))


def put(bg, im, x, y, roll=0):
    im = im.rotate(roll, Image.BICUBIC, expand=True); s = Image.new("RGBA", (im.width + 80, im.height + 80)); s.paste((0, 0, 0, 190), (40, 40), im.getchannel("A")); s = s.filter(ImageFilter.GaussianBlur(14))
    bg.alpha_composite(s, (max(0, round(x - s.width / 2)), max(0, round(y - s.height / 2 + 12)))); bg.alpha_composite(im, (round(x - im.width / 2), round(y - im.height / 2)))


gate = Image.open(A / "menu.webp").convert("RGBA"); logo = Image.open(A / "logo.webp").convert("RGBA")
# значок: карта F на фоне сияющих врат; края оставлены под скругление
s = gate.width * .62; cx, cy = gate.width / 2, gate.height * .44
icon = gate.crop((round(cx - s / 2), round(cy - s / 2), round(cx + s / 2), round(cy + s / 2))).resize((512, 512), Image.LANCZOS); put(icon, card("F", 400), 256, 258, 5)
for n, w in (("icon-512", 512), ("icon-192", 192), ("apple-touch-icon", 180)): icon.convert("RGB").resize((w, w), Image.LANCZOS).save(P / f"{n}.png", optimize=True)
# ссылка: 1200×630, логотип и пять карт веером
W, H = 1200, 630; k = W / gate.width; g = gate.resize((W, round(gate.height * k)), Image.LANCZOS); top = round(g.height * .44 - H / 2)
share = g.crop((0, top, W, top + H)); share.alpha_composite(Image.new("RGBA", (W, H), (8, 7, 5, 90)))
for i, c in enumerate("FIRST"): u = i - 2; put(share, card(c, 310), W / 2 + u * 196, 425 + u * u * 12, -u * 5)
lw = 470; logo = logo.resize((lw, round(logo.height * lw / logo.width)), Image.LANCZOS); share.alpha_composite(logo, ((W - lw) // 2, 18))
share.convert("RGB").save(P / "share.jpg", quality=86); print(*[(f.name, f.stat().st_size // 1024) for f in P.glob("*.*")])
