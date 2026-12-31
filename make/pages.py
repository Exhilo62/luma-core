# pages.py: writes every .html page from one frame (menu, footer) and the words below.
#   python make/pages.py
# Packs, news, videos and project pages come from js/data.js instead; no need to run this for them.
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.dont_write_bytecode = True
from PIL import Image
from apps import APPS, ORDER
import shop, story
from game_art import G, files, kept
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
V = '1230g'  # change it when css or js changed, so nobody sees a half-old page
URL = 'https://exhilo62.github.io/luma-core/'
DISCORD = ''   # not linked for now (user, 12-29). To bring it back: the address in here, and in js/data.js as links: { discord: "..." }
TIPS = ()      # no tip links for now (12-29): (name, address), the first one is also in the top bar
NAV = [('index', 'b_house', 'Home'), ('features', 'star', 'Features'), ('shop', 'k_shop', 'Shop'), ('videos', 'play', 'Videos'), ('guide', 'guide', 'Guide'), ('news', 'bell', 'News'), ('dqxi', 'img/games/icon-dqxi-stk', 'Dragon Quest XI')]
REAL = {f for o in G for f in files(o)}
isreal = lambda p: p in REAL and not os.path.exists(kept(p))   # a picture of a real game, and not taken off (make/game_art.py)
# words on the system pages while real pictures are taken off
LINES = [('Super Mario 3D Land, with its level map below.', 'A game made for two screens, on both of yours.'), ('Mario Kart 7, with places, items and the road ahead below.', 'A game made for two screens, on both of yours.'), ('Dragon Quest XI in English, with the area map below.', 'A game made for two screens, on both of yours.'), ('Mario Kart 8 Deluxe with igawa6’s companion: the whole track, places and items.', 'With a companion by igawa6: the whole track, places and items.'), ('Super Mario Odyssey with igawa6’s companion, waiting on the title screen.', 'With a companion by igawa6, waiting on the title screen.'), ('>Super Mario 3D Land</button>', '>Game 1</button>'), ('>Mario Kart 7</button>', '>Game 2</button>'), ('>Dragon Quest XI</button>', '>Game 3</button>'), ('>Mario Kart 8 Deluxe</button>', '>A race</button>'), ('>Super Mario Odyssey</button>', '>Title</button>'), ('A real picture from an AYN Thor, with Metroid Fusion.', 'The game and its achievements are examples.'), ('Real pictures from an AYN Thor.', 'The pictures show made-up games.'), ('Real pictures from a Retroid Pocket Duo.', 'The pictures show made-up games.'), ('Real pictures: Golden Sun, and Final Fantasy Tactics Advance under Other games.', 'The pictures show made-up games.'),
         ('<figcaption>Donkey Kong Country Returns HD on an AYN Thor</figcaption>', '<figcaption>The picture shows a made-up game</figcaption>')]
read = lambda n: open(os.path.join(R, n), encoding='utf8').read()

KOFI = '<svg class="cup" viewBox="0 0 28 28" aria-hidden="true"><path class="c" d="M3 7h17v9.500a5.500 5.500 0 0 1-5.500 5.500h-6A5.500 5.500 0 0 1 3 16.500Zm17 1.800h1.700a3.900 3.900 0 0 1 0 7.800H20"/><path class="h" d="M11.500 18.200 7.600 14.300a2.500 2.500 0 0 1 3.900-3 2.500 2.500 0 0 1 3.900 3Z"/></svg>'   # our own drawing
HELLO_TOP = lambda: (f'<a class="round kofi" href="{TIPS[0][1]}" target="_blank" rel="noopener" aria-label="Support Luma Core on {TIPS[0][0]}" title="Support on {TIPS[0][0]}">{KOFI}<b>{TIPS[0][0]}</b></a>' if TIPS else '') + (f'<a class="btn" href="{DISCORD}" target="_blank" rel="noopener"><span class="dc" aria-hidden="true"></span>Discord</a>' if DISCORD else '')
HELLO_FOOT = lambda: '  <div><h2 class="fh">Say hello</h2><ul>' + (f'<li><a class="dcl" href="{DISCORD}" target="_blank" rel="noopener"><span class="dc" aria-hidden="true"></span>Discord</a></li>' if DISCORD else '') + ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{n}</a></li>' for n, u in TIPS) + '</ul></div>\n' if DISCORD or TIPS else ''
SEARCH = '<svg viewBox="0 0 100 100" class="full" aria-hidden="true"><path fill-rule="evenodd" d="M58.47 78.08A39 39 0 1 1 78.08 58.47A6 6 0 0 0 79.31 65.17L92.57 78.43A10 10 0 0 1 78.43 92.57L65.17 79.31A6 6 0 0 0 58.47 78.08ZM19 42.5a23.5 23.5 0 1 0 47 0a23.5 23.5 0 1 0 -47 0Z"/></svg>'
THEME = '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z"/></svg><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/></svg>'


INTRO = open(os.path.join(R, 'make', 'intro.html'), encoding='utf8').read()   # the opening screen, home page only


FOOTAPPS = [(k, v['name']) for k, v in APPS.items()]


