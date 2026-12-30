"""The "Our story" page: from the first project to today, and where Luma Core is going.
Change the words here, then run python make/pages.py. Every date below was checked against the releases on GitHub,
the history of the app, or the files themselves. Leave out what can't be shown."""
import shop
LP = {'fly': (104, 83), 'wave': (109, 83), 'read': (100, 83), 'build': (101, 83), 'cheer': (114, 83), 'think': (97, 83)}   # pixel Luma's pictures, width and height

# a pair of screens: (top, what it shows, bottom, what it shows)
def screens(c, t, ta, b, ba, left=''): return f'<div class="xf{left}" style="--c:{c}"><img class="xt" src="img/{t}.webp" alt="{ta}" loading="lazy"><img class="xb" src="img/{b}.webp" alt="{ba}" loading="lazy"></div>'
def whole(p, alt): return f'<div class="syw"><img src="img/{p}.webp" alt="{alt}" loading="lazy"></div>'

THEN = '<div class="synow"><figure>' + screens('#8FA3B5', 'real/st_home_t', 'Home on November 12: one game, its name below', 'real/st_home_b', 'The games in three rows') + '<figcaption>November 12</figcaption></figure><figure>' + \
       screens('#17A080', 'apps/home_reimagined_t', 'Home today, with a game’s own art', 'apps/home_reimagined_b', 'Games and apps on one page') + '<figcaption>Today</figcaption></figure></div>'
LOOKS = '<div class="sylk">' + ''.join(f'<figure><img src="img/apps/home_{f}_b.webp" alt="Home in the {n} look" loading="lazy"><figcaption>{n}</figcaption></figure>' for f, n in (('glass', 'Glass'), ('soft', 'Soft'), ('prism', 'Prism'))) + '</div>'
LOGO = '<div class="xf only sygo" style="--c:#6A4FD8"><img src="img/ui/sign_white.webp?v=px4" alt="The Luma Core logo: pixel Luma on his planet" loading="lazy"></div>'

# month, pose of Luma, title, then its steps: (day, title, words, picture or '')
STORY = [
    ('October', 'read', 'It started with one game', [
        ('Oct 7', 'A game we couldn’t read', 'Dragon Quest XI: Echoes of an Elusive Age came to the 3DS only in Japan. We wanted to play it in English, so we started a patch. The first beta was public three days later. By Christmas it had 50 releases and more than 4,300 downloads.',
         screens('#0B8566', 'real/ex_dqxi_t', 'A statue speaks English in Dragon Quest XI', 'real/ex_dqxi_b', 'The party and the map, in English'), ('dqxi.html', 'See the patch')),
        ('Oct 25', 'A second screen for an old game', 'After a week of work, Golden Sun - Dual Screen Companion was out. The game plays on top. Your party, your map and your Djinn stay below. It showed us how much a second screen can do.',
         screens('#2C4A9A', 'real/st_gs_t', 'Golden Sun on the top screen', 'real/st_gs_b', 'The party on the bottom screen', ' lft'), None),
        ('Oct 27', 'The first try at one app', 'Why not put every system into one app? We tried, set that version aside, and started again with what we had learned.', '', None)]),
    ('November', 'build', 'One app comes together', [
        ('Nov 7', 'Sharper pictures', 'We began again on top of melonDS, a DS emulator, and taught it to load texture packs: sharper pictures for a game. On the same day we started our first packs: Ever Oasis, Final Fantasy Explorers and 7th Dragon III Code: VFD.',
         whole('games/ffe-after', 'Final Fantasy Explorers with our pack'), ('shop.html#packs', 'See the packs')),
        ('Nov 8 and 9', 'More systems, and a name', 'Azahar brought 3DS games. mGBA brought Game Boy, Game Boy Color and Game Boy Advance games. Both are emulators, too. The app got its name: Luma Core.', '', None),
        ('Nov 12', 'A Home of its own', 'The games needed a place to live. This is how Home looked on November 12, and how it looks today. Two apps came the same day: Luma Themes for its look, and the Luma Shop for free extras.', THEN, None),
        ('Nov 29', 'Miis, amiibo and Switch', 'Mii Maker and Lumiibo arrived. Work on Switch games began too, with Peanuts Native by igawa6. It turns a game into an Android version.',
         screens('#1D77C8', 'real/ex_mk8_t', 'Mario Kart 8 Deluxe on the top screen', 'real/ex_mk8_b', 'The race map on the bottom screen'), ('switch.html', 'See Switch games'))]),
    ('December', 'cheer', 'It becomes a place', [
        ('Dec 3', 'More second screens', 'We replaced our own second screens with GBA DS by kyannon. A week later, GBA Duo packs by khumam joined them.',
         screens('#1D77C8', 'real/ex_gs_t', 'Golden Sun on the top screen', 'real/ex_gs_b', 'The companion on the bottom screen', ' lft'), ('gba.html', 'See Game Boy and GBA')),
        ('Dec 12 to 16', 'Three new looks', 'Not everybody likes the same style. Glass, Soft and Prism came within five days.', LOOKS, ('themes.html', 'See Luma Themes')),
        ('Dec 22', 'One screen is enough', 'Handhelds with a single screen got their own Home: the picked app on top, everything else below.', '<div class="xf only syo" style="--c:#B56BD0"><img src="img/ui/one.webp" alt="Home on one screen: the picked app on top, all tiles below" loading="lazy"></div>', None),
        ('Dec 26', 'Luma comes to life', 'Luma, the little star in our logo, became a pixel character. He now helps on Home and on this website.', LOGO, None)]),
]
TODAY = ['<b>Six systems, one Home.</b> Game Boy, Game Boy Color, Game Boy Advance, DS, 3DS and Switch.', '<b>Two screens or one.</b> Home fits the handheld it runs on.',
         f'<b>A full Luma Shop.</b> {shop.COUNT["PACK"]} texture packs, {shop.COUNT["COMPANION"]} companions (second screens for games) and mods for {shop.COUNT["MOD"]} 3DS games.', '<b>Apps of its own.</b> Saves, themes, Miis, amiibo, manuals, your play time and more.']
