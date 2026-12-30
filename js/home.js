/* The drawn handheld with a Home you can use: pick a tile and the top screen shows it. Open goes to the app's page. */
(function () {
/* every app: its sticker, its name, what it is, its name in the folder, and the page Open goes to */
const APP = {
  settings: ["settings", "System Settings", "Every setting in one place", "Settings", "guide.html#settings"],
  shop: ["shop", "Luma Shop", "Texture packs, companions and more", "Shop", "shop.html"],
  themes: ["themes", "Luma Themes", "Make Home your own", "Themes", "themes.html"],
  saves: ["saves", "Luma Saves", "Every save in one place", "Saves", "saves.html"],
  connect: ["connect", "Luma Connect", "Friends, messages and Luma Pass", "Connect", "connect.html"],
  gallery: ["gallery", "Gallery", "Your pictures and clips", "Gallery", "gallery.html"],
  mii: ["miimaker", "Mii Maker", "Make and edit your Miis", "Mii Maker", "mii.html"],
  dex: ["dex", "Luma Dex", "Every Pokémon in your saves", "Dex", "dex.html"],
  amiibo: ["lumiibo", "Lumiibo", "Your amiibo collection", "Lumiibo", "lumiibo.html"],
  ach: ["achievements", "Achievements", "What you’ve unlocked", "Achievements", "achievements.html"],
  log: ["lumalog", "Activity Log", "Your play time, day by day", "Activity Log", "log.html"],
  guide: ["guide", "Guide", "How everything works", "Guide", "guide.html"],
  continue: ["continue", "Continue Playing", "Back into your last games", "Continue", "log.html"],
  surprise: ["surprise", "Surprise me", "Let the dice pick a game", "Surprise me", "features.html"],
  play: ["play", "Luma Play", "Play with friends nearby", "Luma Play", "play.html"],
  switchmgr: ["switchmgr", "Switch Manager", "Your Switch games’ builds", "Switch Manager", "switch.html"],
  homebrew: ["homebrew", "Homebrew", "Your homebrew apps", "Homebrew", "homebrew.html"]
};
const FOLDER = Object.keys(APP).filter((n) => n !== "dex");   // Luma Dex comes from the Shop and gets a tile of its own
/* the folder and the drawn games, as they stand on Home; the games are our own drawings, with Luma in every one */
const ITEM = { ...APP,
  lumacore: ["lumacore", "LumaCore", FOLDER.length + " apps"],
  g_kong: ["g_kong", "Luma Kong", "Game Boy&ensp;·&ensp;2 h played&ensp;·&ensp;Today", "", "gba.html"],
  g_golden: ["g_golden", "Golden Luma", "Game Boy Advance&ensp;·&ensp;21 h played&ensp;·&ensp;Dec 20", "", "gba.html"],
  g_bros: ["g_bros", "New Super Luma Bros.", "Nintendo DS&ensp;·&ensp;12 h played&ensp;·&ensp;Yesterday", "", "ds.html"],
  g_kart: ["g_kart", "Luma Kart 7", "Nintendo 3DS&ensp;·&ensp;9 h played&ensp;·&ensp;Today", "", "3ds.html"],
  g_odyssey: ["g_odyssey", "Super Luma Odyssey", "Nintendo Switch&ensp;·&ensp;16 h played&ensp;·&ensp;Yesterday", "", "switch.html"]
};
/* the real games in the same places. A place listed in data-own shows the drawn game instead (make/game_art.py takes real art off) */
const REAL = {
  g_kong: ["pk_gold", "Pokémon Gold", "Game Boy Color&ensp;·&ensp;14 h played&ensp;·&ensp;Today", "", "gba.html"],
  g_golden: ["nt_goldensun", "Golden Sun", "Game Boy Advance&ensp;·&ensp;21 h played&ensp;·&ensp;Dec 20", "", "gba.html"],
  g_bros: ["nt_mkds", "Mario Kart DS", "Nintendo DS&ensp;·&ensp;12 h played&ensp;·&ensp;Yesterday", "", "ds.html"],
  g_kart: ["sq_dqxi", "Dragon Quest XI", "Nintendo 3DS&ensp;·&ensp;38 h played&ensp;·&ensp;Today", "", "dqxi.html"],
  g_odyssey: ["nt_smo", "Super Mario Odyssey", "Nintendo Switch&ensp;·&ensp;16 h played&ensp;·&ensp;Yesterday", "", "switch.html"]
};
const OWN = (document.querySelector("[data-own]") || { dataset: { own: "" } }).dataset.own.split(" ");
Object.keys(REAL).forEach((n) => { if (!OWN.includes(n)) ITEM[n] = REAL[n]; else delete REAL[n]; });
const art = (n, pre) => (REAL[n] ? "img/real/" : "img/ui/") + pre + "_" + (REAL[n] ? ITEM[n][0] : pre === "t" ? n : ITEM[n][0]) + ".webp";
const HOME = ["continue", "lumacore", "g_kong", "g_kart", "shop", "g_bros", "themes", "g_odyssey", "dex", "mii", "saves", "g_golden", "connect", "ach", "amiibo"];
/* bar, its ink, Options, Open, cursor, the button signs, the picture of you, and Home's own signs (L1 R1 L2 R2) with their letters */
const THEMES = {
  aurora: ["#2A2370", "#fff", "#6F5BD6", "#fff", "linear-gradient(90deg,#4AA8DE,#9EF0FF)", "#0D2036", "#5CC6F2", "#9EF0FF", "#9EF0FF", "#9EF0FF", "#9EF0FF", "#23262D"],
  circuit: ["#0E464E", "#E6FFFD", "#12707A", "#fff", "linear-gradient(90deg,#1E9FEA,#3FF5E4)", "#032226", "#1E9FEA", "#3FF5E4", "#3FF5E4", "#3FF5E4", "#3FF5E4", "#23262D"],
  paper_garden: ["#EFE0C4", "#3C3326", "#4F9A62", "#fff", "linear-gradient(90deg,#EFA05E,#F98A80)", "#3A160A", "#E8744E", "#F49A7E", "#AC5943", "#E9785A", "#B65E46", "#fff"],
  midnight: ["#1C2226", "#EAF6F8", "#3A4247", "#fff", "linear-gradient(90deg,#18A0F0,#44F0E8)", "#02222B", "#18A0F0", "#44F0E8", "#44F0E8", "#44F0E8", "#44F0E8", "#23262D"],
  pixel_den: ["#4A3560", "#FFF2DC", "#B2572F", "#fff", "linear-gradient(90deg,#F2E05E,#FDBB86)", "#3A2008", "#F2C04E", "#FDD686", "#FFD77A", "#FFD77A", "#FFD77A", "#23262D"],
  float: ["#FBFAFE", "#23262D", "#A9B6EE", "#1D2348", "linear-gradient(90deg,#7F86EE,#9CBEFC)", "#10163C", "#5F63DE", "#85ABF8", "#5F63DE", "#85ABF8", "#5A74A9", "#fff"]
};
const day = new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
const time = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
/* Home's own signs: the shape, then its two letters (place | size | thickness | line) */
const HOMESIGN = {
  L1: ["M39 15H84A15 15 0 0 1 99 30V70A15 15 0 0 1 84 85H16A15 15 0 0 1 1 70V53A38 38 0 0 1 39 15Z", "35.01 50|0.96|10.42|M-10 -21V21H13", "71.71 50|0.96|10.42|M-7 -13L3 -21V21"],
  R1: ["M16 15H61A38 38 0 0 1 99 53V70A15 15 0 0 1 84 85H16A15 15 0 0 1 1 70V30A15 15 0 0 1 16 15Z", "36.47 50|0.96|10.42|M-13 21V-21H1.5A11.6 11.6 0 0 1 1.5 2.2H-13M1 2.2L14 21", "73.13 50|0.96|10.42|M-7 -13L3 -21V21"],
  L2: ["M16 3H84A13 13 0 0 1 97 16V81A16 16 0 0 1 81 97H49A46 46 0 0 1 3 51V16A13 13 0 0 1 16 3Z", "27.88 47.5|0.96|10.83|M-10 -21V21H13", "68.76 47.5|0.96|10.83|M-12.5 -10A12.6 11.4 0 1 1 9 0L-12.5 21H13.5"],
  R2: ["M16 3H84A13 13 0 0 1 97 16V51A46 46 0 0 1 51 97H19A16 16 0 0 1 3 81V16A13 13 0 0 1 16 3Z", "29.63 47.5|0.92|11.3|M-13 21V-21H1.5A11.6 11.6 0 0 1 1.5 2.2H-13M1 2.2L14 21", "69.91 47.5|0.92|11.3|M-12.5 -10A12.6 11.4 0 1 1 9 0L-12.5 21H13.5"]
};
const sign = (k) => { const [a, ...l] = HOMESIGN[k]; return `<svg class="key one" viewBox="0 0 100 100" aria-hidden="true"><path class="rim" d="${a}"/><path d="${a}"/>${l.map((x) => { const [t, z, w, d] = x.split("|"); return `<path class="let" stroke-width="${w}" d="${d}" transform="translate(${t}) scale(${z})"/>`; }).join("")}</svg>`; };
const key = window.LUMA.key;
document.querySelectorAll("[data-dev]").forEach((d) => {
  d.innerHTML = `<img class="shellp" src="img/ui/hh_${d.dataset.dev || "thor"}.svg?v=4" alt=""><div class="scr t">${d.dataset.theme ? "" : '<i class="sq"><i></i></i>'}<img class="art" alt="" hidden><img class="gart" alt="" hidden>
    <span class="ava">${sign("L2")}</span><span class="stat">${sign("R2")}<img src="img/ui/s_bell.webp" alt=""><img src="img/ui/s_wifi.webp" alt=""><img src="img/ui/s_batt.webp" alt=""><span>100%</span>${day}&ensp;${time}</span>
    <div class="show"><img alt=""><div class="plate"></div></div>
    <span class="hint l tabs">${sign("L1")}${sign("R1")}Tabs</span><button type="button" class="hint l close" hidden>${key("B")}Close</button><span class="hint r"><span class="mo">${key("Y")}Move</span><span class="op" hidden>${key("X")}Options</span><i></i>${key("RS")}Page</span></div>
    <div class="scr b"><img class="art" alt="" hidden><img class="hside l" src="img/ui/s_home.webp" alt=""><i></i>
      <div class="hbar">${["games", "connect", "web", "opt"].map((s) => `<img src="img/ui/s_${s}.webp" alt="">`).join("")}</div><img class="hside r" src="img/ui/s_drawer.webp" alt="">
      <div class="tiles">${HOME.map((n) => `<button type="button" tabindex="-1" aria-label="${ITEM[n][1]}" aria-pressed="false" data-n="${n}"><img src="${art(n, "t")}" alt=""></button>`).join("")}</div>
      <div class="sheet" hidden><p><img src="img/ui/k_lumacore.webp" alt="">LumaCore<small>${FOLDER.length} apps</small></p><div>${FOLDER.map((n) => `<button type="button" tabindex="-1" aria-pressed="false" data-n="${n}"><img src="img/ui/k_${APP[n][0]}.webp" alt=""><span>${APP[n][3]}</span></button>`).join("")}</div></div>
      <div class="foot"><b>Options</b><a>Open</a></div></div>`;
  const tiles = d.querySelector(".tiles"), sheet = d.querySelector(".sheet"), open = d.querySelector(".foot a"), close = d.querySelector(".close");
  let at = "lumacore";
  const pick = (n) => {
    at = n;
    (sheet.hidden ? tiles : sheet).querySelectorAll("button").forEach((b) => { const on = b.dataset.n === n; b.setAttribute("aria-pressed", on); b.tabIndex = on ? 0 : -1; });
    const [, name, line, , page] = ITEM[n];
    const real = !!REAL[n], big = d.querySelector(".gart"), box = d.querySelector(".show");
    big.hidden = !real; if (real) big.src = art(n, "a");   // as in the app: the game’s own art on the whole screen, and one small line
    box.classList.toggle("full", real); box.querySelector("img").hidden = real; if (!real) box.querySelector("img").src = art(n, "k");
    d.querySelector(".plate").innerHTML = real ? `<small>${line}</small>` : `${name}<small>${line}</small>`;
    open.href = page || "features.html";
    open.setAttribute("aria-label", "Open: " + name);
  };
  /* the folder: Open shows every app, Close goes back to Home */
  const folder = (on, focus) => {
    sheet.hidden = !on; tiles.inert = on; close.hidden = !on;
    d.querySelector(".tabs").hidden = on; d.querySelector(".mo").hidden = on; d.querySelector(".op").hidden = !on;
    pick(on ? "settings" : "lumacore");
    if (focus) (on ? sheet : tiles).querySelector("[aria-pressed=true]").focus({ preventScroll: true });
  };
  open.addEventListener("click", (e) => { if (at === "lumacore") { e.preventDefault(); folder(true, true); } });
  close.addEventListener("click", () => folder(false, true));
  d.addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) { e.stopPropagation(); folder(false, true); } });
  /* only a click or a tap picks one, and it stays: moving the mouse over the others changes nothing */
  [[tiles, 5], [sheet, 6]].forEach(([box, across]) => {
    const all = [...box.querySelectorAll("button")];
    all.forEach((b) => b.addEventListener("click", () => pick(b.dataset.n)));
    /* one stop for the Tab key; the arrow keys move inside, as on the handheld */
    box.addEventListener("keydown", (e) => {
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -across, ArrowDown: across }[e.key];
      if (!step) return;
      e.preventDefault();
      const to = all[all.indexOf(e.target.closest("button")) + step];
      if (to) { pick(to.dataset.n); to.focus(); }
    });
  });
  d.theme = (t) => {
    const c = THEMES[t]; ["--pill", "--pillink", "--opt", "--optink", "--open", "--openink", "--cur-a", "--cur-b", "--sign", "--me", "--one", "--onek"].forEach((n, i) => d.style.setProperty(n, c[i]));
    d.style.setProperty("--keyink", c[0]);
    d.querySelectorAll(".art").forEach((a, i) => { a.hidden = false; a.loading = "lazy"; a.src = `img/ui/th_${t}_${i ? "b" : "t"}.webp`; });
  };
  if (d.dataset.theme) d.theme(d.dataset.theme);
  pick(d.dataset.theme ? "g_kart" : "lumacore");
});
document.querySelectorAll("[data-th]").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll("[data-th]").forEach((o) => o.setAttribute("aria-pressed", o === b));
  document.querySelector(".themes .room").src = `img/ui/th_${b.dataset.th}_t.webp`;
  document.querySelector(".themes .dev").theme(b.dataset.th);
}));
/* Meet Luma, drawn live: Home's squares and signs as elements, Luma and his sparks on a canvas over them. He flies in, waves,
   stands a while, dances and falls asleep; five seconds later it stops, until somebody presses Play. Places are in the app's 1280 x 720 screen, times in 1/60 of a second. It runs only where it can be seen. */
