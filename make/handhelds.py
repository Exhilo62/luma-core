"""handhelds.py: our own drawings of the handhelds Luma Core runs on, to scale (1 unit = 1 mm), as img/ui/hh_<name>.svg.
The screens stay dark here; the page lays live pictures over them (the shares are printed at the end)."""
import os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def mix(a, b, t):
    p = lambda s: [int(s[i:i + 2], 16) for i in (1, 3, 5)]
    return '#%02X%02X%02X' % tuple(round(x + (y - x) * t) for x, y in zip(p(a), p(b)))


lighter = lambda c, t: mix(c, '#FFFFFF', t)
darker = lambda c, t: mix(c, '#000000', t)


class Pic:
    def __init__(s, w, h, pad=2):
        s.w, s.h, s.pad, s.defs, s.out, s.n = w, h, pad, [], [], 0

    def grad(s, stops, x2=0, y2=1, radial=None):
        s.n += 1
        body = ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops)
        s.defs.append(f'<radialGradient id="g{s.n}" cx="{radial[0]}" cy="{radial[1]}" r="{radial[2]}">{body}</radialGradient>' if radial else f'<linearGradient id="g{s.n}" x2="{x2}" y2="{y2}">{body}</linearGradient>')
        return f'url(#g{s.n})'

    def add(s, t): s.out.append(t)

    def rect(s, x, y, w, h, r, fill, more=''): s.add(f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" rx="{r:g}" fill="{fill}" {more}/>')

    def path(s, d, fill, more=''): s.add(f'<path d="{d}" fill="{fill}" {more}/>')

    def circ(s, x, y, r, fill, more=''): s.add(f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="{fill}" {more}/>')

    # a shell with its own radius at the top and at the bottom, light from above
    def shell(s, x, y, w, h, rt, rb, c, face=None):
        d = lambda i: (f'M{x+i+rt-i:g} {y+i:g}H{x+w-rt:g}A{rt-i:g} {rt-i:g} 0 0 1 {x+w-i:g} {y+rt:g}V{y+h-rb:g}A{rb-i:g} {rb-i:g} 0 0 1 {x+w-rb:g} {y+h-i:g}'
                       f'H{x+rb:g}A{rb-i:g} {rb-i:g} 0 0 1 {x+i:g} {y+h-rb:g}V{y+rt:g}A{rt-i:g} {rt-i:g} 0 0 1 {x+rt:g} {y+i:g}Z')
        s.path(d(0), s.grad([(0, lighter(c, .35)), (.12, c), (.86, darker(c, .1)), (1, darker(c, .3))]))
        s.path(d(.9), s.grad([(0, lighter(face or c, .22)), (.5, face or c), (1, darker(face or c, .06))], .25, 1))
        s.path(d(.95), 'none', f'stroke="#fff" stroke-opacity=".{35 if s.dark else 85}" stroke-width=".3"')

    def glass(s, x, y, w, h, r):
        s.rect(x - .35, y - .35, w + .7, h + .7, r + .35, '#000', 'opacity=".35"')
        s.rect(x, y, w, h, r, s.grad([(0, '#20242A'), (1, '#0C0E11')], .4, 1))

    def screen(s, x, y, w, h, name):
        s.rect(x, y, w, h, .6, '#050607')
        s.scr[name] = (x, y, w, h)

    def stick(s, x, y, r, k, knob, ring=None, c='#888888'):
        s.circ(x, y, r, s.grad([(0, darker(c, .42)), (.55, darker(c, .2)), (1, lighter(c, .25))]))
        s.circ(x, y, r - .7, s.grad([(0, darker(c, .3)), (1, darker(c, .05))]))
        if ring: s.circ(x, y, (r + k) / 2 + .5, 'none', f'stroke="{ring}" stroke-width="1.5" opacity=".9"'); s.circ(x, y, (r + k) / 2 + .5, 'none', 'stroke="#fff" stroke-width=".35" opacity=".7"')
        s.circ(x, y + 1.1, k + .5, '#000', 'opacity=".28"')
        # one plain cap, light from above, no second circle in it (the user, 2026-12-27)
        s.circ(x, y, k, s.grad([(0, lighter(knob, .3)), (.5, knob), (1, darker(knob, .3))]))
        s.circ(x, y, k - .5, s.grad([(0, lighter(knob, .2)), (.55, lighter(knob, .04)), (1, darker(knob, .1))]))

    def dpad(s, x, y, l, t, c, dish=None, body='#888888'):
        if dish: s.circ(x, y, dish, s.grad([(0, darker(body, .2)), (1, lighter(body, .16))])); s.circ(x, y, dish - .4, s.grad([(0, darker(body, .09)), (1, darker(body, .02))]))
        r, a, b = 1.1, l / 2, t / 2
        p = lambda q, dy=0: (f'M{x-b-q+r:g} {y-a-q+dy:g}h{2*(b+q-r):g}a{r} {r} 0 0 1 {r} {r}v{a-b-r:g}h{a-b-r:g}a{r} {r} 0 0 1 {r} {r}v{2*(b+q-r):g}a{r} {r} 0 0 1 -{r} {r}h-{a-b-r:g}v{a-b-r:g}a{r} {r} 0 0 1 -{r} {r}'
                             f'h-{2*(b+q-r):g}a{r} {r} 0 0 1 -{r} -{r}v-{a-b-r:g}h-{a-b-r:g}a{r} {r} 0 0 1 -{r} -{r}v-{2*(b+q-r):g}a{r} {r} 0 0 1 {r} -{r}h{a-b-r:g}v-{a-b-r:g}a{r} {r} 0 0 1 {r} -{r}Z')
        s.path(p(.45), '#000', 'opacity=".32"'); s.path(p(0, .9), darker(c, .45)); s.path(p(0), s.grad([(0, lighter(c, .3)), (.5, c), (1, darker(c, .16))]), f'stroke="{lighter(c, .5)}" stroke-width=".18"')
        for dx, dy, q in ((0, -1, 0), (1, 0, 90), (0, 1, 180), (-1, 0, 270)):
            s.path('M-1 .55 0-.65 1 .55Z', darker(c, .38), f'transform="translate({x+dx*(a-2.4):g} {y+dy*(a-2.4):g}) rotate({q})" opacity=".75"')
        s.circ(x, y, b * .62, s.grad([(0, darker(c, .2)), (1, lighter(c, .12))]))

    def btn(s, x, y, r, c, letter='', ink='#fff'):
        s.circ(x, y, r + .4, '#000', 'opacity=".3"'); s.circ(x, y + .55, r, darker(c, .45)); s.circ(x, y, r, s.grad([(0, lighter(c, .38)), (.55, c), (1, darker(c, .14))]))
        s.add(f'<ellipse cx="{x:g}" cy="{y-r*.42:g}" rx="{r*.62:g}" ry="{r*.36:g}" fill="#fff" opacity=".28"/>')
        if letter: s.add(f'<text x="{x:g}" y="{y+r*.36:g}" font-size="{r:g}" fill="{ink}">{letter}</text>')

    def abxy(s, x, y, d, r, colors, inks):
        for (dx, dy, l), c, i in zip(((0, -1, 'X'), (1, 0, 'A'), (0, 1, 'B'), (-1, 0, 'Y')), colors, inks): s.btn(x + dx * d, y + dy * d, r, c, l, i)

    def small(s, x, y, r, c, sign=''):
        s.circ(x, y, r + .3, '#000', 'opacity=".26"'); s.circ(x, y, r, s.grad([(0, lighter(c, .4)), (1, darker(c, .1))]))
        ink = f'stroke="{mix(c, "#000000" if not s.dark else "#FFFFFF", .5)}" stroke-width=".32" fill="none" stroke-linecap="round"'
        k = r * .42
        if sign == '-': s.add(f'<path d="M{x-k:g} {y:g}h{2*k:g}" {ink}/>')
        if sign == '+': s.add(f'<path d="M{x-k:g} {y-k*.6:g}h{2*k:g}M{x-k:g} {y:g}h{2*k:g}M{x-k:g} {y+k*.6:g}h{2*k:g}" {ink}/>')
        if sign == 'h': s.add(f'<path d="M{x-k:g} {y:g} {x:g} {y-k:g} {x+k:g} {y:g}M{x-k*.7:g} {y:g}v{k*.9:g}h{k*1.4:g}v-{k*.9:g}" {ink}/>')
        if sign == 'b': s.add(f'<path d="M{x+k*.3:g} {y-k:g} {x-k*.7:g} {y:g} {x+k*.3:g} {y+k:g}" {ink}/>')

    def slit(s, x, y, w): s.rect(x, y - .75, w, 1.5, .75, '#0A0C0E', 'opacity=".78"'); s.rect(x, y + .55, w, .35, .17, '#fff', 'opacity=".4"')

    def save(s, name):
        p = s.pad
        svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-p} {-p} {s.w+2*p} {s.h+2*p}"><defs>{"".join(s.defs)}</defs>'
               f'<g font-family="Roboto,Arial,sans-serif" font-weight="700" text-anchor="middle">{"".join(s.out)}</g></svg>')
        open(os.path.join(R, 'img', 'ui', f'hh_{name}.svg'), 'w', encoding='utf8', newline='\n').write(svg)
        W, H = s.w + 2 * p, s.h + 2 * p
        print(name, f'{W:g} / {H:g}', {k: [round(v, 3) for v in ((x + p) / W * 100, (y + p) / H * 100, w / W * 100, h / H * 100)] for k, (x, y, w, h) in s.scr.items()}, len(svg))


