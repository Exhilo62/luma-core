"""Home's button signs (L1 R1 L2 R2 L3 R3) as Luma draws them now: one color in each look, solid letters, a thin white edge.
Used by signs.py: find() says where the old ones stand in a picture, blend() puts the new ones there. Only Home has them: the signs in
the bars of Luma's other screens stay as they are."""
import os
import cv2, numpy as np
from PIL import Image
H = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'signs'); PIC = {}; cache = {}
RIM = 512 / 360                                 # the drawing with its edge, against the sign's box
MINT, DARK = (0x20, 0x83, 0x5F), (0x23, 0x26, 0x2D)
# where to look, in shares of the width (y from the top; under 0: from the bottom)
TOP = dict(L2=(.045, .16, 0, .085), R2=(.20, .80, 0, .085)); LOW = dict(L1=(.0, .46, -.09, 0), R1=(.03, .80, -.09, 0))
SIZE = dict(top=(.0125, .034))


def pic(n):
    if n not in PIC: PIC[n] = Image.open(os.path.join(H, n + '.png')).convert('RGBA')
    return PIC[n]


def shape(name, n):
    # the screenshots were taken before the letters got clearer: they are found by the letters they have
    if (name, n) not in cache:
        a = np.asarray(pic(name + '_was').resize((n, n), Image.LANCZOS)).astype(np.float32); inside = cv2.erode((a[..., 3] > 235).astype(np.uint8), np.ones((3, 3), np.uint8)); cache[name, n] = a[..., :3].mean(2), inside.astype(np.float32)
    return cache[name, n]


def seek(g, name, box, sizes):
    W = g.shape[1]; Hh = g.shape[0]; x0, x1 = int(box[0] * W), int(box[1] * W); y0, y1 = ((int(Hh + box[2] * W), Hh) if box[2] < 0 else (int(box[2] * W), int(box[3] * W))); c = g[max(0, y0):y1, x0:x1]; best = (0,)
    for n in range(max(9, round(sizes[0] * W)), round(sizes[1] * W) + 1):
        t, m = shape(name, n)
        if c.shape[0] < n or c.shape[1] < n: continue
        r = np.abs(cv2.matchTemplate(c, t, cv2.TM_CCOEFF_NORMED, mask=m)); r[~np.isfinite(r) | (r > 1.01)] = 0; _, v, _, p = cv2.minMaxLoc(r); v *= 1 - .15 / n
        if v > best[0]: best = (float(v), n, x0 + p[0] + n / 2, max(0, y0) + p[1] + n / 2)
    return best


# Home on a Thor, in shares of the width: where a sign stands on a game's picture its letters were too faint to find
THOR = dict(L2=(.0193, .0768, .0304), R2=(.0197, .5771, .0306), L1=(.0221, .0396, .5325), R1=(.0221, .0668, .5325)); ONE = dict(L1=(.0155, .3435, .5168), R1=(.0155, .6562, .5168)); THOR_BAR = dict(L3=(.0322, .0687, .0651), R3=(.0322, .9313, .0651))


def find(im):
    """{sign: (size of its box, middle x, middle y)} in a picture of Home, else nothing"""
    W = im.width; wide = W / im.height
    if W < 350 or not 1.05 < wide < 2: return {}
    g = cv2.cvtColor(np.asarray(im.convert('RGB')), cv2.COLOR_RGB2GRAY).astype(np.float32); near = lambda v, q: abs(v[2] / W - q[1]) < .0035 and abs(v[3] / W - q[2]) < .0035; take = lambda v: v[1:]
    if 1.05 < wide < 1.3:
        f = {k: seek(g, k, (q[1] - .024, q[1] + .024, q[2] - .024, q[2] + .024), (q[0] * .9, q[0] * 1.1)) for k, q in THOR_BAR.items()}
        return {k: (THOR_BAR[k][0] * W, v[2], v[3]) for k, v in f.items()} if all(v[0] > (.7 if W < 500 else .9) and near(v, THOR_BAR[k]) for k, v in f.items()) else {}
    f = {k: seek(g, k, b, SIZE['top']) for k, b in {**TOP, **LOW}.items()}; hint = f['L1'][0] > .9 and f['R1'][0] > .9
    if hint and all(near(f[k], THOR[k]) for k in LOW): return {k: (q[0] * W, q[1] * W, q[2] * W) for k, q in THOR.items()}
    if f['L2'][0] < .92 or f['R2'][0] < .75 or abs(f['L2'][3] - f['R2'][3]) > 2: return {}
    n = (f['L2'][1] + f['R2'][1]) / 2; out = {k: (n, *f[k][2:]) for k in TOP}
    if hint: out.update({k: take(f[k]) for k in LOW})
    if near(f['L2'], (0, .085, .038)) and near(f['R2'], (0, .5, .038)): out.update({k: (q[0] * W, q[1] * W, q[2] * W) for k, q in ONE.items()})      # one screen: beside the bar
    return out


