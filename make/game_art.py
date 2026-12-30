# game_art.py: takes pictures of real games off the website in one step, in case an owner asks, and brings them back.
#   python make/game_art.py                 what is on the page, by owner
#   python make/game_art.py off             all of it
#   python make/game_art.py off nintendo    one owner only: nintendo, pokemon, square, sega, furyu, atlus, others
#   python make/game_art.py on              everything back
# "off" puts the same picture with a made-up game in the place of each one (tools/made), or our own drawing, and the
# words under it say so. The originals wait in
# tools/game_art, which never leaves this PC. Then: python make/check.py, commit, push.
# Earlier commits still hold the old pictures; if an owner wants those gone too, that is a separate job.
import fnmatch, os, re, shutil, subprocess, sys
from PIL import Image, ImageDraw
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); KEEP = os.path.join(R, 'tools', 'game_art')
G = {'nintendo': '=trailer real/pop_nt_* icon-albw icon-mm icon-oot icon-sm3dl icon-fates icon-echoes icon-steam steam-* icon-mariokartds ds-mk-* icon-everoasis everoasis-* +shop_b +now_b real/mk7_* real/mk8* real/mkds_* real/sm3dl_* real/smo_* real/dkcr_* real/gs_* real/gsduo_* real/st_* =packclip real/hbi_* real/[akt]_nt_* real/ex_[!d]* real/lcd real/soft real/mods apps/man_* apps/swm_* apps/shop_comp_* apps/shop_pack_* apps/home_* ui/home_* ui/saves_t apps/folder_* apps/game_* apps/play_* apps/gal_* apps/ach_* apps/log_t apps/log_b apps/now_t ui/log_t apps/amiibo_* apps/hb_*',
     'pokemon': '=trailer real/[akt]_pk_* real/pop_pk_* =packclip icon-alphasapphire icon-omegaruby icon-black icon-white icon-heartgold icon-soulsilver icon-platinum icon-pokemonx icon-pokemony icon-ultramoon icon-ultrasun ds-bw-* ds-black-* ds-white-* ds-hg-* ds-ss-* ds-plat-* ds-w-* ds-fly-* ds-big-* real/hg_* real/ex_dex_* apps/dex_* +shop_b apps/ach_b apps/swm_b',
     'square': '=trailer real/[akt]_sq_* real/pop_sq_* icon-dq7 icon-dq8 icon-dqxi icon-dqxi-stk dqxi-* icon-bravely icon-second icon-ffe ffe-* pack-ffe +shop_b +shop_t real/ffta_* real/dqxi_* real/ex_dqxi_* apps/shop_mod_* apps/patch_* apps/swm_b apps/ach_b apps/game_menu_b apps/amiibo_* =film',
     'sega': 'icon-7d3 7d3-*', 'furyu': 'icon-alliance alliance-* pack-alliance icon-legacy legacy-* +shop_b', 'atlus': 'icon-radiant',
     'others': 'real/st_home_b real/gd_* apps/amiibo_* apps/hb_*'}   # GBA DS pages of games by six makers
here = sorted(os.listdir(os.path.join(R, 'img', 'games')))
def files(owner):
    out = []
    for w in G[owner].split():
        if w[0] == '+': out.append(f'img/ui/{w[1:]}.webp')
        elif '/' in w: d, m = w.split('/'); out += [f'img/{d}/{f}' for f in sorted(os.listdir(os.path.join(R, 'img', d))) if fnmatch.fnmatch(f, m + '.webp')]
        elif w == '=packclip': out += [f'video/clips/ds_to_hd_pack{x}' for x in ('.mp4', '.webp')]   # Mario Kart DS, and small Pokémon covers in the Shop
        elif w == '=trailer': out += [f for f in ('video/luma-trailer.mp4', 'video/luma-trailer-phone.mp4') if os.path.exists(os.path.join(R, f))]   # covers and games of several makers
        elif w == '=film': out += sorted('video/' + f for f in os.listdir(os.path.join(R, 'video')) if f.startswith('dqxi-'))
        else: out += [f'img/games/{f}' for f in here if fnmatch.fnmatch(f, w + '.webp')]
    return out