def new(w, h, dark=False):
    p = Pic(w, h); p.dark, p.scr = dark, {}
    return p


def hinge(p, y, h, w, c, ends):
    """two ends that belong to the base, the barrel between them that belongs to the lid"""
    p.rect(3, y - 1.5, w - 6, h + 3, 1, darker(c, .5))
    roll = [(0, darker(c, .34)), (.18, lighter(c, .12)), (.4, lighter(c, .5)), (.68, c), (1, darker(c, .38))]
    for x in (1.2, w - 1.2 - ends): p.rect(x, y, ends, h, 2.2, p.grad([(o, darker(k, .05)) for o, k in roll]))
    p.rect(1.2 + ends + .5, y + .3, w - 2.4 - 2 * ends - 1, h - .6, 1.2, p.grad(roll))


def thor(name, c, face, knob, key, ink, dark, abxy=None, glow=False):      # AYN Thor: 150 x 94 mm, 6 in and 3.92 in screens, stick on top
    p = new(150, 177, dark)
    p.shell(0, 0, 150, 83.5, 7.5, 3, c); p.glass(2.6, 2.6, 144.8, 78.4, 5.2); p.screen(8.6, 4.45, 132.8, 74.7, 't')
    p.shell(0, 90, 150, 87, 3, 8.5, c, face); hinge(p, 83.1, 8.6, 150, c, 15)
    p.rect(35.1, 97.1, 79.8, 70, 1.6, '#000', 'opacity=".25"'); p.glass(35.4, 97.4, 79.2, 69.4, 1.4); p.screen(36.25, 98.35, 77.5, 67.5, 'b')
    p.stick(18.2, 107.5, 9.6, 6.1, knob, '#9AD8E8' if dark or glow else None, c); p.dpad(18.2, 132.6, 18.5, 6.3, key, 11, c)
    p.small(31.2, 96.6, 1.75, key); p.circ(29.4, 119.5, .45, '#111', 'opacity=".6"'); p.slit(10, 158.4, 11); p.small(29.6, 158.4, 1.95, key, 'h')
    p.small(118.8, 96.6, 1.75, key); p.circ(131.8, 111, 12.2, p.grad([(0, darker(c, .2)), (1, lighter(c, .16))])); p.circ(131.8, 111, 11.8, p.grad([(0, darker(c, .09)), (1, darker(c, .02))]))
    p.abxy(131.8, 111, 7, 3.5, abxy or [key] * 4, [ink] * 4); p.stick(131.8, 137.4, 9.6, 6.1, knob, '#9AD8E8' if dark or glow else None, c); p.small(120.4, 158.4, 1.95, key, 'b'); p.slit(129, 158.4, 11)
    p.save(name)


