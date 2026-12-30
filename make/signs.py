"""Puts Luma's new signs over the old ones in every picture of the site: Wi-Fi (a dot and three bars), in the status bar and anywhere else (make/wifi.py), and on Home L1 R1 L2 R2 L3 R3 (make/buttons.py).
  python make/signs.py          blend it in; can run again at any time
  python make/signs.py back     put the untouched pictures back
The untouched pictures wait in tools/signs (stays on this PC). A picture taken with the new sign is left alone.
make/check.py asks old() whether a picture still shows the old sign. The clips in video/clips get it too, from their still (the sign has to stand still in them).
Needs Pillow, numpy, scipy and opencv-python, and ffmpeg for the clips."""
import hashlib, json, os, shutil, subprocess, sys
import cv2, numpy as np
import buttons, wifi
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from scipy.optimize import minimize
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); H = os.path.join(R, 'make', 'signs'); KEEP = os.path.join(R, 'tools', 'signs')
SKIP = ('img/ui/s_', 'img/ui/ff_', 'img/ui/x_', 'img/img/')   # the drawn signs themselves, and the folder fronts with a console drawn on them
OLD, NEW = (Image.open(os.path.join(H, f)).convert('RGBA') for f in ('wifi_old.webp', 'wifi_new.png'))
OLD_BOX, NEW_BOX = .805, 377 / 512          # how much of each drawing is the sign's own box
BLUE = ((108, 184, 255), (42, 124, 230)); PRISM = ((95, 177, 255), (90, 86, 238))    # from top to bottom
PLACES = [(.030, .659, .016), (.031, .658, .015), (.036, .592, .020), (.040, .547, .017), (.040, .554, .018)]    # size, left, top in shares of the width
md5 = lambda p: hashlib.md5(open(p, 'rb').read()).hexdigest(); cache = {}


def load(n): p = os.path.join(KEEP, n); return json.load(open(p, encoding='utf8')) if os.path.exists(p) else {}
def store(n, d): os.makedirs(KEEP, exist_ok=True); json.dump(d, open(os.path.join(KEEP, n), 'w', encoding='utf8'), indent=0, sort_keys=True)


def drawing(which, n):
    """gray picture and mask of a drawing whose old size would be n"""
    if (which, n) not in cache:
        s = n if which == 'old' else round(n * OLD_BOX / NEW_BOX); a = np.asarray((OLD if which == 'old' else NEW).resize((s, s), Image.LANCZOS))
        cache[which, n] = cv2.cvtColor(a[..., :3], cv2.COLOR_RGB2GRAY).astype(np.float32), (a[..., 3] > 200).astype(np.float32)
    return cache[which, n]


def score(g, which, n, cx, cy, reach):
    t, m = drawing(which, n); s = t.shape[0]; x, y = max(0, int(cx - s / 2 - reach)), max(0, int(cy - s / 2 - reach)); c = g[y:y + s + 2 * reach, x:x + s + 2 * reach]
    if c.shape[0] < s or c.shape[1] < s: return 0, 0, 0
    r = cv2.matchTemplate(c, t, cv2.TM_CCOEFF_NORMED, mask=m); r[~np.isfinite(r) | (r > 1.01)] = -1; _, v, _, p = cv2.minMaxLoc(r); return float(v), x + p[0] + s / 2, y + p[1] + s / 2