lost = set(f'img/{d}/{f}' for d in ('games', 'real') for f in os.listdir(os.path.join(R, 'img', d))) - {f for o in G for f in files(o)}
if lost: sys.exit('No owner named for: ' + ', '.join(sorted(lost)) + '. Add them to G in make/game_art.py.')
def drawing(path):
    """our own keys and the texture pack symbol, as large as the picture it stands in for"""
    twin = os.path.join(R, 'tools', 'made', os.path.relpath(path, R))   # the same picture with a made-up game, if there is one
    if os.path.exists(twin): t = Image.open(twin); return t.convert('RGBA' if 'A' in t.mode else 'RGB')
    old = Image.open(path); w, h = old.size; s = 2; W, H = w * s, h * s; clear = path.endswith('-logo.webp')
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    if not clear:
        a, z = (154, 116, 232), (98, 62, 184); g = Image.new('RGB', (1, 64)); [g.putpixel((0, y), tuple(round(a[c] + (z[c] - a[c]) * y / 63) for c in range(3))) for y in range(64)]
        im = g.resize((W, H)).convert('RGBA'); k = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(k); p = max(26, min(W, H) // 4)
        for x in range(-p // 2, W, p):
            for y in range(-p // 2, H, p): d.rounded_rectangle((x + p * .1, y + p * .1, x + p * .9, y + p * .9), p * .2, fill=(255, 255, 255, 26))
        im = Image.alpha_composite(im, k)
        if old.mode == 'RGBA' and old.getpixel((0, 0))[3] < 20:   # an icon with round corners stays one
            m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, W - 1, H - 1), min(W, H) * .2, fill=255); im.putalpha(m)
    sym = Image.open(os.path.join(R, 'img/ui/s_packs_big.webp')).convert('RGBA'); n = round(min(W, H) * (.9 if clear else .5)); sym = sym.resize((n, round(n * sym.height / sym.width)), Image.LANCZOS)
    im.alpha_composite(sym, ((W - sym.width) // 2, max(0, (H - sym.height) // 2))); return im.resize((w, h), Image.LANCZOS)
def film(show):
    """the film's page line in js/data.js, and a new version number so browsers fetch it"""
    p = os.path.join(R, 'js/data.js'); s = open(p, encoding='utf8').read(); n = re.sub(r'gameFilms: \w+', 'gameFilms: ' + ('true' if show else 'false'), s)
    if n == s: return
    open(p, 'w', encoding='utf8', newline='\n').write(n); q = os.path.join(R, 'make/pages.py'); t = open(q, encoding='utf8').read()
    open(q, 'w', encoding='utf8', newline='\n').write(re.sub(r"^V = '(\w+?)(x?)'", lambda m: f"V = '{m[1]}{'' if show else 'x'}'", t, flags=re.M)); subprocess.run([sys.executable, q], check=True)
kept = lambda f: os.path.join(KEEP, f)
def main(what='', owner=''):
    if what not in ('', 'on', 'off') or owner and owner not in G: sys.exit(__doc__ or 'python make/game_art.py [off [owner] | on]\nowners: ' + ', '.join(G))
    if not what:
        for o in G: L = files(o); print(f'{o:9}', len(L), 'files,', sum(os.path.exists(kept(f)) for f in L), 'taken off:', ' '.join(os.path.basename(f) for f in L))
        return
    n = 0
    for f in dict.fromkeys(f for o in ([owner] if owner else G) for f in files(o)):
        p, k = os.path.join(R, f), kept(f)
        if what == 'on':
            if os.path.exists(k): shutil.copy2(k, p); os.remove(k); n += 1
        elif not os.path.exists(k):
            os.makedirs(os.path.dirname(k), exist_ok=True); shutil.copy2(p, k); n += 1
            if f.endswith('.mp4'): open(p, 'wb').write(b'taken off\n')
            else: drawing(p).save(p, quality=88)
    if what == 'on' or owner in ('', 'square'): film(what == 'on')
    p = os.path.join(R, 'js/data.js'); s = open(p, encoding='utf8', newline='').read()   # the trailer's player, its credits and its news go with it
    open(p, 'w', encoding='utf8', newline='').write(re.sub(r'trailerOff: \w+', 'trailerOff: ' + ('true' if os.path.exists(kept('video/luma-trailer.mp4')) else 'false'), s))
    subprocess.run([sys.executable, os.path.join(R, 'make/pages.py')], check=True)   # the words under the pictures change with them
    print(n, 'files', 'back' if what == 'on' else 'taken off; the originals are in tools/game_art'); print('Now: python make/check.py, look at the pages, commit, push.')
if __name__ == '__main__': main(*sys.argv[1:3])