def duo():                                          # Retroid Pocket Duo, GC: 162 x 95.5 mm, 5.5 in and 4.5 in screens, D-pad on top
    c, p = '#5450A6', new(162, 178, True)
    p.shell(0, 0, 162, 83.5, 15, 4, c); p.rect(3.6, 3.6, 154.8, 77, 11.5, p.grad([(0, darker(c, .3)), (1, darker(c, .12))])); p.rect(4.1, 4.3, 153.8, 76.2, 11, p.grad([(0, darker(c, .08)), (1, c)]))
    for x in (.2, 160.3): p.rect(x, 22, 1.5, 8, .7, '#1B1A33')
    p.glass(13.8, 5.4, 134.4, 73.6, 1.4); p.screen(20.1, 7.95, 121.8, 68.5, 't')
    p.shell(0, 90.5, 162, 87.5, 4, 15, c); hinge(p, 83.1, 9, 162, c, 19)
    p.glass(33.6, 97.4, 94.8, 72.2, 1.4); p.screen(35.3, 99.2, 91.4, 68.6, 'b')
    p.dpad(17.6, 111.5, 17.5, 5.9, '#C9CBD2'); p.small(29.6, 98.6, 1.7, c, '-'); p.stick(17.6, 137.2, 10.2, 6.8, '#E4E5E9', None, c); p.slit(11.5, 157.6, 11.5); p.small(28.2, 161.6, 1.9, c, 'h')
    p.small(132.4, 98.6, 1.7, c, '+'); p.abxy(145, 111.5, 6.8, 3.6, ['#C9CBD2', '#1FAE7E', '#E23B3B', '#C9CBD2'], ['#4A4C55', '#fff', '#fff', '#4A4C55']); p.stick(145, 137.2, 10.2, 6.8, '#F3C41C', None, c)
    p.small(133.8, 161.6, 1.9, c, 'b'); p.slit(139, 157.6, 11.5)
    p.save('duo')


