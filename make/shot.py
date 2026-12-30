"""Puts a screenshot on the site in its true colors.
  python make/shot.py SOURCE.png img/apps/name.webp WIDTH [left,top,right,bottom]
Some handhelds save screenshots in Display P3 with a tag; a WebP without that tag looks washed out in a browser.
This converts to sRGB and remembers the source in tools/thor.json (stays on this PC), so check.py can compare."""
import io, json, os, sys
from PIL import Image, ImageChops, ImageCms, ImageStat
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); LIST = os.path.join(R, 'tools', 'thor.json')
SRGB = ImageCms.createProfile('sRGB'); turns = {}
GRASS = 'img/games/ds-hg-after.webp', 'img/games/ds-hg-pg-path.webp', 'img/games/ds-ss-pg-path.webp',      # New Bark Town's own grass has the color of washed-out mint; compared with the DS's frame by hand
known = lambda: json.load(open(LIST, encoding='utf8')) if os.path.exists(LIST) else {}


def rgb(im, raw=False):
    p = im.info.get('icc_profile'); out = im.convert('RGB')
    if raw or not p: return out
    if p not in turns: turns[p] = ImageCms.buildTransform(ImageCms.ImageCmsProfile(io.BytesIO(p)), SRGB, 'RGB', 'RGB', ImageCms.Intent.RELATIVE_COLORIMETRIC)
    return ImageCms.applyTransform(out, turns[p])


def washed(im):
    """how much of the picture is Luma's mint as it looks when the tag was lost (#6AD09D, #75D5A7 instead of #34D399, #4AD8A3), in thousandths"""
    s = im.convert('RGB'); n = 0
    for c in ((106, 208, 157), (117, 213, 167)):
        d = ImageChops.difference(s, Image.new('RGB', s.size, c)).split(); m = ImageChops.lighter(ImageChops.lighter(d[0], d[1]), d[2]); n += sum(m.histogram()[:4])
    return 1000 * n / (s.width * s.height)


def faults():
    out = []
    for d in ('img', 'video', 'guide'):
        for a, _, fs in os.walk(os.path.join(R, d)):
            for f in fs:
                if not f.endswith(('.webp', '.png', '.jpg')): continue
                p = os.path.relpath(os.path.join(a, f), R).replace(os.sep, '/'); im = Image.open(os.path.join(a, f)); prof = im.info.get('icc_profile')
                if prof and 'srgb' not in ImageCms.getProfileDescription(ImageCms.ImageCmsProfile(io.BytesIO(prof))).lower().replace('srgb transfer', ''): out.append((p, 'is not in sRGB'))
                elif p not in GRASS and im.width >= 500 and washed(im) > 2: out.append((p, 'has washed-out colors: put it on the site with make/shot.py'))
    for p, (src, box) in known().items():
        if not (os.path.exists(src) and os.path.exists(os.path.join(R, p))): continue
        small = lambda i: i.resize((96, 72), Image.BOX); im = Image.open(src); cut = lambda i: i.crop(box) if box else i
        now, right, wrong = small(Image.open(os.path.join(R, p)).convert('RGB')), small(cut(rgb(im))), small(cut(rgb(im, True)))
        off = lambda a, b: sum(ImageStat.Stat(ImageChops.difference(a, b)).mean)
        if off(right, wrong) > .6 and off(now, wrong) < off(now, right) and off(now, wrong) < 12: out.append((p, 'lost the colors of its screenshot: put it on the site with make/shot.py'))
    return out


if __name__ == '__main__':
    if len(sys.argv) < 4: sys.exit(__doc__)
    src, to, w = os.path.abspath(sys.argv[1]).replace(os.sep, '/'), sys.argv[2], int(sys.argv[3]); box = [int(v) for v in sys.argv[4].split(',')] if len(sys.argv) > 4 else None
    im = Image.open(src); tag = im.info.get('icc_profile'); im = rgb(im); im = im.crop(box) if box else im
    im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(os.path.join(R, to), quality=86, method=6); print(to, 'converted to sRGB' if tag else 'was sRGB already')
    L = known(); L.pop(to, 0)
    if tag: L[to] = [src, box]
    os.makedirs(os.path.dirname(LIST), exist_ok=True); json.dump(L, open(LIST, 'w', encoding='utf8'), indent=0)
