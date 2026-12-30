"""Pixel Luma's drawings: python make/luma_moves.py FOLDER (with luma_small.png and luma.json). Copies the sheet and writes
the numbers into js/luma.js and css/luma.css, so sheet and numbers can never be from two different days."""
import hashlib, json, os, re, shutil, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); F = sys.argv[1]
J = json.load(open(os.path.join(F, 'luma.json'), encoding='utf8')); M = J['moves']; png = os.path.join(F, 'luma_small.png')
assert J['frame'] == [141, 126] and J['columns'] == 10 and J['cell'] == 3, 'the sheet has another shape now: look at js/luma.js and css/luma.css'
use = ['idle', 'fly', 'walk', 'land', 'wave', 'point', 'cheer', 'sleepy', 'sleep']; pose = {'think': 'think', 'read': 'read', 'hello': 'hello'}
fr = lambda n: [[f['f'], f['t']] for f in M[n]['frames']]; one = lambda n: M['pose_' + n]['frames'][0]['f']
js = lambda v: json.dumps(v, separators=(',', ':')).replace(',', ', ')
out = ['  const M = {'] + [f'    {n}: {js(fr(n))},' for n in use] + ['    ' + ', '.join(f'{k}: [[{one(v)}, 30]]' for k, v in pose.items()), '  };']
still = {'idle': 0, 'walk': 0, 'land': 0, 'fly': 0, 'wave': one('hello'), 'point': one('point'), 'guide': one('point'), 'cheer': one('cheer'), 'sleep': one('sleep'), 'sleepy': fr('sleepy')[0][0], 'think': one('think'), 'read': one('read'), 'hello': one('hello')}
out.append('  const STILL = { ' + ', '.join(f'{k}: {v}' for k, v in still.items()) + ' };')
out.append('  const HOP = { ' + ', '.join(f"{n}: [{M[n]['hop']['after']}, {M[n]['hop']['frames']}, {M[n]['hop']['cells']}]" for n in use if 'hop' in M[n]) + ' };   // after which tick, for how many, how high in cells')
def put(path, pat, new):
    p = os.path.join(R, path); s = open(p, encoding='utf8').read(); s, n = re.subn(pat, lambda m: new, s, flags=re.S); assert n == 1, (path, pat, n); open(p, 'w', encoding='utf8', newline='\n').write(s)
put('js/luma.js', r'(?<=/\* moves: make/luma_moves\.py \*/\n).*?(?=\n  /\* end of moves \*/)', '\n'.join(out))
put('js/luma.js', r'luma_sheet\.png, \d+ pictures', f"luma_sheet.png, {J['frames']} pictures")
put('css/luma.css', r'luma_sheet\.png(\?v=\w+)?', 'luma_sheet.png?v=' + hashlib.md5(open(png, 'rb').read()).hexdigest()[:6])
rc = lambda n: f'--c:{one(n) % 10};--r:{one(n) // 10}'
put('css/luma.css', r'\.lu-pic\.oops\{[^}]*\}\.lu-pic\.think\{[^}]*\}\.lu-pic\.nap\{[^}]*\}', f".lu-pic.oops{{{rc('oops')}}}.lu-pic.think{{{rc('think')}}}.lu-pic.nap{{{rc('sleep')}}}")
shutil.copyfile(png, os.path.join(R, 'img', 'ui', 'luma_sheet.png')); print(J['frames'], 'pictures; moves:', ', '.join(use))