def dds():                                          # Anbernic RG DDS, Glacier White: 166 x 93 mm, 4.7 in and 4 in screens
    c, p = '#EFEFEC', new(166, 175)
    k = '#E9E9E6'
    p.shell(0, 0, 166, 82, 13, 4, c)
    for x in (39, 127.5): p.circ(x, 6, 1.5, p.grad([(0, '#C9C9C5'), (1, '#F6F6F4')]))
    for x in (13.3, 152.7):
        for y in (11, 73): p.rect(x - 1.8, y - 1.8, 3.6, 3.6, .8, '#DCDCD8')
        for dx, dy in ((0, 0), (0, -2.4), (0, 2.4), (-2.4, 0), (2.4, 0), (0, -4.8), (0, 4.8), (-4.8, 0), (4.8, 0)): p.circ(x + dx, 39 + dy, .62, '#33363A')
    p.rect(26.3, 10.3, 113, 69.8, 1.8, '#C9C9C5'); p.rect(26.7, 10.8, 112.2, 69, 1.6, '#F7F7F5'); p.glass(30.3, 13.1, 105.4, 64.2, 1.2); p.screen(31.2, 14, 103.6, 62.4, 't')
    p.shell(0, 90, 166, 85, 4, 13, c); hinge(p, 81.8, 9.4, 166, c, 19)
    p.rect(36.8, 95.3, 92.6, 71.6, 1.8, '#C9C9C5'); p.rect(37.2, 95.8, 91.8, 70.8, 1.6, '#F7F7F5'); p.glass(40.9, 98.7, 84.2, 64.2, 1.2); p.screen(41.8, 99.6, 82.4, 62.4, 'b')
    p.stick(16.8, 111.6, 10, 6.6, '#B9BBBD', None, c); p.dpad(18, 140.8, 22, 7, k)
    for x, g in ((14.4, '-'), (24, '+'), (142, 'h'), (151.6, 'b')): p.small(x, 164.6, 2.9, k, g)
    p.small(138.6, 98.8, 2.6, '#BFC1C2'); p.abxy(148.8, 116.6, 8.4, 4.2, ['#2C62C8', '#DF3340', '#F0B91C', '#25A865'], ['#fff'] * 4); p.stick(148.8, 145.4, 10, 6.6, '#B9BBBD', None, c)
    p.rect(76, 167.6, 14, 5, 2.5, '#BDBDB9'); p.rect(76.3, 167.7, 13.4, 4.5, 2.25, p.grad([(0, '#fff'), (1, '#DEDEDA')]))
    p.save('dds')


