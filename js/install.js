/* The downloads table of the install page, from data.js. */
(function () {
  const { site, projects } = window.LUMA, UI = window.LumaUI;
  if (!UI) return;
  const rows = [], seen = new Set();
  projects.forEach((p) => {
    if (!p.pack || seen.has(p.pack.file)) return; // the Dragon Quest XI pack sits on two pages
    seen.add(p.pack.file);
    rows.push([p.title, p.pack, p]);
    if (p.pack.addon) rows.push([p.title + ": title screen add-on", { system: p.pack.system, code: p.pack.code, open: p.pack.open, ...p.pack.addon }, p]);
  });
  const $ = (id) => document.getElementById(id);
  $("dlRows").innerHTML = rows.map(([name, k, p]) =>
    `<tr><td><a class="dl-name" href="project.html?id=${p.id}">${p.images.icon ? `<img src="${p.images.icon}" alt="" loading="lazy">` : `<i style="background:linear-gradient(160deg,${p.colors.join(",")})"></i>`}<span>${UI.esc(name)}</span></a></td><td>${k.system}</td><td><code>${k.code}</code></td><td>${k.size}</td>` +
    `<td>${site.downloadsOpen || k.open ? `<a href="${site.packHost}/${k.file}">Download</a>` : "Coming soon"}</td></tr>`).join("");
  const big = "They are large, so use Wi-Fi.";
  $("dlNote").textContent = site.downloadsOpen ? "Downloads come straight from Luma Core's own storage. " + big : site.downloadsNote + " The Dragon Quest XI pack is available now. It is large, so use Wi-Fi.";
  if (!site.downloadsOpen) $("openLine").textContent = "The Dragon Quest XI pack can be downloaded now. The other packs follow when Luma Core comes out for beta testing; until then, this page shows how it will work.";
  $("packDisclaimer").textContent = site.disclaimers.texture;
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
})();
/* On a phone the contents start folded, and fold again after a tap. */
(function () {
  const d = document.querySelector(".toc details");
  if (!d || !window.matchMedia("(max-width: 980px)").matches) return;
  d.open = false;
  d.querySelector("nav").addEventListener("click", () => (d.open = false));
})();
