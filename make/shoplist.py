"""Renews what the Luma Shop page lists: kinds, their words and colors, names, makers and numbers.
  python make/shoplist.py path/to/PrismDS-android BRANCH
Reads the app's own sources and the two companion lists the app reads, and writes make/shop.json. Then run make/pages.py."""
import json, os, re, subprocess, sys, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
if len(sys.argv) < 3: sys.exit(__doc__)
APP, BRANCH = sys.argv[1:3]; J = 'android/app/src/main/java/com/prismds/android/'
src = lambda p: subprocess.run(['git', '-C', APP, 'show', f'{BRANCH}:{p}'], capture_output=True, check=True).stdout.decode('utf8')
net = lambda u: json.load(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'website-build'}), timeout=30))


def seen(c, need=4.5):
    """the app's color, dark enough for white words"""
    lin = lambda x: x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4
    v = [int(c[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    while 1.05 / (.2126 * lin(v[0]) + .7152 * lin(v[1]) + .0722 * lin(v[2]) + .05) < need: v = [x * .99 for x in v]
    return '#' + ''.join(f'{round(x * 255):02X}' for x in v)


def title(n):
    """makers write some names in capitals; here every name is written the usual way"""
    n = n.strip()
    for a, b in (('FINAL FANTASY', 'Final Fantasy'), ('DRAGON QUEST', 'Dragon Quest'), ('OCTOPATH TRAVELER', 'Octopath Traveler'), ('FANTASY LIFE', 'Fantasy Life'), ('DRAGON BALL Sparking! ZERO', 'Dragon Ball: Sparking! Zero'), ('RESONANCE', 'Resonance'), ('Dave the Diver', 'Dave the Diver')): n = n.replace(a, b)
    return n


key = lambda n: re.sub(r'^(the|a) ', '', n.lower())
sort = {k: (w, i, seen(c)) for k, w, i, c in re.findall(r'^    (\w+)\("([^"]+)", "(\w+)", 0xFF(\w{6})', src(J + 'ShopSort.kt'), re.M)}
maker = {t: who for t, who in re.findall(r'"([0-9A-F]{16})" to "([^"]+)"', src(J + 'MakerList.kt'))}
names = lambda l: l[0] if len(l) == 1 else ', '.join(l[:-1]) + ' and ' + l[-1]

# companions: one row a game, with everybody who made one for it
games, total = {}, 1
def add(name, sys_, who):
    g = games.setdefault((title(name), sys_), []); g += [w for w in who if w not in g]
add('Golden Sun', 'GBA', ['Luma Core']); add('Golden Sun: The Lost Age', 'GBA', ['Luma Core'])
eden = net('https://raw.githubusercontent.com/igawa6/eden-duo-companions/main/catalog.json'); eden = eden if isinstance(eden, list) else next(v for v in eden.values() if isinstance(v, list))
for c in eden: add(c['name'], 'Switch', [*maker.get(c['titleId'].upper(), '').split('|')[1:], 'igawa6']); total += 1
for c in net('https://raw.githubusercontent.com/khumam/gba-duo-companions/main/companions.json')['companions']:
    codes = [g.get('gameCode', '') for g in c['games']]; total += 1
    s = 'GB' if codes and all(x.startswith('DMG-') for x in codes) else 'GBC' if codes and all(x.startswith(('CGB-', 'DMG-')) for x in codes) else 'GBA'
    for n in dict.fromkeys(g['title'] for g in c['games'][:2]): add(n, s, [c.get('author') or 'khumam'])
packs = json.loads(src('android/app/src/main/assets/texture_packs.json'))
mods = sorted({n for n in re.findall(r'"[0-9A-F]{16}" to \("([^"]+)" to', src(J + 'N3dsMods.kt'))}, key=key)
out = dict(sorts=sort, companions=dict(total=total, games=sorted(([n, s, names(w)] for (n, s), w in games.items()), key=lambda r: key(r[0]))),
           packs=len([p for p in packs['packs'] if p.get('creator') != '']), mods=mods,
           homebrew=[[title(h['title']), h['creator']] for h in packs['homebrew']],
           drivers=[[n, a] for n, a in re.findall(r'Source\("[^"]+", "([^"]+)", "([^"]+)"', src(J + 'ShopDrivers.kt'))])
json.dump(out, open(os.path.join(HERE, 'shop.json'), 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=1)
print(f"{total} companions for {len(games)} games, {out['packs']} packs with a named maker of {len(packs['packs'])}, {len(mods)} games with mods, {len(out['homebrew'])} homebrew, {len(out['drivers'])} driver makers")
