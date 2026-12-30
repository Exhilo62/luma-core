"""The Wi-Fi sign anywhere else in a picture (a row in Luma Play, a small picture in a picture): finds the old one, a dot and two bars, by its shape in any color and size, and puts the new one there in the same colors. Used by signs.py and check.py."""
import glob, os, subprocess, tempfile
import cv2, numpy as np
from PIL import Image
from scipy.optimize import minimize
H = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'signs')
_o = np.asarray(Image.open(os.path.join(H, 'wifi_old.webp')).convert('RGBA')).astype(int); _all = ((_o[..., 3] > 200) & (_o[..., 2] - _o[..., 0] > 60)).astype(np.uint8) * 255
_y, _x = np.where(_all); INK = _all[_y.min():_y.max() + 1, _x.min():_x.max() + 1]; WIDE = INK.shape[1] / _all.shape[1]      # the old sign without its rim; its width in shares of the drawing
OLD_BOX, NEW_BOX = .805, 377 / 512; BLUE = ((108, 184, 255), (42, 124, 230)); SIZES = sorted({round(11 * 1.07 ** i) for i in range(34)}); SURE = .86      # old ones match with .90 and more, new ones with less than .80


def shape(w):
    t = cv2.resize(INK, (w, round(w * INK.shape[0] / INK.shape[1])), interpolation=cv2.INTER_AREA); m = max(1, round(w * .1)); return cv2.copyMakeBorder(t, m, m, m, m, cv2.BORDER_CONSTANT, value=0).astype(np.float32)


