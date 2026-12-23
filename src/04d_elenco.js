/* =====================================================================
   MÓDULO 4D — MORADORES E O PRIMEIRO GUERREIRO: movimentos
   ===================================================================== */
/** Capa ou manto: pano entre dois fios simulados */
const manto = (P, a, b, C, o = {}) => P.part(() => { const L = curve([...a.map(q => [q[0], q[1], 1]), ...b.slice().reverse().map(q => [q[0], q[1], 1])], 2); P.shape(L.map(q => [q[0], q[1]]), C, { hard: 1, r: 3.2, fold: 2.8, fx: 1, fy: 9, ...o }); }, { sh: .2, line: .4 });
const PE = { a: [2.6, 0, 0], b: [-2.8, 0, 0] };
/** Cada morador tem o seu jeito de ficar parado */
const JEITO = {
  marlene: u => ({ HA: [-4.6, 1.4, 1], l: .02 + S1(u) * .02, ht: .3 + S1(u) * .15, h: S1(u * 2) * .04, B: [.3, .5] }),
  tonho: u => { const q = Math.abs(S1(u)); return { HA: [3.6, -3.4 - q * .4, -1], B: [.7 + q * .2, 1], y: -13.3 + Math.abs(S1(u * 2)) * .5, hy: -q * .3, bola: q * 7 }; },
  zefinha: u => ({ HA: [1.4, -2.6, -1], HB: [6.4 + C1(u) * 1.4, -5.6 + S1(u) * .7, -1], l: .1, h: .1 + S1(u) * .02 }),
  biu: u => ({ HA: [4.4, -5, -1], l: .1 + S1(u) * .02, c: .5, B: [.1, .6], h: .06 + S1(u - .2) * .05 }),
  julia: u => ({ HA: [3, -3.6, -1], HB: [5.4 + S1(u * 3) * .8, -5.4 + C1(u * 3) * .3, -1], h: .16 + (u > .7 ? -.14 : 0), l: .06 }),
  mestre: u => ({ A: [-.35 + S1(u) * .06, .5], HB: [3.4 + S1(u) * .3, -6.8 + S1(u) * .4, -1], l: .05, c: .4, h: S1(u - .1) * .04 }),
  moca: u => ({ A: [.25 + S1(u) * .05, 1.2], B: [.35 + S1(u) * .05, 1.1], h: .16 + S1(u - .2) * .04, y: -13.4 }),
  lindalva: u => { const t = Math.pow(Math.abs(S1(u * 2)), 3); return { HA: [3.8, -3.6, -1], HB: [6.6 - t * 1.4, -5.4 + t * .8, -1], ht: S1(u) * .3, l: .04 + S1(u) * .02, h: S1(u) * .06 }; },
  cicero: u => { const t = Math.pow(Math.abs(C1(u * 2)), 3); return { HA: [3.8, -3.8, -1], HB: [6.8 - t * 1.6, -5.6 + t * .8, -1], y: -13.2 + S1(u * 2) * .25, h: S1(u * 2) * .05 }; }
};
const GENTE = {
  idle: { n: 16, dur: 96, loop: 1, v: [.3, 0], fn: (u, id) => ({ y: -13.3 + S1(u) * .2, br: S1(u - .1) * .28, ...PE, mood: u > .84 && u < .93 ? 'blink' : 'ok', ...JEITO[id](u) }) },
  talk: { n: 12, dur: 60, loop: 1, v: [.3, 0], fn: (u, id) => { const z = { y: -13.3 + S1(u) * .2, br: S1(u) * .25, ...PE, ...JEITO[id](u), l: .08 + S1(u) * .04, h: S1(u * 2) * .06, mood: (u * 6 | 0) % 2 ? 'talk' : 'ok' }; if (!FOLK[id].prop) { delete z.HB; z.B = [.75 + S1(u) * .35, 1.35 + S1(u * 2) * .3]; } return z; } },
  walk: { n: 12, dur: 38, loop: 1, v: [.8, 0], fn: (u, id) => { const z = CLIP.walk.fn(u), velho = FOLK[id].old; if (velho) { z.l = .2; z.c = .8; z.h = -.1; } return z; } },
  joy: { n: 16, dur: 56, loop: 1, fn: (u, id) => { const q = u * 2 % 1, L = u < .5 ? 1 : -1, j = Math.sin(q * Math.PI), s = S1(u), up = [4.6, -j * 4.4, .2], st = [-2.6, 0, j * .3]; return { y: -12.2 - j * 1.6 + (1 - j) * .6, x: s * 1.3, l: s * .16, a: L > 0 ? up : [2.4, 0, j * .3], b: L > 0 ? st : [-5, -j * 3.8, .5], A: [-1.95 - s * .35 + S1(u * 2) * .25, -.75], B: [2 - s * .35 - S1(u * 2) * .25, .85], tw: s * .5, ht: -s * .5, h: -s * .16, mood: 'joy' }; } },
  /** Fuga: corre olhando pra trás, braço no alto, cada um no seu passo */
  fuga: { n: 16, dur: 20, loop: 1, v: [2.2, 0], fn: (u, id) => { const z = { ...CLIP.run.fn(u) }, velho = FOLK[id].old, c = C1(u); z.mood = 'scared'; z.y += .4; if (velho) { z.l += .12; z.c = 1; z.A = [-.2 - c * .6, 1.4]; z.B = [.1 + c * .6, 1.4]; } else if (id === 'marlene' || id === 'julia') { z.B = [2.5 + c * .3, .7]; z.h = -.2; } else if (id === 'tonho') { z.A = [-2.1 + c * .5, -.7]; z.B = [2.1 + c * .5, .8]; } return z; } },
  glow: { n: 16, dur: 80, loop: 1, fn: (u, id) => ({ y: -13.3 + S1(u) * .25, ...PE, l: S1(u) * .05, h: S1(u - .1) * .05, ...JEITO[id](u), HB: [8.4 + S1(u) * .5, -8.4 + C1(u) * .5, -1], mood: 'joy' }) }
};
const MANTO = (len, a = -3.4, b = 1.4) => [{ n: 7, seg: len / 6, at: [a, -1.5], ph: 0, g: .09 }, { n: 7, seg: len / 6, at: [b, -1.9], ph: 1.2, g: .11 }];
Object.assign(Folk, {
  baked: {},
  em(id, st, t) { const C = GENTE[st]; return this.get(id, st, Math.floor(t / C.dur * C.n)); },
  get(id, anim, f = 0) {
    const C = GENTE[anim]; f = ((f % C.n) + C.n) % C.n; return spr(`fk:${id}:${anim}:${f}`, () => {
      const d = FOLK[id], k = d.k, p = d.prop, bk = this.baked[id + anim] || (this.baked[id + anim] = assar(d, { ...C, fn: u => C.fn(u, id) }, d.cape ? MANTO(17 * k) : [])), { z, J, L } = bk[f], P = new Fig(88, 84, 42, 72), idle = anim !== 'joy' && anim !== 'walk' && anim !== 'fuga';
      rig(P, d, z, J, {
        back: P => { if (d.cape) manto(P, L[0], L[1], d.cape); },
        far: (P, a, h) => { if (anim === 'glow') { const [x, y] = h, w = S1(f / C.n - .15) * .6; P.part(() => { P.line(x, y, x + w * .4, y + 1.4, R.steel[4]); P.box(x - 2 + w, y + 2.6, 4, 5, R.rust); P.rect(x - 1 + w, y + 3.4, 2, 3.4, R.fire[4]); P.rect(x - .5 + w, y + 4.4 - (f & 1) * .5, 1, 2, R.fire[5]); P.poly([[x - 2.8 + w, y + 2.8], [x + w * .5, y + .8], [x + 2.8 + w, y + 2.8]], R.rust[2]); }, { sh: 0 }); } if (id === 'zefinha' && idle && anim !== 'glow') P.part(() => P.limb(h[0], h[1], h[0] - 1, h[1] + 4, .5, .5, R.wood), { sh: 0, line: .3 }); },
        mid: (P, a) => { const T = d.top, S = R.white, q = (u, v, c) => { const w = a.T(u, v); P.q(w[0], w[1], c); }, base = 5.4 * k; if (!d.fem && !d.st.includes('short')) { for (let v = -1; v < base; v += .5) q(.8, v, T[1]); for (let v = 0; v < base; v += 1.8) q(.3, v, T[T.length - 1]); for (let i = 0; i < 4; i++) { q(-1 + i * .5, -2.6 + i * .4, T[T.length - 1]); q(2.2 - i * .4, -2.6 + i * .4, T[T.length - 1]); } } if (id === 'mestre') for (let v = -1; v < base; v += 1.6) { q(-1.4, v, R.yellow[4]); q(2.4, v, R.yellow[4]); } if (d.fem && d.st !== 'hood') for (let i = -1.6; i < 2.4; i += 1) q(i, -2, S[4]); if (!d.skirt) for (let i = -2.4 * d.w; i < 2.6 * d.w; i += .4) q(i, base, R.leather[1]); if (id === 'tonho') { const w = a.T(0, -1); P.rect(w[0], w[1], 1, 2, S[4]); } if (id === 'marlene') { const w = a.T(.6, .4); P.part(() => starArt(P, w[0], w[1], 1.8, R.rosa), { sh: 0, line: 0 }); } if (d.apron) P.part(() => P.shape([a.T(-1.4, .6), a.T(3.2, .6), [a.hx + 3.4, a.hy], [a.hx + 4.4 + (z.sk || 0) * .6, a.hy + 6], [a.hx - 2 + (z.sk || 0) * .6, a.hy + 6], [a.hx - 1.8, a.hy]], S, { r: 2, fold: 1.4 }), { sh: .1, line: .3 }); },
        head: (P, x, y, q) => { if (Math.abs(q.rot) < .07) return Folk.head(P, x, y, d, q); const F = new Fig(56, 60, 28, 38); Folk.head(F, 0, 0, d, q); P.part(() => P.blit(F.rot(q.rot, 56, 60, 28, 38), x, y), { sh: .2, line: .35 }); },
        held: (P, [x, y], a) => { const G = fn => P.part(fn, { line: .45, sh: .15 }), dr = (x, y, r) => G(() => { P.ball(x, y, r, r, R.wood); P.ball(x, y, r * .78, r * .78, R.sand); for (let i = 0; i < 5; i++) { const b = i * TAU / 5 + f * .4; P.ball(x + Math.cos(b) * r * .9, y + Math.sin(b) * r * .9, .6, .6, R.yellow); } }); if (anim === 'joy') { if (p === 'drum') dr(x - .6, y - 3.4, 3.4); return; } if (!idle) return;
          if (p === 'ball') G(() => { const v = y - .6 + (anim === 'glow' ? 0 : -(z.bola || 0)); P.ball(x + 1.8, v, 2.7, 2.7, R.white); for (let i = 0; i < 3; i++) { const b = i * TAU / 3 + f * .5; P.rect(x + 1.6 + Math.cos(b) * 1.6, v - .4 + Math.sin(b) * 1.6, 1, 1, INK); } });
          if (p === 'pot') G(() => { P.ball(x + 4, y + .4, 4.6, 3.2, R.barro, (i, j) => j > y - 1.4); P.rect(x - 1, y - 2, 10, 1, R.barro[4]); for (let i = 0; i < 4; i++) P.ball(x + 1 + i * 2, y - 2.4 - Math.max(0, S1(f / C.n + i / 4)) * .6, .9, .7, i % 2 ? R.sun : R.char); }); if (p === 'oar') G(() => { const e = a.hx + 4.6; P.limb(e, -.4, x + .6, y - 12, .6, .6, R.wood); P.shape([[x - .8, y - 12], [x + 2, y - 12], [x + 2.6, y - 17], [x + 1, y - 20], [x - .8, y - 18], [x - 1.2, y - 15]], R.wood, { r: 1.2 }); });
          if (p === 'pad') G(() => { P.box(x - .4, y - 5, 5, 6, R.wood); P.rect(x + .2, y - 4.4, 4, 5, R.white[4]); P.line(x + .8, y - 3, x + 3.4, y - 3, R.white[1]); P.line(x + .8, y - 1.8, x + 3, y - 1.8, R.white[1]); }); if (p === 'drum') dr(x + 1.4, y + .6, 3.6); }
      }); return P.outline(.76);
    });
  }
});
/* ---------- O PRIMEIRO GUERREIRO ---------- */
const ANTIGO = { k: 1.2, w: 1.08, skin: R.pedra, top: R.pedra, bot: R.oco, shoe: R.char, leg: .92, sleeve: .9, al: 1.12 };
const Antigo = {
  head(P, x, y) {
    P.part(() => P.shape([[x - 4.4, y - 1], [x - 3.6, y - 4], [x + .4, y - 5], [x + 4, y - 3.6], [x + 4.6, y], [x + 3.4, y + 4], [x + 1, y + 5.4], [x - 2, y + 4]], R.bone, { r: 4 })); for (const [a, w] of [[-.4, 2], [2.8, 1.5]]) { P.rect(x + a, y - 1.4, w, 2, INK); P.q(x + a + .5, y - .8, R.volt[4]); P.q(x + a + .5, y - .3, R.volt[2]); } P.line(x + 1.4, y + 1.6, x + 2.4, y + 5, INK); P.line(x + 2, y - 4, x + 1, y - 1.6, INK); P.line(x + .6, y + 3, x + 3.2, y + 2.8, R.bone[0]);
    const H = new Fig(30, 30, 15, 22); drawHat(H, 0, 0); H.recolor(c => mixc(c, R.breu[2], .22)); P.part(() => P.blit(H, x - .2, y - 3.8), { sh: .3 }); P.line(x - 3.4, y - 9, x - 1, y - 6, INK);
  },
};
/* ---------- O PRIMEIRO GUERREIRO: a mesma dança de Caio, mais pesada ---------- */
const GOLPE = k => ({ ...CLIP[k], fio: 3, len: 22 });
const VELHO = {
  idle: { n: 16, dur: 96, loop: 1, v: [.6, 0], fn: u => ({ y: -12.8 + S1(u) * .25, br: S1(u - .1) * .35, l: .1, c: .3, a: [3.4, 0, 0], b: [-3.6, 0, 0], A: [-.45 + S1(u - .1) * .04, .35], w: .55, B: [.2, .5], h: -.02 + S1(u - .2) * .03 }) },
  run: { n: 12, dur: 32, loop: 1, v: [1.3, 0], fn: u => { const z = CLIP.walk.fn(u); return { ...z, y: -12.2 - S1(u * 2) * .4, l: .26, c: .4, A: [-.7 - C1(u) * .15, .3], w: -.2, h: -.14 }; } },
  prep: { n: 8, dur: 24, v: [.3, 0], keys: [{ t: 0, y: -12.6, A: [-.4, .35], w: .5, B: [.2, .5] }, { t: 9, x: -1.4, y: -11.4, l: -.14, a: [-3.6, 0, .1], b: [4, 0, 0], A: [2.6, 1.1], w: .4, B: [1.1, .8], tw: -.8 }, { t: 24, x: -1.8, y: -11.2, l: -.2, a: [-3.8, 0, .1], b: [4, 0, 0], A: [3.3, .9], w: .7, B: [1.3, .7], tw: -1, h: .06, hot: 1 }] },
  c0: GOLPE('s0'), c1: GOLPE('s1'), c2: { ...GOLPE('s2'), len: 23 },
  dprep: { n: 8, dur: 24, v: [.3, 0], keys: [{ t: 0, y: -12.4, A: [-.4, .4], w: .6, B: [.2, .5] }, { t: 10, x: -2.4, y: -9.8, l: .24, c: .6, a: [-5.4, 0, .4], b: [5.4, 0, 0], A: [-1.3, 1.9], w: .95, B: [1.3, .3], tw: -1, h: -.12 }, { t: 24, x: -3, y: -9.2, l: .28, c: .7, a: [-5.6, 0, .5], b: [5.6, 0, 0], A: [-1.45, 2], w: 1, B: [1.4, .2], tw: -1, h: -.14, hot: 1 }] },
  d: { n: 8, dur: 24, fio: 4, len: 22, v: u => [u < .6 ? 6 : 1, 0], keys: [{ t: 0, x: -2, y: -9.6, l: .3, a: [-5.6, 0, .6], b: [6, -1, 0], A: [-.8, 1.9], w: .5, B: [1, .4], tw: -.6, hot: 1 }, { t: 3, x: 3, y: -9, l: .62, c: .4, a: [-8.6, 0, 1], b: [7.6, 0, 0], A: [1.5, .06], w: 0, B: [-1.2, .2], tw: 1, h: -.3, hot: 1 }, { t: 15, x: 3, y: -9, l: .6, c: .4, a: [-8.4, 0, 1], b: [7.6, 0, 0], A: [1.46, .08], w: 0, B: [-1.2, .2], tw: 1, h: -.3, hot: .6 }, { t: 24, x: 1, y: -11, l: .24, a: [-5, 0, .5], b: [5.4, 0, 0], A: [.5, .4], w: .4, B: [0, .6], tw: 0, hot: 0 }] },
  j: { n: 10, dur: 30, v: u => [2, lerp(-5, 5, u)], keys: [{ t: 0, y: -13.4, l: .2, a: [0, -1, 1.2], b: [-4, -1.4, 1.2], A: [2.6, .4], w: .5, B: [2.8, .4], hot: 0 }, { t: 9, y: -13.6, l: 0, a: [4.4, -6.4, .6], b: [-3.6, -4.6, 1.2], A: [3.3, .8], w: .7, B: [3.3, .6], h: .1, hot: 1 }, { t: 17, y: -13.8, l: -.06, a: [4.6, -7, .6], b: [-3.8, -5.6, 1.2], A: [3.5, .9], w: .9, B: [3.5, .7], h: .06, hot: 1 }, { t: 30, y: -13, l: .5, c: .6, a: [4.6, -4, .3], b: [-5, -5, 1], A: [.9, .3], w: -.4, B: [1.1, .3], h: -.2, hot: 1 }] },
  pousa: { n: 8, dur: 38, keys: [{ t: 0, y: -8, l: .8, c: 1.2, a: [5.4, 0, 0], b: [-6, 0, .8], A: [.7, .1], w: .1, B: [.8, .1], h: -.4, hot: 1 }, { t: 5, y: -7, l: .86, c: 1.4, a: [5.4, 0, 0], b: [-6, 0, .9], A: [.7, .1], w: .1, B: [.8, .1], h: -.3, hot: .6 }, { t: 24, y: -7.6, l: .74, c: 1.2, a: [5.4, 0, 0], b: [-6, 0, .8], A: [.65, .15], w: .1, B: [.8, .2], h: -.3 }, { t: 38, y: -12, l: .16, a: [3.6, 0, 0], b: [-4, 0, 0], A: [-.3, .5], w: .5, B: [.3, .6] }] },
  guard: { ...CLIP.parry }, open: { n: 12, dur: 60, loop: 1, fn: u => ({ y: -7 + S1(u) * .35, l: .7 + S1(u - .1) * .06, c: 1.4, br: S1(u) * .5, a: [5.4, 0, 0], b: [-4.4, 0, .9], A: [.75, .1], w: -.75, bl: .55, B: [.5, .5], h: .05 + S1(u - .2) * .08 }) },
  recuo: { n: 6, dur: 24, v: [.3, 1], keys: [{ t: 0, y: -11, l: .3, a: [5, 0, .4], b: [-2, 0, 0], A: [-.3, .6], w: .6, B: [.8, .8] }, { t: 6, x: -1, y: -13, l: .2, a: [6, -3, .6], b: [-2, -2.4, .6], A: [.3, .8], w: .6, B: [1.3, .8] }, { t: 16, x: -1, y: -10.4, l: .24, a: [5.4, 0, 0], b: [-5.4, 0, .2], A: [-.7, .6], w: .8, B: [1, 1] }, { t: 24, y: -12.4, l: .1, a: [3.4, 0, 0], b: [-3.6, 0, 0], A: [-.45, .35], w: .55, B: [.2, .5] }] },
  fase: { n: 12, dur: 60, keys: [{ t: 0, y: -8, l: .7, c: 1.2, a: [4.4, 0, 0], b: [-4, 0, .4], A: [.4, .8], w: .2, B: [.7, .8], h: .1 }, { t: 18, y: -7.4, l: .8, c: 1.4, a: [4.6, 0, 0], b: [-4.2, 0, .5], A: [.3, .9], w: .2, B: [.6, .9], h: .2, hot: 1 }, { t: 26, y: -13.4, l: -.24, c: -.8, a: [4.6, 0, 0], b: [-4.6, 0, 0], A: [2.6, .4], w: .2, B: [-2.2, -.5], h: .3, hot: 1 }, { t: 48, y: -13.2, l: -.2, c: -.7, a: [4.6, 0, 0], b: [-4.6, 0, 0], A: [2.7, .4], w: .2, B: [-2.3, -.5], h: .26, hot: 1 }, { t: 60, y: -12.6, l: .1, a: [3.4, 0, 0], b: [-3.6, 0, 0], A: [-.3, .5], w: .5, B: [.3, .6] }] }
};
const FIOSV = [{ n: 9, seg: 2.5, at: [-3.8, -1.5], ph: 0, g: .1 }, { n: 9, seg: 2.4, at: [1.6, -2], ph: 1.4, g: .13 }, ...[0, 1, 2, 3].map(i => ({ n: 8, seg: 1.8, at: [-2 - i * .3, -3 + i * .5], ph: i * 1.6, g: .08, m: ['rosa', 'yellow', 'teal2', 'sun'][i] }))];
Object.assign(ANTIGO, { L: 6.4, al: 1.1 });
const animaAntigo = A => Object.assign(A, {
  clip: VELHO, baked: {}, em(st, t) { const C = VELHO[st]; return this.get(st, Math.floor(t / C.dur * C.n)); },
  get(st, f = 0) {
    const C = VELHO[st]; f = C.loop ? ((f % C.n) + C.n) % C.n : clamp(f, 0, C.n - 1); return spr(`ant:${st}:${f}`, () => {
      const { z, J, L, T } = (this.baked[st] || (this.baked[st] = assar(ANTIGO, C, FIOSV)))[f], P = new Fig(136, 116, 66, 86); if (z.mood) z.mood = 'ok';
      rig(P, ANTIGO, z, J, {
        back: P => { manto(P, L[0], L[1], R.blood, { r: 3.6 }); for (let i = 0; i < 4; i++) soft(P, [{ p: curve(L[2 + i].map((q, j) => [q[0], q[1], .85 - j * .05]), 3), m: R[FIOSV[2 + i].m].map(c => mixc(c, R.breu[2], .2)), e: .08 }], { k: .3 }); },
        mid: (P, a) => { if ((z.cara ?? 1) < .5) return; for (const [u, v] of [[-1.6, -1], [1.8, -.4], [.2, 1.6]]) { const [x, y] = a.T(u, v); P.ball(x, y, 1.1, 1.1, R.yellow.map(c => mixc(c, R.breu[1], .45))); P.q(x - .3, y - .3, R.glass[3]); } for (let i = -2.8; i < 3; i += .4) { const q = a.T(i, 6.2); P.q(q[0], q[1], R.yellow[1]); } },
        head: (P, x, y, q) => { const F = new Fig(60, 64, 30, 42); A.head(F, 0, 0); if ((z.cara ?? 1) < .5) F.ball(0, -.4, 4.8, 5, R.breu); P.part(() => P.blit(Math.abs(q.rot) < .07 ? F : F.rot(q.rot, 60, 64, 30, 42), x, y), { sh: .3, line: .35 }); },
        held: (P, [x, y]) => { const d = z.bd || lamina(z, J, st === 'j' || st === 'open' ? 0 : 22), an = Math.atan2(d[1], d[0]), m = (z.bd ? Math.max(.45, Math.hypot(d[0], d[1])) : 1) * z.bl; P.part(() => { const c = Math.cos(an), s = Math.sin(an), p = (u, v) => [x + c * u * m - s * v, y + s * u * m + c * v], G = (a, b, d, e, r0, r1, C) => { const A = p(a, b), B = p(d, e); P.limb(A[0], A[1], B[0], B[1], r0, r1, C); }; G(1, 0, 18, 0, 1.6, 1.3, z.hot > .3 ? R.volt : R.oco.slice(1)); G(18, 0, 22, 0, 1.3, .2, R.white); G(2, 0, 18, 0, .4, .3, R.white[4]); G(-3, 0, 1, 0, .8, .8, R.wood); G(1, -2.6, 1, 2.6, .8, .8, R.yellow); }, { sh: 0, line: .4 }); }
      }); P.outline(.8); if (T) { const F = new Fig(136, 116, 66, 86); rastro(F, T, [R.white[4], R.oco[5], R.oco[4], R.rosa[2], R.oco[2]]); if (st !== 'j') F.d.fill(0, F.w * (F.oy + 3)); for (let i = 0; i < F.d.length; i++) if (F.d[i] && !P.d[i]) P.d[i] = F.d[i]; } return P;
    });
  }
});
animaAntigo(Antigo);
