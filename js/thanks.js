/* The credits page, from credits.js. The creators of texture packs come from data.js. */
(function () {
  const C = window.LUMA_CREDITS, UI = window.LumaUI, { site } = window.LUMA;
  if (!UI) return;
  const esc = UI.esc;
  const card = ([name, by, what, url, pics]) => {
    const inner = `${pics ? `<span class="cpi">${pics.split(" ").map((x) => `<img src="img/games/icon-${x}.webp" alt="" width="52" height="52" loading="lazy">`).join("")}</span>` : ""}<b>${esc(name)}</b>${by ? `<span>${esc(by)}</span>` : ""}${what ? `<small>${esc(what)}</small>` : ""}`;
    return url ? `<a class="card" href="${url}" target="_blank" rel="noopener">${inner}</a>` : `<div class="card">${inner}</div>`;
  };
  const makers = new Map();
  site.others.forEach(([t, by, url]) => { const m = makers.get(by) || { url, games: [] }; m.url = m.url || url; m.games.push(t); makers.set(by, m); });
  const groups = C.groups.map((g) => (g.title === "Texture packs" ? { ...g, items: [...makers].map(([by, m]) => [by, "", "Texture pack" + (m.games.length > 1 ? "s" : "") + " for " + (m.games.length > 1 ? m.games.slice(0, -1).join(", ") + " and " + m.games[m.games.length - 1] : m.games[0]), m.url]).concat(g.items) } : g));
  document.getElementById("credits").innerHTML =
    (C.people.length ? `<section class="cgroup"><h2>Our community</h2><div class="cgrid">${C.people.map(card).join("")}</div></section>` : "") +
    `<p class="lead" style="padding-top:56px">${esc(C.peopleNote)}</p>` +
    groups.map((g) => `<section class="cgroup"><h2><img src="img/${g.icon}.webp" alt="" width="60" height="60" loading="lazy">${esc(g.title)}</h2>${g.intro ? `<p class="lead">${esc(g.intro)}</p>` : ""}<div class="cgrid">${g.items.map(card).join("")}</div></section>`).join("") +
    `<section class="cgroup"><h2><img src="img/ui/k_settings.webp" alt="" width="60" height="60" loading="lazy">Libraries</h2><p class="lead">Smaller open-source libraries inside Luma Core.</p><p class="chips">${C.libraries.map((l) => `<span>${esc(l)}</span>`).join("")}</p></section>` +
    (!site.support.length ? "" : `<section class="card tip" id="support"><img src="img/ui/s_heart.webp" alt=""><div><h2>Support Luma Core</h2><p>Luma Core and its packs are free. If you'd like to help, you can leave a tip. A tip is a gift: it never buys a download, early access or a game.</p><p class="cta">${site.support.map(([n, u]) => `<a class="btn" href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`).join("")}</p></div></section>`) +
    `<p class="small" style="margin-top:44px;max-width:52em">${esc(C.license)}</p><p class="small" style="margin-top:12px;max-width:52em">${esc(C.made)}</p>`;
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
})();
