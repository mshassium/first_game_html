"""Партитура F!RST. Мотив из пяти нот = пять букв: F ре, I ля, R си-бемоль, S соль, T верхнее ре. Все темы — его разные лица.
python compose.py [имя]  →  out/<имя>.ork.wav, .drum.wav (настоящий оркестр) и .voice/.choir/.duduk.sketch.wav (по ним поёт модель: perform.py)"""
import sys, pathlib, functools
import numpy as np
from scipy.io import wavfile
import synth as Y, orchestra as O
from synth import SR, hall
OUT = pathlib.Path(__file__).resolve().parent / "out"; OUT.mkdir(exist_ok=True); rng = np.random.default_rng(3)
MOTIF = [(0, 2, 62), (2, 6, 69), (8, 3, 70), (11, 1, 67), (12, 4, 74)]
ANSWER = [(0, 2, 74), (2, 1, 72), (3, 1, 70), (4, 4, 69), (8, 2, 67), (10, 1, 65), (11, 1, 63), (12, 4, 62)]
HA = [(38, (62, 65, 69)), (41, (60, 65, 69)), (43, (62, 67, 70)), (34, (62, 65, 70))]      # Dm F Gm B♭
HB = [(34, (62, 65, 70)), (41, (60, 65, 69)), (39, (63, 67, 70)), (38, (57, 62, 65))]      # B♭ F E♭ Dm
HMAJ = [(34, (62, 65, 70)), (36, (60, 64, 67)), (38, (62, 66, 69)), (38, (62, 66, 69))]     # B♭ C ре мажор
OST = [0, 0, 7, 0, 8, 7, 0, 7, 0, 0, 7, 0, 10, 8, 7, 1]
STEMS = ("ork", "drum", "voice", "choir", "duduk")
spicc = functools.lru_cache(None)(lambda m, i: O.spicc(m))
@functools.lru_cache(None)
def didg(d):
    x = O.raw(O.KIT["didg"][5]); s = x[SR:SR * 4].mean(1); F = abs(np.fft.rfft(s * np.hanning(len(s)), SR * 8)); i = 45 * 8 + int(np.argmax(F[45 * 8:110 * 8])); return O.one("didg", 5, 73.42 / (i / 8) if i / 8 > 60 else 1., d)
