/* =====================================================================
   MÓDULO 40 — SOM DE VERDADE: golpes, passos e objetos gravados, com lado,
   distância, piso e eco de túnel. Sem as gravações, volta o som antigo.
   ===================================================================== */
const Grava = {
  B: null, u: {}, em: null, oco: 0,
  async carrega(c) {
    if (this.vem) return this.vem; const abre = async (b, corte) => { await new Promise(r => setTimeout(r, 0)); const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); const q = await new Promise((ok, no) => { const p = c.decodeAudioData(u.buffer, ok, no); p && p.catch && p.catch(no); }), D = q.getChannelData(0); let pk = 0, a = 0; for (const v of D) pk = Math.max(pk, Math.abs(v)); while (a < D.length && Math.abs(D[a]) < pk * corte) a++; a = Math.max(0, a - 50); if (a < 20) return q; const z = c.createBuffer(1, D.length - a, q.sampleRate); z.copyToChannel(D.subarray(a), 0); return z; };
    return this.vem = (async () => { const B = {}; await Promise.all(Object.entries(GRAVADO).map(async ([k, L]) => { try { B[k] = await Promise.all(L.map(b => abre(b, .025))); } catch (e) { console.warn('som', k); } })); this.B = B; const T = {}; for (const k in BATIDA2) try { T[k] = await Promise.all(BATIDA2[k].map(b => abre(b, .1))); } catch (e) { console.warn('batida', k); } this.T = T; return B; })();
  },
  /** toca um som do grupo k, nunca o mesmo duas vezes seguidas */
  toca(k, v = 1, r = 1, at = 0) {
    const c = Sound.ctx, L = this.B && this.B[k]; if (!L || !L.length || Sound.muted) return; let i = Math.random() * L.length | 0; if (L.length > 1 && i === this.u[k]) i = (i + 1) % L.length; this.u[k] = i;
    const s = c.createBufferSource(), g = c.createGain(), t = c.currentTime + at, [vol, pan] = this.lado(); s.buffer = L[i]; s.playbackRate.value = r * rnd(.94, 1.06); g.gain.value = v * vol * rnd(.88, 1.06); s.connect(g); let f = g; if (Math.abs(pan) > .04 && c.createStereoPanner) { f = c.createStereoPanner(); f.pan.value = pan; g.connect(f); } f.connect(Sound.sfx); s.start(t);
  },
  lado() { const e = this.em, p = Praca.p; if (!e || !p || Cine.on) return [1, 0]; const dx = e.x - p.x, dz = e.z - p.z; return [1 / (1 + (dx * dx + dz * dz) / 42), clamp(dx / 11, -.7, .7)]; },
  de(e, f) { const a = this.em; this.em = e; try { return f(); } finally { this.em = a; } },
  /* ---- piso ---- */
  PISO: ['pedra', 'mato', 'pedra', 'ladrilho', 'terra', 'tunel', 'madeira', 'ladrilho'],
  piso(x, z) { for (const i of Lugar.itens) if (i.piso === 6 && i.ret && x > i.ret[0] && x < i.ret[2] && z > i.ret[1] && z < i.ret[3]) return 'madeira'; let m = null; for (const [, a, b, c, d, p] of TERRA) if (x >= a && x <= c && z >= b && z <= d) m = p; return this.PISO[m ?? 1] || 'pedra'; },
  pe(e, vel) {
    const eu = e === Praca.p, S = e.f ? e.f.S : 1, k = Praca.palco ? 'madeira' : this.piso(e.x, e.z), v = (eu ? .3 : .2) * clamp(.45 + vel / 9, .5, 1.05) * (S > 1.3 ? 1.7 : 1), r = S > 1.3 ? .78 : 1;
    this.de(eu ? null : e, () => { if (k === 'ladrilho') { this.toca('pedra', v * .9, r * 1.22); this.toca('pauL', v * .22, r * 1.3); } else if (k === 'tunel') { this.toca('pedra', v, r * .92); this.toca('terra', v * .3, r); } else if (k === 'madeira') { this.toca('madeira', v * 1.1, r); this.toca('pauL', v * .4, r * .8); } else if (k === 'mato') { this.toca('mato', v * .55, r); this.toca('areia', v * .16, r * 1.25); } else this.toca(k, k === 'terra' ? v * .55 : v, r); if (S > 1.3) this.toca('chaoL', .3, .8); });
  },
  /* ---- eco de lugar fechado ---- */
  ECO: { tunel: .3, afundou: .34, cristal: .5, lampadas: .22 },
  eco() { const c = Sound.ctx; if (!c || !Sound.sfx) return; const q = Praca.palco || Game.state === 'capa' ? 0 : this.ECO[Praca.zona] || 0; if (q === this.ecoQ) return; this.ecoQ = q; if (!this.ecoG) { if (!q) return; const v = c.createConvolver(); v.buffer = Sala(c, 1.7); this.ecoG = c.createGain(); this.ecoG.gain.value = 0; this.ecoG.connect(v); v.connect(Sound.master); Sound.sfx.connect(this.ecoG); } this.ecoG.gain.setTargetAtTime(q, c.currentTime, .3); },
  /* ---- do que é feita cada arma ---- */
  arma() { return (Praca.p && Praca.p.ak) || 'facao'; }, metal(k) { return /facao|espadas|mestre/.test(k); }
};
{
  const G = (...a) => Grava.toca(...a), V = { ...Sound.lib }, N = {
    sword() { const k = Grava.oco ? 'oco' : Grava.arma(), f = k === 'boi' ? .68 : k === 'estandarte' ? .8 : 1; this.noise(.13 / f, .42, 'bandpass', 1400 * f, 5200 * f, 0, 1.2); if (k === 'estandarte') G('pano', .5, .95); else if (k === 'pandeiro') { G('pano', .14, 1.3); Som.am('pas', .1); } else if (k === 'oco') { G('pano', .24, 1.1); } else G('pano', .15, 1.35); },
    slash() { const k = Grava.arma(); if (Grava.metal(k)) { G('corte', .42); G('soco', .5, 1.05); } else if (k === 'boi') { G('socoF', .7, .9); G('chaoL', .5, .9); G('pau', .3, .8); } else if (k === 'estandarte') { G('pau', .5); G('soco', .5); G('pano', .25); } else { G('soco', .42, 1.15); Som.am('pan', .4); } G('pano', .2, 1.2, .03); },
    hit() { G('socoF', .5); this.tone('sine', 120, 48, .11, .3); },
    clang() { const k = Grava.arma(); if (Grava.oco) { G('tabua', .5); G('lata', .28, .9); if (Grava.metal(k)) G('ferro', .24); return; } if (Grava.metal(k)) { G('ferro', .5); G('tabua', .26); } else { G('pau', .7); G('tabua', .4); if (k === 'pandeiro') Som.am('pan', .3); } },
    parry() { const k = Grava.arma(); if (Grava.metal(k)) G('ferroL', .52); else { G('pauL', .5, 1.1); G('ferroL', .25, .9); } G('sinoG', .5, 1.5); this.tone('triangle', 2700, 2300, .2, .1); },
    crack() { const q = Grava.em; if (q && q.k === 'pote') { G('louca', .52); G('vidroG', .24, .9, .015); G('louca', .34, 1.2, .06); G('louca', .24, 1.45, .12); return; } G('tabua', .52); G('pauF', .45); G('pau', .3, .85, .05); G('pauL', .24, 1, .12); },
    stomp() { G('chao', .7); G('entulho', .42); this.tone('sine', 90, 28, .3, .42); },
    boom(b = 1) { G('chao', .8, .85); G('entulho', .75, .85); G('tabua', .55, .8, .02); G('pauF', .5, .8, .07); this.noise(.3 + .4 * b, .32 + .12 * b, 'lowpass', 1100, 50); this.tone('sine', 120, 28, .3 + .3 * b, .5); },
    casco() { G('chaoL', .7); G('pauF', .35, 1.1); G('terra', .3, .9); },
    hurt() { G('socoF', .72); G('pano', .3); this.tone('triangle', 210, 90, .16, .16); },
    die() { G('soco', .6); G('couro', .5, .9, .42); G('chao', .5, 1, .55); G('pano', .35, .85, .5); Som.am('sin', .36, .5); },
    dash() { G('pano', .55, 1.15); G('terra', .2, 1.2); this.noise(.16, .22, 'bandpass', 600, 2400); },
    gate() { G('tranca', .34); G('porta', .48, .92, .08); G('range', .24, .85, .2); this.noise(.9, .3, 'lowpass', 260, 80); },
    solta() { G('pano', .5, .95); G('cinto', .28); for (let i = 0; i < 3; i++) setTimeout(() => Som.am('pas', .3 - i * .08, 1 - i * .06), i * 90); this.tone('sine', 587, 587, .5, .1, .06); this.tone('sine', 440, 440, .8, .1, .2); },
    soltaChefe() { G('chao', .7, .9); G('pano', .5, .8); G('cinto', .35, .9, .1); Som.am('sin', .42, .5); [587, 440, 294].forEach((f, i) => this.tone('sine', f, f, 1.1, .13, .15 + i * .26)); },
    menu() { if ((Praca.menu && Praca.menu.k === 'lemb' || Praca.mapa) && Game.state === 'jogo') return G('livro', .42); G('pauL', .3, 1.1); },
    ok() { G('pauL', .42, .95); G('livroP', .16, 1.2); this.tone('triangle', 587, 587, .1, .08, .02); this.tone('triangle', 880, 880, .16, .08, .07); },
    caldo() { G('louca', .22, .8); G('couro', .25); [392, 494, 587].forEach((f, i) => this.tone('triangle', f, f, .22, .13, .08 + i * .1)); },
    eek() { G('pano', .4, 1.2); for (let i = 0; i < 2; i++) setTimeout(() => Som.am('pas', .3, 1.1 + i * .12), i * 80); this.tone('triangle', 494, 740, .12, .09); },
    plasma() { G('vidro', .4, .8); G('lata', .25, 1.3); this.noise(.26, .3, 'bandpass', 700, 2600, 0, .9); this.tone('sine', 880, 330, .24, .16); },
    papel() { G('livro', .6); G('livroP', .3, 1, .2); }, cacoP() { G('vidro', .4); G('moeda', .4, 1, .05); }, chaveP() { G('tranca', .6, 1.1); }, armaP() { G('saca', .55); G('cinto', .3, 1, .1); }, rede() { G('range', .4, .8); G('pano', .5, .9, .1); }, vasilha() { G('louca', .4, .9); }
  };
  for (const k in N) Sound.lib[k] = function (...a) { if (!Grava.B) { const f = V[k] || V[{ solta: 'bip', soltaChefe: 'gate', caldo: 'rescue' }[k]]; return f && f.apply(this, a); } return N[k].apply(this, a); };
  /* carrega na primeira tecla; o eco segue a zona */
  const un = Sound.unlock; Sound.unlock = function () { un.call(this); if (this.ctx && !Grava.vem && !Grava.pede) { Grava.pede = 1; setTimeout(() => Grava.carrega(this.ctx), 1500); } };
  const sp = Som2.passo; Som2.passo = function () { sp.call(this); if (Game.t % 10 === 0) Grava.eco(); };
}
/* ---------- quem faz o barulho, e de onde ---------- */
{ const O = Oco3.prototype, P = Praca, V = { passo: O.passo, leva: O.leva, po: O.tomaPo, pisa: Gente3.prototype.pisa, desc: P.descansou, parte: P.parte, abre: P.abre, pega: P.pega, troca: P.trocaArma, descansa: P.descansa };
  O.passo = function (...a) { const e = Grava.em, o = Grava.oco; Grava.em = this; Grava.oco = this.T.escudo ? 2 : 1; try { return V.passo.apply(this, a); } finally { Grava.em = e; Grava.oco = o; } };
  O.leva = function (...a) { const e = Grava.em, o = Grava.oco; Grava.em = this; Grava.oco = 1; try { return V.leva.apply(this, a); } finally { Grava.em = e; Grava.oco = o; } };
  /* quando a pancada é do inimigo no Caio, vale a arma do Caio */
  const lv = Caio.prototype.leva; if (lv) Caio.prototype.leva = function (...a) { const o = Grava.oco; Grava.oco = 0; try { return lv.apply(this, a); } finally { Grava.oco = o; } };
  Gente3.prototype.pisa = function (dt, vel, o) { const f = this.fase; V.pisa.call(this, dt, vel, o); if (this === P.p) { if (vel > 1 && vel <= 2.3 && (f < .5) !== (this.fase < .5)) Grava.pe(this, vel); return; } if (vel > .7 && (f < .5) !== (this.fase < .5) && P.p && !Cine.on && Math.hypot(this.x - P.p.x, this.z - P.p.z) < 11) { Grava.pe(this, vel); if (this instanceof Oco3 && !this.T.mole && this.k !== 'fiscal') Grava.de(this, () => { const q = Grava.lado()[0]; Som.am('pas', .05 * q, rnd(.95, 1.1)); }); } };
  P.passo = function (e) { this.pt({ x: e.x, y: .05, z: e.z, vy: .4, l: .25, s: .06, m: T_('lona'), some: 1 }); if (Sound.ctx && !Sound.muted) { if (Grava.B) Grava.pe(e, Math.hypot(e.vx || 0, e.vz || 0)); else Sound.noise(.04, .05, 'lowpass', 700, 200); } };
  P.parte = function (q) { return Grava.de(q, () => V.parte.call(this, q)); };
  P.abre = function (q) { return Grava.de(q, () => V.abre.call(this, q)); };
  P.pega = function (q) { Sound.play({ papel: 'papel', caco: 'cacoP', chave: 'chaveP', arma: 'armaP', cuia: 'vasilha' }[q.k] || 'papel'); return V.pega.call(this, q); };
  P.trocaArma = function (...a) { const k = this.p.ak, r = V.troca.apply(this, a); if (this.p.ak !== k) Sound.play('armaP'); return r; };
  P.descansa = function (r) { Sound.play('rede'); return V.descansa.call(this, r); };
}
/* ---------- percussão: a mesma pancada nunca soa duas vezes igual ---------- */
{ const C = Conjunto.prototype, V = C.bate;
  C.bate = function (i, t, v, pan) { const L = Grava.T && Grava.T[i], q = this.B[i]; if (!L || !q || i === 'bum') return V.call(this, i, t, v, pan); this.vz = this.vz || {}; const n = (this.vz[i] = ((this.vz[i] ?? -1) + 1) % (L.length + 1)); if (!n) return V.call(this, i, t, v, pan); const a = q[0]; q[0] = [0, L[n - 1]]; try { return V.call(this, i, t, v * rnd(.9, 1.05), pan); } finally { q[0] = a; } };
  /* zabumba: couro gravado na frente, o grave firme por baixo */
  C.bumbo = function (t, v) { const c = this.c, o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(56, t + .055); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .8, t + .002); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g); g.connect(this.g); o.start(t); o.stop(t + .22); this.bate('zabm', t, v * .62); };
}
