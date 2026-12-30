/* One pack or project: project.html?id=<id>. Everything comes from data.js. */
(function () {
  const { site, projects } = window.LUMA, UI = window.LumaUI;
  if (!UI) return;
  const { esc, $, $$ } = UI;
  const page = document.getElementById("page"), id = new URLSearchParams(location.search).get("id");

  /* Pages of the old website that are now part of the features page. */
  const MOVED = { "luma-core": "features.html", "luma-shop": "shop.html", "luma-saves": "saves.html", "luma-themes": "themes.html", "luma-dex": "dex.html", "luma-pass": "connect.html", "luma-friends": "connect.html", "dqxi-english-patch": "dqxi.html" };
  if (MOVED[id]) { location.replace(MOVED[id] + location.hash); return; }
  const p = projects.find((x) => x.id === id);
  if (!p) {
    document.title = "Not found · Luma Core";
    page.innerHTML = `<div class="world phead slim"><div class="wrap"><div><h1>Not here</h1><p class="lead">This page doesn't exist, or it has moved.</p><p class="cta"><a class="btn go" href="shop.html#packs">See all packs</a><a class="btn" href="index.html">Back to Home</a></p></div></div></div>`;
    return;
  }
  const isDs = p.category === "ds", isPack = p.category !== "app";
  document.title = p.title + (isPack ? " texture pack" : "") + " · Luma Core";
  const desc = $('meta[name="description"]');
  if (desc) desc.content = p.description;

  /* ---------- downloads ---------- */
  const url = (f) => `${site.packHost}/${f}`, open = site.downloadsOpen || (p.pack && p.pack.open);
  const sums = (list) => `<details class="sum"><summary>Check that your download is complete (for experts)</summary>${list.map(([n, s]) => `<p>${n}</p><code>${s}</code>`).join("")}</details>`;
  const row = (href, name, line, out) => `<a class="lnk" href="${href}"${out ? ` target="_blank" rel="noopener"` : ""}><span><b>${name}</b>${line ? `<small>${line}</small>` : ""}</span><i class="${/\.zip$/.test(href) ? "dl-to" : "go-to"}" aria-hidden="true"></i></a>`;
  const how = row(`install.html#${id.startsWith("dqxi") ? "dqxi" : isDs ? "ds" : "azahar-pc"}`, "Install it by hand", "Our guide shows every step");
  let get = "", rows = "", check = "";
  if (p.links.download) get += `<a class="btn go" id="main" href="${p.links.download}"><span>Download${p.status === "beta" ? " the beta" : ""}<small data-ver>${esc(p.version)}</small></span></a>`;
  if (p.pack && open) {
    const files = [["The pack", p.pack.sha256]];
    if (p.links.download) rows += row(url(p.pack.file), "Texture pack", p.pack.size);
    else get += `<a class="btn go" href="${url(p.pack.file)}"><span>Download<small>${p.pack.size}</small></span></a>`;
    if (p.pack.addon) { rows += row(url(p.pack.addon.file), "Title screen add-on", p.pack.addon.size); files.push(["The title screen add-on", p.pack.addon.sha256]); }
    rows += how; check = sums(files);
  } else if (p.pack) { get += `<div class="wait"><img src="img/ui/s_bell.webp" alt=""><p><b>Coming soon</b><small>${esc(site.downloadsNote)}</small></p></div>`; rows += how; check = sums([["The pack", p.pack.sha256]]); }
  if (p.links.source && p.links.source.startsWith("http")) rows += row(p.links.source, "The project on GitHub", "Releases and notes", true);
  else if (p.links.source) rows += row(p.links.source, "The English patch", "This pack needs it");
  if (p.links.discord) rows += `<a class="lnk" href="${p.links.discord}" target="_blank" rel="noopener"><span><b>Help on Discord</b><small>Ask us there</small></span><i class="dc" aria-hidden="true"></i></a>`;
  if (rows) get += `<div class="rows">${rows}</div>`;
  get += check;

  /* ---------- words ---------- */
  const rich = (t) => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>");
  const inner = (s) => (s.p ? `<p>${rich(s.p)}</p>` : "") + (s.list ? `<ul>${s.list.map((i) => `<li>${rich(i)}</li>`).join("")}</ul>` : "") + (s.chips ? `<p class="chips">${s.chips.map((c) => `<span>${esc(c)}</span>`).join("")}</p>` : "");
  const isVersion = (s) => /^(Version \d|New in v|Title add-on|Texture pack v)/.test(s.h);
  const versions = (p.sections || []).filter(isVersion);
  const rest = (p.sections || []).filter((s) => !isVersion(s)).concat(isPack ? (isDs ? site.dsSections : site.packSections).map((s) => open && s.open ? { h: s.h, p: s.open } : s) : []);
  const story = rest.map((s) => `<section><h2>${esc(s.h)}</h2>${inner(s)}</section>`).join("");
  const news = versions.length
    ? `<section><h2>What's new</h2><div class="card ver"><h3>${esc(versions[0].h)}</h3>${inner(versions[0])}</div>` +
      (versions.length > 1 ? `<details class="card ver old-ver"><summary>Older versions</summary>${versions.slice(1).map((s) => `<h3>${esc(s.h)}</h3>${inner(s)}`).join("")}</details>` : "") + `</section>`
    : "";
  const links = p.guide || (isDs ? site.dsGuide : isPack ? site.packGuide : []);
  const guide = links.length ? `<section><h2>In the guide</h2><p class="chips">${links.map(([l, a]) => `<a href="guide.html#${a}">${esc(l)}</a>`).join("")}</p></section>` : "";

  /* ---------- films: our own play here, YouTube loads only when pressed ---------- */
  let films = "";
  if (site.gameFilms && (p.clips || p.videos)) films = `<section id="videos"><h2>Watch</h2>` +
    (p.clips || []).map(([src, poster, t, line]) => `<figure class="clip"><video controls playsinline preload="none" poster="${poster}" width="1280" height="720"><source src="${src}" type="video/mp4"><a href="${src}">Download the video</a></video><figcaption><b>${esc(t)}</b> ${esc(line)}</figcaption></figure>`).join("") +
    `<div class="yts">` + (p.videos || []).map(([v, t]) => `<button class="yt" type="button" data-yt="${v}" aria-label="Play the video ${esc(t)} from YouTube"><img src="https://i.ytimg.com/vi/${v}/hqdefault.jpg" alt="" loading="lazy"><span class="playbtn" aria-hidden="true"></span><b>${esc(t)}</b></button>`).join("") + `</div></section>`;

  /* ---------- the wall of achievements ---------- */
  const TIER = { bronze: ["Bronze", 5], silver: ["Silver", 10], gold: ["Gold", 25], platinum: ["Platinum", 50] };
  let wall = "";
  if (p.wall) {
    const it = p.wall.items;
    wall = `<section class="wallsec" id="wall"><div class="wrap"><div class="head"><h2>${esc(p.wall.title)}</h2><p class="lead">${esc(p.wall.text)}</p></div>` +
      `<div class="filters flat" role="group" aria-label="Show"><button type="button" data-tier="" aria-pressed="true">All <i>${it.length}</i></button>` +
      Object.keys(TIER).map((k) => `<button type="button" data-tier="${k}" aria-pressed="false">${TIER[k][0]} <i>${it.filter((x) => x[3] === k).length}</i></button>`).join("") + `</div>` +
      `<ul class="wall">` + it.map(([f, n, t, tier, g]) => `<li class="card ${tier}" data-tier="${tier}"><img src="img/badges/${f}.webp" alt="" width="84" height="84" loading="lazy"><h3>${esc(n)}</h3><p>${esc(t)}</p><small>${TIER[tier][0]}, ${TIER[tier][1]} points</small></li>`).join("") + `</ul></div></section>`;
  }

  /* ---------- the page ---------- */
  const im = p.images, big = im.after;
  const [w, h] = (im.aspect || "16 / 9").split("/").map(Number);
  const pic = im.before
    ? UI.slider(im.after, im.before, im.labels, p.title, `${w} / ${h}`, im.sizes) + (im.sizes || im.labels ? `<p class="small vs">${im.sizes ? `${im.labels[0]}: ${im.sizes[0]}. ${im.labels[1]}: ${im.sizes[1]}.` : "This one compares the two screen shapes."}</p>` : "") + `<button class="btn enl" type="button" id="enl">Expand</button>`
    : big ? `<div class="glass"><img src="${big}" alt="${esc(p.title)}" width="${w}" height="${h}"></div>` : `<img class="stick" src="img/ui/s_packs_big.webp" alt="">`;
  const kind = p.wall ? "" : isPack ? UI.KIND.pack : UI.KIND.app;
  const world = p.wall ? "gold" : isPack ? "packs-w" : "rose";
  const shots = (im.gallery || []).length ? `<section class="shotsec"><div class="wrap"><h2>Pictures</h2><div class="shots">${im.gallery.map((s) => `<a href="${s}" data-big><img src="${s}" alt="${esc(p.title)}, picture from the game" loading="lazy"></a>`).join("")}</div></div></section>` : "";
  const own = window.LUMA_GAMES && LUMA_GAMES.has(id);   // this game has a page in its own style
  const others = isPack ? projects.filter((q) => q.category === p.category && q !== p) : [];
  const from = projects.filter((q) => q.category === p.category).indexOf(p);
  const more = others.length ? `<section class="moresec"><div class="wrap"><div class="split"><h2>More packs</h2><a class="btn" href="shop.html#packs">See all packs</a></div><div class="grid">${[0, 1, 2, 3].map((n) => others[(from + n) % others.length]).filter((q, n, a) => a.indexOf(q) === n).map(UI.packCard).join("")}</div></div></section>` : "";

  const aside = get || isPack ? `<aside class="${own ? "gw" : "card"} pside" id="get" aria-label="Download"><div class="phd">${p.images.icon ? `<img src="${p.images.icon}" alt="" width="64" height="64">` : ""}<h2>${isPack ? "The pack" : "Get it"}</h2></div>` + (isPack ? `<dl class="dl"><dt>Version</dt><dd>${esc(p.version.replace("v", ""))}</dd><dt>System</dt><dd>${isDs ? "DS" : "3DS"}</dd><dt>Size</dt><dd>${p.pack.size}</dd></dl>` : "") + get +
      `<div class="fine"><p class="small">${isDs ? "Works in Luma Core." : isPack ? "Works in Luma Core, and in Azahar, a 3DS emulator for PC and Android. It does nothing on a real 3DS." : esc(p.note)}</p>` + (site.disclaimers[p.category] ? `<p class="small">${esc(site.disclaimers[p.category])}</p>` : "") + `</div></aside>` : "";
  page.innerHTML = own ? LUMA_GAMES.build(p, { aside, versions, rest, inner, more }) :
    `<div class="world ${world} pj"><div class="wrap${w / h > 1.05 || !big ? "" : " tall"}"><div class="pt"><a class="back" href="${isPack ? "shop.html#packs" : "features.html"}">‹ ${isPack ? "All packs" : "All features"}</a>` +
    `${kind}<h1>${esc(p.title)}</h1><p class="lead">${esc(p.tagline.join(" "))}</p>` +
    (p.stats ? `<dl class="nums">${p.stats.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : "") +
    `${get || isPack ? `<p class="jump"><a class="btn go" href="#get">${p.links.download || (isPack && (site.downloadsOpen || p.pack.open)) ? "Download" : "How to get it"}</a></p>` : ""}</div><div class="pp">${pic}</div></div></div>` +
    `<div class="wrap pbody${p.wall ? " wallp" : ""}"><div class="ptext">` +
    (p.notice ? `<p class="card note"><b>This is a beta.</b> ${esc(p.notice.replace(/^This is a beta\. /, ""))}</p>` : "") +
    `<p class="lead first">${esc(p.description)}</p><ul class="ticks">${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` + films + news + story + guide + `</div>` +
    aside +
    `</div>` + wall + shots + more + `<div class="endgap"></div>`;

  /* Enlarge the comparison, play YouTube, pick a tier. */
  page.addEventListener("click", (e) => {
    if (e.target.closest("#enl")) return UI.show(`<div class="fit" style="--r:${w / h}">${UI.slider(im.after, im.before, im.labels, p.title, `${w} / ${h}`, im.sizes)}</div>`, p.title);
    const y = e.target.closest(".yt");
    if (y) {
      const f = document.createElement("iframe");
      f.className = "yt"; f.src = `https://www.youtube-nocookie.com/embed/${y.dataset.yt}?autoplay=1&rel=0`; f.title = $("b", y).textContent;
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
      return y.replaceWith(f);
    }
    const t = e.target.closest("[data-tier]");
    if (t && t.tagName === "BUTTON") {
      $$(".filters button", page).forEach((b) => b.setAttribute("aria-pressed", b === t));
      $$(".wall li", page).forEach((c) => (c.hidden = !!t.dataset.tier && c.dataset.tier !== t.dataset.tier));
    }
  });
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
})();
