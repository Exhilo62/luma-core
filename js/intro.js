/* The sticker comes alive on the opening screen: pixel Luma comes out from behind the planet, the ring grows behind him in
   his light, he lands on the planet, hops, waves and stays there. Until he lands the border lies close round the planet; then it opens for him. The planet, ring and border are smooth pictures in one
   frame; Luma is his own pixel drawings (img/ui/intro_him.png), changed 15 times a second and never bent or turned.
   Numbers are the sticker's own grid (100 units). */
(() => {
  const root = document.documentElement, box = document.querySelector(".fly");
  if (!box || !root.classList.contains("intro-on")) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = document.createElement("canvas"), g = cv.getContext("2d");
  const X0 = -13.143, Y0 = -10.786, W = 122.286, H = 105.714, M = 18;        // the pieces' frame, and room round it for his flight
  const R = { x: 48, y: 57, a: 45.5, b: 14, t: -14 * Math.PI / 180 }, T0 = -90, T1 = 270, CELL = 1.8, FOOT = [49.5, 41.2], HOME = [FOOT[0], FOOT[1] - 11 * CELL];
  const rad = Math.PI / 180, cos = Math.cos(R.t), sin = Math.sin(R.t), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k;
  const at = (t) => { const x = R.a * Math.cos(t * rad), y = R.b * Math.sin(t * rad); return [R.x + x * cos - y * sin, R.y + x * sin + y * cos]; };

  /* his way: along the ring from behind the planet, round the front, then up to his place */
  const LEAVE = 24, way = [];
  for (let t = T1 - 3; t >= LEAVE; t -= 2) { const s = Math.sin(t * rad), [x, y] = at(t); way.push([x - 2.5 * Math.exp(-(((t - 180) / 34) ** 2)), y, t, .6 + (s > 0 ? .4 : .14) * s]); }   // (at the far left he stays clear of the planet: there he changes from behind it to before it)
  (() => {
    const a = way[way.length - 1], b = way[way.length - 2], d = Math.hypot(a[0] - b[0], a[1] - b[1]), ux = (a[0] - b[0]) / d, uy = (a[1] - b[1]) / d;
    const c1 = [a[0] + ux * 13, a[1] + uy * 13], c2 = [HOME[0] + 6, HOME[1] - 24];
    for (let i = 1; i <= 40; i++) { const k = i / 40, q = 1 - k, f = (n) => q * q * q * a[n] + 3 * q * q * k * c1[n] + 3 * q * k * k * c2[n] + k * k * k * HOME[n]; way.push([f(0), f(1), mix(LEAVE, T0, k), mix(a[3], 1, k * k * (3 - 2 * k))]); }
  })();
  const len = [0];
  for (let i = 1; i < way.length; i++) len.push(len[i - 1] + Math.hypot(way[i][0] - way[i - 1][0], way[i][1] - way[i - 1][1]) / Math.sqrt(way[i][3]));   // (far away he covers less of the picture)
  const all = len[len.length - 1];
  const place = (k) => { const l = clamp(k, 0, 1) * all; let i = 1; while (i < len.length - 1 && len[i] < l) i++; const f = (l - len[i - 1]) / (len[i] - len[i - 1]); return way[i].map((v, n) => mix(way[i - 1][n], v, f)); };

  /* the border: its outer edge without him and with him (120 points, tenths of a unit), and how far it's closed around the moment he lands */
  const SHUT = [1062,570,1046,600,1026,627,1003,653,978,676,953,697,927,715,902,732,877,747,855,761,834,774,815,787,797,800,780,812,763,825,748,838,732,850,716,862,700,874,684,884,668,895,650,904,632,912,614,920,596,927,577,932,558,937,539,940,519,943,500,944,480,945,460,944,441,943,421,941,402,938,382,934,363,931,343,927,323,924,301,921,279,918,256,916,230,914,203,912,174,910,143,907,111,902,79,895,46,885,15,872,-16,856,-43,836,-67,814,-88,788,-104,760,-116,730,-123,698,-126,666,-123,633,-115,601,-102,570,-86,540,-66,513,-43,487,-18,464,7,443,33,425,58,408,83,393,105,379,126,366,145,353,163,340,180,328,197,315,212,302,228,290,244,278,260,266,276,256,292,245,310,236,328,228,346,220,364,213,383,208,402,203,421,200,441,197,460,196,480,195,500,196,519,197,539,199,558,202,578,206,597,209,617,213,637,216,659,219,681,222,704,224,730,226,757,228,786,230,817,233,849,238,881,245,914,255,945,268,976,284,1003,304,1027,326,1048,352,1064,380,1076,410,1083,442,1085,474,1082,507,1075,539],
    OPEN = [1063,570,1046,600,1026,627,1003,653,978,676,952,697,926,715,901,732,877,747,854,761,834,774,814,787,796,800,779,812,763,825,747,837,732,850,716,862,700,873,684,884,668,895,650,904,632,912,614,920,596,926,577,932,558,937,539,940,519,943,500,944,480,945,460,944,441,943,421,941,402,938,382,934,363,930,343,927,323,923,302,920,279,918,256,915,231,913,203,912,174,910,143,907,111,902,79,895,46,885,14,872,-16,856,-44,837,-68,814,-89,788,-105,760,-117,730,-124,698,-126,666,-123,633,-116,601,-103,570,-86,540,-67,512,-46,487,-26,462,-8,439,8,417,24,395,38,373,52,352,64,330,76,308,88,285,99,262,110,237,121,211,132,184,146,157,162,132,180,108,201,86,223,65,245,42,268,18,293,-6,319,-30,348,-51,379,-68,411,-82,445,-93,480,-100,515,-103,551,-103,586,-102,622,-97,656,-85,686,-66,714,-39,738,-9,759,23,778,54,797,82,816,108,835,132,854,155,873,177,893,198,913,219,934,240,957,260,981,281,1005,302,1028,326,1049,352,1065,380,1077,410,1084,442,1086,474,1083,507,1076,539],
    LANDS = [[-100,1.0],[-77,0.766],[-53,0.546],[-30,0.357],[-7,0.204],[17,0.088],[40,0.008],[63,-0.044],[87,-0.072],[110,-0.082],[133,-0.081],[157,-0.073],[180,-0.061],[203,-0.047],[227,-0.034],[250,-0.023],[273,-0.014],[297,-0.006],[320,-0.001],[343,0.002],[367,0.004],[390,0.005],[413,0.005],[437,0.004]], RIM = 4.52;
  function border(ms) {
    const n = LANDS.length - 1;
    if (ms <= LANDS[0][0]) return put("closed");
    if (ms >= LANDS[n][0]) return put("base");
    let i = 1; while (LANDS[i][0] < ms) i++;
    const k = mix(LANDS[i - 1][1], LANDS[i][1], (ms - LANDS[i - 1][0]) / (LANDS[i][0] - LANDS[i - 1][0]));
    g.save(); g.beginPath();
    for (let p = 0; p < 240; p += 2) g.lineTo(mix(OPEN[p], SHUT[p], k) / 10, mix(OPEN[p + 1], SHUT[p + 1], k) / 10);
    g.closePath(); g.clip(); put("base");
    const l = g.createLinearGradient(0, 40, 0, 92); l.addColorStop(0, "#FFFFFF"); l.addColorStop(1, "#E9EDF0"); g.strokeStyle = l; g.lineWidth = 2 * RIM; g.stroke(); g.restore();
  }

  const pic = {}, names = ["base", "closed", "far", "planet", "near"];
  names.forEach((n) => (pic[n] = new Image()));
  const put = (n) => g.drawImage(pic[n], X0, Y0, W, H);
  /* one drawing: 49 x 44 cells, his middle in column 24, the white edge under his feet ends on row 39. Made big in whole steps first, so his squares stay square */
  const him8 = new Image(), big = {};
  function drawing(f) {
    if (!big[f]) { const c = (big[f] = document.createElement("canvas")), x = c.getContext("2d"); c.width = 392; c.height = 352; x.imageSmoothingEnabled = false; x.drawImage(him8, (f % 17) * 49, Math.floor(f / 17) * 44, 49, 44, 0, 0, 392, 352); }
    return big[f];
  }
  function him(s) {
    const c = CELL * s.z, k = g.getTransform().a;
    if (s.up !== undefined) {                                                      // his shadow on the planet, smaller the higher he hops
      const far = 1 / (1 + s.up / 6); g.save(); g.beginPath(); g.arc(R.x, R.y, 23.1, 0, 7); g.clip(); g.translate(FOOT[0], FOOT[1] + .6); g.scale(1, .27);
      const l = g.createRadialGradient(0, 0, 3 * far, 0, 0, 15 * far); l.addColorStop(0, `rgba(6,34,92,${.52 * far})`); l.addColorStop(.6, `rgba(6,34,92,${.4 * far})`); l.addColorStop(1, "rgba(6,34,92,0)"); g.fillStyle = l; g.fillRect(-16, -16, 32, 32); g.restore();
    }
    g.save(); g.translate(s.x, s.y); if (s.flip) g.scale(-1, 1);
    g.shadowColor = "rgba(14,10,46,.34)"; g.shadowBlur = 2.2 * k * s.z; g.shadowOffsetY = (s.up === 0 ? .4 : 1.1) * k * s.z;
    g.drawImage(drawing(s.f), -24.5 * c, -28 * c, 49 * c, 44 * c); g.restore();
  }
  /* as much of the ring as he has drawn: a wedge from its middle, and a round end */
  function ring(n, lit) {
    const back = n === "far";
    if (lit >= T1) return;
    if (lit <= T0) { put(n); return; }
    g.save(); g.beginPath(); g.moveTo(R.x, R.y);
    for (let t = lit; ; t = Math.min(T1, t + 4)) { const [x, y] = at(t); g.lineTo(R.x + (x - R.x) * 1.7, R.y + (y - R.y) * 1.7); if (t >= T1) break; }
    g.closePath(); g.clip(); put(n); g.restore();
    if ((lit > 180 || lit < 0) !== back) return;
    const [x, y] = at(lit), k = clamp((y - 40) / 32, 0, 1);
    g.beginPath(); g.arc(x, y, 6.5, 0, 7); g.fillStyle = "#FCFCFD"; g.fill();
    g.beginPath(); g.arc(x, y, 2.8, 0, 7); g.fillStyle = `rgb(255,${Math.round(mix(216, 148, k))},${Math.round(mix(74, 48, k))})`; g.fill();
  }

  function paint(s, ms) {
    const k = cv.width / (W + 2 * M), lit = s ? s.t : T1 + 1, behind = s && s.t > 180;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(k, 0, 0, k, (M - X0) * k, (M - Y0) * k);
    border(ms - FLY); ring("far", lit);
    if (behind) him(s);
    put("planet"); ring("near", lit);
    if (s && !behind) him(s);
  }

  /* [ms] since he set off. After the flight: his landing with its hop, a wave, then he stands there, looks about and blinks */
  const FLY = 2300, ease = (k) => (k < .4 ? 2.7774 * k * k : 1 - Math.pow(1 - k, 2.4) * 1.8929), run = (l) => l.flatMap(([f, t]) => Array(t).fill(f));
  const LAND = run([[7, 1], [8, 2], [9, 1], [10, 2], [11, 3], [12, 1], [13, 1], [14, 2], [15, 1], [16, 1], [17, 2], [18, 2]]), HOP = [3, 8, 6];
  const WAVE = run([[18, 1], [19, 1], [20, 2], [21, 1], [22, 3], [23, 1], [20, 2], [24, 1], [25, 3], [26, 1], [27, 2], [28, 1], [29, 3], [30, 1], [27, 2], [28, 1], [29, 3], [30, 1], [31, 2], [19, 1], [32, 1], [33, 2], [0, 2]]);
  const IDLE = run([[0, 16], [1, 10], [0, 16], [1, 10], [0, 6], [2, 1], [3, 2], [2, 1], [0, 9], [1, 10]]), after = LAND.concat(run([[0, 6]]), WAVE);
  function where(ms) {
    if (ms < 0) return null;
    if (ms < FLY) {
      const k = ms / FLY, e = ease(k), [x, y, t, z] = place(e), a = place(e - .015), b = place(e + .015), down = k > .72 && b[1] > a[1] + .05;
      return { x, y, t, z, f: down ? 6 : 4 + (Math.floor(ms / 133.3) & 1), flip: !down && b[0] < a[0] };
    }
    const n = Math.floor((ms - FLY) / 66.67), h = (n - HOP[0] + .5) / HOP[1], up = n < after.length && h > 0 && h < 1 ? HOP[2] * 4 * h * (1 - h) : 0;
    return { x: HOME[0], y: HOME[1] - up * CELL, t: T0, z: 1, f: n < after.length ? after[n] : IDLE[(n - after.length) % IDLE.length], up };
  }
  const REST = FLY + (after.length + 1) * 66.67;
  function size() { const w = Math.round(box.clientWidth * (1 + 2 * M / W) * Math.min(3, devicePixelRatio || 1)); if (w && w !== cv.width) { cv.width = w; cv.height = Math.round(w * (H + 2 * M) / (W + 2 * M)); } }
  cv.className = "live"; cv.style.cssText = `width:${100 * (1 + 2 * M / W)}%;left:${-100 * M / W}%;top:${-100 * M / H}%`;
  cv.at = (ms) => { size(); paint(where(ms), ms); };
  const t0 = performance.now(); let off = 0;
  function tick(now) {
    if (!cv.isConnected) return;
    if (!off) off = Math.max(now, t0 + 780);
    const ms = off ? now - off : -1;
    if (!cv.dataset.hold) cv.at(ms);
    if (ms < 120000) requestAnimationFrame(tick);                         // two minutes without a click: he holds still
  }
  names.forEach((n) => (pic[n].src = "img/ui/intro_" + n + ".webp?v=4")); him8.src = "img/ui/intro_him.png?v=3";
  Promise.all([him8, ...names.map((n) => pic[n])].map((i) => i.decode())).then(() => {
    box.append(cv);
    if (still) { cv.at(REST); addEventListener("resize", () => cv.at(REST)); } else requestAnimationFrame(tick);
  }).catch(() => box.classList.add("flat"));                                                     // (no pictures: the logo stays as it is)
})();
