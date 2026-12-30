"""Renews the numbers of the Dragon Quest XI English Patch that the site keeps from GitHub: downloads, version, release date, files and sizes.
Run  python make/release.py  before every push. The page shows them at once, also when GitHub doesn't answer, and swaps in newer ones when it does."""
import datetime, json, os, re, sys, urllib.request

DATA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'js', 'data.js')
KINDS = r'android.*\.apk$|linux|patch_v[\d.]+\.zip$'   # the files the page lists


def ask(url):
    q = urllib.request.Request(url, headers={'Accept': 'application/vnd.github+json', 'User-Agent': 'website-build'})
    return json.load(urllib.request.urlopen(q, timeout=20))


s = open(DATA, encoding='utf8', newline='').read()
repo = re.search(r'github: "([^"]+)"', s)[1]
try:
    rel, n = [], 1
    while True:
        part = ask(f'https://api.github.com/repos/{repo}/releases?per_page=100&page={n}'); rel += part; n += 1
        if len(part) < 100: break
    top = ask(f'https://api.github.com/repos/{repo}/releases/latest')
except Exception as e:
    sys.exit(f'GitHub did not answer ({e}). Nothing changed; the stored numbers stay.')

old = json.loads(re.search(r'last: (\{.*\}),', s)[1])
new = dict(downloads=max(old['downloads'], sum(a['download_count'] for r in rel for a in r['assets'])), seen=datetime.date.today().isoformat(),
           tag=top['tag_name'], date=top['published_at'], url=top['html_url'],
           assets=[dict(name=a['name'], url=a['browser_download_url'], size=a['size']) for a in top['assets'] if re.search(KINDS, a['name'], re.I)])
s = s.replace(re.search(r'last: \{.*\},', s)[0], 'last: ' + json.dumps(new, ensure_ascii=False) + ',')
i = s.index('id: "dqxi-english-patch"')
was = re.search(r'version: "([^"]+)"', s[i:])[1]
if was != new['tag']:
    s = s[:i] + s[i:].replace(f'version: "{was}"', f'version: "{new["tag"]}"', 1).replace(f'["Patch", "{was}"]', f'["Patch", "{new["tag"]}"]', 1)
    print(f'New version {new["tag"]} (was {was}). Still to do by hand: its news line, its "New in" part, and the title screen add-on if it changed.')
open(DATA, 'w', encoding='utf8', newline='').write(s)
print(f'{new["downloads"]:,} downloads (was {old["downloads"]:,}), {new["tag"]} of {new["date"][:10]}, {len(new["assets"])} files')
