/* =====================================================================
   MÓDULO 9 — PARTÍCULAS: sprites animados, pixels, cápsulas, destroços
   ===================================================================== */
const Debris = {
  C: { wood: R.wood, metal: R.steel, brick: null, stone: R.stone, red: R.red, iron: R.iron, plum: R.plum, yellow: R.yellow, sand: R.sand, sal: R.sal, org: R.org, barro: R.barro, cacto: R.cacto, pedra: R.pedra, oco: R.oco },
  get(k, v, i) { return spr(`db:${k}:${v}:${i}`, () => { const C = this.C[k] || THEMES[k]?.brick || R.stone, P = new Pix(14, 14, 7, 7), g = RNG(v * 9 + 2), a = i * Math.PI / 4, w = g(2, 5), h = g(1.5, 3.4), c = Math.cos(a), s = Math.sin(a); P.poly([[-w, -h], [w, -h * g(.4, 1)], [w * g(.5, 1), h], [-w * g(.6, 1), h]].map(([x, y]) => [x * c - y * s, x * s + y * c]), (x, y) => C[clamp(2 - Math.round((x + y) / 3), 0, 4)]); return P.outline(); }); }
};
class Particles {
  constructor(w) { this.w = w; this.a = []; }
  add(p) { if (this.a.length > 640) this.a.shift(); p.t = -(p.delay || 0); this.a.push(p); return p; }
  boom(x, y, s, delay = 0) { this.add({ k: 'an', x, y, f: i => Boom.get(s, i, v), n: Boom.N, d: s === 2 ? 3 : 2.4, vx: 0, vy: -.12, delay }); const v = irnd(0, 1); }
  puff(x, y, vx = 0, vy = -.3, tone = 'smoke', d = 3, delay = 0) { const v = irnd(0, 4); this.add({ k: 'an', x, y, vx, vy, f: i => Boom.puff(i, v, tone), n: 8, d, delay, drag: .95 }); }
  splash(x, y) { this.add({ k: 'an', x, y, vx: 0, vy: 0, f: i => Boom.splash(i), n: 8, d: 2.4 }); for (let i = 0; i < 6; i++) this.dot(x, y - 2, rnd(-1.6, 1.6), rnd(-3, -1), R.glass, 30); Sound.play('splash'); }
  dot(x, y, vx, vy, C, life = 24, g = .15, sz = 1) { this.add({ k: 'px', x, y, vx, vy, C, life, g, sz }); }
  sparks(x, y, dir = 0, n = 6, C = R.magia) { for (let i = 0; i < n; i++) { const a = dir + rnd(-1.1, 1.1), v = rnd(1, 3.6); this.dot(x, y, Math.cos(a) * v, Math.sin(a) * v - .6, C, irnd(8, 22)); } }
  casing() { return;  this.add({ k: 'cs', x, y, vx: -f * rnd(.6, 1.7), vy: rnd(-3, -1.9), g: .22, rot: rnd(8), rv: rnd(.3, .7), life: 70, big }); }
  debris(x, y, k, n = 6, pw = 1) { for (let i = 0; i < n; i++) this.add({ k: 'db', x: x + rnd(-5, 5), y: y + rnd(-5, 5), vx: rnd(-2, 2) * pw, vy: rnd(-4.4, -1) * pw, g: .22, rot: rnd(8), rv: rnd(-.5, .5), m: k, v: irnd(0, 5), life: irnd(50, 100) }); }
  text(x, y, s, c = '#ffe45e') { this.add({ k: 'tx', x, y, vx: 0, vy: -.5, s, c, life: 46 }); }
  hat(x, y, type, dir) { this.add({ k: 'ht', x, y, vx: dir * rnd(.5, 1.6), vy: rnd(-5, -3.4), g: .2, rot: 0, rv: rnd(.2, .5) * (dir || 1), type, life: 110 }); }
  update() {
    const m = this.w.map; for (let i = this.a.length - 1; i >= 0; i--) {
      const p = this.a[i]; p.t++; if (p.t < 0) continue; if (p.k === 'an') { if (p.t >= p.n * p.d) { this.a.splice(i, 1); continue; } p.x += p.vx; p.y += p.vy; if (p.drag) { p.vx *= p.drag; } continue; }
      if (p.t > p.life) { this.a.splice(i, 1); continue; } p.vy += p.g || 0; p.x += p.vx; p.y += p.vy; if (p.rv) p.rot += p.rv;
      if (p.k === 'cs' || p.k === 'db' || p.k === 'ht') { if (p.vy > 0 && Phys.point(m, p.x, p.y + 2)) { p.y -= p.vy; if (p.vy > 1.3) { p.vy *= -.42; p.vx *= .6; p.rv *= .6; } else { p.vy = 0; p.vx = 0; p.rv = 0; p.g = 0; } } }
      else if (p.k === 'px' && p.g && Phys.point(m, p.x, p.y)) { p.vy *= -.4; p.vx *= .7; p.y += p.vy * 2; }
    }
  }
  draw(g, cx, cy) {
    for (const p of this.a) {
      if (p.t < 0) continue; const x = Math.round(p.x - cx), y = Math.round(p.y - cy); if (x < -90 || x > VW + 90 || y < -90 || y > VH + 90) continue;
      if (p.k === 'an') p.f(Math.min(p.n - 1, p.t / p.d | 0)).draw(g, x, y); else if (p.k === 'px') { g.fillStyle = css(p.C[clamp(Math.floor((1 - p.t / p.life) * p.C.length), 0, p.C.length - 1)]); g.fillRect(x, y, p.sz, p.sz); }
      else if (p.k === 'tx') Font.draw(g, p.s, x, y, p.c, { align: 'c' }); else if (p.t > p.life - 20 && p.t & 2) continue; else if (p.k === 'cs') Items.casing(0).draw(g, x, y); else if (p.k === 'db') Debris.get(p.m, p.v, (Math.floor(p.rot) & 7)).draw(g, x, y); else if (p.k === 'ht') Trooper.hatSpr(p.type, Math.floor(p.rot) & 7).draw(g, x, y - 2);
    }
  }
}
