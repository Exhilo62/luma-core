# check.py: finds broken links, missing pictures, unused files and sizes before going live.
#   python make/check.py            local checks
#   python make/check.py --online   also asks the pack storage and the linked websites (reads only headers)
import os, re, sys, urllib.request, urllib.error
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
rd = lambda p: open(os.path.join(R, p), encoding='utf8').read()
pages = sorted(f for f in os.listdir(R) if f.endswith('.html') and not f.startswith('_'))
data, credits, home = rd('js/data.js'), rd('js/credits.js'), rd('js/home.js')
texts = {p: rd(p) for p in pages}
texts.update({'js/' + f: rd('js/' + f) for f in os.listdir(os.path.join(R, 'js'))})
texts['guide/USER_GUIDE.md'] = rd('guide/USER_GUIDE.md')
texts['css/luma.css'] = rd('css/luma.css')
bad = 0
def say(*a):
    global bad
    bad += 1
    print('  !', *a)

# every file named anywhere exists
slug = lambda s: re.sub(r'\s+', '-', re.sub(r'[^\w\s-]', '', s.lower()).strip())
used = set()
for f, t in texts.items():
    for p in re.findall(r'(?:img|video|guide|css|js)/[\w./-]+\.(?:webp|png|jpg|svg|gif|mp4|css|js|md)', t):
        used.add(p)
        if not os.path.exists(os.path.join(R, p)): say(f, 'names a missing file:', p)
# pictures whose names are put together in the code

for t in re.findall(r'\["(\w+)", "(\w+)", "[^"]+", "[^"]+"\]', home.split('const UI')[0]):
    if t[0] != 'games': used |= {f'img/ui/t_{t[0]}.webp', f'img/ui/k_{t[1]}.webp'}
for s in re.findall(r'"(\w+)"', ' '.join(re.findall(r'\["games".*?\]', home))): used.add(f'img/ui/s_{s}.webp')
for s in re.findall(r'^  (\w+): \["#', home, re.M): used |= {f'img/ui/th_{s}_t.webp', f'img/ui/th_{s}_b.webp'}
for s in re.findall(r'\["\w+", "([ks]_\w+)"', data): used.add(f'img/ui/{s}.webp')
for s in re.findall(r'head\("(\w+)"', home): used.add(f'img/ui/k_{s}.webp')
for s in re.findall(r'\["(\w+)", "[^"]+", "[^"]+", "(?:bronze|silver|gold|platinum)"', data): used.add(f'img/badges/{s}.webp')
for p in sorted(used):
    if not os.path.exists(os.path.join(R, p)): say('missing:', p)

# every link inside the website leads somewhere
ids = {p: set(re.findall(r'\bid="([^"]+)"', t)) for p, t in texts.items() if p.endswith('.html')}
ids['guide.html'] |= {slug(h) for h in re.findall(r'^#{2,3}\s+(.*)$', texts['guide/USER_GUIDE.md'], re.M)}
ids['credits.html'].add('support'); ids['project.html'] |= {'videos', 'wall'}
projects = set(re.findall(r'^\s+id: "([^"]+)"', data, re.M))
links = []
for f, t in texts.items():
    for l in re.findall(r'(?:href="|"|\()((?:[\w-]+\.html)(?:\?[\w=.-]+)?(?:#[\w-]+)?)', t): links.append((f, l))
    if f.endswith('.html'): links += [(f, f + l) for l in re.findall(r'href="(#[\w-]+)"', t)]
for a in re.findall(r'"([a-z0-9-]+)"\]', ' '.join(re.findall(r'(?:guide|dsGuide|packGuide|guideTopics): \[(.*?)\]\s*,?\n', data, re.S))): links.append(('data.js', 'guide.html#' + a))
for a in re.findall(r'\]\((#[\w-]+)\)', texts['guide/USER_GUIDE.md']): links.append(('guide', 'guide.html' + a))
for f, l in links:
    m = re.match(r'([\w-]+\.html)(?:\?id=([\w-]+))?(?:\?[\w=.-]+)?(?:#([\w-]+))?$', l)
    page, pid, anchor = m.groups()
    if page not in ids: say(f, 'links to a missing page:', l); continue
    if pid and pid not in projects: say(f, 'links to a missing project:', l)
    if anchor and anchor not in ids[page]: say(f, 'links to a missing place:', l)
for p, t in texts.items():
    if p.endswith('.html'):
        dup = [i for i in re.findall(r'\bid="([^"]+)"', t)]
        for i in {x for x in dup if dup.count(x) > 1}: say(p, 'has the id twice:', i)
        for i in re.findall(r'<img (?![^>]*\balt=)[^>]*>', t): say(p, 'picture without alt:', i[:80])

# files nobody uses, large files
keep = {'img/logo-banner.png', 'img/logo-icon.png', 'img/share.jpg', 'img/icons/icon_512.png'}  # the first two: old addresses, still named elsewhere
total = 0
for d, ds, fs in os.walk(R):
    ds[:] = [x for x in ds if x not in ('.git', '.claude', 'tools', 'make')]
    for f in fs:
        p = os.path.relpath(os.path.join(d, f), R).replace(os.sep, '/')
        s = os.path.getsize(os.path.join(d, f)); total += s
        if p.startswith(('img/', 'video/', 'guide/')) and p not in used and p not in keep: print('  unused:', p, s // 1024, 'KB')
        if s > 260_000 and not p.endswith('.mp4'): print('  large:', p, s // 1024, 'KB')
# words that don't belong here: one pattern in tools/words.txt, which stays on this PC
W = os.path.join(R, 'tools', 'words.txt')
if os.path.exists(W):
    for f, t in texts.items():
        for w in re.findall(r'\b(?:' + open(W, encoding='utf8').read().strip() + r')\b', t): say(f, 'has the word', w)
else: print('  (no tools/words.txt: words not checked)')
# colors: every picture in sRGB, none washed out
import shot
for p, w in shot.faults(): say(p, w)
# signs: no picture with Luma's old Wi-Fi sign
try:
    import signs
    for p in signs.old(): say(p, 'still shows the old Wi-Fi sign: run python make/signs.py')
except ImportError as e: print('  (signs not checked:', e, ')')
print(len(texts), 'files,', len(links), 'links,', total // 1024, 'KB with everything,', bad, 'faults')

if '--online' in sys.argv:
    import json
    host = re.search(r'packHost: "([^"]+)"', data).group(1)
    urls = [(host + '/' + f, s) for f, s in dict(re.findall(r'file: "([^"]+\.zip)", size: "([^"]+)"', data)).items()]
    urls += [(u, '') for u in sorted({u for f, t in texts.items() if f != 'guide/USER_GUIDE.md' for u in re.findall(r'"(https://[^"$`]+)"', t) if 'fonts.g' not in u and 'exhilo62.github.io' not in u and u != host})]
    for u, want in urls:
        try:
            r = urllib.request.urlopen(urllib.request.Request(u, method='HEAD', headers={'User-Agent': 'Mozilla/5.0'}), timeout=25)
            n = int(r.headers.get('Content-Length') or 0); note = ''
            if want:
                have = f'{n / 1e9:.2f} GB' if n >= 1e9 else f'{round(n / 1e6)} MB'
                note = f'{have}' + ('' if have == want else f'  BUT THE SITE SAYS {want}')
            print(' ', r.status, u, note)
        except urllib.error.HTTPError as e: print(' ', e.code, u)
        except Exception as e: print('  ??', u, type(e).__name__)