def frame(page, title, desc, body, js=(), base=''):
    links = lambda items: ''.join(f'<a href="{p}.html"{" aria-current=page" if p == page else ""}><img src="{s if "/" in s else "img/ui/" + (s if s[1] == "_" else "s_" + s)}.webp" alt="" width="44" height="44">{n}</a>' for p, s, n in items)
    scripts = ''.join(f'<script src="js/{s}.js?v={V}"></script>\n' for s in ('data', *[x for x in js if x == 'credits'], 'site', *[x for x in js if x != 'credits'], 'luma'))
    where = URL + ('' if page == 'index' else page + '.html')
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{base}<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#A6D6FF">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Luma Core">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{URL}img/share.jpg">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="720">
<meta property="og:image:alt" content="The Luma Core logo: a smiling star flying around a planet">
{'' if base or page == 'project' else f'<meta property="og:url" content="{where}">' + chr(10) + f'<link rel="canonical" href="{where}">' + chr(10)}<meta name="twitter:card" content="summary_large_image">
{''.join(f'<link rel="icon" type="image/png" sizes="{s}x{s}" href="img/icons/luma_{s}.png">' + chr(10) for s in (16, 32, 64, 192))}<link rel="apple-touch-icon" href="img/icons/touch_180.png">
<link rel="manifest" href="site.webmanifest">
<script>(function(){{var t;try{{t=localStorage.getItem("luma-theme")}}catch(e){{}}document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");try{{document.documentElement.dataset.look=localStorage.getItem("luma-look")||""}}catch(e){{}}try{{if(!localStorage.getItem("luma-hidden"))document.documentElement.classList.add("luma-out")}}catch(e){{}}}})()</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/luma.css?v={V}">
{f'<link rel="stylesheet" href="css/games.css?v={V}">' + chr(10) + f'<link rel="stylesheet" href="css/games2.css?v={V}">' + chr(10) if page == "project" else ""}</head>
<body{' class="night"' if page == "videos" else ""}>
{INTRO.replace("?v=V", "?v=" + V) if page == "index" else ""}<a class="skip" href="#main-content">Skip to the page</a>
<header class="nav"><div class="wrap">
  <a class="brand" href="index.html"><span class="sign" role="img" aria-label="Luma Core, Home"></span></a>
  <nav class="bar" aria-label="Main">{links(NAV)}</nav>
  <div class="end"><a class="round face" href="dqxi.html" aria-label="Dragon Quest XI in English"><img src="img/games/icon-dqxi-stk.webp" alt="" width="40" height="40"></a><button class="round" type="button" data-search aria-label="Search">{SEARCH}</button><button class="round" type="button" data-theme-toggle aria-label="Switch between light and dark">{THEME}</button>{HELLO_TOP()}</div>
</div></header>
<main id="main-content">
{body}
</main>
<footer class="world"><div class="wrap">
  <div><span class="sign foot-word" role="img" aria-label="Luma Core"></span><p>One Home for all your games, on Android handhelds.</p><p>Luma Core, its packs and this website are made with the help of AI.</p><p><a href="index.html#source">Luma Core will be open source</a>: its code comes out together with the first beta.</p></div>
  <div><h2 class="fh">Luma Core</h2><ul><li><a href="features.html">Features</a></li><li><a href="gba.html">Game Boy and GBA</a></li><li><a href="ds.html">Nintendo DS</a></li><li><a href="3ds.html">Nintendo 3DS</a></li><li><a href="switch.html">Switch games</a></li><li><a href="shop.html#packs">Texture packs</a></li><li><a href="videos.html">Videos</a></li><li><a href="guide.html">Guide</a></li><li><a href="news.html">News</a></li></ul></div>
  <div><h2 class="fh">Apps</h2><ul>{"".join(f'<li><a href="{i}.html">{n}</a></li>' for i, n in FOOTAPPS)}</ul></div>
  <div><h2 class="fh">More</h2><ul><li><a href="dqxi.html">Dragon Quest XI English Patch</a></li><li><a href="install.html">Install a pack by hand</a></li><li><a href="story.html">Our story</a></li><li><a href="credits.html">Credits and thanks</a></li><li><a href="index.html?intro">See the intro</a></li><li><button type="button" data-search>Search</button></li><li><button type="button" data-theme-toggle>Light or dark</button></li><li hidden><button type="button" data-lu="show">Show the little helper again</button></li></ul></div>
{HELLO_FOOT()}</div><div class="legal" role="note"><b>A fan project, not an official one</b><p>Luma Core has no connection to Nintendo or any game publisher, and none of them endorses it. Nintendo, its games, its systems and their names are trademarks of their owners, and so are the other games shown here. We name and show them only to explain what Luma Core does.</p><p>Luma Core comes with no games. You need your own legally obtained copies. The handhelds on this website are our own drawings.</p></div></footer>
<nav class="bar tabbar" aria-label="Pages">{links(NAV[:5])}</nav>
{scripts}</body>
</html>
'''


def size(path, seen={}):
    if path not in seen:
        try:
            with Image.open(os.path.join(R, path)) as i: seen[path] = i.size
        except OSError: seen[path] = None
    return seen[path]


def sized(html):
    '''every picture says how large it is, so nothing jumps while they load'''
    def one(m):
        src = re.search(r'src="(img/[^"?]+\.(?:webp|png|jpg))', m[0])
        wh = src and ' width=' not in m[0] and size(src[1])
        return m[0][:-1] + f' width="{wh[0]}" height="{wh[1]}">' if wh else m[0]
    return re.sub(r'<img\b[^>]*>', one, html)


def mix(a, b, t):   # t of the way from a to b
    a, b = (([int(x[i:i + 2], 16) for i in (1, 3, 5)]) for x in (a, b))
    return '#' + ''.join(f'{round(p + (q - p) * t):02X}' for p, q in zip(a, b))


def shine(c):
    '''how light a color is, 0 to 1'''
    lin = lambda x: x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4
    r, g, b = (lin(int(c[i:i + 2], 16) / 255) for i in (1, 3, 5))
    return .2126 * r + .7152 * g + .0722 * b


# each app's own color, measured on its sticker
OWN = dict(gba='#4E93F2', ds='#93A2BE', n3ds='#F7718F', switch='#FF9A5C', shop='#D26BEC', saves='#6886F2', dex='#FC814B', themes='#9A6EF2', connect='#F6923A', mii='#82CB47', log='#7A81F1', achievements='#FBC04F', lumiibo='#45BDAE', homebrew='#3FB3CE', manuals='#54B665', gallery='#58A9F0', play='#F79A4B', screens='#3FA0F0')


def sticker(a, z, need=6):
    '''a section in its app sticker's own color: light and friendly, with dark words of the same color'''
    words, t = mix(z, '#000000', .7), .2
    while (shine(mix(a, '#FFFFFF', t)) + .05) / (shine(words) + .05) < need and t < .9: t += .02
    return f'--pa:{mix(a, "#FFFFFF", min(.92, t + .26))};--pz:{mix(a, "#FFFFFF", t)};--pi:{words};--pd:{mix("#282F36", a, .07)};--pe:{mix("#1F252A", a, .04)}'


def deep(c, need=5.3):
    '''the color, dark enough for white words on it'''
    lin = lambda x: x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4
    v = [int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    while 1.05 / (.2126 * lin(v[0]) + .7152 * lin(v[1]) + .0722 * lin(v[2]) + .05) < need: v = [x * .985 for x in v]
    return '#' + ''.join(f'{round(x * 255):02X}' for x in v)


def readable(html):
    '''white words on a color: the color is made deep enough (cards with dark words say "dark")'''
    def one(m):
        if ' dark' in m[0] or 'class="' not in m[0]: return m[0]
        if 'class="fx' in m[0] or 'class="sy"' in m[0]: return re.sub(r'--a:(#[0-9A-Fa-f]{6});--z:(#[0-9A-Fa-f]{6})', lambda c: sticker(OWN.get(re.search(r'id="(\w+)"', m[0])[1], c[1]), c[2]), m[0])
        return re.sub(r'--a:(#[0-9A-Fa-f]{6});--z:(#[0-9A-Fa-f]{6})', lambda c: f'--a:{deep(c[1])};--z:{deep(c[2], 7.4)}', m[0])
    return re.sub(r'<(?:div|section|a)\b[^>]*--a:#[^>]*>', one, html)


# "before" pictures that aren't the game as it is on its own system: their sliders show only the pack until there is a true pair.
# New pair in place? Take the name out here and give the pack its "before" back in js/data.js.
NOT_STOCK = ()
def fair(body):
    for n in NOT_STOCK:
        body = re.sub(rf'(<div class="ba[^"]*)("[^>]*>)(<img src="img/games/{n}-after\.webp"[^>]*>).*?<input[^>]*></div>', r'\1 one\2\3<span class="tag r">With the pack</span></div>', body)
    if '-before.webp' not in body: body = body.replace(' Slide to compare.', '')
    return body


def together(html):
    """Wi-Fi never breaks at its hyphen: only in the text of the page, not in its tags, scripts or descriptions"""
    top, rest = html.split('<body', 1); out, quiet = [], False
    for x in re.split(r'(<[^>]+>)', '<body' + rest):
        if x.startswith('<'):
            if re.match(r'<(script|style|option|title)\b', x): quiet = True
            elif re.match(r'</(script|style|option|title)\b', x): quiet = False
        elif not quiet: x = x.replace('Wi-Fi', '<span class="nb">Wi-Fi</span>')
        out.append(x)
    return top + ''.join(out)


FIND = '<b class="fnd">Where to find it</b>'
SOON = '<p class="soon"><img src="img/ui/s_bell.webp" alt=""><span>Luma Core isn’t out yet. A public test (beta) comes first, and <a href="news.html">News</a> tells you when it starts.</span></p>'
QUIET = ('index', 'project', '404', 'packs', 'dqxi', 'credits', 'story')   # these say it in their own words, or aren't about the app


def put(page, title, desc, body, js=(), base=''):
    if page not in QUIET: body, n = re.subn(r'(<h1>.*?</h1>\s*<p class="lead">.*?</p>)', lambda m: m[1] + (SOON.replace('it starts.', 'it starts. Already here: our <a href="project.html?id=dqxi-texture-pack">texture pack for Dragon Quest XI</a>.') if page == 'shop' else SOON.replace('<a href="news.html">News</a> tells', 'this page tells') if page == 'news' else SOON), body, count=1, flags=re.S)
    body = re.sub(r'<p class="path">(?!<b)', '<p class="path">' + FIND, body)
    body = fair(body)
    if not isreal('img/real/mk7_t.webp'):
        for a, b in LINES: body = body.replace(a, b)
    html = together(sized(readable(frame(page, title, desc, slots(body), js, base))))
    open(os.path.join(R, page + '.html'), 'w', encoding='utf8', newline='\n').write(html)


head = lambda world, h1, lead, cls='slim': f'<div class="world phead {cls} {world}"><div class="wrap"><div><h1>{h1}</h1><p class="lead">{lead}</p></div></div></div>'
NOJS = '<noscript><p class="card note">This list needs JavaScript.</p></noscript>'
TRAILER = 'trailer: { file: ""' not in read('js/data.js') and 'trailerOff: true' not in read('js/data.js')   # is there a trailer, and is it on? (make/game_art.py takes it off)
WAITING = f'''<div class="film wide stage" id="trailer"><i class="stars" aria-hidden="true"></i><i class="ground" aria-hidden="true"></i><div><img class="lw" src="img/ui/sign_white.webp?v=px4" alt="" width="430" height="123"><h2>The new trailer is on its way</h2></div></div>'''
# The trailer starts only on a click, and phones get the small file. Its credits stand under it on the Videos page: the film says that everybody else is named there.
PLAYER = '''<div class="film wide on" id="trailer" data-trailer><video controls playsinline preload="none" poster="video/luma-trailer.webp" width="1600" height="900" aria-label="The Luma Core trailer, 1 minute 47 seconds, with music and sound"><source src="video/luma-trailer-phone.mp4" type="video/mp4" media="(max-width:820px)"><source src="video/luma-trailer.mp4" type="video/mp4"><a href="video/luma-trailer.mp4">Download the trailer</a></video><button type="button" class="tplay" hidden><i aria-hidden="true"></i>Play the trailer</button></div>'''
YOUTUBE = '<a href="https://youtu.be/-6-dOL3XgCo" target="_blank" rel="noopener">Watch it on YouTube</a>'   # only a link: nothing loads from YouTube before a click
FILM = PLAYER + f'<p class="small tcl">{YOUTUBE}</p>' + read('make/trailer_credits.html') if TRAILER else WAITING


def moving(name, alt, words='', once=False):
    '''a short silent clip of the app: video/clips/NAME.mp4 with NAME.webp as its still, and NAME_dark for the dark page if there is one. Nothing shows until both files are there, or while make/game_art.py has the clip taken off. once: it plays one time and rests on its still; its button stands under the picture, so it covers nothing.'''
    if not all(os.path.exists(os.path.join(R, 'video/clips', name + x)) for x in ('.mp4', '.webp')) or os.path.exists(os.path.join(R, 'tools/game_art/video/clips', name + '.mp4')): return ''
    w, h = size(f'video/clips/{name}.webp')
    btn = '<button type="button" class="mvb{}" aria-label="Pause the clip"></button>'
    said = f'<figcaption>{f"<span>{words}</span>" if words else ""}{btn.format(" mvu")}</figcaption>' if once else f'<figcaption>{words}</figcaption>' if words else ''
    dark = all(os.path.exists(os.path.join(R, 'video/clips', name + '_dark' + x)) for x in ('.mp4', '.webp'))
    one = lambda n, c: f'<div class="glass{c}"><video {'data-once muted' if once else 'data-loop muted loop'} playsinline preload="none" poster="video/clips/{n}.webp" width="{w}" height="{h}" aria-label="{alt}"><source src="video/clips/{n}.mp4" type="video/mp4"></video>{'' if once else btn.format('')}</div>'
    return f'<figure class="mv mv-{name}">{one(name, " by-day") + one(name + "_dark", " by-night") if dark else one(name, "")}{said}</figure>'


# places for clips in the bodies: a comment CLIP name|what it shows|words under it (ONCE: plays one time)
slots = lambda html: re.sub(r'<!--(CLIP|ONCE) (\w+)\|([^|]*)\|(.*?)-->', lambda m: moving(m[2], m[3], m[4], m[1] == 'ONCE'), html)


# drawn live by js/home.js; the still shows until then, and stays where there is no JavaScript
HELLO = '''<figure class="mv hellof"><div class="glass hello" data-hello role="img" aria-label="Luma flies in, waves, says hi, dances and falls asleep"><img class="by-day" src="img/ui/hello.webp" alt="" loading="lazy"><img class="by-night" src="img/ui/hello_dark.webp" alt="" loading="lazy"></div><figcaption><button type="button" class="btn go meet" disabled>Meet Luma!</button><button type="button" class="mvb mvu" aria-label="Pause" hidden></button><p class="small">This is Luma, the little star who helps you in the app and on this website.</p></figcaption></figure>'''


def home_body():
    '''the Home page has a place for the trailer once there is one; a short part of it is there already'''
    b = read('make/home_body.html').replace('<!--HELLO-->', HELLO).replace('{{OWN}}', ' '.join('g_' + o for o, r in (('kong', 'pk_gold'), ('golden', 'nt_goldensun'), ('bros', 'nt_mkds'), ('kart', 'sq_dqxi'), ('odyssey', 'nt_smo')) if not isreal(f'img/real/t_{r}.webp')))   # games of Home that show the drawn one
    if not TRAILER: return b.replace('<!--FILM-->', '')
    # with the trailer there, it takes the place of the short part of it
    b = re.sub(r'<!--ONCE november_to_today.*?-->', '', b).replace('<h2>See how far Luma Core has come</h2><p class="lead">Its Home in November, and its Home today.</p>', '<h2>Watch the trailer</h2><p class="lead">See what Luma Core can do, in under two minutes. With music and sound.</p>')
    return b.replace('<!--FILM-->', PLAYER + '<p class="small tcl"><a href="videos.html#trailer-credits">Who made what you see in the trailer</a>' + YOUTUBE + '</p>')

# the packs page is a part of the Luma Shop page now; its old address, with #ds, #ours or #others, leads there
open(os.path.join(R, 'packs.html'), 'w', encoding='utf8', newline='\n').write(f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Texture packs · Luma Core</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="{URL}shop.html">
<script>location.replace("shop.html" + (/^#(ds|ours|others)$/.test(location.hash) ? location.hash : "#packs"))</script>
<meta http-equiv="refresh" content="0; url=shop.html#packs">
</head>
<body><p><a href="shop.html#packs">Texture packs are in the Luma Shop now.</a></p></body>
</html>
''')
LOOKS = '''<section class="white" id="looks" style="padding-top:70px"><div class="wrap"><div class="head"><h2>Three moments from the trailer</h2><p class="lead">Each is a few seconds long, without sound.</p></div>
<div class="mvs"><!--ONCE november_to_today|Luma flies in and turns Luma Core’s Home of November into today’s|<b>Our Home in November, and our Home today.</b> <a class="more" href="story.html">Our story</a>-->
<!--ONCE ds_to_hd_pack|A race in Mario Kart DS, first on the original DS, now with the texture pack|<b>Mario Kart DS.</b> <a class="more" href="project.html?id=mario-kart-ds">Texture pack</a>-->
<!--ONCE one_screen_or_two|Luma Core’s Home on the AYN Thor, the Retroid Pocket Duo, the Anbernic RG DDS and the Retroid Pocket 6|<b>Multiple devices, one Home.</b> <a class="more" href="index.html#devices">See the handhelds</a>--></div></div></section>
'''   # parts of the trailer
WATCH = '''<section class="white" style="padding-top:0"><div class="wrap"><div class="head"><h2>Watch now</h2><p class="lead">Our English translation of Dragon Quest XI for the 3DS, through all three acts.</p></div>
<figure class="clip"><video controls playsinline preload="none" poster="video/dqxi-english-patch-v0.1.44-poster.webp" width="1280" height="720"><source src="video/dqxi-english-patch-v0.1.44.mp4" type="video/mp4"><a href="video/dqxi-english-patch-v0.1.44.mp4">Download the video</a></video><figcaption><b>Dragon Quest XI English Patch.</b> Two minutes, with original music. <a class="more" href="dqxi.html">About the patch</a></figcaption></figure></div></section>''' if 'gameFilms: true' in read('js/data.js') else ''   # make/game_art.py
put('videos', 'Videos · Luma Core', 'The Luma Core trailer, three moments from it, and our English translation of Dragon Quest XI for the 3DS.', f'''<div class="world cinema"><div class="wrap"><h1>Videos</h1><p class="lead">See Luma Core in action.</p>{FILM}</div></div>
''' + LOOKS + WATCH)
put('news', 'News · Luma Core', 'What is new in Luma Core, its texture packs and the Dragon Quest XI English Patch.', head('gold', 'News', 'New versions, fixes and everything we finish.') + f'<div class="wrap news-w"><div class="news0" data-news="0">{NOJS}</div></div><div class="endgap"></div>')
put('guide', 'User guide · Luma Core', 'How to set up and use Luma Core: Home, games, the Luma Shop, saves, themes and more.', head('leaf', 'User guide', 'Setup, Home, your games and every app, step by step.') + '''<div class="wrap reader"><aside class="card toc"><label>Search the guide<input type="search" id="guideSearch" placeholder="Try: save states" autocomplete="off"></label><p id="guideFound" aria-live="polite"></p><details open><summary>Contents</summary><nav id="toc" aria-label="Guide contents"></nav></details></aside>
<article class="card guide" id="guide" aria-busy="true"><p class="none"><span class="lu-pic think" aria-hidden="true"></span>Loading the guide.</p></article></div><div class="endgap"></div>''', ('guide',))

b = read('make/install_body.html')
toc = ''.join(f'<a href="#{i}">{t}</a>' for i, t in re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', b))
put('install', 'Install a pack by hand · Luma Core', 'Install a Luma Core texture pack by hand, in Azahar or in Luma Core, and check your download.', head('sky2', 'Install a pack by hand', 'A texture pack gives a game sharper pictures. The easy way to add one is the Luma Shop inside Luma Core. This page shows how to do it yourself.') + f'''<div class="wrap reader"><aside class="card toc"><details open><summary>Contents</summary><nav aria-label="On this page">{toc}</nav></details></aside>
<article class="card guide"><p id="openLine">Every texture pack can also be downloaded here and installed yourself, in the Azahar emulator on a PC or Android device, or straight into Luma Core's own folder.</p>{b}</article></div><div class="endgap"></div>''', ('install',))
put('credits', 'Credits and thanks · Luma Core', 'The people and projects Luma Core is built on.', head('rose', 'Credits and thanks', 'Luma Core is built on the work of many people. Are you missing here? Tell us, and we’ll add you.') + f'<div class="wrap" id="credits">{NOJS}</div><div class="endgap"></div>', ('credits', 'thanks'))
put('dqxi', 'Dragon Quest XI in English · Luma Core', 'Our English translation of the 3DS version of Dragon Quest XI: Echoes of an Elusive Age, which only came out in Japan. A free beta patch for your own copy.', read('make/dqxi_body.html').replace('<!--DISCORD-->', f'<a href="{DISCORD}" target="_blank" rel="noopener">Discord</a> or ' if DISCORD else ''), ('dqxi', 'shapes3d', 'console3d'))
put('project', 'Luma Core', 'Texture packs and projects by Luma Core.', f'<div id="page"><div class="world phead slim"><div class="wrap">{NOJS}</div></div></div>', ('games', 'project'))
put('404', 'Page not found · Luma Core', 'This page does not exist, or it has moved.', '''<div class="world phead slim lost"><div class="wrap"><div><h1>Not here</h1><p class="lead">This page doesn't exist, or it has moved.</p><p class="cta"><a class="btn go" href="index.html">Back to Home</a><a class="btn" href="shop.html">Luma Shop</a><a class="btn" href="guide.html">User guide</a></p></div><div class="bed" data-luma-bed><span class="lu-pic nap" role="img" aria-label="Pixel Luma, fast asleep"></span></div></div></div>''', (), '<base href="/luma-core/">\n')

# ---------------------------------------------------------------- one page a system
CRUMB = '<p class="crumb"><a href="features.html">An app inside Luma Core</a></p>'
def pcard(k, id=''):
    '''an app as a card with a real picture of it, the way the Shop shows its examples (Features and the 3DS page)'''
    name, icon, color, text, top, bottom, go, link = PCARDS[k]
    pics = f'<div class="xf"><img class="xt" src="img/{top[0]}.webp" alt="{top[1]}" loading="lazy"><img class="xb" src="img/{bottom[0]}.webp" alt="{bottom[1]}" loading="lazy"></div>' if top else f'<div class="xf only"><img src="img/ui/{icon}.webp" alt="" loading="lazy"></div>'
    a, z = (f'<a href="{go}"', '</a>') if go else ('<div', '</div>')
    return f'{a} class="card xc apc"{f' id="{id}"' if id else ""} style="--c:{color}">{pics}<div class="xw"><h3>{f'<img src="img/ui/{icon}.webp" alt="" width="46" height="46" loading="lazy">' if top else ""}{name}</h3><p>{text}</p>{f'<small>{link}</small>' if link else ""}</div>{z}'
ACH, AMI, HB, MAN = (('apps/ach_t', 'Luma Core’s own achievements'), ('apps/ach_b', 'The list, game by game')), (('apps/amiibo_list', 'Lumiibo: four figures of a series'), ('apps/amiibo_fav', 'Your amiibo files by series')), (('real/ex_tmc_t', 'A homebrew app on the top screen'), ('apps/hb_b', 'The list of homebrew apps')), (('apps/man_3_t', 'A page of a game’s own manual'), ('apps/man_3_b', 'Its chapters on the bottom screen'))
PCARDS = {
    'achievements': ('Achievements', 'k_achievements', '#C07A00', 'Goals to reach while you play. 44 are for using Luma Core, three 3DS games have more, and RetroAchievements is a free website with goals for older games.', *ACH, 'achievements.html', 'See Achievements'),
    'amiibo': ('Lumiibo', 'k_lumiibo', '#1E8776', 'amiibo are Nintendo’s figures that games can read. Lumiibo keeps files of yours, and you use them in 3DS games.', *AMI, 'lumiibo.html', 'See Lumiibo'),
    'homebrew': ('Homebrew', 'k_homebrew', '#1F7F90', 'Homebrew means apps and games made by fans. This app starts the ones made for the 3DS.', *HB, 'homebrew.html', 'See Homebrew'),
    'guide': ('Manuals', 'k_guide', '#3D8A47', 'Read a game’s manual on your handheld. Many 3DS games bring their own, and you can add a PDF for any other game.', *MAN, 'manuals.html', 'See Manuals'),
    'gallery': ('Luma Gallery', 'k_gallery', '#1B76C4', 'The pictures and clips you take while you play, with a row for each game. Press A to share one.', ('apps/gal_t', 'The picked picture on the top screen'), ('apps/gal_b', 'A row for each game'), 'gallery.html', 'See Luma Gallery'),
    'play': ('Luma Play', 'k_play', '#C25A05', 'Play together with friends on the same Wi-Fi. In some 3DS games, one copy is enough for everybody. Nintendo calls that Download Play.', ('real/ex_mk7_t', 'Mario Kart 7 on the top screen'), ('apps/play_b', 'Luma Play: games to play together'), 'play.html', 'See Luma Play'),
    'patch': ('Translations', 'k_patch', '#CE3870', 'Dragon Quest XI came to the 3DS only in Japanese. Our patch puts all three acts into English.', ('real/ex_dqxi_t', 'A statue speaks English in Dragon Quest XI'), ('real/ex_dqxi_b', 'The party and the map, with English names'), 'dqxi.html', 'See the patch'),
    # the 3DS page
    'tuned': ('Sets itself up', 'k_settings', '#1B76C4', 'Luma Core picks how sharp games are drawn, to suit your handheld: 4x on an AYN Thor, 2x on a Retroid Pocket Duo Lite.', None, None, '', ''),
    'amiibo3': ('amiibo', 'k_lumiibo', '#1E8776', 'amiibo are Nintendo’s figures that games can read. Lumiibo keeps files of yours. When a game asks for one, pick it and go on.', *AMI, 'lumiibo.html', 'See Lumiibo'),
    'themes3': ('HOME Menu themes', 'k_themes', '#7350DA', 'Real 3DS themes work on Luma Core’s Home, with their music.', None, None, 'themes.html', 'See Luma Themes'),
    'guide3': ('Manuals', 'k_guide', '#3D8A47', 'Many 3DS games bring their own booklet. It opens on the page you read last.', *MAN, 'manuals.html', 'See Manuals'),
    'ach3': ('Achievements', 'k_achievements', '#C07A00', 'Goals to reach while you play. We made some for three 3DS games, and Luma Core keeps the list.', *ACH, 'project.html?id=achievements', 'See them'),
}
folder = lambda world, h1, lead, f: f'<div class="world phead {world}"><div class="wrap"><div>{CRUMB.replace("An app inside Luma Core", "All features")}<h1>{h1}</h1><p class="lead">{lead}</p></div><img class="big fo" src="img/ui/{f}.webp" alt="" width="230" height="230"></div></div>'
# game, share of the graphics chip in use before and after, measured 2026-12-08
GPU = [("The Legend of Zelda: Majora's Mask 3D", 14.6, 4.9), ('Pokémon X', 21.9, 9.0), ('The Legend of Zelda: A Link Between Worlds', 15.1, 7.3), ('The Legend of Zelda: Ocarina of Time 3D', 11.8, 6.2)]
CHART = ''.join(f'<div class="row"><b>{n}</b><span class="br" style="--w:{a / .24:.1f}%" title="{n}, before: {a}%"><i class="k0"></i><em><span class="vh">Before </span>{a}%</em></span><span class="br" style="--w:{z / .24:.1f}%" title="{n}, after: {z}%"><i class="k1"></i><em><span class="vh">After </span>{z:.1f}%</em></span></div>' for n, a, z in GPU)
# game, what its built-in mods do
MODS = [('Dragon Quest VIII: Journey of the Cursed King', '60 or 120'), ('Fire Emblem Awakening', '60 or 120'), ('Kid Icarus: Uprising', '60 or 120'), ('Kirby: Planet Robobot', '120'), ('The Legend of Zelda: A Link Between Worlds', '120'), ("The Legend of Zelda: Majora's Mask 3D", '60 or 120'), ('The Legend of Zelda: Ocarina of Time 3D', '60 or 120, free camera, controls'), ("Luigi's Mansion", '60'), ("Luigi's Mansion: Dark Moon", '120'), ('Mario Kart 7', '120'), ('Metal Gear Solid: Snake Eater 3D', '30 or 60'), ('Metroid: Samus Returns', '60 or 120'), ('Monster Hunter 3 Ultimate', '120'), ('Monster Hunter 4 Ultimate', '120'), ('New Super Mario Bros. 2', '120'), ('Pokémon X and Pokémon Y', 'free camera'), ('Pokémon Omega Ruby and Pokémon Alpha Sapphire', 'free camera'), ('Pokémon Ultra Sun and Pokémon Ultra Moon', 'free camera'), ("Poochy &amp; Yoshi's Woolly World", '120'), ('Resident Evil: Revelations', '60'), ('Super Mario 3D Land', '60 or 120'), ('Xenoblade Chronicles 3D', 'more detail far away')]
GAMES = '<ul>' + ''.join(f'<li><b>{n}</b><span>{w}</span></li>' for n, w in MODS) + '</ul>'
# the Game Boy's color sets, as mGBA has them: name, four shades of the scene, three of the figures
PALS = [('Green', '8CA54A 4A6B31 294221 192908', '4A6B31 294221 192908'), ('Gray', 'FFFFFF ADADAD 525252 000000', 'ADADAD 525252 000000'), ('Pocket', 'A5B5A5 849C84 4A6352 192921', '849C84 4A6352 192921'), ('Brown', 'FFFFFF FFAD63 843100 000000', 'FFAD63 843100 000000'), ('Red', 'FFFFFF FF8484 943A3A 000000', '7BFF31 008400 000000'), ('Blue', 'FFFFFF 63A5FF 0000FF 000000', 'FF8484 943A3A 000000')]
PALB = ''.join(f'<button type="button" aria-pressed="{str(not i).lower()}" data-t="{n}"><span class="sw4" aria-hidden="true">' + ''.join(f'<i style="background:#{c}"></i>' for c in a.split()) + f'</span>{n}</button>' for i, (n, a, _) in enumerate(PALS))
PALP = ''.join(f'<svg class="pane" data-p="{n}"{" hidden" if i else ""} viewBox="0 0 160 144" shape-rendering="crispEdges" role="img" aria-label="The made-up game Star Saver in the colors {n}" style="' + ';'.join(f'--s{j}:#{c}' for j, c in enumerate(a.split())) + ';' + ';'.join(f'--o{j + 1}:#{c}' for j, c in enumerate(o.split())) + '"><use href="#gbS"/></svg>' for i, (n, a, o) in enumerate(PALS))
put('gba', 'Game Boy and GBA · Luma Core', 'Game Boy, Game Boy Color and Game Boy Advance games in Luma Core: built on mGBA, with second screens from GBA DS and GBA Duo, color sets and achievements.', folder('wgb', 'Game&nbsp;Boy, Game&nbsp;Boy&nbsp;Color <span class="andg">and Game&nbsp;Boy&nbsp;Advance</span>', 'Play your games from three systems. On a handheld with two screens, the second one can show a map or your party.', 'f_gba').replace('<img class="big fo"', '<div class="fo3"><img src="img/ui/f_gb.webp" alt="" width="230" height="230"><img src="img/ui/f_gbc.webp" alt="" width="230" height="230"><img').replace('height="230"></div></div>', 'height="230"></div></div></div>') + '<div class="wrap fxs">' + read('make/gba_body.html').replace('<!--SCENE-->', read('make/gb_scene.svg.html')).replace('<!--PALB-->', PALB).replace('<!--PALS-->', PALP) + '</div><div class="endgap"></div>')
SIX = ''.join(f'<a href="project.html?id={i}"><img src="img/games/icon-{f}.webp" alt="" width="96" height="96" loading="lazy">{n}</a>' for i, f, n in (('pokemon-heartgold', 'heartgold', 'Pokémon HeartGold'), ('pokemon-soulsilver', 'soulsilver', 'Pokémon SoulSilver'), ('pokemon-platinum', 'platinum', 'Pokémon Platinum'), ('pokemon-black', 'black', 'Pokémon Black'), ('pokemon-white', 'white', 'Pokémon White'), ('mario-kart-ds', 'mariokartds', 'Mario Kart DS')))
put('ds', 'Nintendo DS · Luma Core', 'DS games in Luma Core: built on melonDS, with texture packs, real widescreen and a bottom screen that fills your handheld.', folder('wds', 'Nintendo DS', 'Play your DS games on two screens, with sharper pictures and a wider view.', 'f_ds') + '<div class="wrap fxs">' + read('make/nds_body.html').replace('<!--SIX-->', SIX) + '</div><div class="endgap"></div>', ('lumabar',))
put('3ds', 'Nintendo 3DS · Luma Core', 'What the 3DS core in Luma Core is built on, how it is tuned, and its mods and texture packs.', folder('w3ds', 'Nintendo 3DS', 'Play your 3DS games on two screens, as they were made. Some move more smoothly and look sharper.', 'f_3ds') + '<div class="wrap fxs">' + read('make/n3ds_body.html').replace('<!--CHART-->', CHART).replace('<!--GAMES-->', GAMES).replace('<!--CARDS-->', ''.join(pcard(k, 'tuned' if k == 'tuned' else '') for k in ('amiibo3', 'homebrew', 'guide3', 'ach3', 'themes3', 'tuned'))) + '</div><div class="endgap"></div>')

# ---------------------------------------------------------------- one page an app (words and pictures: make/apps.py)
NAMES = {**{k: v['name'] for k, v in APPS.items()}, 'switch': 'Switch games'}
TRAYS = {**{k: v['tray'] for k, v in APPS.items()}, 'switch': 'switchmgr'}


zoom = lambda pic_, cls='', extra='': f'<a class="zm{cls}" href="{pic_[0]}" data-big{extra}><img src="{pic_[0]}" alt="{pic_[1]}" loading="lazy"></a>'
tick = lambda l: f'<ul class="tick">{"".join(f"<li>{x}</li>" for x in l)}</ul>' if l else ''
def pathp(l):
    '''the way to an app or a setting, starting at Home'''
    if not l: return ''
    if l[0] == 'My Home': l = ('Home', 'LumaCore folder', l[1])
    return f'<p class="path">{FIND}{" <i>›</i> ".join(l)}</p>'
small = lambda t: f'<p class="tiny">{t}</p>' if t else ''
says = lambda t, p: t.split('||')[0 if isreal(p) else -1]
links_ = lambda l: ''.join(x.replace('<a ', '<a class="gl" ') for x in l)
apptray = lambda now='': ''.join(f'<a href="{i}.html"{" aria-current=page" if i == now else ""}><img src="img/ui/t_{TRAYS[i]}.webp" alt="" width="80" height="80" loading="lazy"><span>{NAMES[i].replace("Achievements", "Achieve&shy;ments")}</span></a>' for i in ORDER)
APPTRAY = lambda now: f'<nav class="moreapps" aria-label="All apps"><h2 class="h3">More apps</h2><div class="tray">{apptray(now)}</div></nav>'
put('index', 'Luma Core: every game, one Home', 'Luma Core is a free app for Android handhelds. It plays your own games from Game Boy to Switch, and puts them all on one Home.', home_body().replace('<!--FILM-->', FILM).replace('<!--TRAY-->', f'<nav class="tray" aria-label="All apps">{apptray()}</nav>'), ('home', 'shapes3d', 'thor3d'))


def handheld(views, auto=False):
    tops = ''.join(zoom(v[2], ' pane', f' data-p="{v[0]}"' + (' hidden' if i else '')) for i, v in enumerate(views))
    bots = ''.join(zoom(v[3], ' pane', f' data-p="{v[0]}"' + (' hidden' if i else '')) for i, v in enumerate(views))
    return f'<div class="hh dsh" style="--a:154/181"><img loading="lazy" src="img/ui/hh_thor.svg?v=4" alt=""><div class="p rp" style="--x:6.883%;--y:3.564%;--w:86.234%;--h:41.271%">{tops}</div><div class="p rp" style="--x:24.838%;--y:55.442%;--w:50.325%;--h:37.293%">{bots}</div></div>'


HOLD = '<button type="button" class="mvb" aria-label="Stop changing the pictures" hidden></button>'


def shots(pics):
    '''one picture, two that overlap (top and bottom screen), or a group: 'tall' stands them on each other, 'side' beside each other'''
    if not isinstance(pics, list): return f'<div class="glass">{zoom(pics)}</div>'
    way, pics = (pics[0], pics[1:]) if isinstance(pics[0], str) else ('screens', pics)
    return f'<div class="{way if way == "screens" else "gls " + way}">{"".join(f'<div class="glass">{zoom(x)}</div>' for x in pics)}</div>'


first_ = lambda pics: next(x for x in pics if not isinstance(x, str))[0] if isinstance(pics, list) else pics[0]


def apppart(app, n, part):
    kind, h, line = part[:3]
    say = f'<h2>{h}</h2>' + (f'<p class="line">{line}</p>' if line else '')
    if kind == 'pair':
        views, ticks, path, note, more = part[3:]
        bar = f'<div class="pt3 fits3{" duo" if len(views) in (2, 8) else ""}" role="group" aria-label="Pick a picture">{"".join(f"""<button type="button" aria-pressed="{str(not i).lower()}" data-t="{v[0]}">{v[1]}</button>""" for i, v in enumerate(views))}{HOLD if len(views) == 8 else ""}</div>' if len(views) > 1 else ''
        texts = ''.join(f'<p class="pane say" data-p="{v[0]}"{" hidden" if i else ""}>{v[4]}</p>' for i, v in enumerate(views)) if views[0][4] else ''
        return f'<section class="syp paper first" data-panes{" data-auto=3200" if len(views) == 8 else ""}><div class="sypg">{handheld(views, len(views) == 8)}<div>{say}{bar}{texts}{tick(ticks)}{pathp(path)}{small(says(note, views[0][2][0]))}{links_(more)}</div></div></section>'
    if kind == 'one':
        picture, ticks, path, note = part[3:]
        return f'<section class="syp paper first"><div class="sypg">{shots(picture)}<div>{say}{tick(ticks)}{pathp(path)}{small(says(note, first_(picture)))}</div></div></section>'
    if kind == 'ink':
        ticks, picture, note, more, c = part[3:]
        c = c or app['c']
        shown = shots(picture)
        words = f'<div>{say}{tick(ticks)}{small(says(note, first_(picture)))}{links_(more)}</div>'
        return f'<section class="syp ink" style="--a:{c[0]};--z:{c[1]}"><div class="sypg{" flip" if n % 2 == 0 else ""}">{shown + words if n % 2 == 0 else words + shown}</div></section>'
    if kind == 'steps':
        three, c = part[3:]
        return f'<section class="syp {"ink" if c else "paper"}"{f""" style="--a:{c[0]};--z:{c[1]}" """ if c else ""}>{say}<ol class="st3">{"".join(f"<li><b>{t}</b>{x}</li>" for t, x in three)}</ol></section>'
    if kind == 'from':
        three, note, c = part[3:]
        return f'<section class="syp ink" id="from" style="--a:{c[0]};--z:{c[1]}">{say}<ul class="st3 frm">{"".join(f"<li><b>{t}</b>{x}<span>{u}</span></li>" for t, x, u in three)}</ul>{small(note)}</section>'
    if kind == 'pills':
        words, text, c = part[3:]
        return f'<section class="syp ink" style="--a:{c[0]};--z:{c[1]}">{say}<ul class="pls">{"".join(f"""<li style="--c:{k}"><b>{w}</b>{x}</li>""" for w, k, x in words)}</ul><p>{text}</p></section>'
    if kind == 'looks':
        looks = re.search(r'<div class="looks">.*?</article>\n  </div>', read('make/home_body.html'), re.S)[0]
        return f'<section class="syp paper">{say}{looks}</section>'


def shoppage():
    app = APPS['shop']; seen, steps = (apppart(app, n, p) for n, p in enumerate(app['parts']))
    cards = '<div class="bento">' + ''.join(f'<section class="bx sm" style="--a:{c[0]};--z:{c[1]}"><h2 class="h3">{t}</h2><p>{x}</p><img class="big" src="img/ui/{icon}.webp" alt="" loading="lazy"></section>' for t, x, icon, c, *_ in app['cards']) + '</div>'
    facts = f'<dl class="swf sypf"><div><dt>What you bring</dt><dd>{app["bring"]}</dd></div><div><dt>Read more</dt><dd><a href="guide.html#{app["guide"]}">Luma Shop, in the guide</a> explains every button and setting.</dd></div><div><dt>By hand</dt><dd><a href="install.html">Install a pack yourself</a> if you’d rather not use the Shop.</dd></div><div><dt>Who made what</dt><dd><a href="credits.html">Credits and thanks</a> names everybody whose work is in Luma Core.</dd></div></dl>'
    put('shop', 'Luma Shop · Luma Core', app['desc'], shop.body(MODS, read('make/packs_body.html'), apptray('shop'), seen, steps, cards, facts))


shoppage()
put('story', 'Our story · Luma Core', 'How Luma Core began with one game in October 2026, how it grew, and where it is going.', story.body())
for i, app in APPS.items():
    if i == 'shop': continue
    a, z = OWN[i], app['c'][1]
    tint = f'--la:{mix(a, "#FFFFFF", .64)};--lb:{mix(a, "#FFFFFF", .3)};--li:{mix(z, "#000000", .62)};--da:{mix("#2A3138", a, .12)};--db:{mix("#1D2227", a, .05)};--dg:{a};--t:{z};{sticker(a, z)}'
    b = f'<div class="app" style="{tint}"><div class="world phead ap"><div class="wrap"><div>{CRUMB}<h1>{app["name"]}</h1><p class="lead">{app["lead"]}</p></div><img class="big ik" src="img/ui/{app["icon"]}.webp" alt="" width="230" height="230"></div></div><div class="wrap fxs">\n'
    b += '\n'.join(apppart(app, n, p) for n, p in enumerate(app['parts']))
    b += '\n<div class="bento">'
    for t, x, icon, c, *more in app['cards']:
        b += f'<section class="bx sm{" dark" if len(c) > 2 else ""}" style="--a:{c[0]};--z:{c[1]}"><h2 class="h3">{t}</h2><p>{x}</p>{f"""<a class="gl low" href="{more[0][0]}">{more[0][1]}</a>""" if more else ""}<img class="big" src="img/ui/{icon}.webp" alt="" loading="lazy"></section>'
    b += f'</div>\n<dl class="swf sypf"><div><dt>What you bring</dt><dd>{app["bring"]}</dd></div>'
    b += (f'<div><dt>Read more</dt><dd><a href="guide.html#{app["guide"]}">{app["name"]}, in the guide</a> explains every button and setting.</dd></div>' if app['guide'] else '<div><dt>New here?</dt><dd><a href="guide.html#first-time-setup">Set up Luma Core</a> takes you from the first start to your first game.</dd></div>')
    if DISCORD: b += '<div><dt>A question?</dt><dd><a href="' + DISCORD + '" target="_blank" rel="noopener">Ask on Discord</a>. That’s where we talk with players and help.</dd></div>'
    b += '<div><dt>Who made what</dt><dd><a href="credits.html">Credits and thanks</a> names everybody whose work is in Luma Core.</dd></div></dl>\n'
    b += APPTRAY(i) + '</div><div class="endgap"></div></div>'
    put(i, f'{app["name"]} · Luma Core', app['desc'], b)

SWM = [('all', 'Main Menu', ('img/apps/swm_t.webp', 'The Switch manager: one game on the top screen'), ('img/apps/swm_b.webp', 'The list of Switch games: building, ready, or stopped'), 'It shows which games are building, which are ready and which need you. L1 and R1 switch the lists.'), ('one', 'Selected Game', ('img/apps/swm_pt.webp', 'A Switch game’s page'), ('img/apps/swm_pb.webp', 'What you can do with it: Play, Build again, GPU driver'), 'Play the game, build it again, or use another graphics driver if the picture looks wrong.')]
MANAGER = '<div class="app" style="--t:#A63C10">' + apppart({}, 1, ('pair', 'See the games you build', 'Switch Manager is the app that lists the games your handheld builds, and how far each one is.', SWM, ['See the space your builds use, and what’s free', 'Updates and extra content you bought (DLC) are found for you', 'Play any finished game while another one builds'], ('My Home', 'Switch Manager'), 'Real pictures from an AYN Thor: Mario Kart 8 Deluxe.||The games in the picture are made up.', ())) + '</div>'
put('switch', 'Switch games · Luma Core', 'Two ways to play Switch games in Luma Core: emulate them, or build them native on your device. With second screens either way.', folder('wsw', 'Switch games', 'Start a game right away, or let your handheld build an Android version of it first. You need your own games, and system files from your own Switch.', 'f_switch') + '<div class="wrap fxs">' + read('make/switch_body.html') + MANAGER + APPTRAY('switch') + '</div><div class="endgap"></div>')

# ---------------------------------------------------------------- features
pic = lambda s: f'img/ui/{s}.webp'
shot = lambda f, alt: f'<div class="glass"><img src="{pic(f)}" alt="{alt}" loading="lazy"></div>'
# id, sticker, name, line, light, dark, three things, picture, section of the guide
BIG = [
    ('shop', 'k_shop', 'Luma Shop', 'Download free extras for the games you own.', '#CC46EC', '#9420B8', ['Texture packs, companions, mods, homebrew and translations', 'Picks out what fits the games you own', 'Shows the size and your free space before you start'], f'<div class="screens">{shot("shop_t", "The Luma Shop, top screen")}{shot("shop_b", "The Luma Shop, bottom screen")}</div>', 'luma-shop'),
    ('saves', 'k_saves', 'Luma Saves', 'See all your saves, and get one back if something goes wrong.', '#5A7BF9', '#3550D8', ['Every save in one place, from Game Boy to Switch', 'A backup before a game starts, if its save changed', 'The newest five automatic ones per game, and your own stay'], f'{shot("saves_t", "Luma Saves, Mario Kart 8 Deluxe with its backups")}', 'luma-saves'),
    ('dex', 'k_dex', 'Luma Dex', 'See the Pokémon from all your games, and which ones you’re missing.', '#EB4E00', '#B73E0F', ['Look through your Pokémon boxes, from Pokémon Red to Pokémon Ultra Moon', 'A list shows which Pokémon you don’t have yet', 'A backup before every change you make'], f'<div class="screens"><div class="glass"><img src="img/apps/dex_miss_t.webp" alt="Luma Dex, the living dex" loading="lazy"></div><div class="glass"><img src="img/apps/dex_miss_b.webp" alt="Luma Dex, the list of the missing ones" loading="lazy"></div></div>', 'luma-dex'),
    ('themes', 'k_themes', 'Luma Themes', 'Change the colors, pictures, music and sounds of Home.', '#8F6BF9', '#5B30C8', ['Four looks for the whole app: Reimagined, Glass, Prism and Soft', 'Themes of our own for Home, with music and sounds', '3DS HOME Menu themes, made by fans, from <a href="themes.html#from">ThemePlaza and Themezer</a>'], f'<div class="screens">{shot("home_paper_garden_t", "Home in the Paper Garden theme, top screen")}{shot("home_paper_garden_b", "Home in the Paper Garden theme")}</div>', 'luma-themes'),
    ('screens', 's_comp_big', 'Second screens', 'Put a map, your party or your items beside the game.', '#1687E4', '#155FB4', ['Maps or status pages for about 100 GBA games, with <a href="https://github.com/kyannon/gba-ds">GBA DS</a> by kyannon', '<a href="https://github.com/khumam/gba-duo">GBA Duo</a> packs by khumam in the Luma Shop', 'Companions for some Switch games, <a href="https://github.com/igawa6/eden-duo-companions">igawa6’s</a> among them'], '<div class="screens"><div class="glass"><img loading="lazy" src="img/real/mk8a_f.webp" alt="Mario Kart 8 Deluxe on the top screen"></div><div class="glass"><img loading="lazy" src="img/real/mk8a_b.webp" alt="Its race map on the bottom screen"></div></div>', 'second-screens-gba-ds'),
    ('connect', 'k_connect', 'Luma Connect', 'See which friends are playing, and write to them.', '#D56300', '#AA4B08', ['Friends from Steam and RetroAchievements, and other Luma Core players, in one list', 'Swap friend cards with someone on the same Wi-Fi', 'Read and answer messages from the apps you turn on'], f'<div class="screens">{shot("connect_friends_t", "Luma Connect, a friend who is playing")}{shot("connect_friends_b", "Luma Connect, the list of friends")}</div>', 'luma-connect'),
    ('mii', 'k_miimaker', 'Mii Maker', 'A Mii is a small cartoon person that stands for you. Make one for your 3DS and Switch games.', '#609229', '#3F7311', ['Build one from scratch or start from a look-alike', 'Read a Mii from a QR code, with files from your own 3DS', 'Send one to a friend nearby'], shot('mii_face', 'Mii Maker, picking a face'), ''),
    ('log', 'k_lumalog', 'Activity Log', 'See how long you’ve played each game.', '#6D78F1', '#4549C8', ['Play time by day, by week and in all', 'A calendar, rankings and a recap', 'A list of what you’re playing, what’s paused and what you’ve finished'], shot('log_t', 'Activity Log'), ''),
]
F = f'''<div class="world fhead"><div class="wrap"><h1>What Luma Core can do</h1><p class="lead">It plays your games, and it comes with its own apps. Tap an app to see its page.</p>
<nav class="tray" aria-label="Apps">{apptray()}</nav></div></div>
<div class="wrap fxs">
'''
# where Luma Core's own apps are, in three steps; each step shows its own picture on the handheld
FOLD = [('find', 'Find the LumaCore folder on Home', 'Home is Luma Core’s main screen. The folder is the tile with the planet.', 'folder_shut', 'Home, with the LumaCore folder picked'),
        ('open', 'Press A, or tap it', 'The folder opens and shows 16 apps. One more, Luma Dex, is free in the Luma Shop.', 'folder_open', 'The LumaCore folder, open, with the Luma Shop picked'),
        ('app', 'Pick an app and press A', 'Here it’s the Luma Shop. Press B to go back.', 'shop_mod', 'The Luma Shop')]
STEPSB = ''.join(f'<button type="button" aria-pressed="{str(not i).lower()}" data-t="{k}"><i aria-hidden="true">{i + 1}</i><b>{t}</b><span>{x}</span></button>' for i, (k, t, x, *_) in enumerate(FOLD))
HANDS = handheld([(k, '', (f'img/apps/{p}_t.webp', f'{n}, top screen'), (f'img/apps/{p}_b.webp', f'{n}, bottom screen')) for k, _, _, p, n in FOLD], True)[:-6] + '<span class="pane here" data-p="find" aria-hidden="true">The folder</span></div>'
F += f'''<section class="fx fold" id="folder" data-panes data-auto="4200" style="--a:#7D6BF0;--z:#4F3CC4"><div class="ft"><img class="stk" src="{pic("k_lumacore")}" alt="" width="112" height="112"><h2>Luma Core’s own apps</h2><p class="line">They look after your saves, themes, friends and more. They’re built in, so there’s nothing to install, and they sit together in one folder.</p><div class="pt3 how3" role="group" aria-label="How to open an app">{STEPSB}{HOLD}</div><p class="ownp">Do you use one a lot? Press X on it and choose <b>Put on My Home</b>. Then it’s right on your main screen.</p></div><div class="fp">{HANDS}</div></section>\n'''
LIST = [(i, n, (f'img/apps/game_{i}_t.webp', f'{a}, top screen'), (f'img/apps/game_{i}_b.webp', f'{a}, bottom screen'), '') for i, n, a in (('list', 'All your games', 'Kirby: Planet Robobot, picked in the list of 3DS games'), ('page', 'One game’s page', 'The page of Kirby: Planet Robobot'), ('menu', 'Quick menu (X)', 'The menu of Mario Kart DS'))]
if isreal(LIST[0][2][0]):   # no made-up version of these yet
    F += f'''<section class="fx flip fold" id="games" data-panes style="--a:#2FAE8A;--z:#0A7D5B"><div class="ft"><img class="stk" src="{pic("s_games")}" alt="" width="112" height="112" loading="lazy"><h2>Your games, with their covers</h2><p class="line">Pick one and play, or see what you did last.</p><div class="pt3 fits3" role="group" aria-label="Pick a picture">{"".join(f'<button type="button" aria-pressed="{str(not k).lower()}" data-t="{v[0]}">{v[1]}</button>' for k, v in enumerate(LIST))}</div><ul><li>Continue where you quit, or start from the game’s save</li><li>Saves, cheats and the manual on the game’s own page</li><li>Press X on a cover for its menu</li></ul></div><div class="fp">{handheld(LIST)}</div></section>\n'''
F += f'''<section class="fx" id="search" style="--a:#3C97F7;--z:#125ABD"><div class="ft"><img class="stk" src="{pic("s_search_big")}" alt="" width="112" height="112" loading="lazy"><h2>Search</h2><p class="line">Type a few letters, and Luma Core finds the game, the setting or the app you mean.</p><ul><li>Hold START on Home to open Search. A short press opens the quick menu instead</li><li>Look through everything, or only games, settings or apps</li><li>The keyboard looks the same everywhere: in Search, for names and messages, and on the Internet</li></ul><p class="under"><a href="guide.html#home-and-the-home-bar">Read more in the guide</a></p></div><div class="fp"><div class="screens">{shot("search_t", "Search, top screen: type a game, a setting or an app")}{shot("search_b", "Search, bottom screen: the text field and the keyboard")}</div></div></section>\n'''
soon = lambda v: f'<span class="vsoon" data-v="{v}"></span>'
SYSTEMS = """<div class="syl"><a class="sy" id="gba" href="gba.html" style="--a:#3A84F1;--z:#1F4FB0"><img src="img/ui/f_gba.webp" alt="" loading="lazy"><span><b>Game Boy to GBA</b>A map or your party on the second screen, 16 color sets, and fast forward</span></a><a class="sy" id="ds" href="ds.html" style="--a:#6C7A94;--z:#3F4A61"><img src="img/ui/f_ds.webp" alt="" loading="lazy"><span><b>Nintendo DS</b>A wider picture that isn’t stretched, sharper pictures for six games, and your own buttons under the game</span></a><a class="sy" id="3ds" href="3ds.html" style="--a:#E9496E;--z:#A81F45"><img src="img/ui/f_3ds.webp" alt="" loading="lazy"><span><b>Nintendo 3DS</b>Texture packs with sharper pictures, and built-in mods that make some games move more smoothly</span></a><a class="sy" id="switchmgr" href="switch.html" style="--a:#E0602A;--z:#A63C10"><img src="img/ui/f_switch.webp" alt="" loading="lazy"><span><b>Switch</b>Press A and play right away, or let your handheld build an Android version of the game, once</span></a></div>"""
for k, (i, s, n, l, a, z, three, p, g) in enumerate(BIG):
    if i == 'screens': F += SYSTEMS
    F += f'<section class="fx{" flip" if k % 2 else ""}" id="{i}" style="--a:{a};--z:{z}"><div class="ft"><img class="stk" src="{pic(s)}" alt="" width="112" height="112"{" loading=lazy" if k else ""}><h2>{n}</h2><p class="line">{l}</p><ul>{"".join(f"<li>{x}</li>" for x in three)}</ul><p class="under">{'<a class="btn" href="gba.html#screens">See Game Boy Advance</a><a class="btn" href="switch.html">See Switch</a>' if i == "screens" else f'<a class="btn" href="{i}.html">See {n}</a>'}{soon(i)}{f"""<a href="guide.html#{g}">Read more in the guide</a>""" if g else ""}</p></div><div class="fp">{p}</div></section>\n'
F += '<div class="apcs">' + ''.join(pcard(k, k) for k in ('achievements', 'patch', 'play', 'amiibo', 'homebrew', 'guide', 'gallery'))
F += '</div></div><div class="endgap"></div>'
put('features', 'Features · Luma Core', 'The Luma Shop, Luma Saves, Luma Dex, themes, second screens, Mii Maker, achievements and more.', F)
print('pages written')
