/* The Dragon Quest XI English Patch has a page of its own, dqxi.html (words: make/dqxi_body.html). Versions, downloads and films come from data.js. */
(function () {
  const { site, projects } = window.LUMA, UI = window.LumaUI;
  if (!UI) return;
  const { esc, $, $$ } = UI, p = projects.find((x) => x.id === "dqxi-english-patch"), hd = projects.find((x) => x.id === "dqxi-texture-pack");
  const rich = (t) => esc(t).replace(/`([^`]+)`/g, "<code>$1</code>");
  const inner = (s) => (s.p ? `<p>${rich(s.p)}</p>` : "") + (s.list ? `<ul>${s.list.map((i) => `<li>${rich(i)}</li>`).join("")}</ul>` : "");
  const GIST = { "v0.1.51": "Draconian Quest plates in English again", "v0.1.50": "Crash fix for the shops", "v0.1.49": "The last pictures with Japanese lettering, redrawn", "v0.1.48": "Crash fix for a real 3DS", "v0.1.47": "Better map labels, and old saves repaired", "v0.1.46": "A tidier Magic list and Stats screen", "v0.1.45": "More official names, after a tester’s full playthrough", "v0.1.44": "All three acts in English", "Built into Luma Core": "Patch and play in one app, once Luma Core is out", "Android patcher app": "Makes the English game right on your handheld, without a PC" };
  const fold = (h, side, s, open) => `<details class="dqw"${open ? " open" : ""}><summary><b>${esc(h)}</b>${GIST[h] ? `<small>${esc(GIST[h])}</small>` : ""}${side ? `<span>${esc(side)}</span>` : ""}</summary><div class="in">${inner(s)}</div></details>`;

  /* ---------- a scene, picked like a command in the game ---------- */
  const look = $("[data-scenes]"), picks = [...look.querySelectorAll("button")], [top, bottom] = look.querySelectorAll(".duo img"), said = look.querySelector("figcaption");
  const src = (n, k) => `img/games/dqxi-pg-${n}-${k}.webp`;
  look.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    picks.forEach((x) => x.setAttribute("aria-pressed", x === b));
    top.src = src(b.dataset.s, "t"); bottom.src = src(b.dataset.s, "b"); top.alt = b.dataset.t; said.textContent = b.dataset.t;
  });
  look.addEventListener("pointerenter", () => picks.forEach((b) => ["t", "b"].forEach((k) => (new Image().src = src(b.dataset.s, k)))), { once: true });

  /* ---------- films: our own plays here, YouTube loads only when pressed ---------- */
  const films = $("#videos");
  if (site.gameFilms && p.clips) films.innerHTML = `<h2>Watch the videos</h2>` + p.clips.map(([file, poster, t, line]) => `<figure class="frame clip"><video controls playsinline preload="none" poster="${poster}" width="1280" height="720"><source src="${file}" type="video/mp4"><a href="${file}">Download the video</a></video><figcaption>${esc(line)}</figcaption></figure>`).join("") +
    `<div class="yts">` + p.videos.map(([v, t]) => `<button class="yt" type="button" data-yt="${v}" aria-label="Play the video ${esc(t)} from YouTube"><img src="https://i.ytimg.com/vi/${v}/hqdefault.jpg" alt="" loading="lazy"><span class="playbtn" aria-hidden="true"></span><b>${esc(t)}</b></button>`).join("") + `</div>`;
  else { films.remove(); $('.cta a[href="#videos"]').remove(); }
  films.addEventListener("click", (e) => {
    const y = e.target.closest(".yt");
    if (!y) return;
    const f = document.createElement("iframe");
    f.className = "yt"; f.src = `https://www.youtube-nocookie.com/embed/${y.dataset.yt}?autoplay=1&rel=0`; f.title = y.querySelector("b").textContent;
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
    y.replaceWith(f);
  });

  /* ---------- the texture pack, the versions, and everything good to know ---------- */
  $("[data-hd]").innerHTML = UI.slider(hd.images.after, hd.images.before, hd.images.labels, hd.title, hd.images.aspect, hd.images.sizes);
  const isVersion = (s) => /^New in v/.test(s.h);
  $("[data-log]").innerHTML = p.sections.filter(isVersion).map((s, i) => { const [, v, day] = s.h.match(/^New in (v[\d.]+) \((.*)\)$/); return fold(v, day, s, !i); }).join("");
  $("[data-more]").innerHTML = p.sections.filter((s) => !isVersion(s) && !/^(Fan translation|What you need|Texture pack)$/.test(s.h)).map((s) => fold(s.h, "", s)).join("");
  const row = (href, name, line) => `<a class="rel" href="${href}"${/^https/.test(href) && !/\.zip$/.test(href) ? ' target="_blank" rel="noopener"' : ""}><b>${name}</b><small>${line}</small></a>`;
  const file = (f) => `${site.packHost}/${f}`;
  $("[data-rows]").innerHTML = `<h3>Optional: sharper pictures</h3>` + row(file(p.pack.file), "Texture pack", p.pack.size) + row(file(p.pack.addon.file), "Title screen add-on", p.pack.addon.size) + row("install.html#dqxi", "How to install them", "Our guide shows every step") +
    `<h3>Help</h3>` + row(p.links.source, "The project on GitHub", "All versions, and what changed") + (site.links.discord ? row(site.links.discord, "Discord", "Ask us there") : "") +
    `<details class="sum"><summary>Check that your download is complete (for experts)</summary><p>Texture pack</p><code>${p.pack.sha256}</code><p>Title screen add-on</p><code>${p.pack.addon.sha256}</code></details>`;
  if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }

  /* ---------- the page follows the latest release on GitHub ---------- */
  /* the numbers kept in data.js show at once; GitHub's take their place when it answers */
  const release = (r) => {
    if (!r.tag) return;
    $$("[data-ver]").forEach((el) => (el.textContent = r.tag));
    $("#main").href = r.url;
    const kinds = [[/android.*\.apk$/i, "Android app"], [/linux/i, "Linux, Steam Deck and macOS"], [/patch_v[\d.]+\.zip$/i, "Windows"]];
    $("#rel").innerHTML = kinds.map(([re, l]) => { const a = r.assets.find((x) => re.test(x.name)); return a ? `<a class="rel" href="${a.url}"><b>${l}</b><small>${(a.size / 1e6).toFixed(1)} MB</small></a>` : ""; }).join("") +
      (r.date ? `<p class="small">Released ${new Date(r.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>` : "");
  };
  const last = p.last, dl = $("[data-dl]");
  dl.textContent = last.downloads.toLocaleString("en-US");
  release(last);
  UI.latestRelease(p.github).then((r) => { if (r.date >= last.date) release(r); }).catch(() => {});
  const key = "luma-downloads:" + p.github;
  const count = () => {
    try { const hit = JSON.parse(sessionStorage.getItem(key) || "null"); if (hit && Date.now() - hit.at < 3600000) return Promise.resolve(hit.n); } catch (e) {}
    const get = (n, sum) => fetch(`https://api.github.com/repos/${p.github}/releases?per_page=100&page=${n}`, { headers: { Accept: "application/vnd.github+json" } })
      .then((res) => { if (!res.ok) throw new Error(res.status); return res.json(); })
      .then((l) => { l.forEach((r) => (r.assets || []).forEach((a) => (sum += a.download_count))); return l.length === 100 && n < 10 ? get(n + 1, sum) : sum; });
    return get(1, 0).then((n) => { try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), n })); } catch (e) {} return n; });
  };
  count().then((n) => { if (n > last.downloads) dl.textContent = n.toLocaleString("en-US"); }).catch(() => {});
})();