# the months to come: (month, words). Fill them in when the plan is there; no promises, no dates.
NEXT = [('January', ''), ('February', ''), ('March', '')]
THANKS = [('melonDS', 'The emulator that runs your DS games. Its team has worked on it since 2016.', 'https://github.com/melonDS-emu/melonDS'), ('Azahar and Citra', 'The emulator that runs your 3DS games. Azahar carries on what Citra began.', 'https://github.com/azahar-emu/azahar'), ('mGBA', 'The emulator that runs your Game Boy, Game Boy Color and Game Boy Advance games, by endrift.', 'https://github.com/mgba-emu/mgba'),
          ('Peanuts Native and Eden Duo', 'The two ways to play Switch games, by igawa6 and the Eden Emulator Project.', 'https://github.com/igawa6/peanuts-native'), ('azahar-rf', 'Mods that make 3DS games move more smoothly, and a faster 3DS player, by rfandango.', 'https://github.com/rfandango/azahar-rf'),
          ('GBA DS and GBA Duo', 'Maps and more on the second screen for Game Boy games, by kyannon and khumam.', 'https://github.com/kyannon/gba-ds')]

luma = lambda pose, cls='': f'<img class="lpx {cls}" src="img/ui/lp_{pose}.png" alt="" width="{LP[pose][0]}" height="{LP[pose][1]}">'


def step(day, title, words, pic, link):
    more = f'<a class="btn" href="{link[0]}">{link[1]}</a>' if link else ''
    wide = ' wide' if 'synow' in pic or 'sylk' in pic else '' if pic else ' bare'
    return f'<li class="card sys{wide}">{pic}<div class="syt"><time>{day}</time><h3>{title}</h3><p>{words}</p>{more}</div></li>'


def body():
    hero = f'''<div class="world phead syh"><div class="wrap"><div><h1>Our story</h1><p class="lead">One Home for every game you own. That’s the goal of Luma Core. This is how we got here, and where we’re going.</p>
  <ul class="skb syj" aria-label="On this page"><li><a href="#october">How it began</a></li><li><a href="#today">Where we are today</a></li><li><a href="#next">Where we’re going</a></li></ul></div>{luma('fly', 'big')}</div></div>'''
    line = ''.join(f'<section class="sym" id="{m.lower()}"><header>{luma(p)}<div><p>{m} 2026</p><h2>{t}</h2></div></header><ol>{"".join(step(*s) for s in steps)}</ol></section>' for m, p, t, steps in STORY)
    today = f'''<section class="sym syd" id="today"><header>{luma('wave')}<div><p>December 27, 2026</p><h2>Where we are today</h2></div></header><div class="card sytd"><ul class="tick">{''.join(f'<li>{x}</li>' for x in TODAY)}</ul>
  <p><b>What’s left before you can try it?</b> Testing on real handhelds, fixing and polishing. Luma Core isn’t out yet. A beta test comes first, and we’ll tell you in <a href="news.html">News</a> when it starts.</p><p class="small">More than 3,000 changes went into the app since November 7.</p></div></section>'''
    nxt = f'''<section class="sym syn" id="next"><header>{luma('think')}<div><p>2027</p><h2>Where we’re going</h2></div></header><ol class="syx">{''.join(f'<li><span>Coming</span><h3>{m}</h3><p>{w or "We’ll share the plan for this month here."}</p></li>' for m, w in NEXT)}</ol></section>'''
    thanks = f'''<section class="white syk" id="thanks"><div class="wrap"><div class="head"><h2>We didn’t start from zero</h2><p class="lead">Luma Core stands on years of work by other people. This story is theirs, too.</p></div><ul>{''.join(f'<li class="card"><a href="{u}"><b>{n}</b></a><span>{w}</span></li>' for n, w, u in THANKS)}</ul>
  <p class="small">Thanks, too, to everyone who makes packs, companions, themes and homebrew. <a href="credits.html">See all the names</a></p></div></section>'''
    return hero + f'<div class="wrap syl0">{line}{today}{nxt}</div>' + thanks
