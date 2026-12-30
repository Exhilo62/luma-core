/*
  Pixel Luma, helper and guide. No library, no chat bot, nothing sent anywhere: every answer is written below.
  The drawings: img/ui/luma_sheet.png, 74 pictures of 141 x 126, 10 in a row, 15 a second.
  He remembers two things, on this device only: "luma-said" (he has said hello) and "luma-hidden" (put away).
*/
(function () {
  const { site, projects } = window.LUMA, UI = window.LumaUI;
  if (!UI) return;
  const { esc, $, $$ } = UI;
  const page = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), phone = matchMedia("(max-width: 820px)");
  const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const put = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} };

  /* ---------- questions and answers: [question, answer, link, words on the link] ---------- */
  const packs = projects.filter((p) => p.pack && p.category !== "app"), id = new URLSearchParams(location.search).get("id");
  const here = page === "dqxi" ? projects.find((p) => p.github) : page === "project" && projects.find((p) => p.id === id);
  const openNow = site.downloadsOpen || (here && here.pack && here.pack.open);
  const by = here && here.category === "ds" ? "ds" : here && here.id.startsWith("dqxi") ? "dqxi" : "azahar-pc";
  const Q = {
    what: ["What is Luma Core?", "A free Android app for handhelds. It plays your own games, from Game Boy to Switch, and shows them all on one main screen.", "features.html", "What Luma Core does"],
    devices: ["Which handhelds does it run on?", "Handhelds with two screens, such as the AYN Thor and the Retroid Pocket Duo, handhelds with one screen, and phones. They need Android 8 or newer.", "index.html#devices", "See the handhelds"],
    games: ["Do I need game files?", "Yes. Luma Core comes with no games. You need your own legally obtained copies.", "guide.html#first-time-setup", "How the setup goes"],
    pack: ["How do I add a texture pack?", "A texture pack gives a game sharper pictures. The easy way is the Luma Shop, inside Luma Core. You can also do it by hand, step by step.", "install.html", "Show me the steps"],
    when: ["When can I try it?", "It's not out yet. A public test (beta) comes first, and News tells you when it starts.", "news.html", "Read the news"],
    help: ["Where can I get help?", "The guide explains every page and setting, and answers the most common questions.", "guide.html", "Open the guide"],
    source: ["Is it open source?", "It will be. All of Luma Core's source code comes out together with the first beta.", "index.html#source", "Read more"],
    price: ["What does it cost?", "Nothing. Luma Core is a free fan project, and everything in the Luma Shop is free too.", "credits.html", "See who made what"],
    nintendo: ["Is this from Nintendo?", "No. It's a fan project, not connected to or endorsed by Nintendo or any game publisher.", "credits.html", "See who made what"],
    second: ["What does the second screen do?", "It can show a map, your party or your achievements, depending on the game.", "features.html#screens", "See second screens"],
    update: ["How do I update?", "The Luma Shop shows Update when a newer pack is out. News tells you about new versions of Luma Core.", "news.html", "Read the news"],
    back: ["Can I go back?", "Yes. Choose your old Home app in Luma Core's settings. Game Boy, DS and 3DS saves stay on your handheld even if you uninstall.", "guide.html#troubleshooting-and-faq", "What stays, in the guide"],
    looks: ["Can I change how it looks?", "Yes. There are four looks for the whole app, in light and dark, and themes for Home. Themes made for the 3DS work, too.", "themes.html", "See the themes"],
    saves: ["Is my progress safe?", "Luma Core backs up a game's save before you play, if it changed. It keeps the newest five, and you can put any of them back.", "saves.html", "See Luma Saves"],
    fast: ["Can 3DS games run smoother?", "Some can, up to 120 frames a second, with mods by rfandango.", "3ds.html#mods", "See the mods"],
    gbcore: ["What runs the Game Boy games?", "mGBA, a well-known emulator. GBA DS and GBA Duo add the second screens.", "gba.html#core", "See how it's built"],
    gbmap: ["What's on the second screen?", "A live map or status screen for about 100 GBA games, and Pokémon Crystal. The rest show their logo, or what you pick.", "gba.html#screens", "Try it"],
    gbcol: ["Can I have the green screen back?", "Yes. It's one of 16 color sets for Game Boy games.", "gba.html#colors", "Try the colors"],
    dscore: ["What runs the DS games?", "melonDS, a well-known DS emulator. We added texture packs, widescreen and more on top.", "ds.html#core", "See how it's built"],
    dswide: ["Can DS games be widescreen?", "Yes, 3D worlds can fill the top screen. Six games are tuned further by hand.", "ds.html#wide", "Compare the two"],
    optim: ["What is Luma Optimized?", "One switch that turns on the best settings for a game. Press X on the game to find it.", "ds.html#optimized", "See it"],
    melon: ["Can I bring my melonDS saves?", "Yes. Import from melonDS copies them over, and the old copies stay.", "guide.html#importing-from-azahar-and-melonds", "How it works"],
    core: ["What runs the 3DS games?", "Azahar, a well-known 3DS emulator. We added the best parts of azahar-rf and Peel 3DS, and our own work.", "3ds.html#core", "See how it's built"],
    azahar: ["Can I bring my Azahar files?", "Yes. Import from Azahar copies your packs, mods, cheats and saves. Azahar's own copies stay.", "3ds.html#azahar", "How it works"],
    switch: ["How do Switch games run?", "Two ways. Start the game right away, or let your handheld build an Android version of it first. That one runs best.", "switch.html", "See both ways"],
    keys: ["Are keys and firmware included?", "No. Switch games need these two kinds of system files, and you bring them from your own Switch.", "guide.html#switch-games", "Read the guide"],
    which: ["Which games have a pack?", `${packs.length + site.others.length} packs so far, for 3DS and DS games. ${packs.length} are ours, ${site.others.length} are by other creators.`, "shop.html#packs", "See all packs"],
    now: ["Can I download one now?", site.downloadsOpen ? "Yes. Every pack's page has its download." : "The Dragon Quest XI pack, yes. Our other packs open when the beta test starts.", "project.html?id=dqxi-texture-pack", "Go to Dragon Quest XI"],
    change: ["Does a pack change my game?", "Only how it looks. Your game and your saves are not touched.", "install.html#before", "Good to know first"],
    room: ["How much room does it need?", "About twice the pack's size while you install it. After that you can delete the zip.", "install.html#before", "Good to know first"],
    broken: ["Nothing looks different. Why?", "Most often, the pack's folder is in the wrong place or has another name. This list helps you check.", "install.html#trouble", "More things to check"],
    check: ["Did my download arrive whole?", "Every download has a code that tells you. The steps for Windows, macOS and Linux are here.", "install.html#verify", "Check a download"],
    remove: ["How do I take a pack out?", "Uninstall it in the Luma Shop, or delete the game's folder in Azahar. Your game and saves stay.", "install.html#remove", "Removing a pack"],
    setup: ["How does the setup go?", "Luma Core walks you through it on the first start: your game folders, a few choices, and you're on Home.", "guide.html#first-time-setup", "Read about the setup"],
    films: ["Is there a trailer?", site.trailer.file && !site.trailerOff ? "Yes, it's at the top of the videos page." : "Not yet, but three short parts of it are on the videos page. A short video for every app comes later.", "videos.html", "Go to the videos"],
    get: ["How do I get this pack?", openNow ? "Download it on this page, or from the Luma Shop inside Luma Core." : "From the Luma Shop once Luma Core is out. Direct downloads open here when the beta test starts.", `install.html#${by}`, "How to install it"],
    patch: ["How do I get the patch?", "Press Download on this page. It opens the newest release on GitHub, for Android, Windows, Linux and macOS.", "https://github.com/" + ((here && here.github) || ""), "Open it on GitHub"]
  };
  const ASK = {
    index: ["source", "price", "devices", "games", "saves", "update", "back", "when"],
    features: ["second", "looks", "saves", "fast", "devices", "help"],
    gba: ["gbmap", "gbcol", "gbcore", "saves", "games", "help"],
    ds: ["dscore", "optim", "dswide", "which", "melon", "games", "help"],
    "3ds": ["core", "fast", "azahar", "which", "games", "help"],
    switch: ["switch", "second", "keys", "games", "devices", "help"],
    shop: ["which", "now", "pack", "change", "room", "help"],
    dqxi: ["patch", "games", "pack", "help"],
    project: ["get", "change", "room", "broken", "games", "help"],
    install: ["now", "room", "broken", "check", "remove", "help"],
    guide: ["setup", "games", "saves", "update", "back", "help"],
    videos: ["films", "when", "what", "devices", "games", "help"],
    news: ["when", "source", "what", "films", "which", "devices", "help"],
    credits: ["source", "nintendo", "price", "games", "what", "help"]
  }[page] || ["what", "devices", "games", "pack", "when", "help"];

  /* ---------- his moves: [picture, for how many fifteenths of a second] ---------- */
  /* moves: make/luma_moves.py */
  const M = {
    idle: [[0, 16], [1, 10], [0, 16], [1, 10], [0, 6], [2, 1], [3, 2], [2, 1], [0, 9], [1, 10]],
    fly: [[4, 2], [5, 2]],
    walk: [[34, 1], [35, 1], [36, 1], [37, 1]],
    land: [[6, 2], [7, 1], [8, 2], [9, 1], [10, 2], [11, 3], [12, 1], [13, 1], [14, 2], [15, 1], [16, 1], [17, 2], [18, 2]],
    wave: [[18, 1], [19, 1], [20, 2], [21, 1], [22, 3], [23, 1], [20, 2], [24, 1], [25, 3], [26, 1], [27, 2], [28, 1], [29, 3], [30, 1], [27, 2], [28, 1], [29, 3], [30, 1], [31, 2], [19, 1], [32, 1], [33, 2], [0, 2]],
    point: [[38, 2], [39, 2], [40, 1], [41, 3], [42, 10], [40, 1], [41, 3], [42, 5], [43, 1], [44, 10], [43, 1], [42, 6], [45, 1], [38, 2], [0, 2]],
    cheer: [[14, 1], [48, 2], [49, 3], [50, 3], [51, 2]],
    sleepy: [[60, 6], [61, 5]],
    sleep: [[57, 18], [58, 18], [59, 12]],
    think: [[65, 30]], read: [[70, 30]], hello: [[62, 30]]
  };
  const STILL = { idle: 0, walk: 0, land: 0, fly: 0, wave: 62, point: 64, guide: 64, cheer: 66, sleep: 73, sleepy: 60, think: 65, read: 70, hello: 62 };
  const HOP = { land: [5, 8, 9], cheer: [1, 10, 13] };   // after which tick, for how many, how high in cells
  /* end of moves */
  M.guide = [...M.idle, ...M.point];                    // beside his words: he stands, and points again now and then
  const ONCE = { land: 1, wave: 1, point: 1, cheer: 1 };  // these finish before he goes on standing

  const me = document.createElement("button");
  me.type = "button"; me.className = "lu"; me.setAttribute("aria-label", "Luma, the guide"); me.setAttribute("aria-haspopup", "dialog"); me.setAttribute("aria-expanded", "false");
  me.innerHTML = `<i class="sh" aria-hidden="true"></i><i class="pi" aria-hidden="true"></i>`;
  const pix = $(".pi", me), shade = $(".sh", me);

  /* He is laid out in the screen's own pixels and then made 1/density of that size: one pixel of the sheet is always
     `dots` whole screen pixels, at any zoom of the browser, and nothing is smoothed. `scale` is the same in page pixels. */
  const CELL = 3;                                       // one of his own pixels is 3 x 3 on the sheet
  let dots = 1, scale = 1, density = 1;
  function fit(want) {
    density = window.devicePixelRatio || 1;
    dots = Math.max(1, Math.round(want * density)); scale = dots / density;
    me.style.setProperty("--s", dots); me.style.setProperty("--d", density);
    document.documentElement.style.setProperty("--lu-one", Math.max(1, Math.round(density)) / density);   // (his still pictures on the pages)
    draw(cell);
  }
  let cell = 0;
  function draw(f, up) {
    cell = f;
    pix.style.backgroundPosition = `${-(f % 10) * 141 * dots}px ${-Math.floor(f / 10) * 126 * dots}px`;
    pix.style.transform = up ? `translateY(${-Math.round(up) * CELL * dots}px)` : "";
    shade.style.opacity = up ? .5 : "";
  }

  /* The player: a list of moves, the last one repeats. It rests while he can't be seen. Nothing is cut in the middle:
     a move that's running and is asked for again goes on, and he lands, waves or points to the end before he stands. */
  let list = [], step = 0, hold = 0, tick = 0, clock = 0, due = 0, seen = true;
  function play(...moves) {
    const cur = list[0], busy = cur && ONCE[cur] && (step || hold);
    clearTimeout(clock);
    if (cur === moves[0]) list = moves;
    else if (busy && !calm.matches && moves[0] !== "fly" && (cur === "land" || moves[0] === "idle")) list = [cur, ...moves];
    else { list = moves; step = hold = tick = 0; }
    if (calm.matches) return draw(STILL[list[list.length - 1]]);
    due = 0; turn();
  }
  function turn() {
    clearTimeout(clock);
    if (document.hidden || !seen || calm.matches || !me.isConnected || !list.length) return;
    const t = performance.now();
    if (t < due - 4) { clock = setTimeout(turn, due - t); return; }
    due = t - due > 200 ? t : due;                       // (after a pause the count starts anew)
    const name = list[0], m = M[name], hop = HOP[name];
    let up = 0;
    if (hop && tick >= hop[0] && tick < hop[0] + hop[1]) { const u = (tick - hop[0] + .5) / hop[1]; up = hop[2] * 4 * u * (1 - u); }
    draw(m[step][0], up);
    tick++;
    if (++hold >= m[step][1]) { hold = 0; if (++step >= m.length) { step = tick = 0; if (list.length > 1) list.shift(); } }
    due += 1000 / 15;
    clock = setTimeout(turn, Math.max(0, due - performance.now()));
  }
  document.addEventListener("visibilitychange", turn);
  new IntersectionObserver((e) => { const v = e[e.length - 1].isIntersecting; if (v !== seen) { seen = v; turn(); } }).observe(me);

  /* ---------- where he is: the middle of his feet ---------- */
  let at = { x: 0, y: 0, fixed: true }, look = 1, mode = "rest", flight = 0;
  const px = (v) => { const d = window.devicePixelRatio || 1; return Math.round(v * d) / d; };
  /* on the way to `goal` he moves in whole pixels of his own, and arrives exactly */
  const cells = (v, goal) => px(goal) + Math.round((v - goal) / (CELL * scale)) * CELL * scale;
  function stand(p, face) {
    at = p;
    if (face) look = face;
    me.style.position = p.fixed ? "fixed" : "absolute";
    me.style.transform = `translate(${px(p.x - 46 * scale)}px,${px(p.y - 70 * scale)}px) scale(${1 / density})`;
    pix.style.scale = look < 0 ? "-1 1" : "";
  }
  const onScreen = (p) => (p.fixed ? p : { x: p.x - scrollX, y: p.y - scrollY });
  const wide = () => document.documentElement.clientWidth;

  /* His corner. On a phone the bottom bar leaves him a place of his own. On the "Not here" page he has a bed. */
  const bed = $("[data-luma-bed]");
  function corner() {
    if (bed) { const r = bed.getBoundingClientRect(); fit(r.width > 330 ? 3 : 2); return { x: scrollX + r.left + r.width / 2, y: scrollY + r.bottom - 14, fixed: false }; }
    fit(1);
    if (phone.matches) { const b = $(".tabbar").getBoundingClientRect(); return { x: wide() - 12 - 42 * scale, y: b.bottom - 5, fixed: true }; }
    return { x: wide() - 52 * scale - 4, y: innerHeight - 16, fixed: true };
  }

  /* He stays there, whatever scrolls by: he only moves when somebody asks him to. */
  function rest() { stand(corner(), 1); }

  /* ---------- flying: an arc with a little trail; the place he flies to may scroll meanwhile ---------- */
  const COLORS = ["#4DD2B0", "#FF8A3D", "#FFC531", "#F0648C"];
  function bit(x, y) {
    const b = document.createElement("i");
    b.className = "lu-bit"; b.setAttribute("aria-hidden", "true");
    b.style.cssText = `left:${px(x + Math.random() * 14 - 7)}px;top:${px(y + Math.random() * 18 - 9)}px;background:${COLORS[Math.floor(Math.random() * 4)]}`;
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 650);
  }
  let again = false;
  function fly(to, face, done) {
    cancelAnimationFrame(flight);
    const from = onScreen(at);
    const end = () => { me.classList.remove("air"); stand(typeof to === "function" ? to() : to, face || 1); if (done) done(); if (again) { again = false; if (!me.classList.contains("air")) follow(); } };
    if (calm.matches || document.hidden) return end();
    const goal = () => onScreen(typeof to === "function" ? to() : to), g0 = goal();
    const far = Math.hypot(g0.x - from.x, g0.y - from.y), ms = Math.min(1250, 520 + far * .75), t0 = performance.now();
    me.classList.add("air");
    play("fly");
    let last = 0;
    const go = (now) => {
      const u = Math.min(1, (now - t0) / ms), k = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, g = goal();
      const x = from.x + (g.x - from.x) * k, y = from.y + (g.y - from.y) * k - Math.sin(Math.PI * u) * Math.min(130, far * .22);
      stand({ x: cells(x, g0.x), y: cells(y, g0.y), fixed: true }, g.x < from.x ? -1 : 1);
      if (now - last > 45 && u < .92) { last = now; bit(x - look * 40 * scale, y - 26 * scale); }
      if (u < 1) flight = requestAnimationFrame(go); else end();
    };
    flight = requestAnimationFrame(go);
  }
  function home(done) { mode = "rest"; fly(corner, 1, () => { play("land", card ? "think" : "idle"); rest(); if (done) done(); }); }

  /* ---------- nodding off, waking up ---------- */
  let nap = 0, dream = 0, asleep = false;
  function awake() {
    clearTimeout(nap); clearTimeout(dream);
    if (bed) return;
    asleep = false;
    nap = setTimeout(() => {
      if (mode !== "rest" || card || !me.isConnected) return;
      asleep = true; play("sleepy", "sleepy", "sleepy", "sleep");
      dream = setTimeout(() => { if (asleep) { clearTimeout(clock); draw(STILL.sleep); } }, 80000);
    }, 90000);
  }
  ["pointermove", "keydown", "scroll", "touchstart"].forEach((e) => addEventListener(e, () => { if (asleep || awake.t && Date.now() - awake.t < 1000) return; awake.t = Date.now(); awake(); }, { passive: true }));

  /* ---------- his card ---------- */
  let card = null;
  function openCard() {
    if (card) return closeCard();
    awake();
    tour = null;
    if (mode === "out") { hush(); home(); }
    card = document.createElement("div");
    card.className = "lu-card"; card.setAttribute("role", "dialog"); card.setAttribute("aria-labelledby", "luTitle");
    document.body.insertBefore(card, me.nextSibling);
    me.setAttribute("aria-expanded", "true");
    if (!me.classList.contains("air") && !bed) rest();
    if (bed && !phone.matches) { const b = bed.getBoundingClientRect(); card.style.right = Math.max(18, wide() - b.left + 6) + "px"; card.style.bottom = "auto"; card.style.top = "110px"; }
    ask();
  }
  function closeCard(back) {
    if (!card) return;
    card.remove(); card = null;
    me.setAttribute("aria-expanded", "false");
    if (back !== false) me.focus({ preventScroll: true });
    if (bed) play("sleepy", "sleep"); else { play("idle"); if (mode === "rest") rest(); }
    awake();
  }
  const X = `<button class="x" type="button" data-lu="close" aria-label="Close">×</button>`;
  function ask(from) {
    card.innerHTML = X + `<h2 id="luTitle">What do you want to know?</h2><ul>${ASK.map((k) => `<li><button type="button" data-ask="${k}">${esc(Q[k][0])}</button></li>`).join("")}</ul>` +
      `<div class="ft"><button type="button" data-lu="search">Search the guide</button>${page === "index" ? `<button type="button" data-lu="tour">Show me around</button>` : ""}<button type="button" class="q" data-lu="hide">Hide Luma</button></div>`;
    if (!me.classList.contains("air")) play(...(bed || from ? ["think"] : ["wave", "think"]));
    ($(`[data-ask="${from}"]`, card) || $("[data-ask]", card)).focus({ preventScroll: true });
  }
  function answer(k) {
    const [q, a, url, word] = Q[k], out = /^https?:/.test(url);
    card.innerHTML = X + `<h2 id="luTitle" tabindex="-1">${esc(q)}</h2><p>${esc(a)}</p><div class="ft"><a class="btn go" href="${url}"${out ? ` target="_blank" rel="noopener"` : ""}>${esc(word)}</a><button type="button" data-lu="back" data-from="${k}">Other questions</button></div>`;
    play("read");
    $("h2", card).focus({ preventScroll: true });
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ask],[data-lu]");
    if (b && b.dataset.ask) return answer(b.dataset.ask);
    if (b) return DO[b.dataset.lu](b);
    if (card && e.target.closest(".lu-card a")) return closeCard(false);
    if (card && !e.target.closest(".lu-card,.lu")) closeCard(false);
  });
  const DO = {
    close: () => closeCard(),
    back: (b) => ask(b.dataset.from),
    search: () => {
      closeCard(false);
      const box = page === "guide" && $("#guideSearch");
      if (!box) return $("[data-search]").click();
      $(".toc details").open = true; box.focus();
    },
    tour: () => { closeCard(false); startTour(); },
    hide: () => { closeCard(false); put("luma-hidden", "1"); leave(); const f = $("footer [data-lu=show]"); if (f) f.focus({ preventScroll: true }); },
    show: (b) => { const q = b.getBoundingClientRect(); put("luma-hidden", ""); arrive(); me.classList.add("in"); stand({ x: q.left + 40, y: q.top, fixed: true }, 1); home(() => { play("land", "wave", "idle"); }); me.focus({ preventScroll: true }); },
    yes: startTour,
    no: () => { hush(); home(); me.focus({ preventScroll: true }); },
    next: () => { if (tour) (tour.n + 1 < STOPS.length ? stop(tour.n + 1) : endTour(true)); },
    quit: () => endTour(false)
  };
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || $("dialog[open]")) return;
    if (card) closeCard(); else if (tour) endTour(false); else if (say) DO.no();
  });
  me.addEventListener("click", () => openCard());
  let waved = 0;
  me.addEventListener("pointerenter", () => {
    if (mode !== "rest" || card || bed || me.classList.contains("air")) return;
    const slept = asleep; awake();
    if (Date.now() - waved > 30000) { waved = Date.now(); play("wave", "idle"); } else if (slept) play("idle");
  });

  /* ---------- his bubble, beside him; the page makes room, so nothing is covered ---------- */
  let say = null, roomFor = [], hops = false;
  function speak(html, label) {
    if (say) say.remove();
    say = document.createElement("div");
    say.className = "lu-say"; say.setAttribute("role", "group"); say.setAttribute("aria-label", label);
    say.innerHTML = html;
    document.body.insertBefore(say, $("#main-content"));
    return say;
  }
  function hush() {
    if (say) { say.remove(); say = null; }
    if (!roomFor.length) return;
    /* close the gaps again without the page jumping under the reader */
    const mark = [...document.querySelectorAll("main section, main .world, footer")].find((s) => s.getBoundingClientRect().bottom > 90), y = mark && mark.getBoundingClientRect().bottom;
    roomFor.forEach((el) => (el.style.marginTop = ""));
    roomFor = [];
    if (mark) scrollBy({ top: mark.getBoundingClientRect().bottom - y, behavior: "instant" });
  }
  /* He stands on top of `el`. How much is free above it, up to the next words or the edge of its section? */
  function place(el, want, flip) {
    fit(want);
    flip = flip && wide() > 980;   /* bubble on his left */
    const small = wide() < 620, lead = 100 * scale + 18, hadRoom = parseFloat(getComputedStyle(el).marginTop) || 0;
    const r = () => el.getBoundingClientRect();
    say.style.maxWidth = Math.min(small ? r().width - lead + 10 : flip ? r().width - lead : 430, wide() - 36 - lead) + "px";
    const w = say.offsetWidth + lead, h = Math.max(say.offsetHeight, (hops ? 112 : 78) * scale) + 26;
    const right = (flip || r().width > w * 1.6) && !small, x0 = right ? r().right - w : Math.max(18, r().left + (small ? 0 : 6));
    const sec = el.closest("section,.world"), top = sec.getBoundingClientRect().top;
    let above = top + (sec.classList.contains("hero") ? $(".nav").getBoundingClientRect().bottom - top : 18);
    $$("h1,h2,h3,p,.btn,li,.ba,.soon", sec).forEach((n) => {
      const q = n.getBoundingClientRect();
      if (n === el || el.contains(n) || n.contains(el) || !q.width || q.bottom > r().top + 2) return;
      let l = q.left, e = q.right;
      if (/^(H\d|P)$/.test(n.tagName)) { const g = document.createRange(); g.selectNodeContents(n); const t = g.getBoundingClientRect(); l = t.left; e = t.right; }
      if (l < x0 + w + 10 && e > x0 - 10) above = Math.max(above, q.bottom);
    });
    const need = h - (r().top - above);
    if (need > 0) { el.style.marginTop = hadRoom + need + "px"; roomFor.push(el); }
    const b = r(), ox = scrollX, oy = scrollY, foot = b.top + oy + (el.tagName === "H1" ? parseFloat(getComputedStyle(el).fontSize) * .13 : 3);
    const left = (right ? b.right - w : x0) + ox;
    say.classList.toggle("flip", !!flip);
    say.style.left = left + (flip ? 0 : lead) + "px";
    say.style.top = foot - 14 - Math.max(say.offsetHeight, 62 * scale) / 2 - say.offsetHeight / 2 + "px";
    const spot = { x: left + (flip ? w - 46 * scale : 46 * scale), y: foot, fixed: false };
    return { spot, top: Math.min(foot - h, parseFloat(say.style.top)) };
  }
  const show = () => say && say.classList.add("on");
  /* Pictures that load late move the page: he and his bubble move along. */
  let spot = null, put2 = null, late = 0;
  function settle(el, want, flip, face) {
    put2 = () => {
      if (roomFor.includes(el)) { el.style.marginTop = ""; roomFor = roomFor.filter((x) => x !== el); }
      const p = place(el, want, flip);
      spot = p.spot;
      if (!me.classList.contains("air") && mode === "out" && at.fixed === false) stand(spot, face);
      return p;
    };
    return put2();
  }
  new ResizeObserver(() => { clearTimeout(late); late = setTimeout(() => { if (mode === "rest" && !me.classList.contains("air")) follow(); if (!say || !put2) return; const p = put2(); if (tour && Date.now() - tour.t < 3000) glide(p, tour.n); }, 60); }).observe(document.body);
  const glide = (p, n) => scrollTo({ top: Math.max(0, n === 0 ? 0 : p.top - Math.min(120, innerHeight * .14)), behavior: calm.matches ? "instant" : "smooth" });

  /* ---------- hello, once ---------- */
  function hello() {
    if (scrollY > 160 || $("dialog[open]") || card || !me.isConnected) return arrive.corner();
    speak(`<p><b>Hi, I'm Luma!</b> Want a quick look around?</p><div class="ft"><button class="btn go" type="button" data-lu="yes">Show me</button><button class="btn" type="button" data-lu="no">No thanks</button></div>`, "Luma, the guide");
    settle(stage(), 1, false, 1);
    const low = () => spot.y - scrollY > innerHeight - (phone.matches ? 92 : 10);
    if (low()) {
      /* A small phone: his place is further down. He waits in his corner until it comes into view. */
      arrive.corner();
      const wake = () => {
        if (!say || mode !== "rest" || card) { removeEventListener("scroll", wake); if (say && mode === "rest") hush(); return; }
        if (low()) return;
        removeEventListener("scroll", wake);
        if (spot.y - scrollY < 200) { hush(); return; }
        greet();
      };
      addEventListener("scroll", wake, { passive: true });
      return;
    }
    stand({ x: -90, y: Math.max(150, spot.y - scrollY - 160), fixed: true }, 1);
    greet();
  }
  function greet() {
    put("luma-said", "1");
    mode = "out";
    me.classList.add("in");
    fly(() => spot, 1, () => { show(); play("land", "wave", "idle"); });
    /* whoever scrolls on has answered too */
    const io = new IntersectionObserver((e) => {
      if (!say || tour) return io.disconnect();
      if (me.classList.contains("air") || e[e.length - 1].isIntersecting) return;
      io.disconnect(); hush(); home();
    });
    io.observe(say);
  }
  const stage = () => (phone.matches ? $(".hero .dev") : $(".hero h1"));

  /* ---------- the look around: five stops ---------- */
  const STOPS = [
    [stage, "This is Home. Go on, try it: the buttons on this handheld work.", true, 1],
    [() => $("#looks .looks"), "Four looks, each in light and dark. Pick the one you like.", false, -1],
    [() => $("#shop .screens"), "The Luma Shop has packs, companions, mods and homebrew. All of it is free."],
    [() => $("#packs .ba"), "A texture pack makes a game sharper. Slide the handle to compare."],
    [() => $("#devices .hands"), "Two screens or one, Luma Core fits. The second screen can show a map, your party or your achievements.", false, -1]
  ];
  let tour = null;
  function startTour() { if (card) closeCard(false); tour = { n: -1 }; $$("#looks img,#themes img,#shop img,#packs img,#devices img,#more img").forEach((i) => (i.loading = "eager")); stop(0); }
  function stop(n) {
    tour.n = n; tour.t = Date.now(); mode = "out";
    const el = STOPS[n][0](), last = n === STOPS.length - 1, big = wide() > 980, face = (big && STOPS[n][3]) || 1;
    speak(`<p aria-live="polite">${STOPS[n][1]}</p><div class="ft"><button class="btn go" type="button" data-lu="next">${last ? "Done" : "Next"}</button><small>${n + 1} of ${STOPS.length}</small>${last ? "" : `<button type="button" class="q" data-lu="quit">Stop</button>`}</div>`, "Luma shows you around");
    glide(settle(el, 1, STOPS[n][2], face), n);
    $("[data-lu=next]", say).focus({ preventScroll: true });
    const mine = say;
    fly(() => spot, face, () => { if (say !== mine) return; show(); play("land", "point", "guide"); });
  }
  function endTour(done) {
    const had = say && say.contains(document.activeElement);
    tour = null;
    if (!done) { hush(); home(); if (had) me.focus({ preventScroll: true }); return; }
    say.innerHTML = `<p aria-live="polite"><b>That's it!</b> ${phone.matches ? "Tap" : "Click"} me any time you have a question.</p>`;
    hops = true; if (put2) put2(); hops = false;
    play("cheer", "cheer", "cheer", "idle");
    if (had) me.focus({ preventScroll: true });
    setTimeout(() => { if (!tour && mode === "out" && say) { hush(); home(); } }, 3200);
  }

  /* ---------- install page: the step you're on is marked, and he's glad when a list is done ---------- */
  let now = null, cheered = new Set(), walked = new Set();
  function follow() {
    if (mode !== "rest" || !me.isConnected || bed) return;
    if (me.classList.contains("air")) { again = true; return; }
    rest();
    if (page !== "install") return;
    const line = innerHeight * .42;
    const cur = $$(".guide ol > li").filter((li) => { const r = li.getBoundingClientRect(); return r.top < line && r.bottom > line - 150; }).pop() || null;
    if (cur === now) return;
    if (now) { now.classList.remove("now"); now.removeAttribute("aria-current"); }
    now = cur;
    if (!cur) return;
    cur.classList.add("now"); cur.setAttribute("aria-current", "step"); walked.add(cur);
    const ol = cur.parentElement;
    if (cur !== ol.lastElementChild || cheered.has(ol) || [...ol.children].filter((x) => walked.has(x)).length < 3) return;
    cheered.add(ol);
    if (!card && !asleep) play("cheer", "idle");
  }
  let wait = 0;
  if (page === "install") addEventListener("scroll", () => { if (!wait) wait = setTimeout(() => { wait = 0; follow(); }, 110); }, { passive: true });
  addEventListener("resize", () => { if (!me.isConnected) return; if (mode === "rest") { now = null; $$(".guide li.now").forEach((x) => x.classList.remove("now")); follow(); } else if (tour) stop(tour.n); else { hush(); mode = "rest"; rest(); } });
  document.addEventListener("click", (e) => { if (e.target.closest('a[href$=".zip"], #main') && mode === "rest" && me.isConnected && !card) { awake(); play("cheer", "cheer", "cheer", "idle"); } });

  /* ---------- in and out ---------- */
  const root = document.documentElement, back = $("footer [data-lu=show]");
  function arrive() {
    document.body.appendChild(me);
    root.classList.add("has-luma", "luma-out"); root.classList.toggle("lu-bar", !bed);
    if (back) back.parentElement.hidden = true;
    mode = "rest"; rest(); awake();
  }
  arrive.corner = () => { mode = "rest"; me.classList.add("in"); follow(); play(bed ? "sleep" : "idle"); };
  function leave() {
    cancelAnimationFrame(flight); clearTimeout(clock); list = []; again = false; me.classList.remove("air"); hush(); tour = null;
    if (now) now.classList.remove("now"); now = null;
    me.remove(); root.classList.remove("has-luma", "luma-out", "lu-bar");
    if (back) back.parentElement.hidden = false;
  }
  if (get("luma-hidden")) { leave(); return; }
  arrive();
  if (page !== "index" || get("luma-said") || location.hash) return arrive.corner();
  /* On Home he waits until the opening screen is gone. */
  const ready = () => (root.classList.contains("intro-on") ? setTimeout(ready, 250) : setTimeout(hello, 900));
  ready();
})();