def find(im):
    """(size, middle x, middle y) of an old sign in the picture, or None"""
    a = np.asarray(im.convert('RGB')); g = cv2.cvtColor(a, cv2.COLOR_RGB2GRAY).astype(np.float32); h = cv2.cvtColor(a, cv2.COLOR_RGB2HSV); W = im.width; best = (0,)
    def look(n0, cx, cy):
        nonlocal best
        for n in range(max(16, int(n0 * .9)), min(120, int(n0 * 1.1) + 2)):
            v, x, y = score(g, 'old', n, cx, cy, max(4, n // 5))
            if v > best[0]: best = (v, n, x, y)
    for s, x, y in PLACES: look(s * W, (x + s / 2) * W, (y + s / 2) * W)
    if best[0] < .85:
        b = ((h[..., 0] >= 98) & (h[..., 0] <= 132) & (h[..., 1] > 45) & (h[..., 2] > 60)).astype(np.uint8)
        for k in (3, 7):
            for x, y, w, t, _ in cv2.connectedComponentsWithStats(cv2.dilate(b, np.ones((k, k), np.uint8)))[2][1:]:
                if 14 <= w <= 100 and .55 < t / w < 1.15: look(w / .78, x + w / 2, y + t / 2)
    if best[0] < .85: return None
    v, n, x, y = best; return None if score(g, 'new', n, x, y, 4)[0] > v else (n, x, y)


def part(d, size, cx, cy, W, Hh):
    """a drawing at a broken size and place, on an empty picture of the size W x Hh"""
    k = 4; a = np.asarray(d.resize((round(size * k),) * 2, Image.LANCZOS)).astype(np.float32); a[..., :3] *= a[..., 3:] / 255; s = size / a.shape[0]
    big = cv2.warpAffine(a, np.float32([[s * k, 0, (cx - size / 2) * k], [0, s * k, (cy - size / 2) * k]]), (W * k, Hh * k), flags=cv2.INTER_LINEAR); return cv2.resize(big, (W, Hh), interpolation=cv2.INTER_AREA)


def blend(im, at):
    n, X, Y = at; r = int(n * .72) + 4; x0, y0 = max(0, int(X) - r), max(0, int(Y) - r); a = np.asarray(im.convert('RGB')).astype(np.float32); c = a[y0:y0 + 2 * r, x0:x0 + 2 * r]; hh, ww = c.shape[:2]; g = cv2.cvtColor(c.astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32)
    # the exact size and place, in parts of a pixel
    def off(p):
        d = part(OLD, p[0], p[1], p[2], ww, hh); m = d[..., 3] > 215; u, v = cv2.cvtColor(np.clip(d[..., :3], 0, 255).astype(np.uint8), cv2.COLOR_RGB2GRAY)[m].astype(np.float32), g[m]; return -np.corrcoef(u, v)[0, 1]
    s, cx, cy = minimize(off, (n, X - x0, Y - y0), method='Nelder-Mead', options=dict(initial_simplex=[(n, X - x0, Y - y0), (n + 1, X - x0, Y - y0), (n, X - x0 + .7, Y - y0), (n, X - x0, Y - y0 + .7)], xatol=.03, fatol=1e-5)).x
    d = part(OLD, s, cx, cy, ww, hh); box = s * OLD_BOX; at = lambda u, w: c[int(round(cy + (w - 50) / 100 * box)), int(round(cx + (u - 50) / 100 * box))]
    # how bright the picture shows the white rim (less than 1 behind a pop-up), and whose blue it is
    white = (d[..., 3] > 250) & (d[..., 0] > 250); f = min(1, float(np.median(c[white].mean(1))) / 250) if white.any() else 1; f = 1 if f > .93 else f
    dot = at(50, 78); top, low = PRISM if dot[0] > dot[1] * .8 else BLUE
    # what was behind the old sign: from the bar left and right of it, row by row
    size = box / NEW_BOX; e = part(NEW, size, cx, cy, ww, hh); hide = cv2.dilate((d[..., 3] > 2).astype(np.float32), np.ones((5, 5))); xs = np.where(hide.any(0))[0]; l, rr = max(2, xs[0] - 1), min(ww - 3, xs[-1] + 1)
    L, Q = c[:, l - 2:l + 1].mean(1), c[:, rr:rr + 3].mean(1); w = np.clip((np.arange(ww) - l) / (rr - l), 0, 1)[None, :, None]; plain = L[:, None] * (1 - w) + Q[:, None] * w; hide = np.clip(cv2.GaussianBlur(hide, (0, 0), .8), 0, 1)[..., None]; out = c * (1 - hide) + plain * hide
    # the new sign in this picture's blue and brightness
    t = np.clip(((np.arange(hh) - cy) / box * 100 + 50 - 8) / 84, 0, 1)[:, None, None]; G = lambda p, q: np.float32(p) * (1 - t) + np.float32(q) * t; al = e[..., 3:] / 255; col = e[..., :3] / np.maximum(al, 1e-3)
    was = G(*BLUE); ink = np.clip((255 - col[..., :1]) / (255 - was[..., :1]), 0, 1) * np.clip((al - .5) * 2, 0, 1) * (col[..., 2:] > 150); col = col + ink * (G(top, low) - was); out = out * (1 - al) + np.clip(col, 0, 255) * f * al
    a[y0:y0 + 2 * r, x0:x0 + 2 * r] = out; return Image.fromarray(np.clip(np.round(a), 0, 255).astype(np.uint8))


BUILT = 'video/clips/guide.webp', 'video/clips/guide_dark.webp', 'img/ui/hello.webp', 'img/ui/hello_dark.webp'      # how Luma says hello: built with today's signs already in it, so nothing is put on top


def pictures():
    for top in ('img', 'video', 'tools/made'):
        for d, _, fs in os.walk(os.path.join(R, top)):
            for f in sorted(fs):
                p = os.path.relpath(os.path.join(d, f), R).replace(os.sep, '/')
                if f.endswith('.webp') and not p.startswith(SKIP): yield p


def elsewhere(ps):
    """{file: old Wi-Fi signs anywhere in it}, found by their shape; remembers what it looked at"""
    seen = load('shapes.json'); k = {p: md5(p) for p in ps}; new = [p for p in ps if k[p] not in seen]
    if len(new) > 8:
        with ThreadPoolExecutor(min(6, os.cpu_count() or 1)) as ex: found = list(ex.map(wifi.in_file, new, chunksize=4))
    else: found = [wifi.in_file(p) for p in new]
    for p, f in zip(new, found): seen[k[p]] = [[float(v) for v in x] for x in f]
    if new: store('shapes.json', seen)
    return {p: seen[k[p]] for p in ps}


def turn(im, p, more=()):
    """the picture with the new signs, or None when it has no old one; more: old Wi-Fi signs outside the status bar"""
    at, keys = find(im) if im.width >= 350 else None, buttons.find(im)
    more = [q for q in more if not at or abs(q[1] - at[1]) > at[0] or abs(q[2] - at[2]) > at[0]]
    if not at and not keys and not more: return None
    if at: im = blend(im, at)
    if more: im = wifi.blend(im, more)
    return buttons.blend(im, keys, buttons.color(p), buttons.dim(p)) if keys else im


def old():
    """pictures that still show the old sign; remembers what it looked at"""
    seen, now, out, done = load('seen.json'), {}, [], load('done.json')
    for p in pictures():
        if p.startswith('tools') or p in BUILT: continue
        k = md5(os.path.join(R, p))
        if done.get(p) == k: continue
        k2 = k + ' 2'; now[k2] = seen[k2] if k2 in seen else bool((im := Image.open(os.path.join(R, p))).width >= 350 and (find(im) or buttons.find(im))); k = k2
        if now[k]: out.append(p)
    store('seen.json', now); every = [os.path.join(R, p) for p in pictures() if not p.startswith('tools')] + [os.path.join(d, f) for d, _, fs in os.walk(os.path.join(R, 'video')) for f in fs if f.endswith('.mp4') and shutil.which('ffmpeg')]
    return sorted({*out, *(os.path.relpath(p, R).replace(os.sep, '/') for p, f in elsewhere(every).items() if f)})


def clip(p, done):
    """the still of a clip has the new sign: put the same spot over the whole clip"""
    v = p[:-5] + '.mp4'; here, safe = os.path.join(R, v), os.path.join(KEEP, v)
    if not os.path.exists(here): return
    if not (done.get(v) == md5(here) and os.path.exists(safe)): shutil.copyfile(here, safe)
    was, now = (np.asarray(Image.open(q).convert('RGB')).astype(int) for q in (os.path.join(KEEP, p), os.path.join(R, p)))
    im = Image.open(os.path.join(KEEP, p)); m = np.zeros(was.shape[:2], np.float32)
    for n, x, y in [q for q in (find(im), *buttons.find(im).values()) if q]:
        r = int(n * .78); x, y = int(x), int(y); a, b = max(0, y - r), max(0, x - r); m[a:y + r, b:x + r] = np.maximum(m[a:y + r, b:x + r], (np.abs(now - was).max(2) > 3)[a:y + r, b:x + r])
    m = cv2.GaussianBlur(cv2.dilate(m, np.ones((5, 5))), (0, 0), 1)
    f = os.path.join(KEEP, 'spot.png'); Image.fromarray(np.dstack([now, m * 255]).astype(np.uint8), 'RGBA').save(f)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', safe, '-i', f, '-filter_complex', '[1]scale=out_color_matrix=bt709:out_range=tv,format=yuva420p[s];[0][s]overlay=format=yuv420,setparams=range=tv:colorspace=bt709:color_primaries=bt709:color_trc=bt709', '-c:v', 'libx264', '-crf', '19', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', here], check=True); os.remove(f); done[v] = md5(here); print(v, 'too')


