/* The 3D drawing kit for our consoles: shapes in millimeters, painted faces, light. Used by console3d.js (New Nintendo 3DS XL) and thor3d.js (AYN Thor). */
window.Luma3D = function (gl) {
  /* ---- little matrix helpers, column by column ---- */
  const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
  const move = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
  const rotX = (a) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
  const rotY = (a) => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
  const lens = (fov, asp, n, f) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); };
  const ease = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); }, RAD = Math.PI / 180;

  /* ---- shapes ---- */
  /* a plate with round corners and soft edges; r: one radius, or [left bottom, right bottom, right top, left top] */
  function plate(x0, y0, x1, y1, z0, z1, r, ft, fb, cut) {
    r = Array.isArray(r) ? r : [r, r, r, r]; ft = ft == null ? .6 : ft; fb = fb == null ? 0 : fb;
    const N = 14, pts = [], put = (cx, cy, rad, a0) => { for (let i = 0; i <= N; i++) { const a = (a0 + 90 * i / N) * RAD; pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a), Math.cos(a), Math.sin(a)]); } };
    /* cut: [from, to, depth], a cut-out in the right edge and the same one in the left edge */
    const notch = (turn) => {
      if (!cut) return; const [a, b, d] = cut, R = 1.7, e = .4, o = [], arc = (cx, cy, rad, from, to, k) => { for (let i = 0; i <= 8; i++) { const t = (from + (to - from) * i / 8) * RAD; o.push([cx + rad * Math.cos(t), cy + rad * Math.sin(t), k * Math.cos(t), k * Math.sin(t)]); } };
      arc(x1 - R, a - R, R, 0, 90, 1); arc(x1 - d + e, a + e, e, 270, 180, -1); arc(x1 - d + e, b - e, e, 180, 90, -1); arc(x1 - R, b + R, R, -90, 0, 1);
      o.forEach((p) => pts.push(turn ? [x0 + x1 - p[0], a + b - p[1], -p[2], -p[3]] : p));
    };
    put(x1 - r[1], y0 + r[1], r[1], -90); notch(0); put(x1 - r[2], y1 - r[2], r[2], 0); put(x0 + r[3], y1 - r[3], r[3], 90); notch(1); put(x0 + r[0], y0 + r[0], r[0], 180);
    const rings = [], S = 6;
    if (fb) for (let i = 0; i <= S; i++) { const a = i / S * Math.PI / 2; rings.push([fb * (1 - Math.sin(a)), z0 + fb * (1 - Math.cos(a)), Math.sin(a), -Math.cos(a)]); } else rings.push([0, z0, 1, 0]);
    if (ft) for (let i = 0; i <= S; i++) { const a = i / S * Math.PI / 2; rings.push([ft * (1 - Math.cos(a)), z1 - ft * (1 - Math.sin(a)), Math.cos(a), Math.sin(a)]); } else rings.push([0, z1, 1, 0]);
    const uv = (x, y) => [(x - x0) / (x1 - x0), (y1 - y) / (y1 - y0)], v = (p, g) => { const x = p[0] - p[2] * g[0], y = p[1] - p[3] * g[0]; return [x, y, g[1], p[2] * g[2], p[3] * g[2], g[3], ...uv(x, y)]; };
    const side = [], cap = (g, nz) => { const o = [], cx = (x0 + x1) / 2, cy = cut ? (cut[0] + cut[1]) / 2 : (y0 + y1) / 2, w = [g[0], g[1], 0, nz], c = [cx, cy, g[1], 0, 0, nz, ...uv(cx, cy)]; pts.forEach((p, i) => o.push(...c, ...v(p, w), ...v(pts[(i + 1) % pts.length], w))); return o; };
    for (let k = 0; k + 1 < rings.length; k++) pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], a = v(p, rings[k]), b = v(q, rings[k]), c = v(q, rings[k + 1]), d = v(p, rings[k + 1]); side.push(...a, ...b, ...c, ...a, ...c, ...d); });
    return { side, top: cap(rings[rings.length - 1], 1), bot: cap(rings[0], -1) };
  }
  const disc = (x, y, r, z0, z1, f) => plate(x - r, y - r, x + r, y + r, z0, z1, r, f);
  const quad = (x0, y0, x1, y1, z, u0, v0, u1, v1) => { const p = (x, y, u, v) => [x, y, z, 0, 0, 1, u, v]; return [...p(x0, y0, u0, v1), ...p(x1, y0, u1, v1), ...p(x1, y1, u1, v0), ...p(x0, y0, u0, v1), ...p(x1, y1, u1, v0), ...p(x0, y1, u0, v0)]; };
  /* a round bar along x */
  function bar(x0, x1, r, f) {
    const o = [], N = 40, prof = [[x0, 0, -1, 0], [x0, r - f, -1, 0], [x0 + f * .3, r - f * .3, -.7, .7], [x0 + f, r, 0, 1], [x1 - f, r, 0, 1], [x1 - f * .3, r - f * .3, .7, .7], [x1, r - f, 1, 0], [x1, 0, 1, 0]];
    const v = (p, a) => [p[0], p[1] * Math.cos(a), p[1] * Math.sin(a), p[2], p[3] * Math.cos(a), p[3] * Math.sin(a), 0, 0];
    for (let k = 0; k + 1 < prof.length; k++) for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI, b = (i + 1) / N * 2 * Math.PI, P = prof[k], Q = prof[k + 1]; o.push(...v(P, a), ...v(Q, a), ...v(Q, b), ...v(P, a), ...v(Q, b), ...v(P, b)); }
    return o;
  }

  /* ---- paint: a picture for one face, in millimeters with y going up ---- */
  function paint(x0, y0, x1, y1, k, draw) {
    const c = document.createElement("canvas"); c.width = Math.round((x1 - x0) * k); c.height = Math.round((y1 - y0) * k);
    const g = c.getContext("2d"); g.setTransform(k, 0, 0, -k, -x0 * k, y1 * k); draw(g); return tex(c);
  }
  function tex(src) {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); edge();
    const a = gl.getExtension("EXT_texture_filter_anisotropic"); if (a) gl.texParameterf(gl.TEXTURE_2D, a.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t;
  }
  const edge = () => { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); };
  const word = (g, s, x, y, h, col, w) => { g.save(); g.translate(x, y); g.scale(h / 100, -h / 100); g.font = `${w || 700} 100px Roboto,Arial,sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = col; g.fillText(s, 0, 4); g.restore(); };
  const press = (g, s, x, y, h) => { word(g, s, x + .1, y - .12, h, "rgba(255,255,255,.6)"); word(g, s, x, y, h, "rgba(62,58,82,.6)"); };   /* pressed into the shell */
  const well = (g, x, y, r, d, a) => { const q = g.createRadialGradient(x, y, r * .8, x, y, r + d); q.addColorStop(0, `rgba(26,22,44,${a})`); q.addColorStop(1, "rgba(26,22,44,0)"); g.fillStyle = q; g.beginPath(); g.arc(x, y, r + d, 0, 7); g.fill(); };   /* the soft shadow round a part */
  const dot = (g, x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const pill = (g, x0, y0, x1, y1, r) => { g.beginPath(); g.roundRect(x0, y0, x1 - x0, y1 - y0, r); };
  const shade = (g, x0, y0, x1, y1, r, d, a) => { for (let i = 8; i > 0; i--) { const e = d * i / 8; g.fillStyle = `rgba(26,22,44,${a / 8})`; pill(g, x0 - e, y0 - e, x1 + e, y1 + e, r + e); g.fill(); } };
  const lines = (g, y0, y1, x0, x1, n) => { for (let i = 0; i < n; i++) { const x = x0 + (x1 - x0) * i / (n - 1); g.fillStyle = "rgba(40,36,60,.28)"; g.fillRect(x, y0, .35, y1 - y0); g.fillStyle = "rgba(255,255,255,.4)"; g.fillRect(x + .35, y0, .2, y1 - y0); } };

  const parts = [];
  const rgb = (h) => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2));
  const add = (node, data, color, gloss, more) => { const b = gl.createBuffer(), a = gl.createVertexArray(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); [[0, 3, 0], [1, 3, 12], [2, 2, 24]].forEach(([l, n, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 32, o); }); parts.push(Object.assign({ node, a, n: data.length / 8, c: rgb(color), g: gloss }, more)); };
  const solid = (node, p, color, gloss, top, bot) => { add(node, p.side, color, gloss); add(node, p.top, color, gloss, top && { t: top }); add(node, p.bot, color, gloss, bot && { t: bot }); };

  /* ---- light ---- */
  const VS = `#version 300 es
  layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 t; uniform mat4 M, P; out vec3 w, m; out vec2 u;
  void main(){ vec4 q = M * vec4(p, 1.); w = q.xyz; m = mat3(M) * n; u = t; gl_Position = P * q; }`;
  const FS = `#version 300 es
  precision highp float; in vec3 w, m; in vec2 u; uniform vec3 C; uniform float G, H, S, B; uniform sampler2D T; out vec4 o;
  float env(vec3 r){ return .95 * smoothstep(.8, .95, dot(r, normalize(vec3(-.5, .72, .62)))) + .5 * smoothstep(.86, .97, dot(r, normalize(vec3(.86, .3, .5)))) + .22 * smoothstep(-.3, 1., r.y); }
  void main(){
    vec3 N = normalize(m), V = normalize(-w); if (dot(N, V) < 0.) N = -N; vec3 R = reflect(-V, N); float f = pow(1. - max(dot(N, V), 0.), 5.);
    vec4 t = H > .5 ? texture(T, u) : vec4(0.);
    if (S > .5) { vec3 c = pow(t.rgb, vec3(2.2)) * B + vec3(.012) + env(R) * (.012 + .25 * f); o = vec4(pow(c, vec3(1. / 2.2)), 1.); return; }
    vec3 c = C * (1. - t.a) + pow(t.rgb / max(t.a, .001), vec3(2.2)) * t.a;
    float l = .3 + .26 * (N.y * .5 + .5) + .56 * max(dot(N, normalize(vec3(-.42, .66, .62))), 0.) + .16 * max(dot(N, normalize(vec3(.8, .1, .55))), 0.);
    c = c * l + env(R) * G * (.045 + .5 * f) * vec3(.97, .97, 1.); o = vec4(pow(c, vec3(1. / 2.2)), 1.);
  }`;
  const prog = gl.createProgram(); [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(([k, s]) => { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(h)); gl.attachShader(prog, h); });
  gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null; gl.useProgram(prog); gl.enable(gl.DEPTH_TEST);
  const at = {}; ["M", "P", "C", "G", "H", "S", "B", "T"].forEach((n) => { at[n] = gl.getUniformLocation(prog, n); });
  return { mul, move, rotX, rotY, lens, ease, RAD, plate, disc, quad, bar, paint, tex, edge, word, press, well, dot, pill, shade, lines, parts, rgb, add, solid, at };
};