class Piece:
    def __init__(s, bpm, bars, syn=.5): s.b = 60 / bpm; s.syn = syn; s.t = {k: Y.Tape(bars * 4 * s.b + 7) for k in STEMS}
    def put(s, stem, bar, y, v, late=0.): s.t[stem].put(bar * 4 * s.b + late, y, v)
    def sing(s, stem, bar, notes, v, up=0, vowel="a"):
        prev = None
        for at, d, m in notes: s.put(stem, bar + at / 4, Y.voice(m + up, d * s.b * .98, prev, vowel), v); prev = m + up
    def line(s, bar, notes, how, v, up=0, a=.08):
        for at, d, m in notes: s.put("ork", bar + at / 4, how(m + up, d * s.b * 1.03, a), v * rng.uniform(.93, 1.05), rng.uniform(0, .012))
    def chords(s, bar, H, v, up=0, how=O.strings, a=.5):
        for i, (_, c) in enumerate(H):
            for m in c: s.put("ork", bar + i, how(m + up, 4 * s.b, a), v)
    def aah(s, bar, H, v, up=0, vowel="a"):
        for i, (r, c) in enumerate(H):
            for m in (*c, c[0] - 12, r + 12): s.put("choir", bar + i, Y.choir(m + up, 4 * s.b * .96, vowel, .35, .5), v)
    def bass(s, bar, H, v, organ=.35):
        for i, (r, _) in enumerate(H):
            s.put("ork", bar + i, O.strings(r, 4 * s.b, .2), v); s.put("ork", bar + i, Y.filt(O.note("organ", r, 4 * s.b, .3, .9), 320), v * organ * 2.4); s.put("ork", bar + i, Y.sub(r - 12 if r > 36 else r, 4 * s.b), v * .38)
    def ost(s, bar, H, v, up=12, step=.5, grow=0.):
        n = len(H) * int(4 / step); j = 0
        for i, (r, _) in enumerate(H):
            for k in range(int(4 / step)):
                o = OST[k % 16]; o = 7 if r != 38 and o in (1, 8, 10) else o; j += 1
                s.put("ork", bar + i + k * step / 4, spicc(r + up + o, j % 3), v * (1.3 if k % 4 == 0 else .75) * rng.uniform(.88, 1.08) * (1 - grow + grow * j / n), rng.uniform(0, .009))
    def drums(s, bar, n, pat, v, grow=0.):
        for i in range(n):
            for k, c in enumerate(pat):
                at = bar + i + k / len(pat); w = v * rng.uniform(.88, 1.06) * (1 - grow + grow * (i + k / len(pat)) / n); q = rng.uniform(0, .008)
                if c == "X": s.put("drum", at, O.one("big", rate=.72), w, q); s.put("drum", at, O.one("bd", 0, 1.05, 2.2), w * .7, q); s.put("drum", at, Y.taiko(.8, 46), w * .55, q)
                elif c == "x": s.put("drum", at, O.one("big", rate=.95, p=rng.uniform(-.5, .5)), w * .6, q)
                elif c == "h": s.put("drum", at, O.one("hand", rate=.9, p=.35), w * .55, q)
                elif c == "f": s.put("drum", at, O.one("frame", rate=.85, p=-.3), w * .6, q)
                elif c == "m": s.put("drum", at, O.one("mute", p=-.4), w * .45, q)
                elif c == "d": s.put("drum", at, O.one("darb", rate=.95, p=rng.uniform(.1, .6)), w * .3, q)
                elif c == "a": s.put("drum", at, O.one("brake", rate=.6, d=1.5, p=.5), w * .3, q)
    def braam(s, bar, v, m=38, d=None):
        d = d or 3 * s.b
        for x, w in ((O.low_brass(m, d, .03, 2.), 1.), (O.horns(m + 12, d, .06, 2.), .6), (O.note("tuba", m, d, .02, 2.), .6), (Y.braam(m - 12, d), s.syn)): s.put("ork", bar, np.tanh(x * 1.6), v * w)
    def hit(s, bar, v=1., m=38):
        s.braam(bar, .42 * v, m); s.put("drum", bar, O.one("bd", 1, .85), v); s.put("drum", bar, O.one("big", 5, .55), v); s.put("drum", bar, Y.taiko(1.2, 38, 2.6), .8 * v); s.put("drum", bar, O.one("gong", 2, .8, 12), .4 * v)
        x = O.raw(O.KIT["swell"][2]); k = int(np.argmax(np.convolve(abs(x).max(1), np.ones(4800) / 4800, "same"))); s.t["drum"].put(bar * 4 * s.b - k / SR, O.one("swell", 2, 1., k / SR + 2.5), .3 * v)
    def bell(s, bar, notes, v, up=12):
        for at, _, m in notes: s.put("ork", bar + at / 4, O.note("chimes", m + up, 5, .001, 2), v); s.put("ork", bar + at / 4, O.note("harp", m, 4, .001, 1), v)
    def pluck(s, bar, notes, v, up=0):
        for at, _, m in notes: s.put("ork", bar + at / 4, O.place(O.note("tranh", m + up, 3, .001, 1), .35), v)
    def drone(s, bar, n, v):
        for i in range(0, n, 2): s.put("ork", bar + i, didg(min(10, 8 * s.b + 1.5)), v * .5); s.put("ork", bar + i, O.strings(38, 8 * s.b, 1.5, 2), v)
    def roll(s, bar, n, v): d = n * 4 * s.b; y = O.one("roll", 1, 1., d + .4); s.put("drum", bar, y * np.linspace(.05, 1, len(y))[:, None] ** 2, v)
horn = lambda m, d, a: O.horns(m, d, a); vln = lambda m, d, a: O.desk("vln", m, d, 4, a, .5, -.35, .2); cel = lambda m, d, a: O.desk("cello", m, d, 3, a, .5, .3, .2); solo = lambda m, d, a: O.place(O.note("solo", m, d, a, .5), -.15); tpt = lambda m, d, a: O.desk("tpt", m, d, 2, a, .4, .2); oboe = lambda m, d, a: O.place(O.note("oboe", m, d, a, .4), .15)