if __name__ == '__main__':
    done = load('done.json'); back = sys.argv[1:] == ['back']; n = 0
    whole = lambda p: os.path.join(KEEP, p) if done.get(p) == md5(os.path.join(R, p)) and os.path.exists(os.path.join(KEEP, p)) else os.path.join(R, p)
    spots = {} if back else elsewhere([whole(p) for p in pictures()])
    for p in list(pictures()):
        here, safe = os.path.join(R, p), os.path.join(KEEP, p)
        if p in BUILT: continue
        ours = done.get(p) == md5(here) and os.path.exists(safe)
        if back:
            for q in (p, p[:-5] + '.mp4'):
                a, b = os.path.join(R, q), os.path.join(KEEP, q)
                if q in done and os.path.exists(b) and done[q] == md5(a): shutil.copyfile(b, a); done.pop(q); n += 1
            continue
        im = Image.open(safe if ours else here)
        if (new := turn(im, p, spots[safe if ours else here])) is None: continue
        if not ours: os.makedirs(os.path.dirname(safe), exist_ok=True); shutil.copyfile(here, safe)
        new.save(here, quality=90, method=6); done[p] = md5(here); n += 1
        if p.startswith('video/clips/'): clip(p, done)
        if '-v' in sys.argv: print(p, sorted(buttons.find(im)), spots[safe if ours else here])
    store('done.json', done); print(n, 'pictures put back' if back else 'pictures show the new sign')
