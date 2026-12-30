"""The Luma Shop page. Names, makers, numbers, kinds and colors come from make/shop.json (make/shoplist.py renews it), packs from js/data.js."""
import html, json, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, 'shop.json'), encoding='utf8')); C = D['companions']['games']
w = lambda n: f'<img src="img/ui/w_{n}.webp" alt="" width="64" height="64">'
SIGN = {   # signs the app draws itself
    'apps': '<svg viewBox="0 0 24 24" aria-hidden="true">' + ''.join(f'<circle cx="{4 + 8 * x}" cy="{4 + 8 * y}" r="2.9"/>' for y in range(3) for x in range(3)) + '</svg>',
    'chip': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5V2.500a1 1 0 0 1 2 0V5h4V2.500a1 1 0 0 1 2 0V5a3 3 0 0 1 3 3h2.500a1 1 0 0 1 0 2H19v4h2.500a1 1 0 0 1 0 2H19a3 3 0 0 1-3 3v2.500a1 1 0 0 1-2 0V19h-4v2.500a1 1 0 0 1-2 0V19a3 3 0 0 1-3-3H2.500a1 1 0 0 1 0-2H5v-4H2.500a1 1 0 0 1 0-2H5a3 3 0 0 1 3-3Zm2 4.500a.5.5 0 0 0-.5.5v4a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-4a.5.5 0 0 0-.5-.5Z" fill-rule="evenodd"/></svg>',
    'theme': '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20c1.700 0 2.300-1.200 1.800-2.500-.7-1.900.3-3.500 2.400-3.500H19c2 0 3-1.700 3-4C22 6.500 17.500 2 12 2ZM7 13.500a1.700 1.700 0 1 1 0-3.400 1.700 1.700 0 0 1 0 3.400Zm3-5A1.700 1.700 0 1 1 10 5.100a1.700 1.700 0 0 1 0 3.400Zm5.500 0a1.700 1.700 0 1 1 0-3.400 1.700 1.700 0 0 1 0 3.400Z"/></svg>'}
MANY = dict(PACK='Texture packs', COMPANION='Companions', MOD='Mods', TRANSLATION='Translation', HOMEBREW='Homebrew', THEME='Home themes', APP='Luma apps', DRIVER='Graphics drivers')
PLACE = dict(PACK='packs', COMPANION='companions', MOD='mods', TRANSLATION='translation', HOMEBREW='homebrew', THEME='themes', APP='apps', DRIVER='drivers')
COUNT = dict(PACK=D['packs'], COMPANION=D['companions']['total'], MOD=len(D['mods']), HOMEBREW=len(D['homebrew']))
name = lambda k: D['sorts'][k][0]
sign = lambda k: SIGN.get(D['sorts'][k][1]) or w(D['sorts'][k][1])
color = lambda k: D['sorts'][k][2]
esc = lambda s: html.escape(s, quote=False).replace("'", '’')
FAN = dict(driver=('ui/drv_blue', 'ui/k_driver', 'ui/drv_purple'), homebrew=('real/hbi_fox', 'ui/k_homebrew', 'real/hbi_tmc'))
band = lambda k: f'<span class="sband">{sign(k)}{name(k)}</span>'


def fan(left, key, right):
    """the app's own key in the middle, and two icons of what's in there beside it"""
    return ''.join(f'<img class="{c}" src="img/{p}.webp" alt="" loading="lazy">' for c, p in (('fl', left), ('fr', right), ('fk', key)))


def screens(pic, top, bottom):
    if pic == 'shopmod': return f'<img class="xt" src="img/apps/shop_mod_t.webp" alt="{top}" loading="lazy"><img class="xb" src="img/apps/shop_mod_b.webp" alt="{bottom}" loading="lazy">'
    return f'<img class="xt" src="img/real/ex_{pic}_t.webp" alt="{top}" loading="lazy"><img class="xb" src="img/real/ex_{pic}_b.webp" alt="{bottom}" loading="lazy">'


