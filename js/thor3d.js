/* An AYN Thor in 3D, drawn by us from its measurements: every part is built here from plates and discs, in millimeters.
   It takes the place of the flat drawing (js/home.js): the same two screens, still real buttons, are laid exactly onto the
   model's screens in every frame. Without WebGL2 the flat drawing stays. */
document.querySelectorAll("[data-dev]").forEach((d) => {
  const cv = document.createElement("canvas"), gl = cv.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true }), kit = gl && window.Luma3D && Luma3D(gl); if (!kit) return;
  const { mul, move, rotX, rotY, lens, ease, RAD, plate, disc, quad, bar, paint, word, well, dot, pill, shade, parts, rgb, add, solid, at } = kit;
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches, root = document.documentElement;

  /* ---- the four colors it comes in: shell, its edge parts, buttons, stick tops, X A B Y, their letters, front plate ---- */
  const COLORS = {
    black: { shell: "#33373C", part: "#292C31", key: "#3C4147", cap: "#4A4F55", x: "#3C4147", a: "#3C4147", b: "#3C4147", y: "#3C4147", plate: "#16181B", ring: "#8FE3F2", rim: "#24272B" },
    white: { shell: "#E4E5E6", part: "#D3D5D6", key: "#EDEEEE", cap: "#8E9092", x: "#EDEEEE", a: "#EDEEEE", b: "#EDEEEE", y: "#EDEEEE", plate: "#DCDEDF", ring: "#B9D9E0", rim: "#C9CBCC" },
    rainbow: { shell: "#CFCBC5", part: "#BDB9B2", key: "#3B3D41", cap: "#5A5C60", x: "#2F5FC4", a: "#CB2F33", b: "#E3A81E", y: "#2E9A4F", plate: "#C2BEB7", ring: "#8FE3F2", rim: "#B4B0A9" },
    purple: { shell: "#5A4790", part: "#1E1C25", key: "#2A2930", cap: "#45444D", x: "#2A2930", a: "#2A2930", b: "#2A2930", y: "#2A2930", plate: "#2C2540", ring: "#B9A2FF", rim: "#3C2F60" }
  };
  let look = {}; const dye = (n) => { look = Object.fromEntries(Object.entries(COLORS[n]).map(([k, v]) => [k, rgb(v)])); };
  const part = (node, p, role, gloss, top, bot) => { const n = parts.length; solid(node, p, "#808080", gloss, top, bot); for (let i = n; i < parts.length; i++) parts[i].role = role; };
  const roll = (node, x0, x1, r, f, role, gloss) => { add(node, bar(x0, x1, r, f), "#808080", gloss); parts[parts.length - 1].role = role; };
  const mark = (node, p, color, gloss, top) => solid(node, p, color, gloss, top);
  const X = (x) => x - 75, Y = (y) => 87.25 - y, INK = "#0A0B0E", W = 75, IN = 3.75, OUT = 87.25, LOW = -89.75;   /* X, Y: from the flat drawing's millimeters */

  /* ---- the lid; y goes away from the hinge ---- */
  const crease = (g, y, s) => { const q = g.createLinearGradient(0, y, 0, y + 5 * s); q.addColorStop(0, "rgba(0,0,0,.42)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(-W, Math.min(y, y + 5 * s), 2 * W, 5); };
  part("lid", plate(-W, IN, W, OUT, -7.6, 0, [2.4, 2.4, 7.5, 7.5], 1, 2.6), "shell", .9, paint(-W, IN, W, OUT, 12, (g) => { crease(g, IN, 1); shade(g, -72.4, 6.2, 72.4, 84.7, 5.2, .8, .5); }),
    null);
  /* Clear Purple is see-through: the parts inside show, softly */
  const inside = (y0, y1, draw) => paint(-W, y0, W, y1, 8, draw), lump = (g, x0, y0, x1, y1, r, c) => { g.fillStyle = c; pill(g, x0, y0, x1, y1, r); g.fill(); g.strokeStyle = "rgba(205,190,255,.16)"; g.lineWidth = .35; g.stroke(); };
  parts[parts.length - 1].clear = inside(IN, OUT, (g) => {
    lump(g, -70.5, 8, 70.5, 83, 4, "rgba(14,8,34,.34)"); lump(g, -62, 13, 62, 78, 2, "rgba(20,14,44,.34)"); lump(g, -58, 52, -30, 74, 1.5, "rgba(12,8,30,.36)"); lump(g, -26, 66, 40, 74, 1, "rgba(12,8,30,.3)");
    for (const x of [-66.5, 66.5]) for (const y of [13, 45, 78]) { dot(g, x, y, 1.7, "rgba(190,175,240,.22)"); dot(g, x, y, .8, "rgba(10,6,26,.6)"); }
    for (let i = 0; i < 5; i++) { g.fillStyle = "rgba(190,175,240,.12)"; g.fillRect(-20 + i * 2.2, 8, .7, 44); }
  });
  mark("lid", plate(-72.4, 6.25, 72.4, 84.65, 0, .28, 5.2, .18), INK, .7);
  add("lid", quad(-66.4, 8.1, 66.4, 82.8, .34, 0, 0, 1, 1), INK, 0, { screen: 0 });
  part("lid", plate(-57.6, -2.6, 57.6, 7, -5.4, -1, .8, 1.5, 1.5), "part", .8);

  /* ---- the base ---- */
  const LX = X(18.2), RX = X(131.8), S1 = Y(107.5), S2 = Y(137.4), PAD = Y(132.6), FACE = Y(111);
  const slit = (g, x0, x1, y) => { g.fillStyle = "rgba(255,255,255,.35)"; pill(g, x0, y - 1.15, x1, y + .5, .8); g.fill(); g.fillStyle = "#08090B"; pill(g, x0, y - .75, x1, y + .75, .75); g.fill(); };
  const baseFace = paint(-W, LOW, W, -2.75, 12, (g) => {
    crease(g, -2.75, -1); shade(g, -39.6, -79.55, 39.6, -10.15, 1.4, .9, .5);
    for (const [x, y] of [[LX, S1], [RX, S2]]) { dot(g, x + .15, y - .25, 9.9, "rgba(255,255,255,.22)"); dot(g, x, y, 9.7, "rgba(0,0,0,.34)"); well(g, x, y, 8.6, 1.4, .5); }
    dot(g, LX, PAD, 11, "rgba(0,0,0,.2)"); dot(g, RX, FACE, 12.2, "rgba(0,0,0,.2)"); well(g, LX, PAD, 10, 1.6, .3); well(g, RX, FACE, 11.2, 1.6, .3);
    for (const [x, y] of [[0, 7], [7, 0], [0, -7], [-7, 0]]) well(g, RX + x, FACE + y, 3.5, .9, .75);
    shade(g, LX - 9.5, PAD - 3.2, LX + 9.5, PAD + 3.2, 1.1, .8, .6); shade(g, LX - 3.2, PAD - 9.5, LX + 3.2, PAD + 9.5, 1.1, .8, .6);
    for (const [x, y] of [[31.2, 96.6], [118.8, 96.6], [29.6, 158.4], [120.4, 158.4]]) well(g, X(x), Y(y), 1.9, .6, .7);
    slit(g, X(10), X(21), Y(158.4)); slit(g, X(129), X(140), Y(158.4)); dot(g, X(29.4), Y(119.5), .45, "rgba(0,0,0,.7)");
  });
  const baseBack = paint(-W, LOW, W, -2.75, 8, (g) => {
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { g.fillStyle = "rgba(0,0,0,.55)"; pill(g, s * 30 - 14 + i * 3.3, -40, s * 30 - 12.4 + i * 3.3, -24, .8); g.fill(); }
    shade(g, -64, -84, 64, -80.6, 1.6, .5, .4); for (const x of [-68, 68]) for (const y of [-12, -82]) { dot(g, x, y, 1.6, "rgba(0,0,0,.4)"); dot(g, x, y, 1.1, "#5A5C60"); }
  });
  part("base", plate(-W, LOW, W, -2.75, -17, 0, [8.5, 8.5, 3, 3], 1.5, 3.6), "shell", .9, baseFace, baseBack);
  mark("base", plate(-39.6, -79.55, 39.6, -10.15, 0, .26, 1.4, .16), INK, .7);
  add("base", quad(-38.75, -78.6, 38.75, -11.1, .32, 0, 0, 1, 1), INK, 0, { screen: 1 });
  for (const [x, y] of [[LX, S1], [RX, S2]]) {   /* a stick: a ring of light, a neck, a cap with a dip */
    part("base", disc(x, y, 9.1, 0, .5, .4), "ring", 0); parts.slice(-3).forEach((p) => { p.glow = 1; }); part("base", disc(x, y, 7.6, 0, .62, .1), "rim", .5); mark("base", disc(x, y, 3.4, .5, 2.6, 0), "#16181B", .4);
    part("base", disc(x, y, 6.1, 2.2, 4.4, 1), "cap", .5, paint(x - 6.1, y - 6.1, x + 6.1, y + 6.1, 20, (g) => { const q = g.createRadialGradient(x, y - .8, .5, x, y, 5.2); q.addColorStop(0, "rgba(0,0,0,.34)"); q.addColorStop(.8, "rgba(0,0,0,.12)"); q.addColorStop(.93, "rgba(255,255,255,.2)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(x - 6.1, y - 6.1, 12.2, 12.2); }));
  }
  const tips = (x0, y0, x1, y1, list) => paint(x0, y0, x1, y1, 24, (g) => { g.fillStyle = "rgba(0,0,0,.5)"; for (const [x, y, a] of list) { g.save(); g.translate(x, y); g.rotate(a * RAD); g.beginPath(); g.moveTo(-1, -.55); g.lineTo(0, .65); g.lineTo(1, -.55); g.fill(); g.restore(); } dot(g, LX, PAD, 1.9, "rgba(0,0,0,.16)"); });
  part("base", plate(LX - 9.2, PAD - 3.15, LX + 9.2, PAD + 3.15, 0, 2, 1.1, .7), "key", .7, tips(LX - 9.2, PAD - 3.15, LX + 9.2, PAD + 3.15, [[LX - 6.85, PAD, 90], [LX + 6.85, PAD, -90]]));
  part("base", plate(LX - 3.15, PAD - 9.2, LX + 3.15, PAD + 9.2, 0, 2.02, 1.1, .7), "key", .7, tips(LX - 3.15, PAD - 9.2, LX + 3.15, PAD + 9.2, [[LX, PAD + 6.85, 0], [LX, PAD - 6.85, 180]]));
  for (const [s, x, y] of [["X", 0, 7], ["A", 7, 0], ["B", 0, -7], ["Y", -7, 0]]) {
    const cx = RX + x, cy = FACE + y, face = (c) => paint(cx - 3.5, cy - 3.5, cx + 3.5, cy + 3.5, 30, (g) => word(g, s, cx, cy, 3.6, c));
    part("base", disc(cx, cy, 3.5, 0, 2, .9), s.toLowerCase(), 1.1, face("rgba(255,255,255,.88)")); parts[parts.length - 2].alt = face("rgba(70,74,80,.9)");
  }
  for (const [x, y] of [[31.2, 96.6], [118.8, 96.6], [29.6, 158.4], [120.4, 158.4]]) part("base", disc(X(x), Y(y), 1.85, 0, .9, .45), "key", .8);
  /* the plate in the middle of the front, with two round buttons and the maker's name */
  part("base", plate(-21.5, -90.35, 21.5, -82.6, -7, .7, [.8, .8, 1.4, 1.4], .5), "plate", 1.1, paint(-21.5, -90.35, 21.5, -82.6, 16, (g) => { for (const x of [-15.8, 15.8]) well(g, x, -86.2, 1.8, .5, .7); g.fillStyle = "#0E0F12"; pill(g, -5.7, -88.1, 5.7, -84.2, .75); g.fill(); word(g, "AYN", 0, -86.15, 2.3, "#C3C7CB"); }));
  for (const x of [-15.8, 15.8]) part("base", disc(x, -86.2, 1.7, .7, 1.4, .4), "key", .8);
  /* the front edge: volume, power, USB-C, headphones, memory card, and a slot for a strap at each end */
  const front = paint(-66, -13, 66, -2.4, 14, (g) => {
    const pillb = (a, b) => { shade(g, a, -8.8, b, -5.8, 1.5, .4, .6); g.fillStyle = "rgba(128,132,138,.5)"; pill(g, a, -8.8, b, -5.8, 1.5); g.fill(); g.strokeStyle = "rgba(0,0,0,.4)"; g.lineWidth = .16; g.stroke(); };
    pillb(-52, -37.5); pillb(-34, -26.5); word(g, "–", -48.6, -7.3, 2.6, "rgba(0,0,0,.6)"); word(g, "+", -40.9, -7.3, 2.6, "rgba(0,0,0,.6)");
    shade(g, -4.6, -11.9, 4.6, -8.7, 1.6, .3, .6); g.fillStyle = "#07080A"; pill(g, -4.6, -11.9, 4.6, -8.7, 1.6); g.fill(); g.fillStyle = "#4A4D52"; pill(g, -3, -10.6, 3, -10, .3); g.fill();
    dot(g, 14.4, -10.1, 2.3, "rgba(0,0,0,.45)"); dot(g, 14.4, -10.1, 1.75, "#060709"); g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = .25; pill(g, 25.5, -9.6, 46, -5.4, 1.4); g.stroke(); word(g, "TF CARD", 35.7, -7.5, 1.6, "rgba(0,0,0,.5)");
    for (const x of [-61, 61]) { g.fillStyle = "#07080A"; pill(g, x - .8, -10.4, x + .8, -6, .8); g.fill(); }
  }), e = LOW - .05, f = (x, z, u, v) => [x, e, z, 0, -1, 0, u, v];
  add("base", [...f(-66, -13, 0, 1), ...f(66, -13, 1, 1), ...f(66, -2.4, 1, 0), ...f(-66, -13, 0, 1), ...f(66, -2.4, 1, 0), ...f(-66, -2.4, 0, 0)], "#808080", .9, { t: front, role: "shell" });
  /* the hinge, and the two wide shoulder buttons that stand out behind it on each side */
  roll("base", -58, 58, 4.1, .5, "part", 1); roll("base", -73.8, -58.7, 4.6, 1.2, "shell", 1); roll("base", 58.7, 73.8, 4.6, 1.2, "shell", 1);
  part("base", plate(-73, -6, 73, 1.6, -15, -4, 1.4, 1, 1.4), "shell", .8);
  for (const s of [-1, 1]) { const q = (a, b) => s < 0 ? [a, b] : [-b, -a], [a, b] = q(-74.2, -47), [c, d] = q(-73.4, -49.5); part("base", plate(a, -7, b, 7.4, -16.2, -9.4, [3, 3, 5.6, 5.6], 1.6, 3), "part", 1); part("base", plate(c, -7, d, 5.2, -9.2, -4.6, [2, 2, 4, 4], 1.4, .6), "part", 1); }
  for (const x of [-62, 62]) for (const y of [-14, -76]) mark("base", disc(x, y, 3, -17.6, -16.8, 0), "#1B1D20", .2);

  /* ---- the page's two screens: their corners on the model [left, top, width] ---- */
  const scr = [["t", -66.4, 82.8, 132.8], ["b", -38.75, -11.1, 77.5]].map(([n, x, y, w]) => ({ el: d.querySelector(".scr." + n), x, y, w, wide: 0 }));
  let box = null, seen = "";
  const size = () => {
    const a = d.getBoundingClientRect(), c = cv.getBoundingClientRect(); if (!c.width) return; box = [c.left - a.left, c.top - a.top, c.width, c.height];
    scr.forEach((s) => { s.wide = parseFloat(getComputedStyle(s.el).width); }); dirty = true; if (!on) draw();
  };
  /* page pixels -> millimeters on the glass -> the model's place -> the picture -> page pixels */
  function lay(M, P) {
    const [x, y, w, h] = box, V = new Float32Array([w / 2, 0, 0, 0, 0, -h / 2, 0, 0, 0, 0, 1, 0, x + w / 2, y + h / 2, 0, 1]); let face = 1;
    scr.forEach((s, i) => {
      const m = i ? M.base : M.lid, k = s.w / s.wide, q = mul(V, mul(P, mul(m, new Float32Array([k, 0, 0, 0, 0, -k, 0, 0, 0, 0, 1, 0, s.x, s.y, .34, 1])))), c = [0, 1, 2].map((r) => m[4 + r] * (i ? -44.85 : 45.45) + m[12 + r]);
      face = Math.min(face, -(m[8] * c[0] + m[9] * c[1] + m[10] * c[2]) / Math.hypot(...c)); const o = Array.from(q, (v) => v / q[15]); [2, 6, 8, 9, 11, 14].forEach((r) => { o[r] = 0; }); o[10] = 1; s.el.style.transform = `matrix3d(${o.join()})`;
    });
    const lit = (ease(.55, .85, open) * ease(.2, .42, face)).toFixed(3); if (lit !== seen) { seen = lit; scr.forEach(({ el }) => { el.style.opacity = lit; el.style.visibility = lit < .05 ? "hidden" : ""; }); }   /* they go dark when it's closed or seen from the side */
  }

  /* ---- moving it ---- */
  const FRONT = -13 * RAD; let open = still ? 1 : 0, yaw = FRONT, tilt = 0, hold = 0, drag = null, over = false, last = 0, on = false, clock = 0, dirty = true;
  function draw() {
    if (!box) return; const k = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * k), h = Math.round(cv.clientHeight * k); if (!w || !h) return; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const asp = w / h, e = ease(0, 1, open), t = 1 / Math.tan(13 * RAD); let far = 380, up = 0;
    const turned = mul(rotX(tilt), mul(rotY(yaw), mul(rotX(-(34 + 12 * (1 - e)) * RAD), move(0, 46 * (1 - e) + 4 * e, 4)))), fold = rotX((1 - e) * 180 * RAD + e * 27 * RAD), L = mul(turned, fold), ends = [];
    for (const x of [-W, W]) for (const [m, ys, zs] of [[turned, [LOW, 7], [-17, 3]], [L, [5, OUT], [-8, 1]]]) for (const y of ys) for (const z of zs) ends.push([0, 1, 2].map((i) => m[i] * x + m[4 + i] * y + m[8 + i] * z + m[12 + i]));
    for (let i = 0; i < 6; i++) { let hi = -9, lo = 9, wide = 0; for (const [x, y, z] of ends) { const v = t * (y + up) / (far - z); hi = Math.max(hi, v); lo = Math.min(lo, v); wide = Math.max(wide, Math.abs(x) * t / asp / (far - z)); } up -= (hi + lo) / 2 * far / t; far *= Math.max((hi - lo) / 1.9, wide / .95); }
    const base = mul(move(0, up, -far), turned), M = { base, lid: mul(base, fold) }, P = lens(26 * RAD, asp, 40, 1600); gl.uniformMatrix4fv(at.P, false, P);
    gl.uniform1i(at.T, 0);
    for (const p of parts) {
      const glass = p.screen != null, map = glass ? null : color === "white" && p.alt || color === "purple" && p.clear || p.t;
      gl.uniformMatrix4fv(at.M, false, M[p.node]); gl.uniform3fv(at.C, p.role ? look[p.role].map((v) => v * (p.glow ? 2.2 : 1)) : p.c); gl.uniform1f(at.G, p.g); gl.uniform1f(at.S, glass ? 1 : 0); gl.uniform1f(at.B, 0); gl.uniform1f(at.H, map ? 1 : 0);
      if (map) gl.bindTexture(gl.TEXTURE_2D, map); gl.bindVertexArray(p.a); gl.drawArrays(gl.TRIANGLES, 0, p.n);
    }
    lay(M, P);
  }
  function step(now) {
    if (!on) return; requestAnimationFrame(step);
    const real = (now - last) / 1000 || 0, dt = Math.min(.05, real); last = now; if (root.classList.contains("intro-on")) return;   /* the lid opens after the opening screen */
    const was = [open, yaw, tilt].join(); if (open < 1) open = Math.min(1, open + Math.min(.4, real) / 1.4);
    /* it sways a little, and holds still for a pointer or the keyboard, so a tile never moves away */
    if (!drag && !over && now > hold) { clock += still ? 0 : dt; const to = FRONT + 5 * RAD * Math.sin(clock * .5); yaw = to + Math.atan2(Math.sin(yaw - to), Math.cos(yaw - to)); const k = still ? 1 : 1 - Math.exp(-dt * 3); yaw += (to - yaw) * k; tilt -= tilt * k; }
    if (dirty || was !== [open, yaw, tilt].join()) { dirty = false; draw(); }
  }
  const wait = () => { hold = performance.now() + 5000; };
  cv.addEventListener("pointerdown", (e) => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", (e) => { if (!drag) return; yaw += (e.clientX - drag[0]) * .009; if (e.pointerType === "mouse") tilt = Math.max(-1.1, Math.min(1.1, tilt + (e.clientY - drag[1]) * .007)); drag = [e.clientX, e.clientY]; dirty = true; });
  ["pointerup", "pointercancel"].forEach((n) => { cv.addEventListener(n, () => { drag = null; wait(); }); d.addEventListener(n, wait); });
  d.addEventListener("pointerenter", (e) => { over = e.pointerType === "mouse"; }); d.addEventListener("pointerleave", () => { if (over) { over = false; hold = performance.now() + (Math.abs(yaw - FRONT) > .2 ? 1500 : 0); } });
  d.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) hold = Infinity; }); d.addEventListener("focusout", wait);

  /* ---- start ---- */
  const color = d.dataset.color || "rainbow"; dye(color); cv.setAttribute("aria-hidden", "true"); d.prepend(cv); d.classList.add("solid");
  const glass = document.createElement("div"); glass.className = "onmodel"; d.append(glass); scr.forEach(({ el }) => glass.append(el));   /* drawn once at twice the size, then only tilted: drawn anew in every frame, small signs and words would jump */
  /* the button signs (L1, R1, Y ...) as finished pictures in the theme's colors: as lines, some graphics cards break them up on a tilted screen */
  const signs = [...d.querySelectorAll("svg.key")].map((el) => ({ el, was: el.innerHTML, one: el.classList.contains("one"), w: el.viewBox.baseVal.width, ink: "" }));
  const bake = () => signs.forEach((s) => {
    const c = getComputedStyle(s.el), a = s.one ? c.fill : c.color, b = c.getPropertyValue("--onek").trim() || "#fff", ink = a + b; if (s.ink === ink) return; s.ink = ink;
    const i = new Image(), css = ".rim{fill:#fff;stroke:#fff;stroke-width:14;stroke-linejoin:round;filter:drop-shadow(0 2px 2px rgba(14,18,34,.3))}.let{fill:none;stroke:" + b + ";stroke-linecap:round;stroke-linejoin:round}";
    i.onload = () => { if (s.ink !== ink) return; const p = document.createElement("canvas"); p.width = s.w + 24; p.height = 124; p.getContext("2d").drawImage(i, 0, 0, p.width, 124); s.el.innerHTML = `<image x="-12" y="-12" width="${s.w + 24}" height="124" href="${p.toDataURL()}"/>`; };
    i.src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${s.w + 24}" height="124" viewBox="-12 -12 ${s.w + 24} 124" ${s.one ? "fill" : "color"}="${a}"><style>${css}</style>${s.was}</svg>`);
  });
  bake(); const inks = new MutationObserver(bake); inks.observe(d, { attributes: true, attributeFilter: ["style"] }); inks.observe(root, { attributes: true, attributeFilter: ["data-look", "data-theme"] });

  cv.addEventListener("webglcontextlost", () => { on = false; watch.disconnect(); resize.disconnect(); cv.remove(); d.classList.remove("solid"); scr.forEach(({ el }) => { el.removeAttribute("style"); d.append(el); }); glass.remove(); inks.disconnect(); signs.forEach((s) => { s.ink = "off"; s.el.innerHTML = s.was; }); });   /* back to the flat drawing */
  const resize = new ResizeObserver(size); resize.observe(d); resize.observe(cv);
  const watch = new IntersectionObserver((l) => { const go = l[l.length - 1].isIntersecting; if (go && !on) { on = true; last = performance.now(); requestAnimationFrame(step); } else if (!go) on = false; }, { threshold: .1 }); watch.observe(cv);
  if (document.fonts) document.fonts.ready.then(() => { dirty = true; });
  d.pose = (o, y, t) => { hold = Infinity; open = o; yaw = y; tilt = t || 0; draw(); };   /* for our own pictures of it */
});