def main():
    """Меню. Один голос в пустоте → весь двор."""
    p = Piece(72, 36); p.drone(0, 6, .28); p.put("drum", 0, O.one("gongp", 2, .8, 14), .35); p.put("drum", 0, O.one("ocean", 0, .7, 24), .08); p.sing("voice", 1, MOTIF, .5); p.pluck(4, MOTIF[:2], .2, -12)
    p.bass(5, HA, .34); p.aah(5, HA, .06, vowel="u"); p.chords(5, HA, .1, -12); p.sing("voice", 5, ANSWER, .42); p.drums(5, 4, "X.......", .4); p.drums(7, 2, "....f.mm", .4); p.roll(8, 1, .4)
    p.hit(9, .85); p.bass(9, HA + HB, .42); p.ost(9, HA + HB, .5); p.chords(9, HA + HB, .1); p.line(9, MOTIF, cel, .5, -12); p.line(13, ANSWER, vln, .5); p.drums(9, 8, "X..x..Xm", .5)
    p.bass(17, HA, .34); p.sing("voice", 17, MOTIF, .55); p.sing("duduk", 19, ANSWER[4:], .35, vowel="o"); p.aah(17, HA, .1, vowel="u"); p.bell(17, MOTIF, .22); p.drums(17, 3, "X.......", .45); p.ost(19, HA[2:], .5, grow=.7); p.roll(19, 2, .6)
    p.hit(21); p.bass(21, HA + HB, .5); p.ost(21, HA + HB, .6); p.ost(21, HA + HB, .4, 24); p.aah(21, HA + HB, .16); p.chords(21, HA + HB, .12, 12); p.line(21, MOTIF, horn, .62); p.line(21, MOTIF, vln, .5, 12); p.line(25, ANSWER, horn, .6); p.line(25, ANSWER, vln, .5, 12); p.line(21, MOTIF, tpt, .3); p.bell(21, MOTIF, .2); p.drums(21, 8, "X.xmX.xhX.xmXxxx", .62)
    p.hit(29, 1.1, 34); p.bass(29, HMAJ, .5); p.aah(29, HMAJ, .2); p.chords(29, HMAJ, .16, 12); p.line(29, [(0, 4, 74), (4, 4, 76), (8, 8, 78)], horn, .6, -12); p.line(29, [(0, 4, 74), (4, 4, 76), (8, 8, 78)], vln, .55, 12); p.sing("voice", 29, [(0, 4, 74), (4, 4, 76), (8, 8, 78)], .4); p.drums(29, 3, "X.xxX.xxX.xxXxxx", .62); p.ost(29, HMAJ[:3], .4)
    p.drone(32, 4, .28); p.sing("voice", 32, MOTIF[:2] + [(8, 5, 70)], .42); p.put("drum", 32, O.one("gongp", 2, .8, 14), .35); return p
def court():
    """Партия. Ритуальный пульс, дудук, много воздуха."""
    p = Piece(76, 38); p.drone(0, 12, .26); p.drums(0, 12, "X..m..f.m.h.f.m.", .5); p.drums(4, 8, "..d..d.d..d.dd.d", .5); p.put("drum", 0, O.one("gongp", 0, .8, 12), .3); p.pluck(0, MOTIF, .26, -12)
    p.sing("duduk", 4, MOTIF, .5, vowel="o"); p.sing("duduk", 8, ANSWER, .48, vowel="o"); p.chords(4, HA + HB, .06, -12); p.bass(4, HA + HB, .24)
    p.bass(12, HA + HB, .36); p.ost(12, HA + HB, .5); p.drums(12, 8, "X..m.dx.X.m.f.dd", .52); p.chords(12, HA + HB, .07); p.line(12, MOTIF, cel, .42, -12); p.line(16, ANSWER, cel, .42, -12); p.pluck(12, MOTIF, .22)
    p.bass(20, HB + HA, .32); p.aah(20, HB + HA, .09, vowel="u"); p.sing("voice", 20, ANSWER, .45); p.sing("voice", 24, MOTIF, .5); p.drums(20, 8, "X...f...m...f.d.", .45); p.ost(24, HA, .4, step=1); p.bell(24, MOTIF, .16); p.roll(27, 1, .4)
    p.hit(28, .6); p.bass(28, HA + HB, .42); p.ost(28, HA + HB, .55); p.drums(28, 8, "X.xmX.fdX.xmXdxx", .56); p.chords(28, HA + HB, .09); p.line(28, MOTIF, vln, .48); p.line(32, ANSWER, vln, .48); p.line(28, MOTIF, horn, .4, -12); p.aah(32, HB, .1); p.drone(36, 2, .3); p.put("drum", 36, O.one("gongp", 2, .8, 12), .4); return p