def find(im):
    """[(width, middle x, middle y)] of the old signs in a picture"""
    a = np.asarray(im.convert('RGB')); planes = cv2.cvtColor(a, cv2.COLOR_RGB2GRAY).astype(np.float32), a.max(2).astype(np.float32) - a.min(2); hits, keep = [], []
    for w in SIZES:
        k = 1 if w < 26 else 24 / w; t = shape(max(11, round(w * k))); th, tw = t.shape
        for p in planes:
            q = p if k == 1 else cv2.resize(p, None, fx=k, fy=k, interpolation=cv2.INTER_AREA)
            if q.shape[0] < th or q.shape[1] < tw: continue
            r = np.abs(cv2.matchTemplate(q, t, cv2.TM_CCOEFF_NORMED)); r[~np.isfinite(r) | (r > 1.01)] = 0; flat = cv2.blur(q * q, (tw, th)) - cv2.blur(q, (tw, th)) ** 2
            r[flat[th // 2:th // 2 + r.shape[0], tw // 2:tw // 2 + r.shape[1]] < 60] = 0
            hits += [(float(r[y, x]), w, (x + tw / 2) / k, (y + th / 2) / k) for y, x in zip(*np.where(r > SURE))]
    for v in sorted(hits, reverse=True):
        if all(abs(v[2] - u[2]) > u[1] * .7 or abs(v[3] - u[3]) > u[1] * .7 for u in keep): keep.append(v)
    return [v[1:] for v in keep]


def in_file(p):
    """the same for a picture's file, or for a film: one moment of every second"""
    cv2.setNumThreads(1)
    if not p.endswith('.mp4'): return find(Image.open(p))
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-vf', 'fps=1', os.path.join(d, '%04d.png')], check=True); return [s for f in sorted(glob.glob(os.path.join(d, '*.png'))) for s in find(Image.open(f))]


def lay(a, wide, cx, cy, W, Hh, k=4):
    """a drawing (its colors times its cover) at a broken size and place on an empty picture"""
    s = wide / a.shape[1]; p = np.float32([[s * k, 0, (cx - wide / 2) * k], [0, s * k, (cy - s * a.shape[0] / 2) * k]])
    if s * k < 1: f = s * k; a = cv2.resize(a, None, fx=f, fy=f, interpolation=cv2.INTER_AREA); p = np.float32([[wide * k / a.shape[1], 0, p[0, 2]], [0, wide * k / a.shape[1], p[1, 2]]])
    return cv2.resize(cv2.warpAffine(a, p, (W * k, Hh * k), flags=cv2.INTER_LINEAR), (W, Hh), interpolation=cv2.INTER_AREA)


def blend(im, spots):
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    for w, X, Y in spots:
        r = int(w * 1.05) + 5; x0, y0 = max(0, int(X) - r), max(0, int(Y) - r); c = a[y0:y0 + 2 * r, x0:x0 + 2 * r].copy(); hh, ww = c.shape[:2]; g = cv2.cvtColor(np.clip(c, 0, 255).astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32); ink = INK.astype(np.float32) / 255
        def off(p):
            t = lay(ink, p[0], p[1], p[2], ww, hh); m = cv2.dilate((t > .02).astype(np.uint8), np.ones((3, 3))) > 0; return -abs(np.corrcoef(t[m], g[m])[0, 1])
        n, cx, cy = minimize(off, (w, X - x0, Y - y0), method='Nelder-Mead', options=dict(initial_simplex=[(w, X - x0, Y - y0), (w * 1.05, X - x0, Y - y0), (w, X - x0 + .8, Y - y0), (w, X - x0, Y - y0 + .8)], xatol=.02, fatol=1e-5)).x
        m = lay(ink, n, cx, cy, ww, hh); yy = np.arange(hh)[:, None]; top, dot = (m > .9) & (yy < cy - n * .2), (m > .9) & (yy > cy + n * .2)
        high, low = (np.median(c[q], axis=0) if q.any() else c[int(cy), int(cx)] for q in (top, dot)); ring = cv2.dilate((m > .02).astype(np.uint8), np.ones((3, 3))).astype(bool) & (m < .02); grow = lambda f: cv2.dilate((m > .02).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * round(n * f) + 1,) * 2)).astype(bool); far = c[grow(.34) & ~grow(.26)]
        rim = np.median(c[ring].min(1)) > np.median(far.min(1)) + 6; blue = high[2] - high[1] > 12
        if blue: high, low, rim = *(np.float32(v) for v in BLUE), True
        # the old one away: everything that belongs to it, rim and shadow too, filled from around it
        size = n / WIDE; reach = max(3, round(n * (.24 if rim else .07))) | 1; hide = cv2.dilate((m > .02).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * reach + 1,) * 2)); bare = cv2.inpaint(np.clip(c, 0, 255).astype(np.uint8), hide, 3, cv2.INPAINT_TELEA).astype(np.float32); s = cv2.GaussianBlur(hide.astype(np.float32), (0, 0), .7)[..., None]; c = c * (1 - s) + bare * s
        # the new one: the sign's box stays where it was, its middle is the middle of the old drawing
        ox, oy = cx + ((_all.shape[1] - 1) / 2 - (_x.min() + _x.max()) / 2) / _all.shape[1] * size, cy + ((_all.shape[0] - 1) / 2 - (_y.min() + _y.max()) / 2) / _all.shape[1] * size; box = size * OLD_BOX; pic = lambda f: np.asarray(Image.open(os.path.join(H, f)).convert('RGBA')).astype(np.float32) / 255
        t = np.clip(((yy - oy) / box * 100 + 42) / 84, 0, 1)[..., None]; color = high * (1 - t) + low * t
        if rim:
            e = pic('wifi_new.png'); e[..., :3] = np.where((e[..., 2:3] - e[..., :1]) > .12, 1, e[..., :3]) * e[..., 3:]; e = lay(e, box / NEW_BOX, ox, oy, ww, hh); c = c * (1 - e[..., 3:]) + e[..., :3] * 255      # rim and shadow
        i = lay(pic('wifi_plain.png')[..., 3], box, ox, oy, ww, hh)[..., None]; c = c * (1 - i) + color * i; a[y0:y0 + 2 * r, x0:x0 + 2 * r] = c
    return Image.fromarray(np.clip(np.round(a), 0, 255).astype(np.uint8))