FIXED = dict(mint=MINT, prism=(0x6B, 0x5E, 0xFE), prism_dark=(0x78, 0x61, 0xDF))      # as the app has them
# each other look's own color, as its pictures show it; any other picture of Home is mint
LOOKS = dict(prism_dark='prism_dark', prism='prism', soft_dark=(186, 166, 246), soft=(173, 139, 236), aurora=(133, 243, 253), circuit=(2, 234, 252), float=(104, 144, 247), midnight=(1, 233, 255), garden=(250, 114, 85), pixel=(253, 214, 104))
def color(path): f = os.path.basename(path); return next((c for k, c in LOOKS.items() if k in f), 'mint')
def dim(path): return .572 if 'apps/game_menu' in path else 1       # behind a pop-up


def lum(c): v = [(x / 255 / 12.92 if x / 255 <= .03928 else ((x / 255 + .055) / 1.055) ** 2.4) for x in c]; return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]
def contrast(a, b): x, y = sorted((lum(a), lum(b))); return (y + .05) / (x + .05)
def mix(a, b, k): return tuple(p + (q - p) * k for p, q in zip(a, b))
def shade(c):
    """the app's own rule (kit/KeyColor.one): deep enough for white letters; one that would go brown or gray stays and has dark ones"""
    r, g, b = c; warm = r >= g > r * .5 and b < g * .75
    for i in range((12 if warm else 21) + 1):
        x = mix(c, (0, 0, 0), i / 50)
        if contrast((255, 255, 255), x) >= 4.5: return x, (255, 255, 255)
    for i in range(51):
        x = mix(c, (255, 255, 255), i / 50)
        if contrast(DARK, x) >= 4.5: return x, DARK
    return c, DARK


def blend(im, at, color, dim=1):
    """color: the look's own; dim: how bright the picture is behind a pop-up"""
    fill, ink = (FIXED[color], (255, 255, 255)) if color in FIXED else shade(color); a = np.asarray(im.convert('RGB')).astype(np.float32); H_, W_ = a.shape[:2]
    for k, (n, X, Y) in at.items():
        r = int(n * .9) + 6; x0, y0 = max(0, int(X) - r), max(0, int(Y) - r); c = a[y0:y0 + 2 * r, x0:x0 + 2 * r]; hh, ww = c.shape[:2]; cx, cy = X - x0, Y - y0
        def lay(p, s):
            q = 4; d = np.asarray(p.resize((round(s * q),) * 2, Image.LANCZOS)).astype(np.float32); d[..., :3] *= d[..., 3:] / 255; f = s / d.shape[0]
            return cv2.resize(cv2.warpAffine(d, np.float32([[f * q, 0, (cx - s / 2) * q], [0, f * q, (cy - s / 2) * q]]), (ww * q, hh * q), flags=cv2.INTER_LINEAR), (ww, hh), interpolation=cv2.INTER_AREA)
        # the old L2 and R2 had a dark outline on a picture, so more is taken off there
        hide = cv2.dilate((lay(pic(k + '_plain'), n)[..., 3] > 8).astype(np.uint8), np.ones((11, 11) if k in TOP and W_ >= 900 else (5, 5), np.uint8)); bare = cv2.inpaint(np.clip(c, 0, 255).astype(np.uint8), hide, 4, cv2.INPAINT_TELEA).astype(np.float32); s = cv2.GaussianBlur(hide.astype(np.float32), (0, 0), .7)[..., None]; c = c * (1 - s) + bare * s
        e = lay(pic(k + '_rim'), n * RIM); al = e[..., 3:] / 255; col = e[..., :3] / np.maximum(al, 1e-3)
        # the drawing is mint with white: how white a dot is says how much of the letters or the edge it has
        w = np.clip((col - np.float32(MINT)).mean(2) / (255 - np.mean(MINT)), 0, 1); box = lay(pic(k + '_plain'), n * .985)[..., 3:] / 255; shadow = (al < .55) & (box < .02)
        inner = np.float32(fill) * (1 - w[..., None]) + np.float32(ink) * w[..., None]; outer = np.float32(fill) * (1 - w[..., None]) + 255 * w[..., None]
        core = cv2.erode((lay(pic(k + '_plain'), n)[..., 3] > 200).astype(np.uint8), np.ones((3, 3), np.uint8)); far = cv2.GaussianBlur(core.astype(np.float32), (0, 0), .5)[..., None]
        new = np.where(shadow, col, outer * (1 - far) + inner * far); a[y0:y0 + 2 * r, x0:x0 + 2 * r] = c * (1 - al) + new * dim * al
    return Image.fromarray(np.clip(np.round(a), 0, 255).astype(np.uint8))
