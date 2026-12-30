/* A board of real 3D pins (WebGL, no library). Pins(canvas, options) draws it, .show(name) moves the pins into a shape.
   Names are in SHAPES below. Any other text is spelled out by the pins, for example .show('32%'). */
const Pins = (() => {
  const { sin, cos, tan, abs, exp, hypot, max, min, floor, round, PI, atan2, sqrt } = Math, cl = (v, a = 0, b = 1) => max(a, min(b, v)), ss = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v); };
  const g2 = (x, y, r) => exp(-(x * x + y * y) / (r * r)), rot = (x, y, a) => [x * cos(a) - y * sin(a), x * sin(a) + y * cos(a)];

  /* ---------- shapes: (x, y, t, a) => height 0 to 1. y goes from -1 to 1, x from -a to a ---------- */
  const win = (x, y, r = 1.12) => 1 - ss(r - .16, r, hypot(x, y));
  const valley = (x, y, t) => {                                                 // the doctor's surface: x^4 + y^4 - 2x^2 + 4xy - 2y^2
    const [u, v] = rot(x * 2.15, y * 2.15, t * .22), z = u ** 4 + v ** 4 - 2 * u * u + 4 * u * v - 2 * v * v; return win(x, y) * cl(.03 + ((z + 8) / 17) ** .85);
  };
  const ridge = (d, w = .07) => exp(-d * d / (w * w));
  /* wires: lines on the board with pulses of current running along them */
  const wires = (L, o = {}) => { const S = L.map(({ p, v = 1, h = .42, gap = .62, w = .062 }) => { let s = 0; const seg = []; for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], l = hypot(b[0] - a[0], b[1] - a[1]); seg.push([...a, (b[0] - a[0]) / l, (b[1] - a[1]) / l, l, s]); s += l; } const n = max(1, round(s / gap)); return { seg, v, h, w, gap: s / n }; });
    return (x, y, t) => { let out = 0; for (const q of S) { let D = 9, A = 0; for (const [px, py, ux, uy, l, s] of q.seg) { const k = cl((x - px) * ux + (y - py) * uy, 0, l), d = hypot(x - px - ux * k, y - py - uy * k); if (d < D) { D = d; A = s + k; } } const m = 1 - ss(q.w, q.w + .055, D); if (m > 0) { let f = ((A - t * q.v * .55) / q.gap) % 1; if (f < 0) f++; f = min(f, 1 - f) * q.gap; out = max(out, m * (q.h + (q.v ? .58 * exp(-(f * f) / .012) : 0))); } } return o.add ? max(out, o.add(x, y, t)) : out; }; };
  const zig = (x0, y0, x1, y1, n = 6, h = .11) => { const l = hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / l, uy = (y1 - y0) / l, P = [[x0, y0]]; for (let i = 0; i < n; i++) { const k = (i + .5) / n * l, s = i % 2 ? h : -h; P.push([x0 + ux * k - uy * s, y0 + uy * k + ux * s]); } P.push([x1, y1]); return P; };
  const disc = (x, y, cx, cy, r) => 1 - ss(r - .03, r + .03, hypot(x - cx, y - cy)), ring = (x, y, cx, cy, r, w = .06) => 1 - ss(w, w + .05, abs(hypot(x - cx, y - cy) - r));
  const cycle = (t, n, s) => floor(t / s) % n;
  const SHAPES = {
    math3: { f: valley, ball: 1 }, m4: { f: valley, ball: 1 },
    m1: { f: (x, y, t) => { const [u, v] = rot(x, y, t * .25), z = .95 * g2(u - .32, v - .1, .55) + .6 * g2(u + .5, v + .22, .4); return round(z * 7) / 7; } },               // level curves
    m2: { f: (x, y, t) => { const c = .55 * sin(t * .8), z = .95 * g2(x + .1, y, .72) + .3 * g2(x - .6, y - .3, .3); return y < c - .04 ? .04 : y < c + .07 ? min(1, z + .25) : z * .72; } },   // cut at y = c
    m3: { f: (x, y, t, a) => { const k = .5 + .5 * sin(t * .8), u = x + k * .42 * sin(y * 2), v = y + k * .32 * sin(x * 2.1), q = 1.9, e = min(.5 - abs(((u * q) % 1 + 1) % 1 - .5), .5 - abs(((v * q) % 1 + 1) % 1 - .5)), c = floor(u * q) === 0 && floor(v * q) === 0; return abs(u) > min(a, 1.58) || abs(v) > 1.05 ? 0 : ss(.05, .17, e) * (c ? .95 : .5); }, w: 1.6 },               // a grid that bends, one square followed
    m5: { f: (x, y, t, a) => { const w = x / max(a, 1) * 5.4, n = 1 + cycle(t, 5, 1.6); let s = 0, k = w; for (let i = 0; i < n; i++) { s += k; k *= -w * w / ((2 * i + 2) * (2 * i + 3)); } const d = 1 + abs(cos(w)) * .5; return max(.5 * ridge(y - .55 * sin(w), .1 * d), abs(s) < 2.2 ? ridge(y - .55 * s, .085 * (1 + min(2, abs(s)) * .4)) : 0); } },
    m6: { f: (x, y, t) => { const n = [3, 5, 8, 13, 40][cycle(t, 5, 1.7)], u = (round((x + 1) * n / 2 - .5) + .5) * 2 / n - 1, v = (round((y + 1) * n / 2 - .5) + .5) * 2 / n - 1; return abs(u) > 1 || abs(v) > 1 ? 0 : max(0, .98 - .62 * (u * u + v * v)) * (abs(x) < 1 && abs(y) < 1 ? 1 : 0); } },
    m7: { f: (x, y, t) => { const c = y * exp(-(x + .2) * .75), k = c * 3.2, d = abs(k - round(k)) / (3.2 * exp(-(x + .2) * .75)) , p = .5 + .5 * sin(x * 5 - t * 3 + round(k) * 1.7); return abs(round(k)) > 5 ? 0 : ridge(d * exp(-(x + .2) * .75) * 1.5, .085) * (.34 + .64 * p * p); } },
    circuits1: { f: () => wires([{ p: [[-1.05, -.12], [-1.05, -.8], [1.05, -.8], [1.05, -.33]], v: -1 }, { p: [[-1.05, .12], [-1.05, .8], [-.45, .8]], v: 1 }, { p: zig(-.45, .8, .45, .8, 6, .15), v: 1 }, { p: [[.45, .8], [1.05, .8], [1.05, .33]], v: 1 }, { p: [[-1.35, .12], [-.75, .12]], v: 0, h: .75 }, { p: [[-1.2, -.12], [-.9, -.12]], v: 0, h: .75 }], { add: (x, y, t) => max(ring(x, y, 1.05, 0, .33) * .55, (.72 + .26 * sin(t * 3)) * sqrt(max(0, 1 - ((x - 1.05) ** 2 + y * y) / .068))) }), make: 1, w: 1.45 },
    c1: { text: 'Ω' },
    c2: { f: () => wires([{ p: [[-1.3, .5], [0, 0]], v: 1 }, { p: [[-1.3, -.5], [0, 0]], v: 1 }, { p: [[0, 0], [1.4, 0]], v: 1, gap: .4 }], { add: (x, y) => disc(x, y, 0, 0, .2) }), make: 1, w: 1.4 },
    c3: { f: () => wires([{ p: zig(-1, 0, 0, 0), v: 1 }, { p: zig(0, 0, 1, 0), v: 1 }, { p: [[0, 0], [0, -.85]], v: 1 }], { add: (x, y, t) => max(disc(x, y, -1, 0, .2) * (.8 + .18 * sin(t * 1.4)), disc(x, y, 0, 0, .2) * (.64 + .16 * sin(t * 1.4)), disc(x, y, 1, 0, .2) * .5, (abs(y + .85) < .05 && abs(x) < .35 ? .5 : 0)) }), make: 1, w: 1.25 },
    c4: { f: () => { const loop = (c, v) => ({ p: [[c - .42, .42], [c + .42, .42], [c + .42, -.42], [c - .42, -.42], [c - .42, .42]], v, h: .2, gap: .56 }), box = (a, b) => ({ p: [[a, .82], [b, .82], [b, -.82], [a, -.82], [a, .82]], v: 0, h: .36, w: .04 }); return wires([loop(-.72, 1), loop(.72, 1), box(-1.42, 0), box(0, 1.42)]); }, make: 1, w: 1.5 },
    c5: { f: (x, y, t) => { const w = (cx, s) => { const r = hypot(x - cx, y); return sin(r * 13 - t * s) * exp(-r * 1.1); }; return cl(.42 + .36 * (w(-.75, 3) + w(.75, 3))) * win(x / 1.5, y, 1.1); }, w: 1.4 },
    c6: { f: () => { const A = wires([{ p: [[-1, 0], [-1, .7], [-.4, .7]], v: 1 }, { p: zig(-.4, .7, .4, .7), v: 1 }, { p: [[.4, .7], [1.1, .7]], v: 1 }, { p: [[1.1, -.7], [-1, -.7], [-1, 0]], v: 1 }], { add: (x, y) => max(ring(x, y, -1, 0, .3) * .8, disc(x, y, 1.1, .7, .1), disc(x, y, 1.1, -.7, .1)) }), B = wires([{ p: [[-1, 0], [-1, .7], [1.1, .7]], v: 1 }, { p: [[0, .7], [0, .4]], v: 1 }, { p: zig(0, .4, 0, -.4), v: 1 }, { p: [[0, -.4], [0, -.7]], v: 1 }, { p: [[1.1, -.7], [-1, -.7], [-1, 0]], v: 1 }], { add: (x, y) => max(ring(x, y, -1, 0, .3) * .8, disc(x, y, 1.1, .7, .1), disc(x, y, 1.1, -.7, .1)) }); return (x, y, t) => cycle(t, 2, 3.2) ? B(x, y, t) : A(x, y, t); }, make: 1, w: 1.35 },
    c7: { f: () => wires([{ p: [[-.25, .5], [1.05, .5], [1.05, .32]], v: 1 }, { p: zig(1.05, .32, 1.05, -.32, 5), v: 1 }, { p: [[1.05, -.32], [1.05, -.5], [-.25, -.5]], v: 1 }], { add: (x, y, t) => abs(x + .75) < .52 && abs(y) < .78 ? .56 + .1 * sin(t * 2 + x * 3) : 0 }), make: 1, w: 1.35 },
    c8: { f: () => wires([{ p: [[-1.35, .32], [-.55, .32]], v: 1 }, { p: [[-1.35, -.32], [-.55, -.32]], v: 1 }, { p: [[.6, 0], [1.4, 0]], v: 2 }, { p: [[1, 0], [1, .9], [-.95, .9], [-.95, .32]], v: 1 }], { add: (x, y) => x > -.6 && x < .65 && abs(y) < (.65 - x) * .55 ? .95 : 0 }), make: 1, w: 1.45 },
    ai: { f: () => { const Y = [[-1.2, [.55, -.55]], [0, [.85, 0, -.85]], [1.2, [.55, -.55]]], L = []; Y.slice(1).forEach(([x, B], i) => Y[i][1].forEach(a => B.forEach(b => L.push({ p: [[Y[i][0], a], [x, b]], v: 0, h: .3, w: .022 })))); const net = wires(L, { add: (x, y) => max(...Y.map(([c, B]) => max(...B.map(b => disc(x, y, c, b, .2) * .55)))) }); return (x, y, t) => { const k = net(x, y, t), d = x + 2 - (t * .75) % 4; return k > .05 ? k + ss(.05, .3, k) * .45 * exp(-d * d / .05) : k; }; }, make: 1, w: 1.5 },   // a small neural net, a signal goes through it from left to right
    rights: { f: (x, y, t) => {                                                  // the scales of justice, moving slowly
      const a = .17 * sin(t * .8), sg = (ax, ay, bx, by, w = .045) => { const ux = bx - ax, uy = by - ay, k = cl(((x - ax) * ux + (y - ay) * uy) / (ux * ux + uy * uy)); return 1 - ss(w, w + .06, hypot(x - ax - ux * k, y - ay - uy * k)); };
      let o = max(sg(0, .72, 0, -.72, .05), sg(-.42, -.8, .42, -.8, .06), disc(x, y, 0, .72, .12)); for (const s of [-1, 1]) { const ex = s * .92 * cos(a), ey = .6 + s * .92 * sin(a), py = ey - .82, d = hypot(x - ex, y - py); o = max(o, sg(0, .6, ex, ey, .05), .5 * sg(ex, ey, ex - .36, py, .02), .5 * sg(ex, ey, ex + .36, py, .02), y <= py + .03 ? .9 * (1 - ss(.38, .44, hypot(x - ex, (y - py) * 1.5))) : 0); } return o; }, w: 1.45 },
    measure: { f: (x, y, t) => {                                                 // a meter: the scale and a needle that moves
      const Y = -.62, d = hypot(x, y - Y), a = atan2(x, y - Y), n = .95 * sin(t * .9) * (.75 + .25 * sin(t * .37)), far = abs((x) * cos(n) - (y - Y) * sin(n)), on = x * sin(n) + (y - Y) * cos(n);
      const arc = abs(a) < 1.12 && y > Y ? 1 - ss(.045, .1, abs(d - 1.36)) : 0; let tick = 0; for (let i = -4; i <= 4; i++) tick = max(tick, abs(a) < 1.2 && d > 1.05 && d < 1.36 ? 1 - ss(.02, .06, abs(d * sin(a - i * .27))) : 0);
      return max(arc * .8, tick * .6, on > 0 && on < 1.22 ? 1 - ss(.035, .09, far) : 0, disc(x, y, 0, Y, .17)); }, w: 1.45 },
    dial: { f: (x, y, t) => SHAPES.measure.f(x, y, t), w: 1.45 },
    bridge: { f: () => { const D = [[0, .86], [1.15, 0], [0, -.86], [-1.15, 0]], net = wires(D.map((p, i) => ({ p: [p, D[(i + 1) % 4]], v: i < 2 ? 1 : -1 })), { add: (x, y) => max(...D.map(([a, b], i) => { const [c, d] = D[(i + 1) % 4], mx = (a + c) / 2, my = (b + d) / 2, l = hypot(c - a, d - b), u = ((x - mx) * (c - a) + (y - my) * (d - b)) / l, v = (-(x - mx) * (d - b) + (y - my) * (c - a)) / l; return abs(u) < .26 && abs(v) < .13 ? .8 : 0; }), disc(x, y, 0, 0, .24)) }); return net; }, make: 1, w: 1.4 },   // the four arms and the detector
    sine: { f: (x, y, t) => max(1 - ss(.05, .13, abs(y - .62 * sin(x * 3.4 - t * 1.6)) / 1.7), (abs(abs(x) - 1.5) < .04 && abs(y) < .92) || (abs(abs(y) - .9) < .04 && abs(x) < 1.53) ? .35 : 0), w: 1.6 },   // a wave on the screen
    temp: { f: (x, y, t) => { const h = .1 + .5 * (.5 + .5 * sin(t * .8)), tube = abs(hypot(x, max(0, abs(y - .2) - .55)) - .2) < .05 && y > -.45, bulb = disc(x, y, 0, -.6, .33); return max(tube ? .55 : 0, bulb, abs(x) < .1 && y > -.5 && y < -.35 + h * 1.6 ? 1 : 0); }, w: 1.1 },   // a thermometer
    a1: { text: 'AI' },
    a2: { f: () => wires([{ p: [[-.72, .3], [-.72, .78], [.72, .78], [.72, .3]], v: 1 }, { p: [[.72, -.3], [.72, -.78], [-.72, -.78], [-.72, -.3]], v: 1 }], { add: (x, y, t) => max(disc(x, y, -.78, 0, .34) * (.8 + .14 * sin(t * 2)), abs(x - .78) < .42 && abs(y) < .34 ? .55 : 0) }), make: 1, w: 1.35 },   // the agent, the environment and the loop between them
    a3: { f: () => { const N = [[-1.2, 0], [-.4, .7], [-.4, -.7], [.45, 0], [1.25, .7], [1.25, -.7]], W = [0, 1, 3, 2, 3, 4, 3, 5], L = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5]].map(([a, b]) => ({ p: [N[a], N[b]], v: 0, h: .3, w: .04 })); return wires(L, { add: (x, y, t) => { const i = cycle(t, 8, 1.1); return max(...N.map(([a, b], k) => disc(x, y, a, b, .19) * (k === W[i] ? .98 : .5))); } }); }, make: 1, w: 1.5 },   // the active state moves along the lines
    a4: { f: () => { const N = [[0, .8], [-.72, 0], [.72, 0], [-1.1, -.8], [-.36, -.8], [.36, -.8], [1.1, -.8]], O = [[0, 1, 2, 3, 4, 5, 6], [0, 1, 3, 4, 2, 5, 6]], L = [1, 2, 3, 4, 5, 6].map(i => ({ p: [N[(i - 1) >> 1], N[i]], v: 0, h: .26, w: .035 })); return wires(L, { add: (x, y, t) => { const k = cycle(t, 18, .75), o = O[k < 9 ? 0 : 1], n = k % 9; return max(...N.map(([a, b], i) => disc(x, y, a, b, .19) * (o.indexOf(i) <= n ? .95 : .42))); } }); }, make: 1, w: 1.4 },   // breadth first, then depth first
    a5: { f: (x, y, t, a) => { const B = ['1238_4765', '12384_765', '12_843765', '1_2843765'], b = [0, 1, 2, 3, 2, 1][cycle(t, 6, 1.4)], u = (x + .99) / .66, v = (.99 - y) / .66, i = floor(u), j = floor(v); return i < 0 || j < 0 || i > 2 || j > 2 || B[b][j * 3 + i] === '_' ? 0 : ss(.03, .12, min(.5 - abs(u - i - .5), .5 - abs(v - j - .5))) * (B[b][j * 3 + i] === '4' ? .95 : .55); }, w: 1.12 },   // the 8-puzzle: a tile moves into the gap
    a6: { f: (x, y, t) => { const M = [4, 0, 2, 6, 3, 5, 1, 7, 8], n = min(9, cycle(t, 12, .9)); let o = abs(x) < 1 && abs(y) < 1 && (abs(abs(x) - .34) < .035 || abs(abs(y) - .34) < .035) ? .34 : 0; for (let k = 0; k <= n && k < 9; k++) { const cx = (M[k] % 3 - 1) * .68, cy = (1 - floor(M[k] / 3)) * .68, u = x - cx, v = y - cy; o = max(o, k % 2 ? ring(x, y, cx, cy, .17, .035) * .62 : abs(u) < .23 && abs(v) < .23 ? (1 - ss(.045, .08, min(abs(u - v), abs(u + v)) * .707)) * .96 : 0); } return o; }, w: 1.12 },   // X and O
  };

  /* ---------- drawing ---------- */
  const VS = `#version 300 es
in vec3 p,n;in vec2 o;in vec4 s;uniform mat4 M;uniform vec4 B;uniform mat3 R;out vec3 N,W;out vec4 S;out vec3 Q;
void main(){vec3 w;if(B.w>0.){Q=p;N=R*p;w=B.xyz+N*B.w;S=vec4(w.y+9.,1.,0.,0.);}else{Q=vec3(0);N=n;w=vec3(o.x+p.x,p.y<0.?-2.:s.x+p.y,o.y+p.z);S=s;}W=w;gl_Position=M*vec4(w,1.);}`;
  const FS = `#version 300 es
precision highp float;in vec3 N,W,Q;in vec4 S;uniform vec3 c0,c1,c2,cb,bg,E;uniform float far,ball;out vec4 F;
void main(){vec3 n=normalize(N),V=normalize(E-W),L=normalize(vec3(-.55,.95,.35));vec3 c=mix(c0,c1,smoothstep(.06,.5,S.w));c=mix(c,c2,smoothstep(.7,.84,S.w));
if(ball>0.)c=abs(Q.y)<.2?vec3(1.):cb;float d=max(dot(n,L),0.),dep=ball>0.?0.:clamp((S.x-W.y)/2.6,0.,1.);
float lit=(.5+.62*d*(1.-S.z*.75))*S.y*(1.-.5*dep);c*=lit;c+=pow(max(dot(n,normalize(L+V)),0.),ball>0.?60.:34.)*(ball>0.?.75:.28)*(1.-S.z);
c=mix(c,bg,smoothstep(.55,1.15,length(W.xz)/far)*.55);F=vec4(c,1.);}`;
  const rgb = s => { s = s.trim().replace('#', ''); if (s.length === 3) s = [...s].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16) / 255); };
  const mesh = () => { const S = 12, V = [], I = [], P = [[.45, -1, 1, 0], [.45, 0, 1, 0], [.415, .11, .72, .7], [.29, .19, .36, .93], [0, .23, 0, 1]]; P.forEach(([r, y, a, b]) => { for (let i = 0; i <= S; i++) { const u = i / S * 2 * PI; V.push(r * cos(u), y, r * sin(u), a * cos(u), b, a * sin(u)); } }); for (let j = 0; j < 4; j++) for (let i = 0; i < S; i++) { const a = j * (S + 1) + i, b = a + S + 1; I.push(a, b, a + 1, a + 1, b, b + 1); } return [V, I]; };
  const ballMesh = () => { const S = 28, T = 16, V = [], I = []; for (let j = 0; j <= T; j++) for (let i = 0; i <= S; i++) { const a = j / T * PI, u = i / S * 2 * PI, q = [sin(a) * cos(u), cos(a), sin(a) * sin(u)]; V.push(...q, ...q); } for (let j = 0; j < T; j++) for (let i = 0; i < S; i++) { const a = j * (S + 1) + i, b = a + S + 1; I.push(a, a + 1, b, a + 1, b + 1, b); } return [V, I]; };

  return function (cv, o = {}) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    const api = { ok: !!gl, show() {}, wave() {}, launch(cb) { cb(); }, look() {} }; if (!gl) { cv.hidden = true; return api; }
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; };
    let pr, u, A, vaP, vaB, nP, nB, inst;
    function init() {
      pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
      u = n => gl.getUniformLocation(pr, n); u = Object.fromEntries(['M', 'B', 'R', 'c0', 'c1', 'c2', 'cb', 'bg', 'E', 'far', 'ball'].map(n => [n, gl.getUniformLocation(pr, n)])); A = n => gl.getAttribLocation(pr, n);
      const put = ([V, I]) => { const va = gl.createVertexArray(); gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW); [['p', 0], ['n', 12]].forEach(([a, f]) => { gl.enableVertexAttribArray(A(a)); gl.vertexAttribPointer(A(a), 3, gl.FLOAT, false, 24, f); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), gl.STATIC_DRAW); return [va, I.length]; };
      [vaP, nP] = put(mesh()); inst = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, inst); [['o', 2, 0], ['s', 4, 8]].forEach(([a, n, f]) => { gl.enableVertexAttribArray(A(a)); gl.vertexAttribPointer(A(a), n, gl.FLOAT, false, 24, f); gl.vertexAttribDivisor(A(a), 1); });
      [vaB, nB] = put(ballMesh()); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.frontFace(gl.CW); gl.cullFace(gl.BACK); gl.disable(gl.CULL_FACE);
    }
    init(); cv.addEventListener('webglcontextlost', e => { e.preventDefault(); live = false; }); cv.addEventListener('webglcontextrestored', () => { init(); size(true); kick(); });

    let W = 0, H = 0, cols = 40, unit = 10, amp = 3, nx = 0, nz = 0, x0 = 0, z0 = 0, half = [1, 1], h = new Float32Array(0), v, tg, vis = [], buf, cam = {}, col = {}, T = 0, now = 0, live = false, seen = true, slow = 0, scale = 1;
    let lag = .014, cur = null, old = null, since = -9, from = [0, 0], ptr = null, waves = [], lift = 0, dolly = 0, par = [0, 0], ball = null;
    const PITCH = (o.pitch || 56) * PI / 180, FOV = 24 * PI / 180;
    function look() { const c = getComputedStyle(document.documentElement); for (const [k, n] of [['c0', '--p0'], ['c1', '--p1'], ['c2', '--p2'], ['cb', '--ball'], ['bg', '--pb']]) col[k] = rgb(c.getPropertyValue(n) || '#888888'); if (!live) frame(performance.now()); }
    const basis = () => { const a = PITCH + par[1] * .06, b = par[0] * .09, D = cam.d * (1 - dolly * .55), b3 = [sin(b) * cos(a), sin(a), cos(b) * cos(a)], r = [cos(b), 0, -sin(b)], up = [-sin(b) * sin(a), cos(a), -cos(b) * sin(a)]; return { e: b3.map(k => k * D), f: b3.map(k => -k), r, up }; };
    const ray = (px, py) => { const B = basis(), k = tan(FOV / 2), a = (px / W * 2 - 1 - cam.ox) * k * W / H, b = (1 - py / H * 2 - cam.oy) * k, d = [0, 1, 2].map(i => B.f[i] + B.r[i] * a + B.up[i] * b), s = -(B.e[1] - .5) / d[1]; return [B.e[0] + d[0] * s, B.e[2] + d[2] * s]; };
    const make = q => { if (!q) return null; const k = SHAPES[q.n], a = half[0] / unit; if (k && k.text === undefined) { const f = k.make ? k.f() : k.f, z = min(1, a / (k.w || 1.12)); return { ...q, f: (x, y, t) => f(x / z, y / z, t, a / z), ball: k.ball }; }
      const clock = /^\d+:\d\d$/.test(q.n), tall = clock && half[0] < half[1] * 1.25, lines = (k ? k.text : tall ? q.n.replace(':', '\n') : q.n).split('\n'), cw = max(8, round(half[0] * 2)), ch = max(6, round(half[1] * 2)), s = 6, c = document.createElement('canvas'); c.width = cw * s; c.height = ch * s; const g = c.getContext('2d', { willReadFrequently: true }); let fs = ch * s / lines.length * 1.02; const F = n => `700 ${n}px Lexend, sans-serif`; g.font = F(fs); fs *= min(1, cw * s * .98 / max(...lines.map(l => g.measureText(l).width))); g.font = F(fs); g.textAlign = 'center'; g.fillStyle = '#000';
      if (clock && !tall) { const L = [...q.n], d = 1, cn = .5, tot = L.length - 1 + cn, cwd = cw * s * .98 / tot; fs = min(ch * s * 1.02, cwd / .66); g.font = F(fs); const m = g.measureText('0'), y = ch * s / 2 + m.actualBoundingBoxAscent / 2, wd = min(cwd, fs * .68); let X = cw * s / 2 - wd * tot / 2; for (const c of L) { const w = c === ':' ? wd * cn : wd * d; g.fillText(c, X + w / 2, y); X += w; } }   // a clock: every digit keeps its place
      else lines.forEach((l, i) => { const m = g.measureText(l); g.fillText(l, cw * s / 2, ch * s / 2 + (i - (lines.length - 1) / 2) * fs * .98 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); });
      const D = g.getImageData(0, 0, cw * s, ch * s).data, G = new Float32Array(cw * ch); for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) { let a = 0; for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) a += D[((j * s + y) * cw * s + i * s + x) * 4 + 3]; G[j * cw + i] = ss(.25, .72, a / (s * s * 255)); }
      return { ...q, f: (x, y) => { const i = round(x * unit + cw / 2 - .5), j = round(-y * unit + ch / 2 - .5); return i < 0 || j < 0 || i >= cw || j >= ch ? 0 : G[j * cw + i] * .92; } }; };
    function size(force) {
      const w = cv.clientWidth, hh = cv.clientHeight; if (!w || !hh || (!force && w === W && hh === H)) return; W = w; H = hh; const r = min(devicePixelRatio || 1, 2) * scale; cv.width = round(W * r); cv.height = round(H * r); gl.viewport(0, 0, cv.width, cv.height);
      const px = o.band ? cl(W / 74, 7.5, 11) : cl(W / 74, 8.4, 21), c = o.center ? o.center(W, H) : [0, 0, 1, 1]; cols = W / px; cam = { ox: c[0], oy: c[1], d: cols / 2 / (tan(FOV / 2) * W / H) };
      half = [cols / 2 * c[2], cols / 2 * H / W / sin(PITCH) * c[3]]; unit = min(half[0], half[1]) * .96; amp = cl(unit * .34, 2.4, 6.6);
      const P = par; par = [0, 0]; const K = [ray(-30, -30), ray(W + 30, -30), ray(-30, H + 60), ray(W + 30, H + 60)]; par = P; x0 = floor(min(...K.map(k => k[0]))) - 2; z0 = floor(K[0][1]) - 2; nx = min(260, Math.ceil(-x0 * 1 + max(...K.map(k => k[0]))) + 3); nz = min(200, Math.ceil(K[2][1] - z0) + 4);
      const n = nx * nz; h = new Float32Array(n); v = new Float32Array(n); tg = new Float32Array(n); vis = []; for (let j = 0; j < nz; j++) { const z = z0 + j, k = cl((z - K[0][1]) / (K[2][1] - K[0][1])), l = K[0][0] + (K[2][0] - K[0][0]) * k - 2.5, rr = K[1][0] + (K[3][0] - K[1][0]) * k + 2.5; for (let i = 0; i < nx; i++) if (x0 + i >= l && x0 + i <= rr) vis.push(j * nx + i); }
      buf = new Float32Array(vis.length * 6); cur = make(cur); old = null; target(); for (let i = 0; i < n; i++) h[i] = o.high && since < 0 ? amp * 2 : tg[i]; ball = null;
    }
    const at = (f, x, z) => f ? f.f(x / unit, -z / unit, T) : 0;
    function target() {
      for (const q of vis) { const x = x0 + q % nx, z = z0 + floor(q / nx), late = old || since > now - 3 ? hypot(x - from[0], z - from[1]) * lag : 0; let y = at(now - since > late ? cur : old, x, z) * amp + .05 * sin(x * .5 + T * 1.2) * cos(z * .4 + T);
        if (ptr) { const d = hypot(x - ptr[0], z - ptr[1]); y += (d < 8 ? -exp(-d * d / 5) * (ptr[2] ? 3.4 : 1.7) + exp(-((d - 3.6) ** 2) / 1.6) * (ptr[2] ? 1.1 : .45) : 0); }
        for (const w of waves) { const d = hypot(x - w[0], z - w[1]), k = d - (now - w[2]) * 34; if (abs(k) < 5) y += w[3] * exp(-k * k / 5) * exp(-d * .028); }
        tg[q] = y + lift * amp * 1.5; }
    }
    const G = (x, z) => { const i = cl(round(x - x0), 1, nx - 2), j = cl(round(z - z0), 1, nz - 2), q = j * nx + i; return (h[q] * 2 + h[q - 1] + h[q + 1] + h[q - nx] + h[q + nx]) / 6; };
    function roll(dt) {
      if (!cur?.ball || lift) { ball = null; return; } ball ??= { x: unit * .5, z: -unit * .45, vx: 0, vz: 0, y: amp * 3, R: [1, 0, 0, 0, 1, 0, 0, 0, 1], r: cl(unit * .1, 1.3, 2.2) }; const b = ball, e = .8, gx = (at(cur, b.x + e, b.z) - at(cur, b.x - e, b.z)) * amp / (2 * e), gz = (at(cur, b.x, b.z + e) - at(cur, b.x, b.z - e)) * amp / (2 * e);
      let ax = -gx * 46 - b.vx * .55, az = -gz * 46 - b.vz * .55; const d0 = hypot(b.x, b.z); if (d0 > unit * .8) { ax -= b.x / d0 * 60; az -= b.z / d0 * 60; } if (ptr) { const dx = b.x - ptr[0], dz = b.z - ptr[1], d = hypot(dx, dz) || 1; if (d < 5) { ax += dx / d * 150 * (1 - d / 5); az += dz / d * 150 * (1 - d / 5); } } for (const w of waves) { const dx = b.x - w[0], dz = b.z - w[1], d = hypot(dx, dz) || 1; if (abs(d - (now - w[2]) * 34) < 2.5) { ax += dx / d * 130; az += dz / d * 130; } }
      b.vx += ax * dt; b.vz += az * dt; const s = hypot(b.vx, b.vz), k = s > 30 ? 30 / s : 1; b.vx *= k; b.vz *= k; b.x += b.vx * dt; b.z += b.vz * dt; const gy = G(b.x, b.z) + b.r * .92 + .2; b.y += (gy - b.y) * min(1, dt * (gy > b.y ? 22 : 9));
      const a = s * k * dt / b.r; if (a > 1e-4) { const X = b.vz / s, Z = -b.vx / s, C = cos(a), Sn = sin(a), D = 1 - C, m = [C + X * X * D, -Z * Sn, X * Z * D, Z * Sn, C, -X * Sn, X * Z * D, X * Sn, C + Z * Z * D], R = b.R; b.R = [0, 1, 2].flatMap(i => [0, 1, 2].map(j => m[i * 3] * R[j] + m[i * 3 + 1] * R[3 + j] + m[i * 3 + 2] * R[6 + j])); }
    }
    function step(dt) {
      T += dt; now += dt; waves = waves.filter(w => now - w[2] < 3); target(); const n = dt > .02 ? 2 : 1, d = dt / n; for (let s = 0; s < n; s++) for (const q of vis) { v[q] += ((tg[q] - h[q]) * 170 - v[q] * 17) * d; h[q] += v[q] * d; } roll(dt);
      const c = [(ptr?.[3] ?? 0), (ptr?.[4] ?? 0)]; par = par.map((p, i) => p + (c[i] - p) * min(1, dt * 4));
    }
    function draw() {
      let k = 0; const at1 = (q, dx, dz) => { const r = q + dz * nx + dx; return r >= 0 && r < h.length ? h[r] : 0; };
      for (const q of vis) { const y = h[q], x = x0 + q % nx, z = z0 + floor(q / nx); let s = 0; for (let i = 1; i < 6; i++) s = max(s, at1(q, -i, i < 3 ? 0 : 1) - y - i * 1.15); const m = (at1(q, 1, 0) + at1(q, -1, 0) + at1(q, 0, 1) + at1(q, 0, -1)) / 4 - y; if (ball) { const d = hypot(x - ball.x + (ball.y - y) * -.35, z - ball.z); s = max(s, (ball.r * 1.15 - d) * .9); }
        buf[k++] = x; buf[k++] = z; buf[k++] = y; buf[k++] = 1 - cl(m * .28, 0, .55); buf[k++] = cl(s * .8); buf[k++] = lift ? max(y / amp, lift) : y / amp; }
      const B = basis(), f = 1 / tan(FOV / 2), n = cam.d * .2, F = cam.d * 3, e = B.e, dt = a => -(a[0] * e[0] + a[1] * e[1] + a[2] * e[2]), b3 = B.f.map(q => -q), Vw = [B.r[0], B.up[0], b3[0], 0, B.r[1], B.up[1], b3[1], 0, B.r[2], B.up[2], b3[2], 0, dt(B.r), dt(B.up), dt(b3), 1], P = [f * H / W, 0, 0, 0, 0, f, 0, 0, -cam.ox, -cam.oy, (F + n) / (n - F), -1, 0, 0, 2 * F * n / (n - F), 0], M = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) M[i * 4 + j] = P[j] * Vw[i * 4] + P[4 + j] * Vw[i * 4 + 1] + P[8 + j] * Vw[i * 4 + 2] + P[12 + j] * Vw[i * 4 + 3];
      gl.useProgram(pr); const w = col.c0.map((c, i) => c * .42 + col.bg[i] * .1); gl.clearColor(...w, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(u.M, false, M); for (const c of ['c0', 'c1', 'c2', 'cb', 'bg']) gl.uniform3fv(u[c], col[c]); gl.uniform3fv(u.E, e); gl.uniform1f(u.far, cols * .75); gl.uniform1f(u.ball, 0); gl.uniform4f(u.B, 0, 0, 0, 0);
      gl.bindVertexArray(vaP); gl.bindBuffer(gl.ARRAY_BUFFER, inst); gl.bufferData(gl.ARRAY_BUFFER, buf, gl.DYNAMIC_DRAW); gl.drawElementsInstanced(gl.TRIANGLES, nP, gl.UNSIGNED_SHORT, 0, vis.length);
      if (ball) { gl.bindVertexArray(vaB); gl.uniform1f(u.ball, 1); gl.uniform4f(u.B, ball.x, ball.y, ball.z, ball.r); gl.uniformMatrix3fv(u.R, true, ball.R); gl.drawElements(gl.TRIANGLES, nB, gl.UNSIGNED_SHORT, 0); }
    }
    let last = 0;
    function frame(n) { if (!W || !col.c0) return; const raw = (n - last) / 1000, dt = min(.034, max(.001, raw)); last = n; step(dt); draw(); if (raw < .5 && raw > .03 && scale > .5) { if (++slow > 40) { slow = 0; scale *= .75; size2(); } } else slow = max(0, slow - 1); }
    const size2 = () => { const r = min(devicePixelRatio || 1, 2) * scale; cv.width = round(W * r); cv.height = round(H * r); gl.viewport(0, 0, cv.width, cv.height); };   // fewer pixels on a slow device
    const loop = n => { if (!seen || document.hidden || !cv.isConnected) { live = false; return; } frame(n); requestAnimationFrame(loop); };
    function kick() { if (calm) { settle(); return; } if (!live && !gl.isContextLost()) { live = true; last = performance.now(); requestAnimationFrame(loop); } }
    function settle() { if (!W || !col.c0) return; old = null; since = now - 99; T = 2; target(); h.set(tg); ball = null; draw(); }

    const where = e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; return [...ray(x, y), x / r.width * 2 - 1, 1 - y / r.height * 2]; };
    if (!calm) {
      cv.addEventListener('pointermove', e => { const [x, z, a, b] = where(e), was = ptr; ptr = [x, z, was?.[2] || false, a, b]; });
      cv.addEventListener('pointerdown', e => { const [x, z, a, b] = where(e); ptr = [x, z, true, a, b]; }); const up = e => { if (ptr?.[2]) api.wave(ptr[0], ptr[1]); ptr = e.pointerType === 'mouse' && e.type === 'pointerup' && ptr ? [ptr[0], ptr[1], false, ptr[3], ptr[4]] : null; };
      cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', () => { ptr = null; }); cv.addEventListener('pointerleave', () => { ptr = null; });
    }
    new IntersectionObserver(E => { seen = E.at(-1).isIntersecting; if (seen) kick(); }).observe(cv); document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
    new ResizeObserver(() => { size(); if (calm) settle(); else kick(); }).observe(cv);
    Object.assign(api, { look,
      show(n, x = 0, z = 0) { if (cur?.n === n) return; lag = cur && /^\d+:/.test(cur.n) && /^\d+:/.test(n) ? .002 : .014; old = cur; cur = W ? make({ n }) : { n }; since = now; from = [x, z]; ball = null; kick(); },
      wave(x = 0, z = 0, p = 1) { waves.push([x, z, now, amp * .8 * p]); if (waves.length > 6) waves.shift(); },
      launch(cb) { if (calm) { cb(); return; } const t0 = performance.now(), go = () => { const k = cl((performance.now() - t0) / 520); lift = k * k; dolly = k * k * k; if (k < 1) requestAnimationFrame(go); else cb(); }; go(); setTimeout(() => { if (lift < 1) cb(); }, 900); },
      land() { lift = 0; dolly = 0; } });
    look(); size(); kick(); document.fonts?.load('700 20px Lexend').then(() => { if (cur && W) { const q = make(cur); if (q) cur = q; if (calm) settle(); } }).catch(() => {});
    return api;
  };
})();