def rp6():                                          # Retroid Pocket 6, 16Bit: 205.5 x 80.5 mm, 5.5 in screen, D-pad on top
    c, p = '#D3CAC4', new(205.5, 83.5)
    y = 3
    body = lambda i: (f'M{36+i*.2:g} {y+i:g}H{169.5-i*.2:g}C{192-i*.6:g} {y+i:g} {205.5-i:g} {y+17+i*.3:g} {205.5-i:g} {y+40.25:g}S{192-i*.6:g} {y+80.5-i:g} {169.5-i*.2:g} {y+80.5-i:g}H{36+i*.2:g}C{13.5+i*.6:g} {y+80.5-i:g} {i:g} {y+63.5-i*.3:g} {i:g} {y+40.25:g}S{13.5+i*.6:g} {y+i:g} {36+i*.2:g} {y+i:g}Z')
    for f in ('', 'transform="translate(205.5 0) scale(-1 1)"'): p.path('M41 5.2V1.8Q41 .6 39.500 .6H33C19 .6 7.500 8 3.800 18.500L6.500 21C12 11 21 5.500 34 5.500Z', p.grad([(0, lighter(c, .3)), (1, darker(c, .28))]), f)
    p.rect(109, y - 1, 22, 2.4, 1, darker(c, .2)); p.rect(137, y - 1, 10, 2.4, 1, darker(c, .2))
    p.path(body(0), p.grad([(0, lighter(c, .3)), (.1, darker(c, .04)), (.85, darker(c, .12)), (1, darker(c, .36))])); p.path(body(2.3), darker(c, .3)); p.path(body(2.6), p.grad([(0, lighter(c, .42)), (.5, lighter(c, .1)), (1, darker(c, .03))], .15, 1))
    p.glass(41.2, y + 5.6, 123.1, 69.9, 1); p.screen(41.75, y + 6.15, 122, 68.8, 'one')
    q = '#CBC2BC'
    p.dpad(21.8, y + 24.5, 19.5, 6.6, '#5D6267', 11.4, c); p.stick(23.4, y + 51.4, 11, 6.7, '#6B7075', '#7FA9F5', c); p.small(31.7, y + 9.9, 2.4, q, '-'); p.circ(37.4, y + 9.9, .6, '#111')
    p.small(173.8, y + 9.9, 2.4, q, '+')
    p.circ(183.8, y + 24.5, 13.2, p.grad([(0, darker(c, .2)), (1, lighter(c, .16))])); p.circ(183.8, y + 24.5, 12.8, p.grad([(0, darker(c, .08)), (1, darker(c, .02))])); p.abxy(183.8, y + 24.5, 8.3, 4.1, ['#2B4FD8', '#E0232B', '#F5C321', '#19A64E'], ['#fff'] * 4)
    p.stick(182.1, y + 51.4, 11, 6.7, '#6B7075', '#7FA9F5', c)
    for x, b, sx, g in ((15, 32, 17.2, 'h'), (170.5, 173.5, 178.3, 'b')): p.rect(x, y + 65, 20, 6.4, 3.2, darker(c, .24)); p.rect(x + .3, y + 65.3, 19.4, 5.8, 2.9, darker(c, .05)); p.rect(sx, y + 67.2, 9.8, 2, 1, '#2B2927'); p.small(b, y + 68.2, 2.3, q, g)
    p.save('rp6')


thor('thor', '#EEF0F0', '#F4F5F5', '#8D9396', '#F1F2F2', '#6E7477', False)
thor('thor_black', '#33373C', '#2B2F33', '#3B4046', '#3E4349', '#C9CED3', True)
thor('thor_rainbow', '#CFCBC5', '#D3CFC9', '#5A5C60', '#3B3D41', '#FFFFFF', False, ['#2F5FC4', '#CB2F33', '#E3A81E', '#2E9A4F'], True)
duo(); dds(); rp6()