document.querySelectorAll("[data-hello]").forEach((box) => {
  const END = 1240, DANCE = 456, BEAT = 30, NAP = [[850, 60], [878, 61], [900, 60], [924, 61], [940, 57], [1012, 58], [1084, 59], [1132, 57], [1204, 58]], calm = matchMedia("(prefers-reduced-motion: reduce)").matches, fig = box.parentElement, btn = fig.querySelector(".mvb"), meet = fig.querySelector(".meet");
  /* how he flies in: [when, x, y] of his picture */
  const FLY = [[0, -330, 150], [4, -257, 103], [9, -148, 41], [13, -71, 15], [17, 17, -4], [21, 100, -9], [25, 172, -4], [29, 239, 12], [33, 297, 39], [37, 348, 76], [41, 385, 116], [45, 412, 161], [49, 436, 220], [53, 447, 260], [57, 452, 295]];
  /* from when on he shows which of his pictures: lands, hops, waves, stands and blinks */
  const ACT = [[49, 6], [66, 7], [70, 8], [78, 9], [82, 10], [90, 11], [102, 12], [106, 13], [109, 14], [117, 15], [121, 16], [125, 17], [134, 18], [145, 19], [149, 20], [158, 21], [161, 22], [173, 23], [177, 20], [186, 24], [190, 25], [202, 26], [205, 27], [213, 28], [217, 29], [229, 30], [233, 27], [241, 28], [245, 29], [257, 30], [261, 31], [269, 19], [274, 32], [277, 33], [286, 0], [338, 2], [342, 3], [350, 2], [354, 0], [380, 1], [404, 0], [428, 2], [432, 3], [440, 2], [444, 0]];
  /* the dance, a beat is half a second: [picture going down, picture up, steps to the side, how high, turned round] */
  const STEPS = [[53, 36, -46, 26], [53, 36, 46, 26, 1], [53, 36, -46, 26], [53, 36, 46, 26, 1], [14, 56, -14, 34], [14, 56, 14, 34, 1], [14, 56, -14, 34], [14, 56, 14, 34, 1], [8, 48, 0, 60], [8, 49, 0, 60], [8, 50, 0, 104]];
  const live = document.createElement("div");
  live.className = "hbox";
  live.innerHTML = `<div class="scr t"><i class="sq"><i></i></i><span class="ava">${sign("L2")}</span><span class="stat">${sign("R2")}<img src="img/ui/s_bell.webp" alt=""><img src="img/ui/s_wifi.webp" alt=""><img src="img/ui/s_batt.webp" alt=""><span>100%</span><b><u>${day}&ensp;</u>${time}</b></span><span class="hint l">${sign("L1")}${sign("R1")}Tabs</span><span class="hint r">${key("RS")}Page</span><div class="say"><b>Hi, I’m Luma!</b></div><canvas></canvas></div>`;
  const cv = live.querySelector("canvas"), g = cv.getContext("2d"), say = live.querySelector(".say");
  /* one of his pictures, made four times as large in whole steps first, so his squares stay square */
  const big = document.createElement("canvas"), bg = big.getContext("2d"); big.width = 564; big.height = 504; let shown = -1;
  const sheet = new Image();
  const smooth = (u) => u * u * (3 - 2 * u), clamp = (v) => Math.max(0, Math.min(1, v));
  const step = (t) => {
    const d = t - DANCE, n = Math.floor(d / BEAT); if (d < 0) return null;
    if (t >= NAP[0][0]) return { x: 0, y: 0, f: NAP.filter((p) => p[0] <= t).pop()[1] };
    if (n >= STEPS.length) return { x: 0, y: 0, f: d - STEPS.length * BEAT < 9 ? 8 : d - STEPS.length * BEAT < 16 ? 9 : 0 };
    const [low, up, side, high, turn] = STEPS[n], u = (d % BEAT) / BEAT, was = n ? STEPS[n - 1][2] : 0, j = clamp((u - .2) / .72);
    return { x: was + (side - was) * smooth(clamp((u - .12) / .6)), y: high * 4 * j * (1 - j), f: u < .2 || u > .92 ? low : up, turn: u < .2 && n ? STEPS[n - 1][4] : turn };
  };
  const at = (t) => {
    if (t >= 57) { const u = (t - 77) / 32; return [452, 295 - (u > 0 && u < 1 ? 288 * u * (1 - u) : 0)]; }
    const i = FLY.findIndex((p) => p[0] > t), a = FLY[i - 1], b = FLY[i], u = (t - a[0]) / (b[0] - a[0]);
    return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  };
  const which = (t) => { const s = step(t); if (s) return s.f; if (t < 49) return 4 + (Math.floor(t / 8) % 2); let f = 0; for (const [w, n] of ACT) { if (w > t) break; f = n; } return f; };
  /* sparks behind him, and a little dust where he lands: [born, lives, x, y, size, goes x, goes y, color] */
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), soft = () => (rnd() + rnd() + rnd() - 1.5) * 1.3, HUES = ["#FFD53C", "#FF8C5A", "#78EBC8"], bits = [];
  for (let t = 0; t < 54; t += 2) for (let k = 0; k < 6; k++) { const [x, y] = at(Math.max(0, t - 2)); bits.push([t, 48, x + 188 + soft() * 18, y + 200 + soft() * 24, 6 * (1 + Math.floor(rnd() * 3)) * .62, 0, 0, HUES[Math.floor(rnd() * 3)]]); }
  [[57, 6], [109, 3]].forEach(([t, n]) => [-1, 1].forEach((s) => { for (let k = 0; k < n; k++) bits.push([t, 25, 640 + s * (73 + rnd() * 40), 590 + soft() * 4, 10, s * (40 + rnd() * 86), -7 - rnd() * 33, "#CDD2DE"]); }));
  /* two small notes go up beside him while he dances */
  const NOTE = ["..##", "..#.#", "..#", "..#", "###", "###"], note = (t, from, x, hue) => {
    const u = (t - from) / 84; if (u <= 0 || u >= 1) return;
    g.globalAlpha = Math.min(1, u * 6, (1 - u) * 3); g.fillStyle = hue; const px = Math.round(x + Math.sin(u * 7) * 12), py = Math.round(430 - u * 150);
    NOTE.forEach((l, j) => [...l].forEach((c, i) => c === "#" && g.fillRect(px + i * 8, py + j * 8, 8, 8))); g.globalAlpha = 1;
  };
  const draw = (t) => {
    const w = cv.width, k = w / 1280, go = step(t), [ax, ay] = at(t), x = ax + (go ? go.x : 0), y = ay - (go ? go.y : 0), f = which(t), dark = document.documentElement.dataset.theme === "dark";
    const u = clamp((t - 142) / 15) - 1, out = clamp((t - 440) / 9), z = t < 142 ? 0 : (1 + 2.2 * u * u * u + 1.2 * u * u) * (1 - .12 * smooth(out));
    say.style.transform = `scale(${z.toFixed(4)})`; say.style.opacity = (t < 142 ? 0 : Math.min(1, (t - 142) / 5) * (1 - out)).toFixed(3);
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, cv.height); g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1;
    const up = clamp((295 - y) / 300), half = 126 * (1 - .5 * up);
    g.save(); g.translate(x + 188, 598); g.scale(half, 17); const sh = g.createRadialGradient(0, 0, .2, 0, 0, 1), c = dark ? "0,0,0" : "50,58,84", a = (dark ? .42 : .3) * (1 - .8 * up);
    sh.addColorStop(0, `rgba(${c},${a})`); sh.addColorStop(.6, `rgba(${c},${a * .55})`); sh.addColorStop(1, `rgba(${c},0)`); g.fillStyle = sh; g.fillRect(-1, -1, 2, 2); g.restore();
    bits.forEach(([b, l, bx, by, z, gx, gy, hue]) => { const u = (t - b) / l; if (u < 0 || u >= 1) return; const e = 1 - (1 - u) * (1 - u), s = z * (1 - u); g.fillStyle = hue; g.fillRect(bx + gx * e - s / 2, by + gy * e - s / 2, s, s); });
    [[0, 400, "#78EBC8"], [60, 838, "#FF8C5A"], [120, 384, "#FFD53C"], [180, 850, "#78EBC8"], [234, 402, "#FF8C5A"]].forEach(([w, nx, hue]) => note(t, DANCE + 12 + w, nx, hue));
    if (sheet.naturalWidth) {
      if (shown !== f) { shown = f; bg.clearRect(0, 0, 564, 504); bg.imageSmoothingEnabled = false; bg.drawImage(sheet, (f % 10) * 141, Math.floor(f / 10) * 126, 141, 126, 0, 0, 564, 504); }
      g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.save(); g.translate(x + 188, y); if (go && go.turn) g.scale(-1, 1); g.drawImage(big, -188, 0, 376, 336); g.restore();
    }
  };
  let t = calm ? 330 : 0, last = 0, seen = false, held = calm, run = 0;
  const size = () => { const r = cv.clientWidth * Math.min(2, devicePixelRatio || 1); if (r && Math.round(r) !== cv.width) { cv.width = Math.round(r); cv.height = Math.round(r * 9 / 16); draw(t); } };
  const tick = (ms) => { if (last) t += Math.min(100, ms - last) * .06; last = ms; if (t >= END) { t = END; held = true; draw(t); return set(); } draw(t); run = requestAnimationFrame(tick); };
  const set = () => {
    const on = seen && !held && !document.hidden;
    if (on && !run) { last = 0; run = requestAnimationFrame(tick); } else if (!on && run) { cancelAnimationFrame(run); run = 0; }
    live.querySelector(".sq").classList.toggle("on", on); box.classList.toggle("held", held); btn.classList.toggle("go", held); btn.setAttribute("aria-label", held ? "Play" : "Pause");
  };
  sheet.onload = () => {
    box.append(live); box.classList.add("live"); btn.hidden = meet.disabled = false; size(); draw(t);
    if ("ResizeObserver" in window) new ResizeObserver(size).observe(box);
    new MutationObserver(() => draw(t)).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    new IntersectionObserver((l) => { seen = l[l.length - 1].isIntersecting; set(); }, { threshold: .3 }).observe(box);
    document.addEventListener("visibilitychange", set); btn.addEventListener("click", () => { held = !held; if (t >= END) t = 0; set(); }); meet.addEventListener("click", () => { t = 0; held = false; set(); }); set();
    box.at = (v) => { held = true; set(); t = v; draw(t); };
  };
  sheet.src = "img/ui/luma_sheet.png?v=0e824a";
});
})();

/* the shelf's cursor: it goes to the folder pointed at, tabbed to or touched, and stays there, as in the app */
{
  const shelf = document.querySelector("[data-shelf]"), go = (e) => {
    const f = e.target.closest(".sysf");
    if (f && !f.classList.contains("on")) shelf.querySelectorAll(".sysf").forEach((x) => x.classList.toggle("on", x === f));
  };
  if (shelf) ["pointerover", "pointerdown", "focusin"].forEach((k) => shelf.addEventListener(k, go));
}
