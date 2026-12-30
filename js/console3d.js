/* A New Nintendo 3DS XL in 3D for the Dragon Quest XI page, drawn by us: every part is built here from plates and discs, in millimeters.
   Both screens play one clip (top half: top screen, bottom half: bottom screen), so they always stay together.
   Without WebGL2 the page keeps its still picture. */
(function () {
  const box = document.querySelector("[data-console]"); if (!box) return;
  const cv = box.querySelector("canvas"), gl = cv.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true }); if (!gl) return;
  const still = matchMedia("(prefers-reduced-motion:reduce)").matches, video = document.createElement("video");
  Object.assign(video, { muted: true, loop: true, playsInline: true, preload: "auto" });
  /* the whole clip at once, so that the scene buttons can jump on any server; only when the 3DS comes into view */
  let ready = null; const load = () => ready || (ready = fetch(box.dataset.console).then((r) => { if (!r.ok) throw 0; return r.blob(); }).then((b) => { video.src = URL.createObjectURL(b); }).catch(() => { video.src = box.dataset.console; }));

  const kit = window.Luma3D && Luma3D(gl); if (!kit) return;
  const { mul, move, rotX, rotY, lens, ease, RAD, plate, disc, quad, bar, paint, edge, word, press, well, dot, pill, shade, lines, parts, add, solid, at } = kit;

  const SHELL = "#C6C4D0", DARK = "#8E8C9B", INK = "#14131A", GRAY = "#6F6D7B", DEEP = "#46389A", LILAC = "#A79FE2";
  const W = 80, IN = 5.6, OUT = 87;

  const groove = (g, x0, y0, x1, y1) => { g.fillStyle = "rgba(255,255,255,.5)"; g.fillRect(x0 + .16, y0 - .16, x1 - x0, y1 - y0); g.fillStyle = "#6A6876"; g.fillRect(x0, y0, x1 - x0, y1 - y0); };
  const slant = (g, s, x, y, h, col) => { g.save(); g.translate(x, y); g.scale(h / 100, h / 100); g.font = "italic 700 100px Roboto,Arial,sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(s, 0, 4); g.restore(); };   /* on the outside of the lid: read with the lid closed */

  /* ---- the lid; y goes away from the hinge ---- */
  const LOW = 19.4, HIGH = 35.2, KNOB = 5.5, EDGE = -5;   /* the two sliders: from, to, how tall the knob is, how deep they sit */
  const lidFace = paint(-W, IN, W, OUT, 12, (g) => {
    const q = g.createLinearGradient(0, IN, 0, IN + 5); q.addColorStop(0, "rgba(26,22,44,.45)"); q.addColorStop(1, "rgba(26,22,44,0)"); g.fillStyle = q; g.fillRect(-W, IN, 2 * W, 5);
    shade(g, -57, 5.8, 57, 76.8, 3, 1.2, .35); g.fillStyle = "#96949F"; pill(g, -57, 5.8, 57, 76.8, 3); g.fill();
    for (const s of [-1, 1]) {
      [[0, 0], [4.35, 0], [-4.35, 0], [0, 4.35], [0, -4.35]].forEach(([x, y]) => { dot(g, s * 68.4 + x + .12, 47.9 + y - .16, .98, "rgba(255,255,255,.7)"); dot(g, s * 68.4 + x, 47.9 + y, .92, "#1D1A28"); });
      /* the print beside a slider: a thin wedge that gets wider toward the top, a dot, OFF */
      for (const [d, c] of [[.14, "rgba(255,255,255,.75)"], [0, "rgba(62,58,82,.75)"]]) { g.strokeStyle = c; g.lineWidth = .22; g.lineJoin = "round"; g.beginPath(); g.moveTo(s * 75.4 + d, 23.7 - d); g.lineTo(s * 75.4 + d, 32.8 - d); g.lineTo(s * 72.9 + d, 32.8 - d); g.closePath(); g.stroke(); dot(g, s * 75.3 + d, 21.9 - d, .34, c); }
      for (const y of [76.4, 9.9]) { g.lineWidth = .2; g.strokeStyle = "rgba(255,255,255,.55)"; pill(g, s * 68.1 - 1.5, y - 1.7, s * 68.1 + 1.7, y + 1.5, .5); g.stroke(); g.strokeStyle = "rgba(62,58,82,.3)"; pill(g, s * 68.1 - 1.6, y - 1.6, s * 68.1 + 1.6, y + 1.6, .5); g.stroke(); }
    }
    press(g, "VOL.", -68.6, 27.2, 2.9); press(g, "3D", 69.4, 27.2, 3.1); press(g, "OFF", -73.2, 19, 2.3); press(g, "OFF", 73.2, 19, 2.3);
    for (const x of [-38.2, 38.2]) well(g, x, 82, 1.9, .9, .4);
  });
  const lidBack = paint(-W, IN, W, OUT, 8, (g) => {
    groove(g, -65.8, 23, 65.8, 23.9); for (const x of [-56.5, 56.5]) { groove(g, x - .5, 7.3, x + .5, 21.2); groove(g, x - .5, 23.9, x + .5, 77.5); } for (const x of [-15, 15]) groove(g, x - .5, 23.9, x + .5, 77.5); groove(g, -15, 71, 15, 71.9);
    g.fillStyle = "#8A8993"; g.fillRect(-14.3, 30.4, 28.6, 40.6); g.fillStyle = "#6A6876"; g.fillRect(-14.3, 29.6, 28.6, 1.9); slant(g, "EJECT", 0, 66, 4.4, "#D9D8E4");
    shade(g, -59.7, 30.7, -11.6, 49.4, 1, 1, .5); shade(g, 11.6, 30.7, 59.7, 49.4, 1, 1, .5); for (const x of [-17.6, 17.6]) well(g, x, 81.3, 2.2, .8, .5);
  });
  const floor = paint(-W, IN, W, OUT, 12, (g) => { for (const s of [-1, 1]) { g.fillStyle = "#3E3B49"; pill(g, s * 78.35 - .75, LOW - 1, s * 78.35 + .75, HIGH + 1, .2); g.fill(); } });
  solid("lid", plate(-W, IN, W, OUT, -8, EDGE, [1.7, 1.7, 16, 16], 0, 1.7), SHELL, .8, floor, lidBack);
  solid("lid", plate(-W, IN, W, OUT, EDGE, 0, [1.7, 1.7, 16, 16], 1.6, 0, [LOW, HIGH, 2.3]), SHELL, .8, lidFace);
  for (const [node, s, c] of [["vol", -1, "#B4B2C0"], ["deep", 1, "#5A48BE"]]) {   /* the knobs: they stick out past the side, with a ridge to push */
    const at = (a, b) => s > 0 ? [a, b] : [-b, -a], [a, b] = at(77.9, 80.7), [d, e] = at(80, 81.5);
    solid(node, plate(a, -KNOB / 2, b, KNOB / 2, EDGE, -.9, .5, .45), c, .9); solid(node, plate(d, -.55, e, .55, EDGE + .3, -1.3, .45, .4), c, .9);
  }
  solid("lid", plate(-64, 1, 64, 8, -7.6, -1, .5, 1.6, 1.6), "#B9B7C4", .5);   /* where the lid holds on to the hinge */
  solid("lid", plate(-54.3, 8.2, 54.3, 74.2, 0, .3, 1, .2), INK, 1.5);
  add("lid", quad(-53.2, 9.3, 53.2, 73.1, .37, .001, .0012, .999, .4988), INK, 0, { screen: 1 });
  solid("lid", disc(0, 81.9, 2.8, 0, .45, .35), INK, 1.8); solid("lid", disc(0, 81.9, 1.5, .45, .55, .1), "#3A3A46", 2); solid("lid", disc(0, 81.9, .75, .55, .62, .05), "#15151C", 2); solid("lid", disc(5.5, 81.9, 1.35, 0, .25, .2), "#1C1A24", 1.8);
  for (const s of [-1, 1]) solid("lid", disc(s * 38.2, 82, 1.9, 0, 1.1, .8), "#D3D1DC", .6);
  for (const [s, x0, x1] of [["POWER", -59.7, -11.6], ["RESET", 11.6, 59.7]]) solid("lid", plate(x0, 30.7, x1, 49.4, -9.3, -7, 1, 0, .6), DEEP, .8, null, paint(x0, 30.7, x1, 49.4, 14, (g) => {
    const x = (x0 + x1) / 2, q = g.createLinearGradient(0, 33.4, 0, 46.4); q.addColorStop(0, "rgba(10,4,48,.62)"); q.addColorStop(.42, "rgba(10,4,48,.3)"); q.addColorStop(.5, "rgba(150,136,235,.2)"); q.addColorStop(1, "rgba(150,136,235,.06)"); g.fillStyle = q; pill(g, x - 20.4, 33.8, x + 20.4, 46.2, 6); g.fill(); g.strokeStyle = "rgba(10,4,48,.5)"; g.lineWidth = .3; g.stroke(); slant(g, s, x, 40.2, 4.4, "#C3BCF0");
  }));
  for (const s of [-1, 1]) { solid("lid", disc(s * 17.6, 81.3, 2.2, -8.4, -7, 0), INK, 1.6); solid("lid", disc(s * 17.6, 81.3, 1, -8.5, -7, 0), "#4A4956", 2); }

  /* ---- the base ---- */
  const PAD = -63.4, BX = 63.4;
  const baseFace = paint(-W, -OUT, W, -IN, 12, (g) => {
    const q = g.createLinearGradient(0, -IN, 0, -IN - 5); q.addColorStop(0, "rgba(26,22,44,.45)"); q.addColorStop(1, "rgba(26,22,44,0)"); g.fillStyle = q; g.fillRect(-W, -IN - 5, 2 * W, 5);
    shade(g, -47.7, -85.4, 47.7, -5.6, 4, 1.1, .4);
    dot(g, PAD + .2, -23.1, 11.2, "rgba(255,255,255,.7)"); dot(g, PAD, -22.9, 11.1, "#A9A7B4"); well(g, PAD, -22.9, 7, 2.6, .7); shade(g, PAD - 9.6, -51.5, PAD + 9.6, -44.9, 1, 1, .5); shade(g, PAD - 3.3, -57.8, PAD + 3.3, -38.6, 1, 1, .5);
    for (const [x, y] of [[BX, -23], [BX, -39.4], [54.6, -31.2], [72.2, -31.2]]) well(g, x, y, 4.2, 1.2, .7);
    well(g, 54.6, -13.8, 3.4, 1, .7); well(g, 54.6, -57.5, 2.5, .9, .7); well(g, 54.6, -67.6, 2.5, .9, .7);
    press(g, "START", 63.4, -57.5, 2.7); press(g, "SELECT", 64.2, -67.6, 2.7);
  });
  const baseBack = paint(-W, -OUT, W, -IN, 8, (g) => {
    groove(g, -67, -43.8, 67, -42.9); for (const x of [-57.4, 57.4]) groove(g, x - .5, -41.3, x + .5, -IN); groove(g, -57.4, -24.7, 57.4, -23.8);
    for (const x of [-35, 35]) { shade(g, x - 1.2, -21.4, x + 1.2, -7, 1.2, .5, .5); g.fillStyle = "#D6D4DF"; pill(g, x - 1.2, -21.4, x + 1.2, -7, 1.2); g.fill(); }
    for (const x of [-56.2, 56.2]) { dot(g, x, -7.6, 2, "#8A8893"); dot(g, x, -7.6, 1.5, "#B9B7C2"); g.fillStyle = "#55535F"; g.fillRect(x - 1, -7.8, 2, .4); g.fillRect(x - .2, -8.6, .4, 2); }
  });
  solid("base", plate(-W, -OUT, W, -IN, -12.5, 0, [16, 16, 4, 4], 1.6, 4), SHELL, .8, baseFace, baseBack);
  const panel = paint(-47.7, -85.4, 47.7, -5.4, 12, (g) => { shade(g, -5.3, -84.2, 5.3, -78.8, 2.6, .5, .5); press(g, "MIC", 38, -82.6, 1.9); });
  solid("base", plate(-47.7, -85.4, 47.7, -5.4, 0, .8, [4, 4, 1, 1], .6), "#CBC9D5", .8, panel);
  solid("base", plate(-43.7, -75.6, 43.7, -9.5, .8, 1.05, .7, .2), INK, 1.4);
  add("base", quad(-42.5, -74.45, 42.5, -10.65, 1.12, .101, .5012, .899, .9988), INK, 0, { screen: 1 });
  const house = paint(-5.3, -84.2, 5.3, -78.8, 30, (g) => { g.lineWidth = .4; g.lineJoin = "round"; g.translate(0, 5); for (const [d, c] of [[-.14, "rgba(255,255,255,.7)"], [0, "rgba(62,58,82,.8)"]]) { g.strokeStyle = c; g.beginPath(); g.moveTo(-1.7, -86.5 + d); g.lineTo(0, -85.1 + d); g.lineTo(1.7, -86.5 + d); g.moveTo(-1.15, -86.2 + d); g.lineTo(-1.15, -87.8 + d); g.lineTo(1.15, -87.8 + d); g.lineTo(1.15, -86.2 + d); g.stroke(); } });
  solid("base", plate(-5.3, -84.2, 5.3, -78.8, .8, 1.3, 2.6, .4), "#CFCDD8", .8, house);
  const dish = paint(PAD - 7, -29.9, PAD + 7, -15.9, 18, (g) => { const q = g.createRadialGradient(PAD, -24, 1, PAD, -22.9, 7); q.addColorStop(0, "rgba(30,28,40,.36)"); q.addColorStop(.72, "rgba(30,28,40,.18)"); q.addColorStop(.86, "rgba(255,255,255,.18)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(PAD - 7, -30, 14, 15); });
  solid("base", disc(PAD, -22.9, 3.6, 0, 1.6, 0), "#3C3A46", .3); solid("base", disc(PAD, -22.9, 7, 1.2, 2.8, .8), "#939298", .5, dish);
  const dash = (x0, y0, x1, y1, list) => paint(x0, y0, x1, y1, 24, (g) => { g.fillStyle = "rgba(226,224,236,.8)"; for (const [a, b, w, h] of list) g.fillRect(a - w / 2, b - h / 2, w, h); });
  solid("base", plate(PAD - 9.6, -51.5, PAD + 9.6, -44.9, 0, 2.1, .9, .6), "#4D4B58", .6, dash(PAD - 9.6, -51.5, PAD + 9.6, -44.9, [[PAD - 5.6, -48.2, 3.4, .3], [PAD + 5.6, -48.2, 3.4, .3]]));
  solid("base", plate(PAD - 3.3, -57.8, PAD + 3.3, -38.6, 0, 2.11, .9, .6), "#4D4B58", .6, dash(PAD - 3.3, -57.8, PAD + 3.3, -38.6, [[PAD, -42.6, .3, 3.4], [PAD, -53.8, .3, 3.4]]));
  for (const [s, x, y, c] of [["X", BX, -23, LILAC], ["B", BX, -39.4, DEEP], ["Y", 54.6, -31.2, LILAC], ["A", 72.2, -31.2, DEEP]]) solid("base", disc(x, y, 4.05, 0, 2, 1), c, 1.1, paint(x - 4.05, y - 4.05, x + 4.05, y + 4.05, 30, (g) => word(g, s, x, y, 4.9, "#fff")));
  solid("base", disc(54.6, -13.8, 3.4, 0, .3, .2), "#24222C", .6); solid("base", disc(54.6, -13.8, 2.9, .3, 1.8, .8), "#95949A", .5); solid("base", disc(54.6, -57.5, 2.5, 0, 1.1, .5), "#5C5A66", .7); solid("base", disc(54.6, -67.6, 2.5, 0, 1.1, .5), "#5C5A66", .7);
  solid("base", plate(-79, -8, 79, -2.5, -11, -2.2, .5, 1, 1), "#B3B1BE", .5);
  /* the front edge: game card, headphones, stylus, power; on its rim the microphone and three small lights */
  const front = paint(-64, -8.5, 64, -1.6, 14, (g) => {
    shade(g, -62.8, -6.9, -25.9, -3.3, .5, .5, .5); g.fillStyle = "#2B2935"; pill(g, -62.8, -6.9, -25.9, -3.3, .5); g.fill(); g.fillStyle = "#4A4855"; pill(g, -61.6, -4.6, -27.1, -3.7, .3); g.fill();
    dot(g, 0, -5.1, 2.6, "#8C8A97"); dot(g, 0, -5.1, 1.9, "#1D1A28"); shade(g, 25, -7.4, 33, -3, 1.6, .4, .5); g.fillStyle = "#A5A3B0"; pill(g, 25, -7.4, 33, -3, 1.6); g.fill(); shade(g, 44.8, -6.6, 50, -3.6, 1.5, .4, .5); g.fillStyle = "#5C5A66"; pill(g, 44.8, -6.6, 50, -3.6, 1.5); g.fill();
  });
  const e = -OUT - .04, f = (x, z, u, v) => [x, e, z, 0, -1, 0, u, v]; add("base", [...f(-64, -8.5, 0, 1), ...f(64, -8.5, 1, 1), ...f(64, -1.6, 1, 0), ...f(-64, -8.5, 0, 1), ...f(64, -1.6, 1, 0), ...f(-64, -1.6, 0, 0)], SHELL, .8, { t: front });
  for (const [x, c] of [[38, "#1D1A28"], [47.1, "#4CCDF2"], [54.6, "#2A2834"], [62.2, "#F2E54A"]]) {   /* flush, round the soft edge */
    const o = [], p = (dx, k) => { const a = k / 6 * Math.PI / 2; return [x + dx, -OUT + 1.6 - 1.64 * Math.cos(a), -1.6 + 1.64 * Math.sin(a), 0, -Math.cos(a), Math.sin(a), 0, 0]; };
    for (let k = -1; k < 6; k++) { const a = Math.max(0, k), b = k + 1; if (a < b) o.push(...p(-.55, a), ...p(.55, a), ...p(.55, b), ...p(-.55, a), ...p(.55, b), ...p(-.55, b)); } add("base", o, c, .6);
  }
  for (const s of [-1, 1]) { const a = s < 0 ? -79 : 52, b = s < 0 ? -52 : 79; solid("base", plate(a, -12, b, -4.2, -10.6, -2.2, 3, 1.2, 1.2), "#9593A2", .9); }
  for (const x of [-66.6, 66.6]) for (const y of [-74.5, -8]) solid("base", disc(x, y, 1.1, -13, -12, 0), "#D3D1DC", .4);
  add("base", bar(-64.2, 64.2, 5, .8), "#CDCBD6", .9); add("base", bar(-79.6, -65, 5.1, .9), "#C2C0CC", .9); add("base", bar(65, 79.6, 5.1, .9), "#C2C0CC", .9); add("base", bar(-65.4, 65.4, 4.2, .2), "#3A3845", .3);
  solid("base", plate(71.4, -.85, 73.2, .85, 4.2, 5.2, .5, .15), "#55535F", 1);   /* the message light, off */

  /* the clip; until it plays, its first picture */
  const film = gl.createTexture(); let seen = -1;
  const feed = (src) => { gl.bindTexture(gl.TEXTURE_2D, film); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); edge(); dirty = true; };
  let dirty = true; gl.bindTexture(gl.TEXTURE_2D, film); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
  const first = new Image(); first.onload = () => { if (seen < 0) feed(first); }; first.src = box.dataset.poster;

  /* ---- moving it ---- */
  const FRONT = -13 * RAD; const knob = { vol: .96, deep: .96 }, track = {}, low = LOW + KNOB / 2 + .2, high = HIGH - KNOB / 2 - .2; let held = null, open = still ? 1 : 0, lid = 1, yaw = FRONT, tilt = 0, home = 0, hold = 0, drag = null, last = 0, on = false, clock = 0, tick = 0;
  function draw() {
    const w = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1)), h = Math.round(cv.clientHeight * Math.min(2, devicePixelRatio || 1)); if (!w || !h) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const asp = w / h, e = ease(0, 1, open);
    let far = Math.max(436 - 70 * (1 - e), (436 - 90 * (1 - e)) * 1.02 / asp) * .97;
    const turned = mul(rotX(tilt), mul(rotY(yaw), mul(rotX(-(40 + 6 * (1 - e)) * RAD), move(0, 48 * (1 - e) + 4 * e, -5)))), fold = rotX((1 - e) * 180 * RAD + e * 25 * RAD);
    /* always in the frame: look at where its corners end up, then move it up or down, or farther away */
    const L = mul(turned, fold), t = 1 / Math.tan(13 * RAD), ends = []; let up = 0;
    for (const x of [-82, 82]) for (const [m, ys, zs] of [[turned, [-OUT, -5], [-13, 3]], [L, [5, OUT], [-10, 1]]]) for (const y of ys) for (const z of zs) ends.push([0, 1, 2].map((k) => m[k] * x + m[4 + k] * y + m[8 + k] * z + m[12 + k]));
    for (let k = 0; k < 4; k++) {
      let hi = -9, lo = 9, wide = 0; for (const [x, y, z] of ends) { const v = t * (y + up) / (far - z); hi = Math.max(hi, v); lo = Math.min(lo, v); wide = Math.max(wide, Math.abs(x) * t / asp / (far - z)); }
      up -= (Math.max(0, hi - .95) + Math.min(0, lo + .95)) * far / t; far *= Math.max(1, (hi - lo) / 1.9, wide / .97);
    }
    const P = lens(26 * RAD, asp, 40, 1600), base = mul(move(0, up, -far), turned), M = { base, lid: mul(base, fold) }; gl.uniformMatrix4fv(at.P, false, P);
    for (const n in knob) { M[n] = mul(M.lid, move(0, low + (high - low) * knob[n], 0)); track[n] = [low, high].map((y) => { const m = mul(P, M.lid), x = n === "vol" ? -80 : 80, k = [0, 1, 3].map((i) => m[i] * x + m[4 + i] * y + m[8 + i] * -3 + m[12 + i]); return [(k[0] / k[2] + 1) / 2, (1 - k[1] / k[2]) / 2]; }); }
    gl.uniform1i(at.T, 0); gl.uniform1f(at.B, ease(.55, .85, open));
    for (const p of parts) { gl.uniformMatrix4fv(at.M, false, M[p.node]); gl.uniform3fv(at.C, p.c); gl.uniform1f(at.G, p.g); gl.uniform1f(at.S, p.screen ? 1 : 0); gl.uniform1f(at.H, p.t || p.screen ? 1 : 0); if (p.t || p.screen) gl.bindTexture(gl.TEXTURE_2D, p.screen ? film : p.t); gl.bindVertexArray(p.a); gl.drawArrays(gl.TRIANGLES, 0, p.n); }
  }
  function step(now) {
    if (!on) return; requestAnimationFrame(step);
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; const was = [open, yaw, tilt].join();
    if (still) open = lid; else { const d = lid - open; open += Math.sign(d) * Math.min(Math.abs(d), dt / 1.5); }
    if (!drag && !held && now > hold) { clock += still ? 0 : dt; let to = home + FRONT + (still ? 0 : 11 * RAD * Math.sin(clock * .5)); yaw = to + Math.atan2(Math.sin(yaw - to), Math.cos(yaw - to)); const k = still ? 1 : 1 - Math.exp(-dt * 3.4); yaw += (to - yaw) * k; tilt += (0 - tilt) * k; }
    if (video.readyState > 1 && video.currentTime !== seen) { seen = video.currentTime; feed(video); mark(); }
    if (dirty || was !== [open, yaw, tilt].join() || !(tick++ % 30)) { dirty = false; draw(); }
  }
  const wake = () => { hold = performance.now() + 5000; dirty = true; };
  /* the two sliders can be pushed: which one is under the pointer, and how far along its slot */
  const slide = (e, n) => { const b = cv.getBoundingClientRect(), [p, q] = track[n].map(([x, y]) => [b.left + x * b.width, b.top + y * b.height]), dx = q[0] - p[0], dy = q[1] - p[1], k = Math.min(1, Math.max(0, ((e.clientX - p[0]) * dx + (e.clientY - p[1]) * dy) / (dx * dx + dy * dy || 1))); return [k, Math.hypot(e.clientX - p[0] - k * dx, e.clientY - p[1] - k * dy)]; };
  const near = (e) => open > .9 && track.vol ? Object.keys(knob).find((n) => { const [k, off] = slide(e, n); return off < (e.pointerType === "mouse" ? 9 : 16) && Math.abs(k - knob[n]) < .45; }) : null;
  cv.addEventListener("pointerdown", (e) => { held = near(e); if (held) { cv.setPointerCapture(e.pointerId); wake(); return; } drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("touchstart", (e) => { if (held) e.preventDefault(); }, { passive: false });   /* a finger on a slider pushes it, it does not scroll the page */
  cv.addEventListener("pointermove", (e) => { if (held) { knob[held] = slide(e, held)[0]; wake(); return; } if (!drag) { cv.style.cursor = near(e) ? "ns-resize" : ""; return; } yaw += (e.clientX - drag[0]) * .009; if (e.pointerType === "mouse") tilt = Math.max(-1.1, Math.min(1.1, tilt + (e.clientY - drag[1]) * .007)); drag = [e.clientX, e.clientY]; dirty = true; });
  ["pointerup", "pointercancel"].forEach((n) => cv.addEventListener(n, () => { if (drag || held) { drag = held = null; wake(); } }));
  cv.addEventListener("keydown", (e) => { const d = { ArrowLeft: [-.22, 0], ArrowRight: [.22, 0], ArrowUp: [0, -.16], ArrowDown: [0, .16] }[e.key]; if (d) { e.preventDefault(); yaw += d[0]; tilt = Math.max(-1.1, Math.min(1.1, tilt + d[1])); wake(); } });

  /* ---- the buttons ---- */
  const picks = [...box.querySelectorAll("[data-at]")], mark = () => { let k = 0; picks.forEach((b, i) => { if (video.currentTime >= +b.dataset.at - .05) k = i; }); picks.forEach((b, i) => b.setAttribute("aria-pressed", i === k)); };
  let want = !still; const play = () => load().then(() => { if (!want || !on) return; const p = video.play(); if (p) p.catch(() => {}); }), jump = (s) => load().then(() => { const go = () => { video.currentTime = s; }; video.readyState ? go() : video.addEventListener("loadedmetadata", go, { once: true }); }), stopb = box.querySelector("[data-stop]");
  const say = () => { stopb.setAttribute("aria-label", want ? "Pause the game" : "Play the game"); stopb.querySelector("span").textContent = want ? "Pause" : "Play"; box.classList.toggle("off", !want); };
  picks.forEach((b) => b.addEventListener("click", () => { lid = 1; home = 0; hold = 0; label(); jump(+b.dataset.at); want = true; say(); play(); }));
  stopb.addEventListener("click", () => { want = !want; say(); want ? play() : video.pause(); });
  const lidb = box.querySelector("[data-lid]"), backb = box.querySelector("[data-back]"), label = () => { lidb.querySelector("span").textContent = lid ? "Close the lid" : "Open the lid"; backb.setAttribute("aria-pressed", !!home); };
  lidb.addEventListener("click", () => { lid = lid ? 0 : 1; home = 0; hold = 0; label(); }); backb.addEventListener("click", () => { home = home ? 0 : Math.PI; hold = 0; label(); });
  say(); label(); box.classList.add("live"); draw(); setTimeout(() => { if (!on) draw(); }, 1200);
  new IntersectionObserver(([e]) => { const go = e.isIntersecting; if (go && !on) { on = true; last = performance.now(); requestAnimationFrame(step); if (want) play(); } else if (!go && on) { on = false; video.pause(); } }, { threshold: .12 }).observe(cv);
  addEventListener("resize", () => { dirty = true; if (!on) draw(); }); if (document.fonts) document.fonts.ready.then(() => { dirty = true; });
  window.LumaConsole = { knob, track, pose(o, y, t) { lid = open = o; yaw = y; tilt = t || 0; hold = 1e12; draw(); return cv.toDataURL(); } };   /* for our own pictures of it */
})();
