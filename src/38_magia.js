/* =====================================================================
   MÓDULO 38 — MAGIAS COM CORPO: cada uma com forma, impacto, som e
   marca no chão próprios
   ===================================================================== */
/* ---------- sons ---------- */
Object.assign(Sound.lib, {
  beam() { this.noise(.32, .5, 'bandpass', 900, 5200, 0, 1.4); this.tone('triangle', 330, 1320, .26, .2); this.tone('sine', 1980, 2640, .3, .1, .06); },
  mgMare() { this.noise(1.15, .75, 'lowpass', 260, 1700, 0, .7); this.noise(.8, .4, 'bandpass', 2600, 700, .22, .5); this.tone('sine', 70, 44, .9, .5); },
  mgToada() { this.tone('sine', 150, 62, .3, .9); this.noise(.07, .6, 'lowpass', 900, 200); for (let i = 0; i < 6; i++) this.noise(.05, .2, 'highpass', 6200, 9000, .02 + i * .034); },
  mgEspelho() { [1568, 2093, 2637, 3136, 4186].forEach((f, i) => { this.tone('sine', f, f * 1.004, .7, .1, i * .055); this.tone('triangle', f * 2.01, f * 2, .22, .025, i * .055); }); },
  mgCaco() { for (let i = 0; i < 9; i++) this.tone('sine', rnd(2400, 5200), rnd(1900, 4200), rnd(.08, .28), .07, i * rnd(.012, .03)); this.noise(.22, .35, 'highpass', 4200, 8000); },
  mgFita() { this.noise(.16, .4, 'bandpass', 1900, 6400, 0, 2); this.tone('sine', rnd(1150, 1350), rnd(1900, 2200), .12, .08); },
  casco() { this.tone('sine', 120, 42, .13, .6); this.noise(.07, .4, 'lowpass', 700, 120); },
  pingo() { this.noise(.2, .35, 'bandpass', 1500, 420, 0, .8); this.tone('sine', rnd(520, 760), rnd(180, 260), .12, .12); }
});
/* ---------- o que fica no chão ---------- */
const Marca = {
  L: [], poe(k, x, z, o = {}) { const y = Lugar.alt(x, z); if (y === null && !Praca.palco) return null; const m = { k, x, z, y: (y ?? (Praca.p.y || 0)) + .036 + (this.n = ((this.n || 0) + 1) % 9) * .0022, t: 0, d: 4, s: Math.random() * 999 | 0, g: 0, r: .5, ...o }; this.L.push(m); if (this.L.length > 46) this.L.shift(); return m; },
  passo(dt) { for (const m of this.L) m.t += dt; this.L = this.L.filter(m => m.t < m.d); },
  pinta(S) {
    const n = [0, 1, 0], X = Praca.cam.x, Z = Praca.cam.z, tri = (a, b, c, m, w) => { S.vt(a, n, m, w); S.vt(b, n, m, w); S.vt(c, n, m, w); }, quad = (a, b, c, d, m, w) => { tri(a, b, c, m, w); tri(a, c, d, m, w); };
    for (const m of this.L) {
      if (Math.abs(m.x - X) > 12 || Math.abs(m.z - Z) > 12) continue; const a = 9 + clamp((m.d - m.t) / (m.d * .55), 0, 1) * clamp(m.t * 9, 0, 1) * (m.a ?? 1), y = m.y, h = i => hash2(m.s + i * 7, m.s * 3 + i), c = Math.cos(m.g), s = Math.sin(m.g);
      const mancha = (r, mt, w, N = 11, e = .72) => { const P = i => { const q = (i % N) / N * TAU, R = r * (.72 + h(i % N) * .5); return [m.x + Math.cos(q) * R, y, m.z + Math.sin(q) * R * e]; }; for (let i = 0; i < N; i++) tri([m.x, y, m.z], P(i + 1), P(i), mt, w); };
      if (m.k === 'agua') { const g = Math.min(1, m.t * 5); mancha(m.r * g, T_('agua'), Math.min(a, 9.9)); m.y += .001; const N = 11; for (let i = 0; i < N; i++) { const q0 = i / N * TAU, q1 = (i + 1) / N * TAU, R = j => m.r * g * (.72 + h(j % N) * .5), p = (q, r) => [m.x + Math.cos(q) * r, y + .004, m.z + Math.sin(q) * r * .72]; quad(p(q0, R(i) * .86), p(q1, R(i + 1) * .86), p(q1, R(i + 1)), p(q0, R(i)), T_('espuma'), 9 + (a - 9) * clamp(1.2 - m.t * .5, 0, .8)); } m.y -= .001; for (let i = 0; i < 3; i++) { const f = Math.sin(Praca.t * 2 + i * 2 + m.s), l = m.r * .24, x = m.x + (h(i + 20) - .5) * m.r, z = m.z + (h(i + 30) - .5) * m.r * .7; if (f > .2) quad([x - l, y + .005, z], [x + l, y + .005, z], [x + l * .8, y + .005, z + .035], [x - l * .7, y + .005, z + .035], T_('risco'), Math.min(a, 9.9)); } }
      if (m.k === 'corte') { const L = Math.hypot(m.x1 - m.x, m.z1 - m.z); if (L < .1) continue; const d = [(m.x1 - m.x) / L, (m.z1 - m.z) / L], N = Math.max(3, L / .4 | 0), P = (i, l) => { const u = i / N, j = (h(i) - .5) * .16; return [lerp(m.x, m.x1, u) - d[1] * (l + j), y, lerp(m.z, m.z1, u) + d[0] * (l + j)]; }, q = clamp(1 - m.t / 1.3, 0, 1); for (let i = 0; i < N; i++) { const w0 = .17 * Math.sin((i + .25) / (N + .5) * Math.PI), w1 = .17 * Math.sin((i + 1.25) / (N + .5) * Math.PI); quad(P(i, -w0), P(i + 1, -w1), P(i + 1, w1), P(i, w0), T_('tinta'), a); if (q > 0) quad(P(i, -w0 * .62), P(i + 1, -w1 * .62), P(i + 1, w1 * .62), P(i, w0 * .62), T_('aceso'), 9 + q); } }
      if (m.k === 'onda') { const N = 30, r = m.r; for (let i = 0; i < N; i++) { if (h(i) < .22) continue; const q0 = i / N * TAU, q1 = (i + .86) / N * TAU, w = .06 + h(i + 40) * .13, p = (q, R) => [m.x + Math.cos(q) * R, y, m.z + Math.sin(q) * R]; quad(p(q0, r - w), p(q1, r - w), p(q1, r), p(q0, r), T_(i % 3 ? 'areia' : 'tinta'), Math.min(a, 9.85)); if (h(i + 80) > .6) tri(p(q0, r), p(q0 + .05, r), p(q0 + .02, r + .3 + h(i) * .3), T_('tinta'), a); } }
      if (m.k === 'casco') for (const q of [-1, 1]) { const bx = m.x + c * q * .2, bz = m.z - s * q * .2, N = 7; for (let i = 0; i < N; i++) { const A = i / N * TAU, B = (i + 1) / N * TAU, p = (g, r) => { const f = Math.cos(g) * r, l = Math.sin(g) * r * .7; return [bx + s * f + c * l, y, bz + c * f - s * l]; }; tri([bx, y, bz], p(A, .13), p(B, .13), T_('tinta'), Math.min(a, 9.8)); } }
      if (m.k === 'caco') for (let i = 0; i < 8; i++) { const q = h(i) * TAU, r = m.r * (.2 + h(i + 9) * .9), l = .05 + h(i + 18) * .08, x = m.x + Math.cos(q) * r, z = m.z + Math.sin(q) * r * .8, g = h(i + 27) * TAU, br = Math.sin(Praca.t * 3 + i * 2.1 + m.s) > .75; tri([x + Math.cos(g) * l, y, z + Math.sin(g) * l], [x + Math.cos(g + 2.3) * l * .8, y, z + Math.sin(g + 2.3) * l * .8], [x + Math.cos(g + 4) * l, y + .03, z + Math.sin(g + 4) * l], T_(br ? 'risco' : i % 3 ? 'azulC' : 'aco'), a); }
      if (m.k === 'fitas') for (let i = 0; i < 6; i++) { const q = h(i) * TAU, r = m.r * h(i + 9), x = m.x + Math.cos(q) * r, z = m.z + Math.sin(q) * r * .8, g = h(i + 27) * TAU, dx = Math.cos(g), dz = Math.sin(g); for (let j = 0; j < 3; j++) { const p = (u, l) => [x + dx * (u - 1.5) * .12 - dz * (l + Math.sin(u * 2.2 + i) * .05), y + (j === 1 ? .012 : 0), z + dz * (u - 1.5) * .12 + dx * (l + Math.sin(u * 2.2 + i) * .05)]; quad(p(j, -.028), p(j + 1, -.028), p(j + 1, .028), p(j, .028), T_(CORFITA[(i + m.s) % 6]), a); } }
      if (m.k === 'cinza') mancha(m.r, T_('tinta'), Math.min(a, 9.6), 9);
    }
  }
};
/* ---------- impacto de cada elemento ---------- */
const Elemento = {
  de: { clarao: 'luz', toada2: 'som', mare2: 'agua', fita: 'fita', espelhos2: 'espelho' },
  bate(el, x, z, e, forte) {
    const W = Praca, n = forte ? 1 : .6, p = (k, f) => { for (let i = 0; i < k * n; i++) { const a = rnd(0, TAU); W.pt({ x: x + rnd(-.1, .1), y: 1.05 + rnd(-.2, .2), z: z + rnd(-.1, .1), ...f(Math.cos(a), Math.sin(a)) }); } };
    if (el === 'agua') { p(22, (c, s) => ({ vx: c * rnd(.8, 3.2), vy: rnd(1.6, 4.4), vz: s * rnd(.8, 3.2), g: 10, l: rnd(.4, .8), s: rnd(.035, .075), m: T_(pick(['espuma', 'marco', 'azulC'])), some: 1 })); Sound.play('pingo'); W.luz(x, 1, z, 2.6, [.4, .9, 1], .35, .16); Marca.poe('agua', e.x, e.z, { r: .6, d: 3.4 }); }
    else if (el === 'som') { p(13, (c, s) => ({ vx: c * rnd(1.5, 4), vy: rnd(.6, 2.6), vz: s * rnd(1.5, 4), g: 5, l: rnd(.3, .6), s: rnd(.05, .09), m: T_(pick(['rubro', 'ouro', 'branco', 'anil'])), gira: rnd(8, 16) })); W.po(e.x, e.z, 6); W.luz(x, 1, z, 2.6, [1, .8, .4], .35, .14); }
    else if (el === 'espelho') { p(12, (c, s) => ({ vx: c * rnd(1, 3.6), vy: rnd(1, 3.4), vz: s * rnd(1, 3.6), g: 8, l: rnd(.4, .8), s: rnd(.04, .08), m: T_(pick(['azulC', 'risco', 'aco'])), gira: rnd(10, 20), chao: 1 })); Sound.play('luz'); W.luz(x, 1.1, z, 2.6, [.8, .95, 1], .4, .14); }
    else if (el === 'boi') { p(20, (c, s) => ({ vx: c * rnd(1, 4), vy: rnd(1.6, 4.6), vz: s * rnd(1, 4), g: 11, l: rnd(.5, 1), s: rnd(.05, .11), m: T_(pick(['terra', 'terra', 'grama', 'flor', 'ouro'])), gira: rnd(4, 10), chao: 1 })); W.luz(x, .9, z, 2.8, [1, .7, .35], .35, .14); Marca.poe('cinza', e.x, e.z, { r: .5, d: 3, a: .7 }); }
    else if (el === 'fita') { p(9, (c, s) => ({ vx: c * rnd(1, 3), vy: rnd(1, 3), vz: s * rnd(1, 3), g: 4, a: .96, l: rnd(.6, 1.2), s: rnd(.05, .08), m: T_(pick(CORFITA)), gira: rnd(6, 12), chao: 1 })); W.faisca(x, 1.1, z, 5, 'riscoR'); if (Math.random() < .6) Marca.poe('fitas', e.x, e.z, { r: .55, d: 4 }); }
    else { p(12, (c, s) => ({ vx: c * rnd(1, 4.4), vy: rnd(.6, 3), vz: s * rnd(1, 4.4), g: 7, l: rnd(.2, .5), s: rnd(.03, .06), m: T_(pick(['aceso', 'risco'])), risca: 1 })); W.luz(x, 1, z, 2.6, [.5, 1, .85], .4, .14); }
    if (e && e.f && el !== 'fita') W.retalho(e, 3);
  }
};
{ const v = Magias.fere; Magias.fere = function (W, m, e, d, q, src, fatal) { if (e.morto || (m.foi.has && m.foi.has(e))) return false; if (m.foi.add) m.foi.add(e); return e.leva({ quebra: q, forte: 1, fatal, el: Elemento.de[m.k] || 'luz' }, src, d * (W.forca || 1)); }; }
/* ---------- soltar ---------- */
Object.assign(MAGIA, {
  facao(W, p) { const s = Math.sin(p.g), c = Math.cos(p.g), x = p.x + s * .8, z = p.z + c * .8, m = { k: 'clarao', x, z, g: p.g, t: 0, foi: new Set() }; m.mc = Marca.poe('corte', x, z, { x1: x, z1: z, d: 4.6 }); W.magias.push(m); Sound.play('beam'); W.treme(.12); W.luz(p.x + s, 1, p.z + c, 3.6, [.5, 1, .85], .3 + .3 * Cena3.noite, .24); },
  boi(W, p) { W.soltaBoi(p); Sound.play('stomp'); this.b0 = 0; },
  espadas(W, p) { p.emb = { n: 0, t: 9, foi: null }; p.inv = 1.4; Sound.play('mgFita'); },
  pandeiro(W, p) { W.magias.push({ k: 'toada2', x: p.x, z: p.z, t: 0, b: 0, foi: new Set() }); },
  estandarte(W, p) { const s = Math.sin(p.g), c = Math.cos(p.g); W.magias.push({ k: 'mare2', x: p.x + s * .5, z: p.z + c * .5, g: p.g, t: 0, an: 0, foi: new Set() }); Sound.play('mgMare'); W.treme(.2); },
  mestre(W, p) { W.magias = W.magias.filter(m => m.k !== 'espelhos2'); W.magias.push({ k: 'espelhos2', t: 0, foi: new Map(), br: [0, 0, 0, 0, 0] }); Sound.play('mgEspelho'); W.luz(p.x, 1.4, p.z, 4.5, [.8, .95, 1], .35, .5); }
});
const RITMO = [0, .32, .64], ESP_R = 1.62;
/* ---------- um passo ---------- */
{ const v = Magias.passo; Magias.passo = function (dt) {
  v.call(this, dt); const W = Praca, p = W.p; Marca.passo(dt);
  const I = W.investe; if (I) { I.pas = (I.pas || 0) + 10.5 * dt; if (I.pas > .72) { I.pas = 0; Marca.poe('casco', I.x - Math.sin(I.g) * .5, I.z - Math.cos(I.g) * .5, { g: I.g, d: 4.4 }); Sound.play('casco'); for (let i = 0; i < 4; i++) W.pt({ x: I.x + rnd(-.4, .4), y: .1, z: I.z + rnd(-.3, .3), vx: -Math.sin(I.g) * rnd(1, 3), vy: rnd(1.4, 3.2), vz: -Math.cos(I.g) * rnd(1, 3), g: 10, l: rnd(.4, .8), s: rnd(.05, .1), m: T_(pick(['terra', 'terra', 'grama'])), gira: 6, chao: 1 }); } }
  for (const m of W.magias) {
    if (m.k === 'clarao' && m.mc) { m.mc.x1 = m.x; m.mc.z1 = m.z; m.mc.t = Math.min(m.mc.t, .3); }
    if (m.k === 'fita' && !m.som) { m.som = 1; Sound.play('mgFita'); if (m.n % 2) Marca.poe('fitas', lerp(m.x, m.x1, .6), lerp(m.z, m.z1, .6), { r: .8, d: 3.6 }); }
    if (m.k === 'toada2') {
      m.x = p.x; m.z = p.z; while (m.b < 3 && m.t >= RITMO[m.b]) { m.b++; m.foi = new Set(); Sound.play('mgToada'); W.treme(.13); p.b.tranco(1.6, 0, m.b % 2 ? 1.4 : -1.4, -1.4); W.luz(p.x, 1, p.z, 3.4 + m.b * .5, [1, .8, .4], .3 + .25 * Cena3.noite, .28); Marca.poe('onda', p.x, p.z, { r: 1.5 + m.b * .75, d: 3.4 }); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; W.pt({ x: p.x + Math.cos(a) * .5, y: .06, z: p.z + Math.sin(a) * .5, vx: Math.cos(a) * 4.4, vy: rnd(.2, .8), vz: Math.sin(a) * 4.4, g: 1, a: .93, l: rnd(.3, .6), s: rnd(.04, .08), m: T_('lona'), some: 1 }); } }
      const u = m.t - RITMO[m.b - 1], r = .4 + macio(Math.min(1, u / .5)) * 3.5; for (const e of W.ocos) { const d = Math.hypot(e.x - p.x, e.z - p.z); if (Math.abs(d - r) < .5 + e.r) this.fere(W, m, e, 8, 26, { x: m.x, z: m.z, g: 0, vx: 0, vz: 0 }); } if (m.t > 1.3) m.fim = 1;
    }
    if (m.k === 'mare2') {
      const v = 7.2 * dt * (1 - m.t / 1.5), s = Math.sin(m.g), c = Math.cos(m.g); m.x += s * v; m.z += c * v; m.an += v; if (Lugar.alt(m.x, m.z) === null && !W.palco) m.t = Math.max(m.t, .95); if (m.an > .62) { m.an = 0; const l = rnd(-1.3, 1.3); Marca.poe('agua', m.x - s * .6 + c * l, m.z - c * .6 - s * l, { r: rnd(.6, 1.05), d: rnd(3, 4.6) }); }
      for (const e of W.ocos) { if (e.morto) continue; const dx = e.x - m.x, dz = e.z - m.z, f = dx * s + dz * c, l = Math.abs(dx * c - dz * s); if (Math.abs(f) < .8 + e.r && l < 2.2 + e.r) { this.fere(W, m, e, 24, 40, { x: m.x - s, z: m.z - c, g: m.g, vx: 0, vz: 0 }); if (!e.T.chefe) { e.x += s * v * 1.02; e.z += c * v * 1.02; } } } for (const q of W.proj) if (Math.hypot(q.x - m.x, q.z - m.z) < 1.9) q.t = 99;
      if (m.t < 1) for (let i = 0; i < 3; i++) { const l = rnd(-2, 2), b = 1 - (l / 2.5) ** 2; W.pt({ x: m.x + c * l + s * .4, y: rnd(.9, 1.5) * b, z: m.z - s * l + c * .4, vx: s * 3.6 + rnd(-1, 1), vy: rnd(.8, 3), vz: c * 3.6 + rnd(-1, 1), g: 9, a: .985, l: rnd(.4, .8), s: rnd(.03, .07), m: T_(pick(['espuma', 'branco', 'azulC'])), some: 1 }); } if (m.t > 1.12) m.fim = 1;
    }
    if (m.k === 'espelhos2') {
      m.x = p.x; m.z = p.z; for (let i = 0; i < 5; i++) { if (m.br[i] > 0) m.br[i] -= dt * 4; const a = m.t * 2.6 + i * TAU / 5, x = p.x + Math.cos(a) * ESP_R, z = p.z + Math.sin(a) * ESP_R; for (const q of W.proj) if (!q.volta && Math.hypot(q.x - x, q.z - z) < .72) { q.volta = 1; q.t = 0; const n = W.perto(p, 12), b = n ? Math.atan2(n.x - q.x, n.z - q.z) : a; q.vx = Math.sin(b) * 11; q.vz = Math.cos(b) * 11; m.br[i] = 1; Sound.play('parry'); Elemento.bate('espelho', x, z, null, 0); } for (const e of W.ocos) if (!e.morto && Math.hypot(e.x - x, e.z - z) < .5 + e.r && m.t - (m.foi.get(e) ?? -9) > .55) { m.foi.set(e, m.t); m.br[i] = 1; e.leva({ quebra: 9, el: 'espelho' }, { x: p.x, z: p.z, g: 0, vx: 0, vz: 0 }, 9 * (W.forca || 1)); } }
      if (m.t > 7) { m.fim = 1; Sound.play('mgCaco'); for (let i = 0; i < 5; i++) { const a = m.t * 2.6 + i * TAU / 5, x = p.x + Math.cos(a) * ESP_R, z = p.z + Math.sin(a) * ESP_R; Elemento.bate('espelho', x, z, null, 1); Marca.poe('caco', x, z, { r: .5, d: 4.5 }); } }
    }
  }
}; }
/* ---------- desenho ---------- */
{ const v = Magias.pinta; Magias.pinta = function (S, I, quad) {
  Marca.pinta(S); v.call(this, S, I, quad); const W = Praca, p = W.p, t = W.t;
  for (const m of W.magias) {
    if (m.k === 'mare2') onda3d(S, m, t);
    if (m.k === 'toada2') {
      for (let k = 0; k < m.b; k++) { const u = (m.t - RITMO[k]) / .62; if (u < 0 || u > 1) continue; const N = 44, r = .4 + macio(Math.min(1, (m.t - RITMO[k]) / .5)) * 3.5, al = 9 + clamp((1 - u) * 2.1, 0, 1), Y = a => p.y + .34 + Math.sin(a * 9 + k * 2 - m.t * 22) * .24 * (1 - u * .7), P = (a, R, y) => [m.x + Math.cos(a) * R, y, m.z + Math.sin(a) * R]; for (let i = 0; i < N; i++) { const a = i / N * TAU, b = (i + 1) / N * TAU, cor = T_(['rubro', 'ouro', 'branco', 'anil'][(i / 2 | 0) % 4]), f = (q, n, mt, w) => { for (const j of [0, 1, 2, 0, 2, 3]) S.vt(q[j], n, mt, w); }; f([P(a, r - .05, Y(a) - .15), P(b, r - .05, Y(b) - .15), P(b, r + .05, Y(b) + .13), P(a, r + .05, Y(a) + .13)], [Math.cos(a) * .4, .6, .6], cor, al); f([P(a, r - .42, p.y + .05), P(b, r - .42, p.y + .05), P(b, r, p.y + .05), P(a, r, p.y + .05)], [0, 1, 0], T_('riscoO'), Math.min(al, 9.42)); if (i % 4 === 0) { const c = P(a, r + .16, Y(a) + .2), g = t * 16 + i, w = Math.abs(Math.cos(g)) * .1 + .02; S.quad([c[0] - w, c[1] - .09, c[2]], [c[0] + w, c[1] - .09, c[2]], [c[0] + w, c[1] + .09, c[2]], [c[0] - w, c[1] + .09, c[2]], T_(i % 8 ? 'aco' : 'risco'), al); } } }
      /* o pandeiro grande, batido por cima dele */
      const e = macio(clamp(m.t * 7, 0, 1)) * clamp((1.28 - m.t) * 4, 0, 1), q = m.b ? Math.exp(-(m.t - RITMO[m.b - 1]) * 9) : 0; if (e > .02) { const E = 3.3 * e * (1 + q * .12), A = -.62 + q * .3, B = Math.sin(m.t * 5) * .16, ca = Math.cos(A), sa = Math.sin(A), cb = Math.cos(B), sb = Math.sin(B); I.push({ m: discoPand(), o: new Float32Array([cb * E, sb * E, 0, 0, -sb * ca * E, cb * ca * E, -sa * E, 0, -sb * sa * E, cb * sa * E, ca * E, 0, p.x, p.y + 2.75 - q * .5, p.z - .2, 1]), cl: 3, some: .12 + (1 - e) * .8 }); }
    }
    if (m.k === 'espelhos2') for (let i = 0; i < 5; i++) {
      const en = macio(clamp(m.t * 2.6 - i * .12, 0, 1)), a = m.t * 2.6 + i * TAU / 5, R = ESP_R * en, x = p.x + Math.cos(a) * R, z = p.z + Math.sin(a) * R, y = p.y + 1.12 + Math.sin(m.t * 3 + i * 2) * .09, vi = Math.cos(a * 1.5 + m.t * 1.4), w = (.12 + Math.abs(vi) * .17) * en, H = .37 * en, fd = m.t > 6.5 ? 9 + (Math.sin(m.t * 40) > 0 ? .9 : .45) : 0, br = Math.max(0, m.br[i]);
      const n = [0, .45, .85], V = (u, h, d = 0) => [x + u * w, y + h * H * .82, z - h * H * .4 + d], leq = (e, d, mt, N = 12) => { for (let k = 0; k < N; k++) { const A = k / N * TAU, B = (k + 1) / N * TAU; for (const q of [V(0, 0, d), V(Math.cos(A) * e, Math.sin(A) * e, d), V(Math.cos(B) * e, Math.sin(B) * e, d)]) S.vt(q, n, T_(mt), fd); } };
      for (let k = 0; k < 10; k++) { const A = k / 10 * TAU + .15, q = (g, r) => V(Math.cos(g) * r, Math.sin(g) * r, -.012); for (const z2 of [q(A - .16, 1.2), q(A + .16, 1.2), q(A, 1.72)]) S.vt(z2, n, T_(k % 2 ? 'ouro' : 'rubro'), fd); } leq(1.3, 0, 'ouro'); leq(1.02, .015, br > .1 ? 'risco' : 'azulC'); { const d = ((m.t * .7 + i * .2) % 1) * 2.4 - 1.2; for (const [o, l] of [[0, .2], [.34, .08]]) { const q = d + o; if (Math.abs(q) > .75) continue; const k = Math.sqrt(1 - q * q) * .8; for (const j of [V(q - l, -k, .03), V(q + l, -k * .8, .03), V(q + l * .4 + .2, k, .03), V(q - l, -k, .03), V(q + l * .4 + .2, k, .03), V(q - l + .2, k * .8, .03)]) S.vt(j, n, T_('risco'), fd); } }
      for (const s of [-1, 1]) { let px = x + s * w * .5, py = y - H * 1.1; for (let j = 0; j < 4; j++) { const nx = px + Math.sin(t * 6 + j + i) * .035 + s * .012, ny = py - .1; for (const q of [[px - .028, py, z + .05], [px + .028, py, z + .05], [nx + .024, ny, z + .06], [px - .028, py, z + .05], [nx + .024, ny, z + .06], [nx - .024, ny, z + .06]]) S.vt(q, n, T_(CORFITA[(i * 2 + (s > 0)) % 6]), fd); px = nx; py = ny; } }
      /* o sol que cada espelho joga no chão */
      const g = a + .55, rr = (2.5 + Math.sin(m.t * 2 + i) * .25) * en, gx = p.x + Math.cos(g) * rr, gz = p.z + Math.sin(g) * rr, l = .34 + br * .3, yy = (Lugar.alt(gx, gz) ?? p.y) + .05, D = [Math.cos(g), Math.sin(g)], q = (f, h) => [gx + D[0] * f - D[1] * h, yy, gz + D[1] * f + D[0] * h], up = [0, 1, 0], f = (L, mt, w2) => { for (const j of [0, 1, 2, 0, 2, 3]) S.vt(L[j], up, T_(mt), w2); }; f([q(-l, 0), q(0, -l * .6), q(l, 0), q(0, l * .6)], 'riscoO', 9.62 * (fd ? .985 : 1)); f([q(-l * .5, 0), q(0, -l * .3), q(l * .5, 0), q(0, l * .3)], 'risco', 9.95); for (const j of [[x, y, z], q(0, -l * .5), q(0, l * .5)]) S.vt(j, n, T_('riscoO'), 9.2 + br * .4);
    }
  }
}; }
const discoPand = () => Magias.disco || (Magias.disco = (() => { const k = new Molde(); FEITIO.disco(k, [0, 0, 0]); const v = k.v; for (let i = 0; i < v.length; i += 11) for (const o of [0, 3]) { const x = v[i + o], y = v[i + o + 1], z = v[i + o + 2]; v[i + o] = y; v[i + o + 1] = x; v[i + o + 2] = z; } return Cena3.malha(new Float32Array(v)); })());
/** A onda: dorso comprido, crista que dobra para a frente e dedos de espuma */
function onda3d(S, m, t) {
  const s = Math.sin(m.g), c = Math.cos(m.g), y0 = Lugar.alt(m.x, m.z) ?? (Praca.p.y || 0), N = 26, k0 = Math.sin(clamp(m.t / .22, 0, 1) * Math.PI / 2) * clamp((1.14 - m.t) * 3.6, 0, 1), dob = clamp(m.t * 1.6, 0, 1), W2 = 2.55;
  const PF = [[-2, 0], [-1.45, .13], [-.98, .33], [-.6, .58], [-.28, .82], [.02, .97], [.28, 1.02], [.52, .95], [.7 + dob * .06, .78], [.5, .76], [.28, .62], [.14, .42], [.1, .2], [.24, .03]], COL = ['marco', 'marco', 'marco', 'azulC', 'azulC', 'espuma', 'branco', 'branco', 'espuma', 'marco', 'anil', 'anil', 'marco'], NN = [[-.35, .9], [-.4, .9], [-.5, .85], [-.5, .85], [-.4, .9], [-.1, 1], [.2, 1], [.7, .7], [.2, -.9], [.3, -.8], [.9, -.2], [1, 0], [.8, .5]];
  const col = i => { const u = i / N * 2 - 1, b = Math.max(0, 1 - u * u) ** .55; return { l: u * W2, b, f: -u * u * 1.25 + Math.sin(i * 1.7 + t * 5) * .05, h: 1.62 * b * k0 * (1 + Math.sin(i * 1.3 + t * 7) * .06) }; }, P = (q, j) => { const f = q.f + PF[j][0] * (.22 + .78 * q.b); return [m.x + s * f + c * q.l, y0 + Math.max(.02, PF[j][1] * q.h), m.z + c * f - s * q.l]; };
  for (let i = 0; i < N; i++) { const a = col(i), b = col(i + 1); for (let j = 0; j < PF.length - 1; j++) { const r = hash2(i * 5 + 3, j * 11 + (t * 10 | 0) % 7), fio = (i + (j < 6 ? (t * 9 + j | 0) : 0)) % 4 === 0 && (j < 5 || j > 9); let mt = COL[j]; if (fio) mt = j > 9 ? 'azulC' : 'espuma'; else if (j === 4 && r > .5) mt = 'espuma'; const [nf, ny] = NN[j], n = V3.nor([s * nf, ny, c * nf]), Q = [P(a, j), P(b, j), P(b, j + 1), P(a, j + 1)], w = j === 0 ? 9.7 : 0; for (const v of [0, 1, 2, 0, 2, 3]) S.vt(Q[v], n, T_(mt), j === 0 ? (v < 2 ? 9.1 : w) : 0); }
    /* espuma da crista, em bolos, e os dedos que caem */
    const cr = P(a, 7), tp = P(a, 8), R = (.09 + hash2(i, 5) * .09) * a.b * k0; if (R > .02) { S.bola([cr[0] + s * .05, cr[1] + .03 + Math.sin(t * 11 + i) * .03, cr[2] + c * .05], R * 1.25, T_('branco'), { n: 6, k: 4 }); S.bola([tp[0], tp[1] - .02, tp[2]], R * .85, T_('espuma'), { n: 5, k: 3 }); if (i % 2) { const f = .24 + hash2(i, 9) * .2, d = .26 * a.b * k0; S.tri([tp[0] - c * .09, tp[1], tp[2] + s * .09], [tp[0] + c * .09, tp[1], tp[2] - s * .09], [tp[0] + s * f, tp[1] - d, tp[2] + c * f], T_('branco'), 0); } }
    /* lençol de espuma no pé */
    const e0 = a.f + .2, e1 = a.f + .75 + Math.sin(i * 2 + t * 9) * .16, g0 = b.f + .2, g1 = b.f + .75 + Math.sin(i * 2 + 2 + t * 9) * .16, G = (f, l) => [m.x + s * f + c * l, y0 + .05, m.z + c * f - s * l], Q = [G(e0, a.l), G(g0, b.l), G(g1, b.l), G(e1, a.l)]; for (const v of [0, 1, 2, 0, 2, 3]) S.vt(Q[v], [0, 1, 0], T_('espuma'), v < 2 ? 9 + .95 * k0 : 9.25); }
}
{ const v = Magias.luzes; Magias.luzes = function () { const W = Praca, p = W.p, L = v.call(this); for (const m of W.magias) { if (m.k === 'mare2') L.push({ x: m.x, y: 1.4, z: m.z + .4, r: 3.6, c: [.45, .9, 1], i: .12 + .25 * Cena3.noite }); if (m.k === 'toada2') L.push({ x: m.x, y: 3.1, z: m.z + 1.5, r: 3.4, c: [1, .9, .7], i: .5 }); if (m.k === 'espelhos2') L.push({ x: p.x, y: 1.3, z: p.z, r: 3.8, c: [1, .95, .8], i: .2 + .25 * Cena3.noite }); } return L.slice(0, 4); }; }
/* ---------- brilho do golpe: cor de cada arma ---------- */
const COR_ARMA = { facao: 'riscoO', espadas: 'riscoR', boi: 'laranja', pandeiro: 'riscoO', estandarte: 'espuma', mestre: 'risco' };
{ const v = Praca.nova; Praca.nova = function (sv) { Marca.L = []; v.call(this, sv); }; }
for (const k of ['abrePalco', 'fechaPalco']) { const v = Praca[k]; Praca[k] = function (...a) { Marca.L = []; return v.apply(this, a); }; }