def sands():
    """Партия, вторая. Медленная, про потерю: солирующая скрипка, виолончели, хор."""
    p = Piece(66, 33); p.drone(0, 2, .28); p.bass(2, HB + HA, .28); p.chords(2, HB + HA, .09, -12); p.line(2, ANSWER, cel, .5, -12); p.line(6, MOTIF, solo, .42); p.drums(2, 8, "X.....f.", .42); p.bell(2, ANSWER[:1] + ANSWER[3:4], .18)
    p.bass(10, HA + HB, .32); p.aah(10, HA + HB, .1, vowel="u"); p.sing("voice", 10, MOTIF, .5); p.line(14, ANSWER, solo, .46); p.sing("duduk", 14, ANSWER, .3, -12, "o"); p.drums(10, 8, "X..f..m.", .45); p.ost(14, HB, .45, 12, 1, .4); p.roll(17, 1, .5)
    p.hit(18, .75); p.bass(18, HA + HB, .45); p.aah(18, HA + HB, .14); p.chords(18, HA + HB, .12, 12); p.line(18, MOTIF, horn, .5, -12); p.line(18, MOTIF, vln, .5, 12); p.line(22, ANSWER, vln, .55, 12); p.line(22, ANSWER, horn, .5); p.ost(18, HA + HB, .5); p.drums(18, 8, "X.fmX.x.X.fmXxxx", .55)
    p.bass(26, HB, .3); p.sing("voice", 26, ANSWER, .45); p.aah(26, HB, .07, vowel="u"); p.pluck(26, ANSWER, .2, -12); p.drone(30, 3, .28); p.put("drum", 30, O.one("gongp", 2, .8, 12), .3); return p
def edge():
    """До победы одна карта: погоня."""
    p = Piece(112, 48, .12); H = HA + HB
    for i, v in ((0, .75), (8, .9), (24, 1.), (32, 1.)): p.hit(i, .7 * v); p.bass(i, H, .42); p.ost(i, H, .62 * v); p.drums(i, 8, "X.xmX.xdX.xXm.xx", .56 * v); p.drums(i, 8, "..d.d.a...d.d.a.", .5 * v)
    p.line(8, MOTIF, horn, .55, -12); p.line(12, ANSWER, horn, .55, -12); p.ost(8, H, .22, 24); p.aah(8, H, .1); p.sing("voice", 4, MOTIF, .4)
    p.hit(16, .8); p.bass(16, HB * 2, .4); p.aah(16, HB * 2, .15); p.drums(16, 8, "X.......X...f.m.", .55); p.sing("voice", 16, ANSWER, .5); p.sing("voice", 20, MOTIF, .5); p.ost(20, HB, .55, grow=.6); p.roll(22, 2, .6)
    p.line(24, MOTIF, horn, .75); p.line(28, ANSWER, horn, .75); p.line(28, ANSWER, tpt, .3); p.chords(0, H, .1); p.chords(8, H, .1); p.line(24, MOTIF, tpt, .3); p.aah(24, H, .16); p.ost(24, H, .24, 24); p.chords(24, H, .09, 12)
    p.line(32, MOTIF, vln, .55, 12); p.line(36, ANSWER, vln, .55, 12); p.line(32, MOTIF, horn, .55); p.line(36, ANSWER, horn, .55); p.aah(32, H, .17); p.ost(32, H, .24, 24)
    T = HA + HA[:1] * 4; p.hit(40); p.bass(40, T, .42); p.ost(40, T, .6); p.drums(40, 8, "X.xmX.xdX.xXm.xx", .56); p.pluck(44, MOTIF, .3, -12); return p
ALL = dict(main=main, court=court, sands=sands, edge=edge)
def wav(p, x, peak=.8): x = x / max(1e-9, abs(x).max()) * peak; wavfile.write(p, SR, (x * 32767).astype("<i2"))
if __name__ == "__main__":
    for n in sys.argv[1:] or ALL:
        p = ALL[n]()
        for k, t in p.t.items():
            wet = dict(ork=.5, drum=.42, voice=.5, choir=.4, duduk=.4)[k]; x = hall(t.x, 4.2 if k != "drum" else 3.4, wet, 5, 1.2); wavfile.write(OUT / f"{n}.{k}.raw.wav", SR, x.astype(np.float32))
            if k in ("voice", "choir", "duduk") and abs(x).max() > 0: wav(OUT / f"{n}.{k}.sketch.wav", x)
            print(n, k, f"{len(x) / SR:.0f} c rms {np.sqrt((x ** 2).mean()):.3f} пик {abs(x).max():.2f}", flush=True)
        L = [wavfile.read(OUT / f"{n}.{k}.raw.wav")[1] for k in STEMS]; m = min(map(len, L)); full = sum(x[:m] * (1.7 if k == "drum" else 1) for k, x in zip(STEMS, L)); wav(OUT / f"{n}.sketch.wav", np.tanh(full / np.percentile(abs(full), 99.9)))
