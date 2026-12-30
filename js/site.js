/* On every page: light and dark, sliders, videos, packs and news from data.js, search. */
(function () {
  const { site, projects } = window.LUMA;
  const root = document.documentElement;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  /* The app's own button drawings (its LumaIconShapes), 100 x 100, the letters cut out: [shape, stroke, ...letter: x, y, size, line] */
  const L = { A: "M-15.5 21L0 -21L15.5 21M-10 8H10", B: "M-13 -21V21H1.5A11.6 11.6 0 0 0 1.5 -2.2H-13H0A9.4 9.4 0 0 0 0 -21Z", X: "M-15 -21L15 21M15 -21L-15 21", Y: "M-16 -21L0 2L16 -21M0 2V21",
    L: "M-10 -21V21H13", R: "M-13 21V-21H1.5A11.6 11.6 0 0 1 1.5 2.2H-13M1 2.2L14 21", 1: "M-7 -13L3 -21V21", 2: "M-12.5 -10A12.6 11.4 0 1 1 9 0L-12.5 21H13.5", S: "M12.5 -14C8 -23.5 -12.5 -23.5 -12.5 -10.5C-12.5 2 13 -2 13 10.5C13 23.5 -9 23.5 -13.5 13.5",
    T: "M-15 -21H15M0 -21V21", E: "M12 -21H-11V21H12M-11 0H8", C: "M13.5 -13A19 21 0 1 0 13.5 13" };
  const disc = "M3 50a47 47 0 1 0 94 0a47 47 0 1 0 -94 0Z", left = "M39 15H84A15 15 0 0 1 99 30V70A15 15 0 0 1 84 85H16A15 15 0 0 1 1 70V53A38 38 0 0 1 39 15Z", right = "M16 15H61A38 38 0 0 1 99 53V70A15 15 0 0 1 84 85H16A15 15 0 0 1 1 70V30A15 15 0 0 1 16 15Z";
  const word = (w, wide, x, step, s) => [`M35 17H${wide - 35}A33 33 0 0 1 ${wide - 2} 50A33 33 0 0 1 ${wide - 35} 83H35A33 33 0 0 1 2 50A33 33 0 0 1 35 17Z`, 12.6, ...[...w].map((c, n) => [x + n * step, 50, s, L[c]])];
  const KEYS = {
    A: [disc, 10.8, [50, 50, 1.06, L.A]], B: [disc, 10.8, [51.5, 50, 1.06, L.B]], X: [disc, 10.8, [50, 50, 1.06, L.X]], Y: [disc, 10.8, [50, 50, 1.06, L.Y]],
    L: [left, 13, [51.5, 51, .84, L.L]], R: [right, 13, [50, 51, .84, L.R]], L1: [left, 10.42, [35.01, 50, 0.96, L.L], [71.71, 50, 0.96, L[1]]], R1: [right, 10.42, [36.47, 50, 0.96, L.R], [73.13, 50, 0.96, L[1]]],
    L2: ["M16 3H84A13 13 0 0 1 97 16V81A16 16 0 0 1 81 97H49A46 46 0 0 1 3 51V16A13 13 0 0 1 16 3Z", 10.83, [27.88, 47.5, 0.96, L.L], [68.76, 47.5, 0.96, L[2]]],
    R2: ["M16 3H84A13 13 0 0 1 97 16V51A46 46 0 0 1 51 97H19A16 16 0 0 1 3 81V16A13 13 0 0 1 16 3Z", 11.3, [29.63, 47.5, 0.92, L.R], [69.91, 47.5, 0.92, L[2]]],
    RS: [disc, 13, [50.5, 50, .8, L.R], [0, 0, 1, "M13.57 50a36.43 36.43 0 1 0 72.85 0a36.43 36.43 0 1 0 -72.85 0Z", 4.7]],
    Start: word("START", 212, 43, 31.5, .74), Select: word("SELECT", 232, 42.3, 29.5, .74)
  };
  let made = 0;
  window.LUMA.key = (k) => {
    const [d, w, ...l] = KEYS[k], id = "key" + ++made, wide = k === "Start" ? 212 : k === "Select" ? 232 : 100;
    return `<svg class="key" viewBox="0 0 ${wide} 100" aria-hidden="true"><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${wide}" height="100"><path fill="#fff" d="${d}"/>${l.map(([x, y, s, p, v]) => `<path d="${p}" transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#000" stroke-width="${v || w}" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}</mask><path fill="currentColor" d="${d}" mask="url(#${id})"/></svg>`;
  };
  const page = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index";

  /* Old addresses keep working. */
  const MOVED = { features: "features.html", tour: "features.html", systems: "features.html", guide: "guide.html", news: "news.html", trailer: "videos.html", ds: "shop.html#ds", companions: "features.html#screens", apps: "features.html", progress: "shop.html#packs", next: "videos.html", support: "credits.html", about: "credits.html", highlights: "features.html" };
  const moved = page === "index" && MOVED[location.hash.slice(1)];
  if (moved && !document.getElementById(location.hash.slice(1))) { location.replace(moved); return; }

  /* Light or dark: the visitor's system decides until they press the button. */
  const color = () => { const m = $('meta[name="theme-color"]'); if (m) m.content = root.dataset.theme === "dark" ? "#14181C" : "#92F0D2"; };
  color();
  document.addEventListener("click", (e) => {
    const one = e.target.closest("[data-mode]"), was = root.dataset.theme === "dark" ? "dark" : "light";
    if (!one && !e.target.closest("[data-theme-toggle]")) return;
    const now = one ? one.dataset.mode : was === "dark" ? "light" : "dark";
    const put = () => { root.dataset.theme = now; color(); mode(); };
    if (one && now !== was && document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(put); else put();
    try { localStorage.setItem("luma-theme", now); } catch (err) {}
  });
  /* The Light and Dark buttons beside the looks show which one is on. */
  const mode = () => $$("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === (root.dataset.theme === "dark" ? "dark" : "light")));
  mode();

  /* ---------- Pick a look: the website wears it, on every page, until another one is picked ---------- */
  const lookButtons = $$(".lkb"), wear = () => lookButtons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.look === (root.dataset.look || "")));
  wear();
  lookButtons.forEach((b) => b.addEventListener("click", () => {
    const put = () => { root.dataset.look = b.dataset.look; wear(); };
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(put); else put();
    try { localStorage.setItem("luma-look", b.dataset.look); } catch (err) {}
  }));

  /* ---------- before and after ---------- */
  function slider(after, before, labels, title, ratio, stock) {   // stock: the left side is the console's own small picture, shown with hard pixels
    const [a, b] = labels || ["Without the pack", "With the pack"];
    return `<div class="ba"${ratio ? ` style="aspect-ratio:${ratio}"` : ""}><img src="${after}" alt="${esc(title)}: ${esc(b)}"><img class="old${stock ? " px" : ""}" src="${before}" alt="${esc(title)}: ${esc(a)}">` +
      `<span class="knob" aria-hidden="true">‹ ›</span><span class="tag l">${esc(a)}</span><span class="tag r">${esc(b)}</span>` +
      `<input type="range" min="0" max="100" value="50" aria-label="${esc(title)}: compare ${esc(a)} with ${esc(b)}"></div>`;
  }
  document.addEventListener("input", (e) => {
    if (e.target.matches(".ba input")) e.target.parentElement.style.setProperty("--x", Math.min(97, Math.max(3, +e.target.value)) + "%");
  });

  /* ---------- packs ---------- */
  const KIND = {
    pack: `<span class="label" style="--c:var(--violet)"><img src="img/ui/w_texture.webp" alt="">Texture pack</span>`,
    app: `<span class="label" style="--c:var(--green)"><img src="img/ui/w_globe.webp" alt="">Translation</span>`
  };
  const packs = projects.filter((p) => p.category !== "app");
  function packCard(p) {
    /* a picture from the game and its logo; a title screen (card, whole) has both in one, and a DS game without its logo yet shows its icon */
    const im = p.images, art = im.card || im.art, face = im.whole ? "" : im.logo || im.icon;
    return `<a class="card pk" href="project.html?id=${p.id}" data-by="luma" data-sys="${p.category === "ds" ? "ds" : "3ds"}">` +
      `<div class="pic${art ? "" : " flat"}${im.whole ? " whole" : ""}" style="--bg:${p.colors[0]};--bz:${p.colors[1]}">${art ? `<img class="bg" src="${art}" alt="" loading="lazy">` : ""}` +
      (face ? `<img class="${art && im.logo ? "lg" : "ico"}" src="${face}" alt="" loading="lazy">` : im.whole ? "" : `<b class="nm">${esc(p.title.replace("Pokémon ", ""))}</b>`) + `</div>` + KIND.pack +
      `<div class="t"><h3>${esc(p.title)}</h3><p>${p.category === "ds" ? "HD, DS" : "4K, 3DS"}, ${p.pack.size}</p></div></a>`;
  }
  const FEW = ["dqxi-texture-pack", "pokemon-heartgold", "ever-oasis", "pokemon-platinum", "final-fantasy-explorers", "mario-kart-ds", "alliance-alive", "pokemon-black"];   // on the Shop page, before all of them
  $$("[data-packs]").forEach((el) => { const k = el.dataset.packs; el.innerHTML = (k === "few" ? FEW.map((i) => packs.find((p) => p.id === i)).filter(Boolean) : packs.filter((p) => p.category === k)).map(packCard).join(""); });
  $$("[data-others]").forEach((el) => {
    el.innerHTML = site.others.map(([t, by, url, sys, size, what, icon]) => {
      const inner = `<img src="${icon}" alt="" width="76" height="76" loading="lazy"><div><b>${esc(t)}</b><span>by ${esc(by)}</span><small>${sys}, ${size}${what ? ", " + esc(what.toLowerCase()) : ""}</small></div>${url ? `<i class="go-to" aria-hidden="true"></i>` : ""}`;
      const at = `class="card" data-by="other" data-sys="${sys.toLowerCase()}"`;
      return url ? `<a ${at} href="${url}" target="_blank" rel="noopener">${inner}</a>` : `<div ${at}>${inner}</div>`;
    }).join("");
  });
  const all = packs.length + site.others.length, ds = packs.filter((p) => p.category === "ds").length;
  const COUNT = { all, ours: packs.length, others: site.others.length, ds, "3ds": all - ds };
  $$("[data-count]").forEach((el) => (el.textContent = COUNT[el.dataset.count]));
  const filters = $("[data-filters]");
  if (filters) filters.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const [k, v] = b.dataset.f.split(":");
    $$("button", filters).forEach((x) => x.setAttribute("aria-pressed", x === b));
    $$("[data-by]", filters.parentElement).forEach((c) => (c.hidden = !!v && c.dataset[k] !== v));
    $$("[data-group]").forEach((g) => (g.hidden = !g.querySelector("[data-by]:not([hidden])")));
  });

  /* a link to something inside a closed list opens the list first */
  const reveal = () => {
    const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1)), box = el && el.closest("details.xd");
    if (box && !box.open) { box.open = true; requestAnimationFrame(() => el.scrollIntoView()); }
  };
  if ($("details.xd")) { addEventListener("hashchange", reveal); reveal(); }

  $$("kbd[data-key]").forEach((el) => el.insertAdjacentHTML("beforeend", window.LUMA.key(el.dataset.key)));
  /* ---------- the Switch section: moves only while it is on screen; buttons in a bar show one .pane each ---------- */
  const live = "IntersectionObserver" in window && new IntersectionObserver((l) => l.forEach((x) => x.target.classList.toggle("live", x.isIntersecting)));
  if (live) $$("[data-live]").forEach((el) => live.observe(el));
  const turn = (bar, b) => {
    $$("button[data-t]", bar).forEach((x) => x.setAttribute("aria-pressed", x === b));
    /* the picture before stays under the new one while that fades in */
    $$(".pane", bar.closest("[data-panes]") || bar.parentElement).forEach((x) => { const on = x.dataset.p === b.dataset.t; if (!on && !x.hasAttribute("hidden")) { x.classList.add("was"); setTimeout(() => x.classList.remove("was"), 700); } x.toggleAttribute("hidden", !on); });
  };
  $$(".pt3").forEach((bar) => bar.addEventListener("click", (e) => { const b = e.target.closest("button[data-t]"); if (b) turn(bar, b); }));
  /* some go from one picture to the next by themselves while they are on screen, until somebody picks one or stops them */
  $$("[data-auto]").forEach((box) => {
    const bar = $(".pt3", box), all = $$("button[data-t]", bar), hold = $(".mvb", box);
    let seen = false, held = matchMedia("(prefers-reduced-motion: reduce)").matches, busy = false;
    const say = () => { hold.classList.toggle("go", held); hold.setAttribute("aria-label", held ? "Change the pictures by themselves" : "Stop changing the pictures"); };
    const next = async () => {
      if (!seen || held || busy || document.hidden) return;
      const b = all[(all.findIndex((x) => x.getAttribute("aria-pressed") === "true") + 1) % all.length];
      busy = true;
      await Promise.all($$(".pane img", box).filter((i) => i.closest(".pane").dataset.p === b.dataset.t).map((i) => { i.loading = "eager"; return i.decode().catch(() => {}); }));
      busy = false;
      if (seen && !held) turn(bar, b);
    };
    hold.hidden = false; say();
    hold.addEventListener("click", () => { held = !held; say(); next(); });
    bar.addEventListener("click", (e) => { if (e.target.closest("[data-t]")) { held = true; say(); } });
    new IntersectionObserver(([x]) => { seen = x.isIntersecting; }, { threshold: .4 }).observe($(".dsh", box));
    setInterval(next, +box.dataset.auto);
  });

  /* ---------- news ---------- */
  if (site.trailerOff) site.news = site.news.filter((x) => x[3] !== "videos.html#trailer");
  const TOPIC = { pack: ["Texture packs", "s_packs", "#7A55D8"], patch: ["Dragon Quest XI patch", "k_patch", "#D8438A"], app: ["Luma Core", "s_home", "#0AA67F"] };
  const kindOf = (link) => /^dqxi\./.test(link) ? "patch" : /^(project|packs|shop\.html#packs)/.test(link) ? "pack" : "app";
  const iconOf = (kind, title, link) => { const about = kind === "pack" && projects.find((p) => link.endsWith("id=" + p.id)); return about ? [about.images.icon, "gi"] : [kind === "patch" ? "img/games/icon-dqxi-stk.webp" : `img/ui/${/^(guide|install)\./.test(link) && !/Azahar/.test(title) ? "s_guide" : TOPIC[kind][1]}.webp`, ""]; };
  function newsLine([date, title, text, link]) {
    const kind = kindOf(link), [name, , color] = TOPIC[kind], [pic, cls] = iconOf(kind, title, link);
    return `<a class="nl" href="${link}" data-kind="${kind}" style="--c:${color}"><span class="ni"><img class="${cls}" src="${pic}" alt="" width="56" height="56" loading="lazy"></span><small><i>${name}</i>${esc(date.split(",")[0])}</small><b>${esc(title)}</b><p>${esc(text)}</p></a>`;
  }
  function newsCard([date, title, text, link, pic, c]) {
    const kind = kindOf(link), [name, , color] = TOPIC[kind], img = (p, k) => `<img class="${k}" src="${p}" alt="" loading="lazy">`;
    const top = Array.isArray(pic) ? img(pic[0], "xt") + img(pic[1], "xb") : img(pic, c ? "sg" : "wh");
    return `<a class="card nc" href="${link}" data-kind="${kind}" style="--c:${color}"><span class="xf" style="--c:${c || color}">${top}</span><span class="nt"><small><i>${name}</i>${esc(date.split(",")[0])}</small><b>${esc(title)}</b><p>${esc(text)}</p></span></a>`;
  }
  $$("[data-news]").forEach((el) => {
    const n = +el.dataset.news;
    if (n) { el.innerHTML = site.news.filter((x) => x[4]).slice(0, n).map(newsCard).join(""); return; }
    /* the News page: month by month, big news with a picture, small updates as lines below */
    const LONG = { Oct: "October", Nov: "November", Dec: "December", Jan: "January", Feb: "February", Mar: "March", Apr: "April", May: "May", Jun: "June", Jul: "July", Aug: "August", Sep: "September" }, months = new Map();
    site.news.forEach((x) => { const m = `${LONG[x[0].slice(0, 3)]} ${x[0].slice(-4)}`; months.set(m, [...(months.get(m) || []), x]); });
    el.innerHTML = [...months].map(([m, l]) => `<section class="nm"><h2>${m}</h2><div class="ng">${l.filter((x) => x[4]).map(newsCard).join("")}</div><div class="card nls"><h3>Small updates</h3>${l.filter((x) => !x[4]).map(newsLine).join("")}</div></section>`).join("");
    const bar = document.createElement("div"), kinds = ["", ...Object.keys(TOPIC)];
    bar.className = "filters"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", "Show");
    bar.innerHTML = kinds.map((k) => `<button type="button" aria-pressed="${!k}" data-k="${k}">${k ? TOPIC[k][0] : "All"} <i>${site.news.filter((x) => !k || kindOf(x[3]) === k).length}</i></button>`).join("");
    el.before(bar);
    const pick = (k) => {
      $$("button", bar).forEach((x) => x.setAttribute("aria-pressed", x.dataset.k === k));
      $$("a", el).forEach((a) => { a.hidden = !!k && a.dataset.kind !== k; });
      $$(".ng,.nls,.nm", el).forEach((x) => { x.hidden = !$("a:not([hidden])", x); });
      const first = $(".nc:not([hidden])", el); $$(".nc", el).forEach((a) => a.classList.toggle("top", a === first));
      /* the last row is always full: two cards share it, one takes all of it */
      $$(".ng", el).forEach((g) => { const l = $$(".nc:not([hidden]):not(.top)", g), r = l.length % 3; l.forEach((a, i) => { a.classList.toggle("w2", r === 2 && i > l.length - 3); a.classList.toggle("w1", r === 1 && i === l.length - 1); }); });
    };
    bar.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) pick(b.dataset.k); });
    pick("");
  });

  /* ---------- videos ---------- */
  const PLAY = `<span class="playbtn" aria-hidden="true"></span>`;
  const WHERE = { screens: "gba.html#screens", switchmgr: "switch.html", start: "guide.html#first-time-setup" };
  /* until a film is there, its card shows the app itself: top screen, bottom screen */
  const SHOWS = { saves: ["img/ui/saves_t.webp"], dex: ["img/apps/dex_t.webp", "img/apps/dex_b.webp"], shop: ["img/ui/shop_t.webp", "img/ui/shop_b.webp"], themes: ["img/apps/themes_app_t.webp", "img/apps/themes_set_b.webp"], screens: ["img/real/ex_gs_t.webp", "img/real/ex_gs_b.webp"], connect: ["img/ui/connect_friends_t.webp", "img/ui/connect_friends_b.webp"], mii: ["img/apps/amiibo_card.webp", "img/apps/amiibo_fav.webp"], log: ["img/apps/log_day_t.webp", "img/apps/log_day_b.webp"], switchmgr: ["img/real/ex_smo_t.webp", "img/real/ex_smo_b.webp"], start: ["img/apps/home_reimagined_t.webp", "img/apps/home_reimagined_b.webp"] };
  function videoCard([sec, img, name, line, a, z, file, poster]) {
    const two = SHOWS[sec] || [], pic = two.map((p, i) => `<img class="${i ? "xb" : "xt"}" src="${p}" alt="" loading="lazy">`).join("");
    const th = `<span class="xf" style="--c:${z}">${file ? `<img class="wh" src="${poster}" alt="" loading="lazy">${PLAY}` : pic}</span>`;
    const words = `<span class="nt"><h3><img src="img/ui/${img}.webp" alt="" width="42" height="42" loading="lazy">${esc(name)}</h3><p>${esc(line)}</p></span>`;
    return file ? `<button class="card nc vd" type="button" data-video="${file}" data-poster="${poster}" data-title="${esc(name)}">${th}${words}</button>` : `<a class="card nc vd" href="${WHERE[sec] || sec + ".html"}">${th}${words}</a>`;
  }
  $$("[data-videos]").forEach((el) => { const n = +el.dataset.videos, ready = site.videos.filter((v) => v[6]); el.hidden = !!n && !ready.length; el.innerHTML = (n ? ready.slice(0, n) : site.videos).map(videoCard).join(""); });
  /* The trailer: one large button first; the usual controls come when it plays, and the still comes back at the end. */
  $$("[data-trailer]").forEach((el) => {
    const v = $("video", el), b = $(".tplay", el);
    if (!v || !b) return;
    v.controls = false; b.hidden = false;
    b.onclick = () => { b.hidden = true; v.controls = true; v.focus(); v.play().catch(() => {}); };
    v.onclick = () => { if (!b.hidden) b.click(); };
    v.onended = () => { if (document.fullscreenElement) document.exitFullscreen(); v.controls = false; v.load(); b.hidden = false; };
  });
  /* On the features page each app gets its film as soon as there is one. */
  $$(".vsoon[data-v]").forEach((el) => {
    const v = site.videos.find((x) => x[0] === el.dataset.v);
    if (v && v[6]) el.outerHTML = `<button class="vsoon" type="button" data-video="${v[6]}" data-poster="${v[7]}" data-title="${esc(v[2])}">Watch the video</button>`;
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-video]");
    if (b) show(`<video controls autoplay playsinline poster="${b.dataset.poster}"><source src="${b.dataset.video}" type="video/mp4"></video>`, b.dataset.title);
  });

  /* A picture, a slider or a film, large. Escape closes it. */
  function show(html, label) {
    const d = document.createElement("dialog");
    d.className = "big-view";
    d.setAttribute("aria-label", label || "Picture");
    d.innerHTML = html + `<button class="close" type="button" aria-label="Close">×</button>`;
    document.body.appendChild(d);
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest(".close")) d.close(); });
    d.addEventListener("close", () => d.remove());
    d.showModal();
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-big], .guide figure a");
    if (!a) return;
    e.preventDefault();
    const i = $("img", a);
    show(`<img src="${a.getAttribute("href")}" alt="${i ? esc(i.alt) : ""}">`, i && i.alt);
  });

  /* Short silent clips play while they are on screen; the button stops them, and nobody who asked for less motion or less data sees them start.
     A clip with data-once plays one time; of those, only one plays at a time. Its still lies over it before the start and after the end, and fades, so nothing jumps.
     Out of sight it waits, and goes on from there. */
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clips = $$("video[data-loop],video[data-once]"), near = new Set(), once = (v) => "once" in v.dataset, still = calm || !!(navigator.connection && navigator.connection.saveData);
  const next = () => { const mine = clips.filter(once); if (mine.some((v) => !v.paused)) return; const v = mine.find((x) => near.has(x) && x.dataset.held !== "1"); if (v) v.play().catch(() => {}); };
  if (clips.length) {
    const btn = (v) => v.parentElement.querySelector(".mvb") || v.closest(".mv").querySelector(".mvb");
    const label = (v) => { const b = btn(v); b.setAttribute("aria-label", v.paused ? "Play the clip" : "Pause the clip"); b.classList.toggle("go", v.paused); };
    const eye = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting: on }) => { if (on) near.add(v); else { near.delete(v); v.pause(); } if (once(v)) next(); else if (on && v.dataset.held !== "1") v.play().catch(() => {}); }), { threshold: .45 });
    clips.forEach((v) => {
      v.dataset.held = still ? "1" : "0";
      v.addEventListener("ended", () => { v.dataset.held = "1"; setTimeout(next, 1200); });
      if (once(v)) {
        const s = Object.assign(new Image(), { src: v.poster, alt: "", className: "rest" }); v.after(s);
        v.addEventListener("playing", () => s.classList.add("off")); v.addEventListener("ended", () => s.classList.remove("off"));
      }
      ["play", "pause"].forEach((e) => v.addEventListener(e, () => label(v)));
      btn(v).addEventListener("click", () => { v.dataset.held = v.paused ? "0" : "1"; if (v.paused) { if (once(v)) clips.forEach((o) => { if (o !== v && once(o)) o.pause(); }); v.play(); } else v.pause(); });
      label(v); eye.observe(v);
    });
  }

  /* ---------- the latest release on GitHub, asked once an hour at most ---------- */
  function latestRelease(repo) {
    const key = "luma-release:" + repo;
    try { const hit = JSON.parse(sessionStorage.getItem(key) || "null"); if (hit && Date.now() - hit.at < 3600000) return Promise.resolve(hit.r); } catch (e) {}
    return fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } })
      .then((res) => { if (!res.ok) throw new Error(res.status); return res.json(); })
      .then((d) => {
        const r = { tag: d.tag_name, url: d.html_url, date: d.published_at, assets: (d.assets || []).map((a) => ({ name: a.name, url: a.browser_download_url, size: a.size })) };
        try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), r })); } catch (e) {}
        return r;
      });
  }

  /* ---------- search: the button, / or Ctrl+K ---------- */
  const plain = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const F = (id, t, s, k) => ({ t, s, u: id + ".html", k, app: 1 });
  const short = (t) => t.replace(/[^\p{L}\d ]/gu, "").split(" ").map((w) => (/^(\d.*|[A-Z\d]{2,}|I)$/.test(w) ? w : w[0] || "")).join("");
  const index = [
    ...projects.map((p) => ({ t: p.title, s: p.category === "app" ? p.platform : "Texture pack, " + (p.category === "ds" ? "DS" : "3DS"), u: p.github ? "dqxi.html" : "project.html?id=" + p.id, i: p.images.icon, k: p.platform + " " + short(p.title) })),
    F("shop", "Luma Shop", "Packs, companions, mods and homebrew", "download store mods 120 fps"), F("saves", "Luma Saves", "Back up and restore", "save backup"),
    F("dex", "Luma Dex", "Pokémon boxes from your games", "pokemon bank park living"), F("themes", "Luma Themes", "Looks, colors and music", "theme glass prism soft reimagined dark themeplaza themezer"),
    { ...F("gba", "Second screens", "GB, GBC, GBA and Switch companions", "companion gba ds duo map"), u: "gba.html#screens" }, F("connect", "Luma Connect", "Friends and messages", "steam discord friends pass streetpass"),
    F("mii", "Mii Maker", "Make and share Miis", "mii qr"), F("log", "Activity Log", "Play time and calendar", "hours time backlog"),
    F("lumiibo", "Lumiibo", "Your amiibo in 3DS games", "amiibo"), F("achievements", "Achievements", "Luma Core’s own, goals for 3DS games and RetroAchievements", "trophies retroachievements points"), F("homebrew", "Homebrew", "Fan-made 3DS apps", "3dsx"), F("manuals", "Manuals", "Game booklets", "manual booklet"), F("gallery", "Luma Gallery", "Pictures and clips from your games", "screenshot photo video"), F("play", "Luma Play", "Play together on the same Wi-Fi", "multiplayer download play local wireless"), { t: "Game Boy, Color and Advance", s: "Page", u: "gba.html", k: "gb gbc gba mgba gba ds duo companion palette green super game boy fast forward run-ahead tilt rumble" }, { t: "Nintendo DS", s: "Page", u: "ds.html", k: "luma optimized melonds hd packs widescreen 16:9 filter lcd heartgold soulsilver platinum black white mario kart import" }, { t: "Nintendo 3DS", s: "Page", u: "3ds.html", k: "azahar rf rfandango citra core mods 120 60 fps free camera texture packs import performance vulkan" }, { t: "Switch games", s: "Emulate, or build it native", u: "switch.html", k: "switch peanuts native eden duo emulator emulate companion" },
    { t: "Texture packs", s: "Page", u: "shop.html#packs", k: "packs hd 4k" }, { t: "Videos", s: "Page", u: "videos.html", k: "trailer film" }, { t: "News", s: "Page", u: "news.html", k: "updates" },
    { t: "Install a pack by hand", s: "Page", u: "install.html", k: "manual install download azahar checksum" }, { t: "Credits and thanks", s: "Page", u: "credits.html", k: "credits license" }, { t: "Our story", s: "Page", u: "story.html", k: "roadmap history timeline about future plan goal" }, { t: "User guide", s: "Page", u: "guide.html", k: "help how" },
    ...site.others.map(([t, by, url]) => ({ t, s: "Texture pack by " + by, u: url || "shop.html#others", k: by + " " + short(t) })),
    ...site.guideTopics.map(([t, s, a]) => ({ t, s: "Guide: " + s, u: "guide.html#" + a, k: "guide" }))
  ];
  function search() {
    if ($("dialog.search")) return;
    const d = document.createElement("dialog");
    d.className = "search";
    d.setAttribute("aria-label", "Search the website");
    d.innerHTML = `<input type="search" placeholder="Search" aria-label="Search packs, apps and the guide" autocomplete="off"><div class="hits"></div>`;
    document.body.appendChild(d);
    const box = $("input", d), list = $(".hits", d);
    const find = () => {
      const words = plain(box.value).split(/\s+/).filter(Boolean);
      const score = (x) => words.reduce((n, w) => n + (plain(x.t).startsWith(w) ? 3 : plain(x.t).includes(w) ? 2 : 0), 0);
      const hits = words.length
        ? index.filter((x) => words.every((w) => plain(x.t + " " + x.s + " " + x.k).includes(w))).map((x, n) => [score(x), n, x]).sort((m, o) => o[0] - m[0] || m[1] - o[1]).map((m) => m[2]).slice(0, 12)
        : index.filter((x) => x.app).slice(0, 7);
      list.innerHTML = hits.map((h) => `<a href="${h.u}"><b>${esc(h.t)}</b><small>${esc(h.s)}</small></a>`).join("") || `<p class="none"><span class="lu-pic oops" aria-hidden="true"></span>Nothing found. Try another word.</p>`;
    };
    box.addEventListener("input", find);
    d.addEventListener("keydown", (e) => {
      const links = $$("a", list), at = links.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); (links[at + 1] || links[0] || box).focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); (at > 0 ? links[at - 1] : box).focus(); }
      else if (e.key === "Enter" && e.target === box && links[0]) { e.preventDefault(); links[0].click(); }
    });
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("a")) d.close(); });
    d.addEventListener("close", () => d.remove());
    find();
    d.showModal();
  }
  document.addEventListener("click", (e) => { if (e.target.closest("[data-search]")) search(); });
  document.addEventListener("keydown", (e) => {
    const typing = e.target.matches && e.target.matches("input:not([type=range]), textarea, select");
    if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); search(); }
  });

  window.LumaUI = { esc, slider, packCard, show, latestRelease, KIND, $, $$ };

  /* The squares behind the page heads and on the handheld move like the ones on Luma Core's Home. They start once the page stands,
     run only where they can be seen, and come to rest lined up two minutes after the last touch, as in the app. */
  addEventListener("load", () => setTimeout(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let last = Date.now(), rest = false;
    const all = [], set = (q) => q.classList.toggle("on", q.seen && !q.rests);
    const eye = new IntersectionObserver((l) => l.forEach((x) => { x.target.q.seen = x.isIntersecting; set(x.target.q); }));
    $$(".world").forEach((w) => {
      const q = document.createElement("i"), v = document.createElement("i");
      q.className = "sq"; q.innerHTML = "<i></i>"; v.className = "veil";
      w.prepend(q, v); w.classList.add("moves");
      if (q.animate) q.animate([{ opacity: 0 }, {}], 900);
    });
    $$(".sq").forEach((q) => {
      all.push(q); q.parentNode.q = q; eye.observe(q.parentNode);
      q.firstChild.addEventListener("animationiteration", () => { if (Date.now() - last > 12e4) { rest = q.rests = true; set(q); } });
    });
    const poke = () => { last = Date.now(); if (rest) { rest = false; all.forEach((q) => { q.rests = false; set(q); }); } };
    ["pointermove", "pointerdown", "scroll", "keydown"].forEach((e) => addEventListener(e, poke, { passive: true }));
  }, 400));

  /* Arriving with a #place jumps straight there, also after the page has filled in; only a tap on the page itself glides. */
  const place = () => { const el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el) el.scrollIntoView(); };
  addEventListener("load", () => { if (scrollY < 40 || !document.querySelector("#guide")) place(); });
  document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#"]'); if (a) document.documentElement.classList.add("glide"); });
})();
