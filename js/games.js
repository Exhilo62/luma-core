/* Games with a page in their own style. Facts, sizes and versions come from data.js; js/project.js asks here first, and css/games.css draws the look. */
window.LUMA_GAMES = (function () {
  const pic = "img/games/", UI = () => window.LumaUI, esc = (t) => UI().esc(t);
  const head = (t, line) => `<h2>${esc(t)}</h2>${line ? `<p class="lead">${esc(line)}</p>` : ""}`;
  const sec = (cls, html, id) => `<section class="gs ${cls}"${id ? ` id="${id}"` : ""}><div class="wrap">${html}</div></section>`;
  /* one picture of a set: [name, with the pack, original, shape, what it is] */
  const compare = (set, i, sizes) => { const [n, a, b, r] = set[i]; return b ? UI().slider(pic + a + ".webp", pic + b + ".webp", ["Original", "With the pack"], n, r, sizes || [1]) : `<img class="solo" src="${pic}${a}.webp" alt="${esc(n)}, with the pack" style="aspect-ratio:${r}">`; };
  const picker = (key, set, small) => `<div class="gpick" data-set="${key}"><div class="gcmd" role="group" aria-label="Pick a picture">` +
    set.map((s, i) => `<button type="button" aria-pressed="${!i}" data-i="${i}">${small ? `<img src="${pic}${s[1]}.webp" alt="" loading="lazy" width="96" height="96">` : ""}<span>${esc(s[0])}${s[5] ? `<small>${esc(s[5])}</small>` : ""}</span></button>`).join("") +
    `</div><figure><div class="gba">${compare(set, 0)}</div><figcaption>${esc(set[0][4])}</figcaption></figure></div>`;

  const SETS = {
    kart: [
      ["Title screen", "ds-mk-title", "ds-mk-pg-title-old", "4 / 3", "Look at the logo and the kart. With the pack, the edges are clean.", "Sharper logo and art"],
      ["Start line", "ds-mk-after", "ds-mk-before", "4 / 3", "Look at the road, the signs and the trees. Luma Core draws the shadows in both pictures.", "Sharper track and signs"],
      ["Class menu", "ds-mk-pg-class", "ds-mk-pg-class-old", "4 / 3", "Look at the letters and the buttons.", "Sharper menus and letters"]
    ],
    book: [
      ["Page 1", "everoasis-pg-1", "everoasis-pg-1-old", "5 / 3", "Painting 1 of 5: the hero under a burning sun."],
      ["Page 2", "everoasis-pg-2", "everoasis-pg-2-old", "5 / 3", "Painting 2 of 5: a heart and a bulb, and something begins to grow."],
      ["Page 3", "everoasis-pg-3", "everoasis-pg-3-old", "5 / 3", "Painting 3 of 5: something dark comes over the dunes."],
      ["Page 4", "everoasis-pg-4", "everoasis-pg-4-old", "5 / 3", "Painting 4 of 5: a helping hand, out of the water."],
      ["Page 5", "everoasis-pg-5", "everoasis-pg-5-old", "5 / 3", "Painting 5 of 5: the great tree under its rainbow."]
    ],
    eidolon: [["Ifrit", "Ifrit fights with fire."], ["Shiva", "Shiva fights with ice."], ["Ramuh", "Ramuh fights with thunder."], ["Leviathan", "Leviathan fights with water."], ["Odin", "Odin, the knight with the sword."], ["Alexander", "Alexander, a castle that stands up and fights."]]
      .map(([n, t]) => { const f = "ffe-pg-" + n.toLowerCase(); return [n, f, f + "-old", "5 / 3", t]; }),
    realm: [["Rain", "A town where it always rains."], ["Fire", "A city built over lava."], ["Dusk", "Castle lights under a violet sky."], ["Snow", "A keep in the snowstorm, every lamp lit."], ["Crystal", "Bridges and houses among the crystals."]]
      .map(([n, t], i) => { const f = "alliance-pg-" + (i + 1); return [n, f, f + "-old", "5 / 3", t]; }),
    place: [["Initium", "The harbor town where it begins."], ["Hidden Forest", "Mist between very old trees."], ["Forest Ruins", "Stone giants in a sea of green."], ["Roaring Valley", "The wind never stops here."], ["Archwing Burrow", "Something large lives in there."], ["Valley Ruins", "Green towers in the open air."],
      ["Seaside Ruins", "A palace, broken on the rocks."], ["Tabletop Mountains", "A mountain with the top cut off."], ["Ship Graveyard", "Where the ships ended up."], ["Bogsaur Marsh", "Dark water, darker clouds."], ["Bottomless Pit", "Two waterfalls, and a long way down."], ["City of the Unseen", "A city that shines by itself."]]
      .map(([n, t]) => { const f = "legacy-pg-" + n.split(" ")[0].toLowerCase(); return [n, f, f + "-old", "8 / 5", t]; }),
    unit: Array.from({ length: 12 }, (_, i) => { const n = String(i + 1).padStart(2, "0"), f = "7d3-pg-" + n; return [n, f, f + "-old", "4 / 5", `Portrait ${n} of 12. Look at the eyes and the hair.`]; }),
    dragon: [["Dragon", "7d3-pg-dragon", "7d3-pg-dragon-old", "16 / 9", ""]],
    hg: [["Title screen", "ds-hg-pg-title", "ds-hg-pg-title-old", "4 / 3", "Look at the logo and the light behind it.", "Sharper logo and art"], ["Your home town", "ds-hg-after", "ds-hg-before", "4 / 3", "New Bark Town. Look at the roofs and trees. The soft shadows come from Luma Core.", "Cleaner houses and trees"], ["Widescreen", "ds-hg-wide", "", "16 / 9", "New Bark Town at night. The game fills the whole screen, with no black bars at the sides.", "No black bars at the sides"]],
    ss: [["Title screen", "ds-ss-pg-title", "ds-ss-pg-title-old", "4 / 3", "Look at the logo and the light behind it.", "Sharper logo and art"], ["Widescreen", "ds-ss-wide", "", "16 / 9", "Johto at night. The game fills the whole screen, with no black bars at the sides.", "No black bars at the sides"]],
    plat: [["Talking", "ds-plat-wide", "", "16 / 9", "The town and the message box are as wide as your screen. A real DS shows a narrower picture.", "The message box is as wide as your screen"], ["Battles", "ds-plat-battle", "", "16 / 9", "The whole fight is as wide as your screen, boxes included.", "Fights fill the screen too"], ["Walking around", "ds-plat-after", "ds-plat-before", "4 / 3", "Drag the slider and look at the roofs and trees. The soft shadows come from Luma Core.", "Cleaner houses and trees"], ["Title screen", "ds-plat-pg-title", "ds-plat-pg-title-old", "4 / 3", "Drag the slider and look at the letters.", "Sharper logo and art"]],
    black: [["Title screen", "ds-black-pg-title", "ds-black-pg-title-old", "4 / 3", "Look at the letters and the edges.", "Sharper logo and art"], ["Your home town", "ds-black-after", "ds-black-before", "4 / 3", "Nuvema Town. Look at the houses and trees. The soft shadows come from Luma Core.", "Cleaner houses and trees"]],
    white: [["Title screen", "ds-white-pg-title", "ds-white-pg-title-old", "4 / 3", "Look at the letters and the edges.", "Sharper logo and art"], ["Your home town", "ds-white-town", "ds-white-town-px", "4 / 3", "Nuvema Town. Look at the house, the paths and the trees. The soft shadows come from Luma Core.", "Cleaner houses and trees"]],
    crew: ["Henry Fleming", "John Henry", "Lion", "Queequeg", "Tom Sawyer", "Califia", "The Fox", "Randolph Carter", "Tin Man", "Scarecrow", "Dorothy", "Abraham Lincoln"]
      .map((n) => { const f = "steam-pg-" + n.split(" ").pop().toLowerCase(); return [n, f, f + "-old", "1", "Look at " + n + "'s ink lines. With the pack, they are clean."]; })
  };

  /* a walk through the game: [picture, name, how many tiles wide]; both versions of a figure are in one picture, js only picks who comes along */
  const WALK = {
    hg: { you: ["ethan", "Ethan", 1], pals: [["cyndaquil", "Cyndaquil", 1], ["hooh", "Ho-Oh", 2], ["pikachu", "Pikachu", 1], ["flareon", "Flareon", 1], ["entei", "Entei", 1], ["snorlax", "Snorlax", 1]] },
    ss: { you: ["lyra", "Lyra", 1], pals: [["totodile", "Totodile", 1], ["lugia", "Lugia", 2], ["chikorita", "Chikorita", 1], ["suicune", "Suicune", 1], ["celebi", "Celebi", 1], ["togepi", "Togepi", 1]] },
    plat: { you: ["lucas", "Lucas", 1], pals: [["dawn", "Dawn", 1], ["cynthia", "Cynthia", 1], ["pikachu4", "Pikachu", 1], ["pachirisu", "Pachirisu", 1]] },
    black: { you: ["hilbert", "Hilbert", 1], pals: [["hilda", "Hilda", 1], ["n", "N", 1], ["victini", "Victini", 1], ["pikachu5", "Pikachu", 1]] },
    white: { you: ["hilda", "Hilda", 1], pals: [["hilbert", "Hilbert", 1], ["n", "N", 1], ["victini", "Victini", 1], ["pikachu5", "Pikachu", 1]] }
  };
  const fig = ([f, , w], cls) => `<i class="wk ${cls || ""}${w > 1 ? " wide2" : ""}" style="background-image:url(${pic}ds-w-${f}.webp)"></i>`;
  const walk = (key) => { const { you, pals } = WALK[key]; return `<div class="wst" data-walk="${key}"><div class="wro"><i class="wsky"></i><i class="wgr"></i>${fig(you, "you")}<span class="pal">${fig(pals[0])}</span></div>` +
    `<div class="wtog" role="group" aria-label="Pictures"><button type="button" data-old="1" aria-pressed="false">Original</button><button type="button" data-old="" aria-pressed="true">With the pack</button></div></div>` +
    `<div class="wpick" role="group" aria-label="Who comes along">${pals.map((p, i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${fig(p)}<span>${esc(p[1])}</span></button>`).join("")}</div>`; };
  /* the strip a walk goes along is the game's own path; css/games2.css draws it for the city of Unova */
  /* the ragged edge of a torn page */
  const torn = (cls, seed) => { let x = 0, d = "M0 60", e = "M0 72"; for (let i = 0; x < 1440; i++) { const r = Math.abs(Math.sin(seed + i * 12.9898) * 43758.5453) % 1; x = Math.min(1440, x + 26 + r * 66); const y = 14 + ((r * 977) % 1) * 74; d += `L${x | 0} ${y | 0}`; e += `L${x | 0} ${(y + 10 + r * 16) | 0}`; } return `<svg class="torn ${cls}" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path class="e" d="${e}V120H0Z"/><path class="p" d="${d}V120H0Z" transform="translate(0 22)"/></svg>`; };
  const SAY = { Files: "Files in the pack", "Pack files": "Files in the pack", Size: "To download", "Pack size": "To download", Upscale: "As sharp", Widescreen: "Wide picture" }, SUN = { Size: "Download", Upscale: "As sharp" };
  const nums = (p, cls) => `<dl class="${cls}">${p.stats.map(([k, v]) => `<div><dt>${esc((cls === "suns" ? SUN : SAY)[k] || k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
  const HOW = "Install it in three steps", LOG = "What’s new", GO = "How to get it", SEE = "See the difference";
  /* the top of a page has its art twice: -px, the game's own pixels, and the same picture from the pack; one switch wipes between them */
  const both = (f, cls, w, h) => `<img class="${cls} px" src="${pic}${f}-px.webp" alt="" width="${w}" height="${h}"><img class="${cls} hd" src="${pic}${f}.webp" alt="" width="${w}" height="${h}">`;
  const big = (f, cls) => `<span class="mon ${cls || ""}"><i class="fl px" style="background-image:url(${pic}ds-fly-${f}-px.webp)"></i><i class="fl hd" style="background-image:url(${pic}ds-fly-${f}.webp)"></i></span>`;
  const SWITCH = `<div class="wtog htog" role="group" aria-label="The art on this page"><button type="button" data-old="1" aria-pressed="true">Original</button><button type="button" data-old="" aria-pressed="false">With the pack</button></div>`;
  const STEPS = [["Open the Luma Shop", "It’s the store inside Luma Core, and it’s on Home. Look under Texture packs."], ["Press Install", "The pack downloads and installs itself. You can leave the Shop while it does."], ["Start the game", "The pack is already on, so the game looks sharper right away. There’s nothing to set up."]];

  /* Pokémon HeartGold and Pokémon SoulSilver share a page plan, and so do Pokémon Black and Pokémon White: two versions of one game */
  const johto = (k, o) => ({
    cls: "g-johto g-" + k, page: "g-johto", font: "Pixelify+Sans:wght@600", bar: o.bar, logo: `ds-${k}-logo`, lead: o.lead,
    scene: `<i class="rays"></i>${big(o.bird)}<i class="hill"></i>`,
    go: GO, see: SEE,
    body: (p) => sec("gj-walk", head("People and Pokémon are sharper", "Pick a Pokémon to walk with you. Then switch between Original and With the pack.") + walk(k), "look") +
      sec("gj-town", head("Before and after", "Pick a picture, then drag the slider.") + picker(k, SETS[k])) +
      (k === "hg" ? sec("gj-fight", `<div class="bat"><img src="${pic}ds-hg-battle.webp" alt="A battle in Pokémon HeartGold in widescreen: Cyndaquil against Hoothoot" loading="lazy" width="1600" height="900"><nav class="cmdm" aria-label="On this page"><b>What will you do?</b><a class="f" href="#get">Get the pack</a><a class="b" href="#look">See the difference</a><a class="p" href="#more">Good to know</a><a class="r" href="shop.html#packs">See all packs</a></nav></div>`) : "") +
      sec("gj-card", `<div class="g2"><div class="gw msgb"><p>${esc(p.description)}</p></div><div class="tc"><b>The pack in numbers</b>${nums(p, "tcn")}</div></div><p class="other"><a class="gb alt" href="project.html?id=${o.other[0]}">${esc(o.other[1])}</a></p>`),
    how: HOW, log: LOG, steps: STEPS
  });
  const unova = (k, o) => ({
    cls: "g-unova g-" + k, page: "g-" + k, font: "Russo+One", bar: o.bar, logo: `ds-${k}-logo`, lead: o.lead,
    scene: `<i class="mesh"></i><span class="gslab">${both(k === "white" ? "ds-white-town" : "ds-bw-pg-top", "art", 1024, 768)}</span>`,
    go: GO, see: SEE,
    body: (p) => sec("gu-num", `<div class="g2"><p class="say big">${esc(p.description)}</p>${nums(p, "slabs")}</div>`) +
      sec("gu-walk", head("People and Pokémon are sharper", "Pick who walks with you. Then switch between Original and With the pack.") + walk(k), "look") +
      sec("gu-look", head("Before and after", "Pick a picture, then drag the slider.") + picker(k, SETS[k])) +
      `<a class="cross" href="project.html?id=${o.other[0]}"><span>${esc(o.other[1])}</span></a>`,
    how: HOW, log: LOG, steps: STEPS
  });

  const G = {
    "mario-kart-ds": {
      cls: "g-kart", font: "Racing+Sans+One", bar: "#1A3FD6", inArt: true,
      lead: "All 32 Grand Prix courses in HD, and races that fill your whole screen.",
      scene: `<i class="ksky"></i>${both("ds-mk-title", "art", 1024, 768)}<i class="flag"></i>`,
      go: GO, see: SEE,
      body: (p) => sec("gk-grid", `<div class="g2"><div class="gw gk-sign"><h2>What you get</h2><p>${esc(p.description)}</p></div><ol class="board">` +
          [["1st", p.stats[0][1], "files in the pack"], ["2nd", "32", "Grand Prix courses"], ["3rd", "7", "battle stages, and the missions"], ["4th", p.pack.size, "to download"]].map(([n, v, t]) => `<li><i>${n}</i><b>${esc(v)}</b><span>${esc(t)}</span></li>`).join("") + `</ol></div>`) +
        sec("gk-look", head("Before and after", "Pick a screen, then drag the slider.") + picker("kart", SETS.kart), "look") +
        `<section class="gs gk-wide"><img src="${pic}ds-mk-wide.webp" alt="A race in Mario Kart DS in widescreen, with a golden mushroom ready" width="1600" height="900" loading="lazy"><div class="wrap"><div class="gw"><h2>See more of the track</h2><p>Widescreen adds more road on both sides. Nothing is stretched. This picture is from an AYN Thor.</p></div></div></section>`,
      how: HOW, log: LOG,
      steps: [STEPS[0], STEPS[1], ["Start the game", "The pack is already on. Press X, then Luma Optimized, to switch the pack or widescreen off."]]
    },
    "ever-oasis": {
      cls: "g-oasis", font: "Philosopher:wght@700", bar: "#1C62C9", logo: "everoasis-logo",
      lead: "The desert, its people and your oasis, four times as sharp.",
      scene: `${both("everoasis-pg-hero", "art", 1472, 828)}${"<i class=mote></i>".repeat(9)}<svg class="dune" viewBox="0 0 1440 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C230 5 420 130 700 84S1190 6 1440 62V150H0Z"/></svg>`,
      go: GO, see: SEE,
      body: (p) => sec("go-sand", `<div class="g2"><div>${head("What the pack does")}<p class="say">${esc(p.description)}</p></div><ul class="drops">` +
          p.stats.map(([k, v]) => `<li><b>${esc(v)}</b><span>${esc(SAY[k] || k)}</span></li>`).join("") + `</ul></div>`) +
        sec("go-book", head("The story paintings in HD", "Pick one of five, then drag the slider.") + picker("book", SETS.book), "look") +
        sec("go-green", `<div class="g2 flip"><div class="arch">${UI().slider(p.images.after, p.images.before, p.images.labels, p.title, "5 / 3", p.images.sizes)}</div><div>${head("Sharper while you play, too")}<p class="say">The same garden twice. Left: the 3DS's own 400 x 240 picture. Right: the pack at 1200 x 720.</p></div></div>`),
      how: HOW, log: LOG,
      steps: STEPS
    },
    "code-name-steam": {
      cls: "g-steam", font: "Bangers", bar: "#12224F", logo: "steam-logo",
      lead: "The comic-book look, with clean, sharp lines.",
      scene: `${both("steam-art", "art", 1536, 896)}<i class="dots"></i>`,
      go: GO, see: SEE,
      body: (p) => sec("gt-page", `<div class="comic"><div class="pn a"><h2>What the pack does</h2><p>${esc(p.description)}</p></div><div class="pn b"><b class="boom"><i>4x</i></b><span>the size</span></div>` +
          `<div class="pn c"><img src="${pic}steam-art2.webp" alt="A city skyline at sunset, from the game" loading="lazy" width="1600" height="400"><p class="cap">Every chimney, sharper than ever.</p></div>` +
          `<div class="pn d"><b>${esc(p.stats[0][1])}</b><span>pictures in the pack</span></div><div class="pn e"><b>${esc(p.pack.size)}</b><span>to download</span></div></div>`) +
        sec("gt-crew", head("The whole team in HD", "Pick somebody, then drag the slider.") + picker("crew", SETS.crew, true), "look"),
      how: HOW, log: LOG,
      steps: STEPS
    },
    "final-fantasy-explorers": {
      cls: "g-ffe", font: "Cinzel:wght@700", bar: "#0C1D5A", logo: "ffe-logo",
      lead: "Monsters, gear and menus, four times as sharp.",
      scene: `${both("ffe-art", "art", 1600, 960)}${"<i class=shard></i>".repeat(10)}`,
      go: GO, see: SEE,
      body: (p) => sec("fe-menu", `<div class="g2"><div class="gw fwin"><h2>What the pack does</h2><p>${esc(p.description)}</p></div>${nums(p, "gw fwin fstat")}</div>`) +
        sec("fe-hunt", head("The big monsters in HD", "The game calls them eidolons. Pick one, then drag the slider.") + picker("eidolon", SETS.eidolon), "look") +
        `<div class="jobs" role="img" aria-label="Eight explorers, each with a different job and weapon">${[1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<img src="${pic}ffe-pg-hero${i}.webp" alt="" loading="lazy" width="${[550, 556, 560, 682, 380, 524, 500, 660][i - 1]}" height="480">`).join("")}</div>` +
        sec("fe-town", `<div class="g2 flip"><div class="fwin fpane">${UI().slider(p.images.after, p.images.before, p.images.labels, p.title, "5 / 3", p.images.sizes)}</div><div>${head("Towns are sharper, too")}<p class="say">The same square twice. Left: the 3DS's own 400 x 240 picture. Right: the pack at 1200 x 720.</p></div></div>`),
      how: HOW, log: LOG, steps: STEPS
    },
    "alliance-alive": {
      cls: "g-aa", font: "IM+Fell+English+SC", bar: "#1E5F66", logo: "alliance-logo",
      lead: "The painted world, four times as sharp.",
      scene: `${both("alliance-art", "art", 1584, 944)}<i class="cloud"></i><i class="cloud b"></i><i class="ship" style="background-image:url(${pic}alliance-pg-ship.webp)"></i>`,
      go: GO, see: SEE,
      body: (p) => sec("aa-page", `<div class="aasheet"><div><h2>What the pack does</h2><p>${esc(p.description)}</p></div>${nums(p, "suns")}</div>`) +
        `<div class="aa-realms" data-i="0">` + sec("", head("Before and after", "Pick a place from the game, then drag the slider.") + picker("realm", SETS.realm), "look") +
        `<div class="march" aria-hidden="true">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<i style="background-image:url(${pic}alliance-pg-walk${i}.webp)"></i>`).join("")}</div></div>`,
      how: HOW, log: LOG, steps: STEPS
    },
    "legend-of-legacy": {
      cls: "g-legacy", font: "Almendra:wght@700", bar: "#6B4413", logo: "legacy-logo",
      lead: "The storybook world, four times as sharp.",
      scene: `${both("legacy-art", "art", 1256, 744)}`,
      go: GO, see: SEE,
      body: (p) => sec("ll-book", `<div class="tome"><div><h2>What the pack does</h2><p>${esc(p.description)}</p></div><div><h2>In numbers</h2>${nums(p, "lltoc")}</div></div>`) +
        `<div class="ll-map">` + sec("", head("Before and after", "Pick one of twelve places, then drag the slider.") + picker("place", SETS.place), "look") + `</div>`,
      how: HOW, log: LOG, steps: STEPS
    },
    "7th-dragon-iii": {
      cls: "g-vfd", font: "Orbitron:wght@800", bar: "#04212E", logo: "7d3-logo",
      lead: "Heroes, dragons and menus, four times as sharp.",
      scene: `${both("7d3-pg-city", "art", 2048, 1024)}<span class="wire">${both("7d3-pg-wire", "art", 2048, 1024)}</span><i class="beam"></i>${"<i class=petal></i>".repeat(14)}`,
      go: GO, see: SEE,
      body: (p) => sec("vf-data", `<div class="gw term"><p class="say">${esc(p.description)}</p>${nums(p, "read")}</div>`) +
        sec("vf-unit", head("The portraits in HD", "Pick one of twelve, then drag the slider.") + picker("unit", SETS.unit, true), "look") +
        `<div class="vf-dragon">${UI().slider(pic + "7d3-pg-dragon.webp", pic + "7d3-pg-dragon-old.webp", ["Original", "With the pack"], "A red dragon under a targeting grid", "2 / 1", [1])}<p class="hud"><b>Dragons, too</b><span>Drag the slider to compare</span></p></div>`,
      how: HOW, log: LOG, steps: STEPS
    },
    "pokemon-heartgold": johto("hg", { bar: "#8A1C05", bird: "hooh", lead: "Johto in HD, and it fills your whole screen.", other: ["pokemon-soulsilver", "Go to Pokémon SoulSilver"] }),
    "pokemon-soulsilver": johto("ss", { bar: "#0B2F9E", bird: "lugia", lead: "Johto in HD, and it fills your whole screen.", other: ["pokemon-heartgold", "Go to Pokémon HeartGold"] }),
    "pokemon-platinum": {
      cls: "g-plat", font: "Pixelify+Sans:wght@600", bar: "#3A0C16", logo: "ds-plat-logo",
      lead: "Sinnoh in HD, and it fills your whole screen.",
      scene: `<i class="void"></i>${"<i class=rock></i>".repeat(7)}${torn("t", 3)}${torn("b", 8)}${big("giratina", "calm")}`,
      go: GO, see: SEE,
      body: (p) => sec("gp-box", `<div class="gw msgb"><p>${esc(p.description)}</p></div>${nums(p, "plates")}`) +
        `<div class="gp-void">` + sec("gp-walk", head("The people are sharper", "All 2,451 pictures of them are in HD. Pick who walks with you, then switch between Original and With the pack.") + walk("plat"), "look") + torn("t", 21) + torn("b", 34) + `</div>` +
        sec("gp-look", head("The game fills your whole screen", "No black bars at the sides. The message boxes stretch with it.") + picker("plat", SETS.plat)),
      how: HOW, log: LOG, steps: STEPS
    },
    "pokemon-black": unova("black", { bar: "#050506", lead: "Unova’s towns and people, redrawn in HD.", other: ["pokemon-white", "Cross over to Pokémon White"] }),
    "pokemon-white": unova("white", { bar: "#F2F3F5", lead: "Unova’s towns and people, redrawn in HD.", other: ["pokemon-black", "Cross over to Pokémon Black"] }),
    "dqxi-texture-pack": {
      cls: "g-dq dq", page: "g-dq", bar: "#2F63C8", logo: "dqxi-logo",
      lead: "Sharper pictures for our English version of the game. The pack only works with that version.",
      scene: `${both("dqxi-pg-top", "art", 1200, 720)}`,
      go: GO, see: SEE,
      body: (p) => `<div class="wrap"><dl class="party">` + [["Pictures", "15,460", "files in the pack"], ["Size", p.pack.size, "to download"], ["Sharpness", "4x", "the game's own"], ["Sprites", "961", "redrawn pixel-sharp"]].map(([k, v, t]) => `<div class="dqw"><dt>${k}</dt><dd><b>${esc(v)}</b><i></i><span>${t}</span></dd></div>`).join("") + `</dl></div>` +
        sec("dq-look", `<div class="g2"><div><h2>The same town, sharper</h2><div class="dqw say1"><p>${esc(p.description)}</p></div></div><div class="frame">${UI().slider(p.images.after, p.images.before, p.images.labels, p.title, "5 / 3", p.images.sizes)}</div></div>`, "look") +
        `<div class="dqdark"><div class="wrap"><h2>Pictures from the game</h2><div class="cards">${[["town", "A town square"], ["spring", "A spring in the woods"], ["village", "A village"], ["battle", "A battle"]].map(([f, t]) => `<a class="frame" href="${pic}dqxi-${f}.webp" data-big><img src="${pic}dqxi-${f}.webp" alt="${t} in Dragon Quest XI, with the pack" loading="lazy" width="1200" height="720"></a>`).join("")}</div><p class="other"><a class="dqb" href="dqxi.html">See the English translation</a></p></div></div>`,
      how: HOW, log: LOG,
      steps: [["Patch the game", "The pack only works with our English patch. The Luma Shop has that, too."], ["Install the pack", "It’s in the Luma Shop, under Texture packs. You can leave the Shop while it downloads."], ["Start the game", "The pack is already on, with its own title screen."]]
    }
  };

  /* the whole page; x: the pieces js/project.js has ready */
  function build(p, x) {
    const g = G[p.id], fold = (h, html, open) => `<details class="gw"${open ? " open" : ""}><summary>${esc(h)}</summary><div class="in">${html}</div></details>`;
    if (g.font) { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = `https://fonts.googleapis.com/css2?family=${g.font}&display=swap`; document.head.append(l); }
    document.querySelector('meta[name="theme-color"]').content = g.bar;
    document.body.classList.add((g.page || g.cls) + "-page");
    return `<div class="gm ${g.cls}"><header class="gh old"><div class="gsc">${g.scene}</div><div class="wrap"><div class="gi"><a class="back" href="shop.html#packs">‹ All packs</a>` +
      `<h1${g.inArt ? ' class="inart"' : ""}>${g.logo ? `<span class="lg"><img class="px" src="${pic}${g.logo}-px.webp" alt="${esc(p.title)}"><img class="hd" src="${pic}${g.logo}.webp" alt=""></span>` : esc(p.title)}</h1><p class="lead">${esc(g.lead)}</p>${SWITCH}` +
      `<p class="cta"><a class="gb" href="#get">${esc(g.go)}</a><a class="gb alt" href="#look">${esc(g.see)}</a></p></div></div></header>` +
      g.body(p) +
      sec("gs-get", `<div class="g3"><div><h2>${esc(g.how)}</h2><ol class="gsteps">${g.steps.map(([h, t]) => `<li class="gw"><h3>${esc(h)}</h3><p>${esc(t)}</p></li>`).join("")}</ol></div>${x.aside}</div>` +
        `<div class="gfold" id="more"><div><h2>${esc(g.log)}</h2>${x.versions.length ? x.versions.map((s, i) => fold(s.h, x.inner(s), !i)).join("") : fold("Version 1", `<p>The first complete version. ${esc(p.features[0])}.</p>`, true)}</div><div><h2>Good to know</h2>${x.rest.map((s) => fold(s.h, x.inner(s))).join("")}</div></div>`) +
      `</div>` + x.more + `<div class="endgap"></div>`;
  }

  document.addEventListener("click", (e) => {
    const w = e.target.closest(".wpick button, .wtog button");
    if (w) {
      const at = w.closest(".gs,.gh"), st = at.querySelector(".wst");
      w.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === w));
      if ("old" in w.dataset) at.classList.toggle("old", !!w.dataset.old);
      else st.querySelector(".pal").innerHTML = fig(WALK[st.dataset.walk].pals[+w.dataset.i]);
      return;
    }
    const b = e.target.closest(".gpick button");
    if (!b) return;
    const box = b.closest(".gpick"), set = SETS[box.dataset.set], i = +b.dataset.i;
    box.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    box.dataset.i = i; const area = b.closest(".aa-realms"); if (area) area.dataset.i = i;
    box.querySelector(".gba").innerHTML = compare(set, i);
    box.querySelector("figcaption").textContent = set[i][4];
  });
  return { has: (id) => !!G[id], build };
})();
