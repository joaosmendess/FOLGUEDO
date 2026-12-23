/* =====================================================================
   MÓDULO 45 — TOQUE: botões e direcional para celular, e o jogo cabendo
   em qualquer tela
   ===================================================================== */
const Toque = {
  cv: null, h: null, W: 0, H: 0, d: 1, D: new Map(), joy: null, eixo: null, corre: 0, bts: [], sig: '', dx: 0, larga1: 0, R: { x: 0, y: 0, w: 1, h: 1 }, viu: 0, sa: [0, 0, 0, 0],
  tem() { return this.viu || Input.modo === 'toque' || (() => { try { return matchMedia('(pointer: coarse)').matches; } catch (e) { return false; } })(); },
  liga() {
    const P = document.getElementById('palco'), c = this.cv = document.createElement('canvas'); c.id = 'dedos'; P.appendChild(c); this.h = c.getContext('2d'); const op = { capture: true, passive: false }, so = f => e => { if (!/touch|pen/.test(e.pointerType)) return; f(e); };
    P.addEventListener('pointerdown', so(e => this.desce(e)), op); P.addEventListener('pointermove', so(e => this.anda(e)), op); for (const t of ['pointerup', 'pointercancel']) P.addEventListener(t, so(e => this.sobe(e, t)), op);
    for (const t of ['touchend', 'pointerup', 'click']) addEventListener(t, () => Sound.unlock(), { passive: true }); for (const t of ['touchstart', 'touchmove', 'gesturestart', 'dblclick']) document.addEventListener(t, e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    const r = () => { Game.resize(); setTimeout(() => Game.resize(), 350); }; addEventListener('orientationchange', r); if (window.visualViewport) visualViewport.addEventListener('resize', () => Game.resize());
  },
  /* ---------- lugar de cada botão ---------- */
  arruma() {
    const W = this.W = innerWidth, H = this.H = innerHeight, d = this.d = Math.min(2.5, devicePixelRatio || 1), c = this.cv; if (!c) return; c.width = Math.round(W * d); c.height = Math.round(H * d); c.style.width = W + 'px'; c.style.height = H + 'px'; c.style.left = c.style.top = '0px'; this.sig = '';
    const [sT, sR, sB, sL] = this.sa, G = this.R, pe = H > W, u = this.u = clamp(Math.min(W, H) / 390, .82, 1.45) * ([.88, 1, 1.18][Opc.d.dedo ?? 1]), X = W - sR, Y = H - sB, m = pe ? 26 * u : 16 * u, gx = X - m - 40 * u, gy = Y - m - 36 * u, em = (r, a) => [gx + Math.cos(a * Math.PI / 180) * r * u, gy - Math.sin(a * Math.PI / 180) * r * u], B = (k, a, r, x, y) => ({ k, a, r: r * u, x, y });
    this.bts = [B('J', 'fire', 38, gx, gy), B('I', 'dash', 28, ...em(80, 183)), B('U', 'sword', 27, ...em(80, 134)), B('H', 'guard', 27, ...em(80, 85)), B('L', 'nade', 25, ...em(139, 158)), B('F', 'heal', 23, ...em(137, 119)), B('Q', 'swap', 20, ...em(135, 91)), B('E', 'use', 27, ...em(148, 181))];
    const b = Math.max(0, W - (G.x + G.w)) - sR, lado = b > 44 * u, r = 17; this.dx = 0; this.larga1 = lado; if (pe) this.bts.push(B('ESC', 'pause', r, X - 28 * u, G.y + G.h + 28 * u), B('TAB', 'map', r, X - 72 * u, G.y + G.h + 28 * u)); else { const x = lado ? X - Math.min(b / 2, 30 * u) : X - 24 * u; this.bts.push(B('ESC', 'pause', r, x, sT + 26 * u), B('TAB', 'map', r, x, sT + 68 * u)); if (!lado) this.dx = Math.max(0, (G.x + G.w - (x - r * u - 6)) / (G.w / VW)); }
    const last = this.bts[8]; this.bts.push(B('PULA', 'pause', 20, last.x - (pe || lado ? 0 : 4), last.y + (pe ? 0 : 2 * u))); this.jx = sL + 86 * u + (pe ? 6 : 0); this.jy = Y - 86 * u; this.jr = 48 * u;
  },
  /** O botão aparece agora? */
  vale(b, o) { const W = Praca, p = W.p; if (o === 'cena') return b.k === 'PULA'; if (b.k === 'PULA' || o !== 'luta') return false; if (b.k === 'E') return !!W.pode; if (b.k === 'Q') return !W.treino && W.minhas().length > 1; if (b.k === 'TAB') return !W.treino; return p.act !== 'morto' || b.k === 'ESC'; },
  acha(x, y, o) { let m = null, d0 = 1e9; for (const b of this.bts) { if (!this.vale(b, o)) continue; const d = Math.hypot(b.x - x, b.y - y) - b.r; if (d < 13 * this.u && d < d0) { d0 = d; m = b; } } return m; },
  desce(e) {
    Sound.unlock(); this.viu = 1; Input.modo = 'toque'; if (!this.pos) { this.pos = 1; Game.resize(); } const x = e.clientX, y = e.clientY, o = Pad.onde(), b = this.acha(x, y, o), come = () => { e.stopPropagation(); e.preventDefault(); };
    if (b) { come(); this.D.set(e.pointerId, { b, o }); Input.latch[b.a] = true; if (navigator.vibrate && Opc.d.tremor > 0) try { navigator.vibrate(8); } catch (x) { } return; }
    if (o === 'luta') { come(); if (!this.joy && x < this.W * .52) { const j = this.joy = { id: e.pointerId, x0: x, y0: y, x, y }; j.x0 = Math.max(this.jr * .7, j.x0); j.y0 = Math.min(this.H - this.jr * .6, j.y0); } return; }
    if (o === 'mapa') { this.D.set(e.pointerId, { x, y }); const L = [...this.D.values()].filter(q => q.x !== undefined); if (L.length === 2) { this.pin = Math.hypot(L[0].x - L[1].x, L[0].y - L[1].y); Mapa.arr = null; delete Input.keys.Mouse0; come(); } return; }
    if (/fala|cena/.test(o) && e.target !== Game.pp) { come(); Input.latch.ok = true; }
  },
  anda(e) {
    const j = this.joy; if (j && j.id === e.pointerId) { e.stopPropagation(); j.x = e.clientX; j.y = e.clientY; const dx = j.x - j.x0, dy = j.y - j.y0, l = Math.hypot(dx, dy), m = this.jr * 1.55; if (l > m) { j.x0 += dx / l * (l - m); j.y0 += dy / l * (l - m); } return; }
    const q = this.D.get(e.pointerId); if (!q) return; if (q.b) { e.stopPropagation(); return; } q.x = e.clientX; q.y = e.clientY; if (this.pin) { e.stopPropagation(); const L = [...this.D.values()].filter(q => q.x !== undefined); if (L.length === 2) { const d = Math.hypot(L[0].x - L[1].x, L[0].y - L[1].y), k = d / this.pin; if (k > 1.28 || k < .78) { Mapa.aproxima(k > 1 ? 1 : -1); this.pin = d; } } }
  },
  sobe(e, t) { if (this.joy && this.joy.id === e.pointerId) { this.joy = null; e.stopPropagation(); } const q = this.D.get(e.pointerId); if (q) { this.D.delete(e.pointerId); if (q.b) e.stopPropagation(); if (this.pin && [...this.D.values()].filter(q => q.x !== undefined).length < 2) { this.pin = 0; } } if (this.quer && t === 'pointerup') { this.quer = 0; this.cheia(); } },
  larga() { this.D.clear(); this.joy = null; this.corre = 0; this.pin = 0; },
  /** O que os dedos estão pedindo neste passo */
  le(now) {
    this.corre = 0; this.eixo = { x: 0, y: 0, l: 0 }; if (Input.modo !== 'toque') { if (this.joy || this.D.size) this.larga(); return; } const o = Pad.onde(); for (const [k, q] of this.D) { if (!q.b) continue; if (q.o !== o) this.D.delete(k); else now[q.b.a] = 1; } const j = this.joy; if (!j) return; if (o !== 'luta') return;
    const dx = j.x - j.x0, dy = j.y - j.y0, l = Math.hypot(dx, dy), q = l / this.jr, k = q < .16 ? 0 : Math.min(1, (q - .16) / .6); if (!k) return; this.eixo = { x: dx / l, y: dy / l, l: k }; if (Math.abs(dx) > l * .38) now[dx > 0 ? 'right' : 'left'] = 1; if (Math.abs(dy) > l * .38) now[dy > 0 ? 'down' : 'up'] = 1; if (q > 1.32) this.corre = 1;
  },
  /* ---------- tela cheia ---------- */
  tela() { if (Input.modo === 'toque' && !this.pediu && document.fullscreenEnabled && !document.fullscreenElement) { this.pediu = 1; this.quer = 1; } },
  cheia() { try { const r = document.documentElement.requestFullscreen({ navigationUI: 'hide' }); if (r && r.then) r.then(() => { try { const q = screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape'); if (q && q.catch) q.catch(() => { }); } catch (e) { } }).catch(() => { }); } catch (e) { } },
  /* ---------- desenho ---------- */
  IC: { I: 'g_rola', U: 'g_pesado', H: 'g_guarda', Q: 'g_troca', E: 'mao', TAB: 'g_mapa', ESC: 'g_pausa', PULA: 'g_pula', OK: 'mao', DIR: 'anda' },
  /** Sinal pequeno, dentro dos textos */
  sinal(h, x, y, s, on) { const k = this.IC[s]; if (k) return Arte.tk(h, k, x, y); const n = s === 'J' ? 'a_' + Praca.p.ak : s === 'L' ? Praca.p.ak : s === 'F' ? 'caldo' : 0; if (!n) return Arte.tk(h, 'mao', x, y); h.fillStyle = '#1b1026'; h.beginPath(); h.arc(x + 8, y + 8, 8.4, 0, TAU); h.fill(); h.fillStyle = on ? '#7a56b4' : '#3a2768'; h.beginPath(); h.arc(x + 8, y + 8, 7.2, 0, TAU); h.fill(); h.imageSmoothingEnabled = true; Arte.ic2(h, n, x + 8, y + 8, 14); h.imageSmoothingEnabled = false; },
  /** Etiqueta que se toca, para os menus */
  rotulo(h, s, x, y, l, w = Font.width(s) + 22) { const H = 22; y -= 4; h.fillStyle = '#1b1026'; h.fillRect(x - 1, y - 1, w + 2, H + 2); h.fillStyle = l === 'ok' ? '#1f7f78' : '#4a2f78'; h.fillRect(x, y, w, H); h.fillStyle = l === 'ok' ? '#58c4b0' : '#7a56b4'; h.fillRect(x, y, w, 1); Font.draw(h, s, x + w / 2, y + 7, '#fff3d6', { align: 'c', shadow: null }); if (typeof l === 'string') Game.hits.push({ l, i: -1, x: x - 4, y: y - 5, w: w + 8, h: H + 10 }); return w; },
  pinta() {
    const c = this.cv; if (!c || Game.state === 'carga' || !Praca.p) return; const o = Pad.onde(), on = Input.modo === 'toque' && /luta|cena/.test(o), W = Praca, p = W.p, pe = this.H > this.W; if (!on && !(pe && this.viu)) { if (this.sig !== '-') { this.sig = '-'; this.h.clearRect(0, 0, c.width, c.height); } return; }
    const q = [...this.D.values()].map(q => q.b && q.b.k).join(), j = this.joy, br = p.brilho | 0, ok = p.brilho >= W.custo() && !p.pand, s = [o, q, j ? [j.x0 | 0, j.y0 | 0, j.x | 0, j.y | 0, this.corre] : 0, br, ok, p.caldo, p.ak, p.pand ? 1 : 0, p.act === 'morto', W.minhas().length, W.pode ? W.pode[2] : 0, W.treino ? 1 : 0, W.semBrilho > 0 ? W.semBrilho >> 2 & 1 : 0, ok && Game.t % 40 < 20, on, Opc.d.dedo].join(); if (s === this.sig) return; this.sig = s;
    const h = this.h, d = this.d, u = this.u, T = q.split(','), roda = (x, y, r, k) => { h.fillStyle = k; h.beginPath(); h.arc(x, y, r, 0, TAU); h.fill(); }, arco = (x, y, r, w, k, v) => { h.strokeStyle = k; h.lineWidth = w; h.beginPath(); h.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(v, 0, 1)); h.stroke(); }; h.setTransform(d, 0, 0, d, 0, 0); h.clearRect(0, 0, this.W, this.H);
    if (pe) { const G = this.R, y = G.y + G.h, livre = this.H - y; if (livre > 330 * u) { const k = 2, t = 'DEITE O CELULAR: FICA MAIOR'; h.save(); h.translate(this.W / 2, y + 74 * u); h.scale(Math.min(k, (this.W - 24) / Font.width(t)), Math.min(k, (this.W - 24) / Font.width(t))); h.imageSmoothingEnabled = false; Font.draw(h, t, 0, 0, '#8f7cc0', { align: 'c', shadow: null }); h.restore(); } } if (!on) return;
    if (o === 'luta' && p.act !== 'morto') { const x = j ? j.x0 : this.jx, y = j ? j.y0 : this.jy, R = this.jr; h.globalAlpha = j ? .85 : .42; h.lineCap = 'butt'; roda(x, y, R, 'rgba(27,16,38,.5)'); arco(x, y, R, 3 * u, '#1b1026', 1); arco(x, y, R - 2 * u, 2 * u, this.corre ? '#ffd45e' : '#8f7cc0', 1); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, e = (R - 11 * u); h.save(); h.translate(x + Math.cos(a) * e, y + Math.sin(a) * e); h.rotate(a); h.fillStyle = '#c9bce8'; h.beginPath(); h.moveTo(5 * u, 0); h.lineTo(-2 * u, -5 * u); h.lineTo(-2 * u, 5 * u); h.fill(); h.restore(); } let kx = x, ky = y; if (j) { const dx = j.x - j.x0, dy = j.y - j.y0, l = Math.hypot(dx, dy) || 1, m = Math.min(l, R * (this.corre ? 1.15 : .8)); kx += dx / l * m; ky += dy / l * m; } roda(kx, ky, 23 * u, '#1b1026'); roda(kx, ky, 21 * u, this.corre ? '#d08a1c' : '#5b3aa0'); roda(kx, ky - 2 * u, 17 * u, this.corre ? '#ffd45e' : '#7a56b4'); h.globalAlpha = 1; }
    h.imageSmoothingEnabled = false; for (const b of this.bts) {
      if (!this.vale(b, o)) continue; const a = T.includes(b.k), r = b.r * (a ? .94 : 1), x = b.x, y = b.y, forte = /^[JULF]$/.test(b.k), seca = (b.k === 'L' && !ok) || (b.k === 'F' && p.caldo <= 0) || (p.pand && /[JUL]/.test(b.k)); h.globalAlpha = a ? 1 : .86; roda(x, y, r, '#1b1026');
      if (b.k === 'L') { arco(x, y, r - 3.4 * u, 3.6 * u, '#33265e', 1); arco(x, y, r - 3.4 * u, 3.6 * u, W.semBrilho > 0 && W.semBrilho & 4 ? '#e0584a' : ok ? (Game.t % 40 < 20 ? '#86eed2' : '#3fc4a8') : '#6a48bc', p.brilho / 100); }
      const m = b.k === 'L' ? 6.4 * u : 2.4 * u; roda(x, y, r - m, b.k === 'E' ? (a ? '#ffd45e' : '#d08a1c') : a ? '#7a56b4' : seca ? '#1d1436' : '#3a2768'); if (b.k !== 'L') { h.globalAlpha *= .6; arco(x, y, r - m - .8 * u, 1.4 * u, a ? '#c9a8ff' : '#6a48bc', 1); h.globalAlpha = a ? 1 : .86; }
      const A = seca ? .35 : 1, n = b.k === 'J' ? 'a_' + p.ak : b.k === 'L' ? p.ak : b.k === 'F' ? 'caldo' : 0; if (n) this.ic(h, n, x, y, (b.k === 'J' ? 54 : b.k === 'L' ? 32 : 32) * u, A); else this.tk(h, this.IC[b.k], x, y, (/^(ESC|TAB|PULA)$/.test(b.k) ? 24 : b.k === 'Q' ? 30 : 36) * u, A);
      const L = b.k === 'F' ? String(p.caldo) : b.k === 'PULA' ? 'PULAR' : 0; if (L) { const e = Math.max(1, Math.round(1.5 * u * d) / d); h.save(); h.translate(b.k === 'F' ? x + r * .72 : x, b.k === 'F' ? y - r * .95 : y + r + 4 * u); h.scale(e, e); Font.draw(h, L, 0, 0, '#fff3d6', { align: 'c', outline: 1 }); h.restore(); }
    } h.globalAlpha = 1;
  },
  /** Ícones em tamanho inteiro de ponto da tela, para não borrar */
  ic(h, n, x, y, s, a) { const i = FOLHAS.icN.indexOf(n), m = Arte.im.ic; if (i < 0 || !m.width) return; const e = Math.max(1, Math.round(s / 34 * this.d)), w = e * 34 / this.d, A = h.globalAlpha, q = v => Math.round(v * this.d) / this.d; h.globalAlpha = A * a; h.drawImage(m, i % 8 * 34, (i >> 3) * 34, 34, 34, q(x - w / 2), q(y - w / 2), w, w); h.globalAlpha = A; },
  tk(h, n, x, y, s, a) { const i = FOLHAS.tkN.indexOf(n), m = Arte.im.tk; if (i < 0 || !m.width) return; const e = Math.max(1, Math.round(s / 16 * this.d)), w = e * 16 / this.d, A = h.globalAlpha, q = v => Math.round(v * this.d) / this.d; h.globalAlpha = A * a; h.drawImage(m, i * 16, 0, 16, 16, q(x - w / 2), q(y - w / 2), w, w); h.globalAlpha = A; }
};
Arte.ic2 = function (h, n, x, y, s) { const i = FOLHAS.icN.indexOf(n), m = this.im.ic; if (i >= 0 && m && m.width) h.drawImage(m, i % 8 * 34, (i >> 3) * 34, 34, 34, x - s / 2, y - s / 2, s, s); };
/* ---------- tamanho da tela ---------- */
{ const V = { rz: Game.resize, init: Game.init, pinta: Game.pinta, med: Papel.medalhao, hud: Papel.hud };
  Game.resize = function () {
    const P = document.getElementById('palco'), cs = getComputedStyle(P); Toque.sa = ['Top', 'Right', 'Bottom', 'Left'].map(k => parseFloat(cs['padding' + k]) || 0);
    if (!Toque.tem()) { V.rz.call(this); for (const c of [this.cv, this.pp]) c.style.left = c.style.top = ''; } else {
      const d = devicePixelRatio || 1, W = innerWidth, H = innerHeight, pe = H > W, [sT] = Toque.sa, s = Math.min(W / LW, H / LH), w = Math.round(LW * s), h = Math.round(LH * s), x = Math.round((W - w) / 2), y = pe ? Math.round(clamp((H - h - 360) / 2, sT, H * .12)) : Math.round((H - h) / 2), e = Math.min(d, 2), k = Math.max(2, Math.ceil(w * e / VW - .35)); this.cv.width = Math.round(w * e); this.cv.height = Math.round(h * e); this.pp.width = VW * k; this.pp.height = VH * k; this.k = k; for (const c of [this.cv, this.pp]) Object.assign(c.style, { width: w + 'px', height: h + 'px', left: x + 'px', top: y + 'px' }); Toque.R = { x, y, w, h };
    }
    this.pp.style.imageRendering = Toque.tem() ? 'auto' : ''; Toque.arruma();
  };
  Game.init = function () { Toque.liga(); if (Toque.tem()) { Input.modo = 'toque'; Toque.viu = 1; } V.init.call(this); };
  Game.pinta = function () { V.pinta.call(this); Toque.pinta(); };
  Papel.medalhao = function (h) { if (Input.modo !== 'toque') V.med.call(this, h); };
}
/* ---------- desempenho: mede e alivia sozinho ---------- */
const Folga = {
  n: (() => { const q = Store.get('folga', null); if (typeof q === 'number') return q; try { return matchMedia('(pointer: coarse)').matches ? 1 : 0; } catch (e) { return 0; } })(), t: 0, ult: 0,
  nivel() { const q = Opc.d.desemp; return q === 'bonito' ? 0 : q === 'leve' ? 2 : this.n; },
  /** Média de 2 s abaixo do bom, duas vezes seguidas, desce um nível */
  passo(dt) { Cena3.poupa = this.nivel(); if (Game.state !== 'jogo' || (Game.jobs && Game.jobs.length) || document.hidden || dt > 400) { this.t = this.q = 0; return; } this.t += dt; this.q = (this.q || 0) + 1; if (this.t < 2000) return; const f = this.q * 1000 / this.t; this.t = this.q = 0; this.fps = f; if (Opc.d.desemp && Opc.d.desemp !== 'auto') return; const ruim = this.n === 0 ? f < 51 : this.n === 1 ? f < 38 : false; this.r = ruim ? (this.r || 0) + 1 : 0; if (this.r >= 2) { this.r = 0; this.n++; Store.set('folga', this.n); } },
  /** No nível leve, no máximo 30 quadros por segundo desenhados; a luta continua a 60 passos */
  pula(t) { if (this.nivel() < 2 || Game.state !== 'jogo') return false; if (t - this.ult < 29) return true; this.ult = t; return false; }
};
Game.loop = function (t) { requestAnimationFrame(q => this.loop(q)); let dt = t - this.last; this.last = t; if (dt > 0) { this.fps = lerp(this.fps, 1000 / dt, .05); Folga.passo(dt); } this.acc += Math.min(dt, 100); let n = 0; while (this.acc >= 1000 / 60 - .5 && n < 5) { this.acc = Math.max(0, this.acc - 1000 / 60); this.passo(); n++; } if (n) this.deve = 1; if (this.deve && !Folga.pula(t)) { this.deve = 0; this.pinta(); } Music.tick && Music.tick(); };