def card(k, pic, title, does, by, on='', go='', at='', h='h3'):
    """one example: a frame in its kind's color with both screens, or the kind's sign; name, what you get, who made it, system"""
    a, z = (f'<a href="{go}"', '</a>') if go else ('<article', '</article>')
    return f'{a} class="card xc"{f""" id="{at}" """.rstrip() if at else ""} style="--c:{color(k)}"><div class="xf{" fan" if pic in FAN else ""}">{fan(*FAN[pic]) if pic in FAN else screens(*pic)}</div>{band(k)}<div class="xw"><{h}>{title}</{h}><p>{does}</p><small>By {by}{f" · {on}" if on else ""}</small></div>{z}'


def names(rows, cls=''):
    return f'<ul class="xn{cls}">' + ''.join(f'<li><b>{esc(n)}</b><span>{esc(t)}</span></li>' for n, t in rows) + '</ul>'


def drawer(title, hint, body, at=''):
    return f'<details class="xd"{f""" id="{at}" """.rstrip() if at else ""}><summary><b>{title}</b><span>{hint}</span></summary>{body}</details>'


def shelf(k, line, body):
    n = COUNT.get(k)
    return f'<section class="xs" id="{PLACE[k]}" style="--c:{color(k)}"><div class="xh"><span class="xq">{sign(k)}</span><h2>{MANY[k]}{f" <i>{n}</i>" if n else ""}</h2></div><p class="xl">{line}</p>{body}</section>'


def teaser(rows, first):
    """the known names first; each one has to be in the list"""
    have = {n for n, *_ in rows}; gone = [x for x in first if x not in have]
    if gone: raise SystemExit('shop.py: not in the list any more: ' + ', '.join(gone))
    return esc(', '.join(first)) + f' and {len(rows) - len(first)} more'


# Newer versions of our packs that are really in the Shop's storage, newest first: day, names, version, one sentence, and the ids of their pages.
NEW = [('Dec 28', 'The Alliance Alive', 2, 'The 100 names on the town maps are redrawn and easy to read.', ('alliance-alive',)),
       ('Dec 28', 'Final Fantasy Explorers', 3, 'The hero’s jacket shows again, and seven buttons are redrawn.', ('final-fantasy-explorers',)),
       ('Dec 26', 'Dragon Quest XI: Echoes of an Elusive Age', 4, 'Grass, stone and leaves have their fine patterns back in 2D mode.', ('dqxi-texture-pack',)),
       ('Dec 26', 'Pokémon Black and Pokémon White', 6, 'The stairs in the first bedroom are clean, and furniture has its own edges back.', ('pokemon-black', 'pokemon-white')),
       ('Dec 26', 'Pokémon HeartGold and Pokémon SoulSilver', 7, 'Shadows, windows, water and glows have their own colors back.', ('pokemon-heartgold', 'pokemon-soulsilver')),
       ('Dec 26', 'Pokémon Platinum', 4, 'Shadows, windows, water and glows have their own colors back.', ('pokemon-platinum',)),
       ('Dec 26', 'Mario Kart DS', 6, 'Shadows, windows, water and glows have their own colors back.', ('mario-kart-ds',))]


def updates():
    """the newest pack versions; stops when a pack's own page says another version"""
    d = open(os.path.join(HERE, '..', 'js', 'data.js'), encoding='utf8').read()
    for day, n, v, t, ids in NEW:
        for i in ids:
            if re.search(r'version: "v(\d+)"', d[d.index(f'id: "{i}"'):])[1] != str(v): raise SystemExit(f'shop.py: NEW says version {v} for {i}, data.js says another one')
    rows = ''.join(f'<li><time>{day}</time><div><a href="project.html?id={ids[0]}">{esc(n)}</a> <b>Version {v}</b><p>{t}</p></div></li>' for day, n, v, t, ids in NEW)
    return f'<div class="card upd" id="updates"><h3>Latest updates</h3><p>New versions of packs show up after you update Luma Core. Then press Update beside the pack.</p><ul>{rows}</ul></div>'


def body(mods, packs, tray, seen, steps, cards, facts):
    plain = lambda n: re.sub(r'\W', '', html.unescape(n).lower())
    flat = plain(' '.join(n for n, _ in mods)); gone = [n for n in D['mods'] if plain(n) not in flat]
    if gone: raise SystemExit('shop.py: MODS in pages.py misses: ' + ', '.join(gone))
    mods = [(html.unescape(n), ' FPS'.join(t.split(',')[:1] + [',' + ','.join(t.split(',')[1:])] if ',' in t else [t, '']) if t[0].isdigit() else t[0].upper() + t[1:]) for n, t in mods]
    chips = ''.join(f'<li><a href="#{PLACE[k]}" style="--c:{color(k)}">{sign(k)}{MANY[k]}{f"<i>{COUNT[k]}</i>" if k in COUNT else ""}</a></li>' for k in MANY)
    hero = f'''<div class="world hero shd"><div class="wrap"><div class="say"><p class="crumb"><a href="features.html">An app inside Luma Core</a></p><h1>Luma Shop</h1><p class="lead">The Luma Shop is the store inside Luma Core. It has sharper pictures, second screens, mods and more for the games you own, and all of it is free.</p><ul class="skb" aria-label="What’s in the Shop">{chips}</ul></div>
  <div class="hh dsh" style="--a:154/181"><img src="img/ui/hh_thor.svg?v=4" alt="AYN Thor"><div class="p rp" style="--x:6.883%;--y:3.564%;--w:86.234%;--h:41.271%"><img src="img/ui/shop_t.webp" alt="The Luma Shop, top screen: a texture pack with its size"></div><div class="p rp" style="--x:24.838%;--y:55.442%;--w:50.325%;--h:37.293%"><img src="img/ui/shop_b.webp" alt="The Luma Shop, bottom screen: Discover"></div></div></div></div>'''
    lead = f'''<article class="card xc lead" style="--c:{color('PACK')}"><div class="ba"><img src="img/games/ds-black-after.webp" alt="Pokémon Black with the texture pack" loading="lazy"><img class="old px" src="img/games/ds-black-before.webp" alt="The same place as on the DS" loading="lazy"><span class="knob" aria-hidden="true">‹ ›</span><span class="tag l">Original</span><span class="tag r">With the pack</span><input type="range" min="0" max="100" value="46" aria-label="Pokémon Black: compare the original with the pack"></div>{band('PACK')}<div class="xw"><h3>Pokémon Black</h3><p>Houses, trees and paths are drawn sharper. Slide to compare.</p><p class="small vs">Original: the DS’s own 256 x 192 picture. With the pack: 1024 x 768, with Luma Core’s soft shadows.</p><small>By Luma Core · DS</small><a class="btn" href="project.html?id=pokemon-black">See the pack</a></div></article>'''
    show = [lead,
        card('COMPANION', ('mk8', 'Mario Kart 8 Deluxe on the top screen', 'The race map on the bottom screen'), 'Mario Kart 8 Deluxe', 'See the whole track, everyone’s place and their items.', 'igawa6', 'Switch', '#companions'),
        card('MOD', ('mk7', 'Mario Kart 7 on the top screen', 'The race from above on the bottom screen'), 'Mario Kart 7', 'Race at up to 120 frames a second, at the normal speed.', 'rfandango', '3DS', '#mods'),
        card('TRANSLATION', ('dqxi', 'A statue speaks English in Dragon Quest XI', 'The party and the map, with English names'), 'Dragon Quest XI: Echoes of an Elusive Age', 'Play the 3DS version in English. It only came out in Japan.', 'Luma Core', '3DS', 'dqxi.html', 'translation'),
        card('HOMEBREW', ('alttp', 'The title of A Link to the Past', 'Its menu on the bottom screen'), 'The Legend of Zelda: A Link to the Past 3DS', 'Play the Super Nintendo classic, rebuilt for two screens.', 'EstebanPdN', '3DS', '#homebrew'),
        card('THEME', ('garden', 'Home in the Paper Garden theme, top screen', 'The apps on the bottom screen'), 'Paper Garden', 'Give Home a paper landscape, with icons, music and sounds.', 'Luma Core', 'Home', 'themes.html'),
        card('APP', ('dex', 'Luma Dex, top screen: the living dex', 'The list on the bottom screen'), 'Luma Dex', 'Keep the Pokémon from all your games in one place.', 'Luma Core', 'Game Boy to 3DS', 'dex.html'),
        card('DRIVER', 'driver', 'Another graphics driver', 'It’s called KIMCHI Turnip. You only need it if a game looks wrong or runs slowly.', 'K11MCH1', 'Adreno graphics chips', '#drivers'),
        '<div class="card xk"><img src="img/ui/k_shop.webp" alt="" width="120" height="120" loading="lazy"><h3>What fits you comes first</h3><p>The Shop looks at the games you have. Each page tells you the size and who made it.</p></div>']
    show = f'<section class="white xall"><div class="wrap"><div class="xt0"><h2>What you can get</h2><p class="lead">Here’s one example of each kind.</p></div><div class="xg">{"".join(show)}</div></div></section>'
    by = lambda s: [(n, 'by ' + who) for n, t, who in C if t == s]
    sw, gba, gb = by('Switch'), by('GBA'), by('GBC') + by('GB')
    comp = f'<div class="xg">' + card('COMPANION', ('gs', 'Golden Sun in wide view on the top screen', 'The party on the bottom screen'), 'Golden Sun', 'Read your party’s status, Djinn and map at a glance.', 'khumam', 'GBA') + card('COMPANION', ('smo', 'Super Mario Odyssey, its title on the top screen', 'The companion waiting on the bottom screen'), 'Super Mario Odyssey', 'The companion starts with the game: its own picture waits below the title screen.', 'igawa6', 'Switch') + card('COMPANION', ('mk8b', 'Another race in Mario Kart 8 Deluxe', 'The map of that track'), 'Mario Kart 8 Deluxe', 'Each track gets its own map, with everyone’s place beside it.', 'igawa6', 'Switch') + '</div>'
    comp += drawer(f'Switch <i>{len(sw)} games</i>', teaser(sw, ['Super Mario Odyssey', 'Metroid Dread', 'Fire Emblem: Three Houses']), names(sw)) + drawer(f'Game Boy Advance <i>{len(gba)} games</i>', teaser(gba, ['Golden Sun', 'Metroid Fusion', 'Pokémon Emerald']), names(gba)) + drawer(f'Game Boy Color <i>{len(gb)} games</i>', esc(', '.join(n for n, _ in gb[:2])) + f' and {len(gb) - 2} more', names(gb))
    more = lambda k, t, p, pic: f'<div class="card xc" style="--c:{color(k)}"><div class="xf{" fan" if pic in FAN else ""}">{fan(*FAN[pic]) if pic in FAN else screens(*pic)}</div>{band(k)}<div class="xw"><h3>{t}</h3><p>{p}</p></div></div>'
    mod = '<div class="xg">' + card('MOD', ('sm3dl', 'Super Mario 3D Land on the top screen', 'The level map on the bottom screen'), 'Super Mario 3D Land', 'Run and jump at 60 or 120 frames a second.', 'rfandango', '3DS') + card('MOD', ('mk7b', 'A race in Mario Kart 7', 'The race from above on the bottom screen'), 'Mario Kart 7', 'Race at up to 120 frames a second, at the normal speed.', 'rfandango', '3DS') + more('MOD', f'{len(D["mods"]) - 2} more games', 'You turn a mod on from the game’s own page, one game at a time.', ('shopmod', 'A mod in the Luma Shop', 'The mods in the Luma Shop, each on its game')) + '</div>'
    mod += drawer(f'All of them <i>{len(D["mods"])} games</i>', 'See every game with a mod, and what the mod changes in it.', names(mods, ' w'))
    seen_b = ('The Legend of Zelda: The Minish Cap 3DS', 'Starwing 3DS (Star Fox)', 'The Legend of Zelda: A Link to the Past 3DS')
    hb = [(n, 'by ' + b) for n, b in D['homebrew']]
    brew = '<div class="xg">' + card('HOMEBREW', ('tmc', 'The title of The Minish Cap', 'The bottom screen while it starts'), seen_b[0], 'Play the Game Boy Advance adventure, rebuilt for 3DS.', 'EstebanPdN', '3DS') + card('HOMEBREW', ('fox', 'The title of Star Fox', 'The bottom screen, with its way back to Home'), seen_b[1], 'Fly the first Star Fox on two screens.', 'EstebanPdN', '3DS') + more('HOMEBREW', f'{len(hb) - 2} more apps', 'One more installs from the Shop. For the others, it opens their maker’s page. Each page tells you if you need your own game for it.', 'homebrew') + '</div>'
    brew += drawer(f'All of them <i>{len(hb)} apps</i>', teaser(hb, ['Super Mario 64 3DS', 'Mario Kart 64 3DS']), names(hb))
    theme = '<div class="xg">' + ''.join(card('THEME', (p, f'Home in the {n} theme, top screen', 'The apps on the bottom screen'), n, t, 'Luma Core', 'Home') for p, n, t in (('aurora', 'Aurora', 'Puts northern lights above dark hills on both screens, with its own icons, music and sounds.'), ('pixel', 'Pixel Den', 'Turns Home into a pixel room at night, with a sleeping cat and its own music and sounds.'), ('midnight', 'Midnight', 'Almost black with a thin line of light, so it’s easy on the eyes in the dark. It has its own music and sounds.'))) + '</div>'
    theme += '<p class="xm">Three more are ours, too. Others come from the ThemePlaza and Themezer communities. <a href="themes.html#from">See where they come from</a></p>'
    pk = '<div class="grid few" data-packs="few"></div><p class="xm">You can get the Dragon Quest XI pack now. The others open when Luma Core comes out for beta testing.</p>' + updates() + drawer('Browse the texture packs <i><span data-count="all">30</span></i>', 'See them all with pictures. Sort them by system or by who made them.', packs, 'allpacks')
    app = f'<nav class="tray" aria-label="Luma apps">{tray}</nav>'
    drv = names([(n, 'by ' + b) for n, b in D['drivers']], ' one')
    shelves = '<div class="wrap xw0">' + shelf('PACK', 'New, sharper pictures for a game. They change how it looks, and nothing else: your game and your saves stay the same.', pk) \
        + shelf('COMPANION', f'A companion shows a map, your party or your items on the second screen while you play. There are {D["companions"]["total"]} of them, for {len(C)} games. They’re by <a href="https://github.com/igawa6/eden-duo-companions" target="_blank" rel="noopener">igawa6</a>, <a href="https://github.com/khumam/gba-duo-companions" target="_blank" rel="noopener">khumam</a> and many more.', comp) \
        + shelf('MOD', 'A mod is a small change to a 3DS game, like smoother motion or a camera you can move. They come with Luma Core, so you only turn them on. FPS means pictures a second: more looks smoother. Those mods are by <a href="https://github.com/rfandango/azahar-rf" target="_blank" rel="noopener">rfandango</a>.', mod) \
        + shelf('HOMEBREW', 'Homebrew means apps and games made by fans. These are for the 3DS, by <a href="https://github.com/EstebanPdN" target="_blank" rel="noopener">EstebanPdN</a>. You start them from Home. <a href="homebrew.html">About Homebrew</a>', brew) \
        + shelf('THEME', 'A theme changes how Home looks and sounds. Each one brings its own background, icons, music and sounds.', theme) + shelf('APP', 'Small apps that open from Home, for your saves, themes, Miis and more. They come with Luma Core. Tap one to see what it does.', app) \
        + shelf('DRIVER', 'A driver tells the graphics chip how to draw. You only need another one if a game looks wrong or runs slowly. They’re for handhelds with an Adreno chip. The Shop shows which ones fit yours, and you pick one for each game.', drv) + '</div>'
    return f'<div class="app shp" style="--t:#8A2BA6">{hero}\n{show}\n{shelves}\n<div class="wrap fxs">{seen}\n{steps}\n{cards}\n{facts}</div><div class="endgap"></div></div>'
