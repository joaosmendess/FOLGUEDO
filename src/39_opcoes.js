/* =====================================================================
   MÓDULO 39 — ACABAMENTO: opções, teclas, volumes, cópia do jogo salvo,
   pausa automática, sons que variam e tremor sob controle
   ===================================================================== */
const Opc = {
  d: null, base: { up: 'KeyW', left: 'KeyA', down: 'KeyS', right: 'KeyD', jump: 'Space', nade: 'KeyQ', heal: 'KeyR', use: 'KeyE', swap: 'KeyC', map: 'Tab' }, map0: { ...Input.map },
  carrega() { let calmo = 0; try { calmo = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0; } catch (e) { } const v = Store.get('opc', null) || {}; this.d = { musica: .8, efeitos: .8, tremor: calmo ? .5 : 1, suave: calmo, mini: 1, ...v, teclas: { ...this.base, ...(v.teclas || {}) } }; this.teclas(); },
  grava() { Store.set('opc', this.d); this.som(); },
  /** 80% na barra é o volume de sempre */
  som() { const S = Sound; if (!S.ctx) return; S.sfx.gain.value = .75 * (this.d.efeitos / .8) ** 2; S.mus.gain.value = .5 * (this.d.musica / .8) ** 2; },
  anda() { const s = ['up', 'left', 'down', 'right'].map(a => this.rot(this.d.teclas[a])); return s.every(q => q.length === 1) ? s.join('') : 'SUAS TECLAS'; },
  rot(c) { return { Space: 'ESPAÇO', Tab: 'TAB', ArrowUp: 'CIMA', ArrowDown: 'BAIXO', ArrowLeft: 'ESQ', ArrowRight: 'DIR' }[c] || c.replace('Key', ''); },
  pode(c) { return /^(Key[A-Z]|Space|Tab|Arrow(Up|Down|Left|Right))$/.test(c); },
  teclas() { const M = Input.map, t = this.d.teclas; for (const k in M) delete M[k]; Object.assign(M, this.map0); for (const a in this.base) delete M[this.base[a]]; for (const a in this.base) M[t[a]] = a; const R = Comando.nomes.rato, n = a => this.rot(t[a]); Object.assign(R, { W: n('up'), A: n('left'), S: n('down'), D: n('right'), I: n('jump'), L: n('nade'), F: n('heal'), E: n('use'), TAB: n('map') }); },
  /** Troca a tecla; se já era de outra ação, as duas trocam entre si */
  liga(a, c) { const t = this.d.teclas, o = Object.keys(t).find(k => t[k] === c && k !== a); if (o) t[o] = t[a]; t[a] = c; this.teclas(); this.grava(); return o; }
};
Opc.carrega();
/* ---------- tela ---------- */
const Opcoes = {
  pag: 'geral', i: 0, msg: '', mt: 0, arr: -1, volta: 'capa',
  abre() { this.volta = Game.state; Game.state = 'opcoes'; this.pag = 'geral'; this.i = 0; Game.menu = 0; this.msg = ''; },
  itens() { const d = Opc.d; return this.pag === 'geral' ? [['MÚSICA', 'musica', .1], ['EFEITOS', 'efeitos', .1], ['TREMOR DA TELA', 'tremor', .25], ['CLARÕES', d.suave ? 'SUAVES' : 'COMPLETOS'], ['TELA CHEIA', document.fullscreenElement ? 'LIGADA' : 'DESLIGADA'], ['MINIMAPA', d.mini ? 'LIGADO' : 'DESLIGADO'], ['DESEMPENHO', { bonito: 'MAIS BONITO', leve: 'MAIS LEVE' }[d.desemp] || 'AUTOMÁTICO'], ...(Input.modo === 'toque' ? [['BOTÕES', ['PEQUENOS', 'NORMAIS', 'GRANDES'][d.dedo ?? 1]]] : [['CONTROLE', d.ctl === 'acao' ? 'AÇÃO' : 'SOULS'], ['TECLAS', 'MUDAR']]), ['VOLTAR']].filter(q => q[0] !== 'TELA CHEIA' || document.fullscreenEnabled || Input.modo !== 'toque') : [['ANDAR PARA CIMA', 'up'], ['ANDAR PARA A ESQUERDA', 'left'], ['ANDAR PARA BAIXO', 'down'], ['ANDAR PARA A DIREITA', 'right'], ['ROLAR E CORRER', 'jump'], ['MAGIA', 'nade'], ['CALDO', 'heal'], ['FALAR E ABRIR', 'use'], ['TROCAR DE ARMA', 'swap'], ['MAPA', 'map'], ['VOLTAR AO PADRÃO'], ['PRONTO']]; },
  diz(s) { this.msg = s; this.mt = 170; },
  sai() { Sound.play('menu'); if (this.pag === 'teclas') { this.pag = 'geral'; this.i = Game.menu = this.itens().findIndex(q => q[0] === 'TECLAS'); return; } Game.state = this.volta; Game.menu = 0; },
  muda(i, s) { const q = this.itens()[i], d = Opc.d; if (!q || typeof q[2] !== 'number') return; const v = clamp(Math.round((d[q[1]] + s * q[2]) / q[2]) * q[2], 0, 1); if (v === d[q[1]]) return; d[q[1]] = v; if (Sound.muted) Sound.toggle(); Opc.grava(); this.prova(q[1]); },
  prova(k) { if (k === 'tremor') { this.bal = .4; Sound.play('stomp'); } else if (k === 'efeitos') Sound.play('sword'); else Sound.play('menu'); },
  usa(i) {
    const q = this.itens()[i]; if (!q) return; if (this.pag === 'teclas') { if (i === 11) return this.sai(); if (i === 10) { Opc.d.teclas = { ...Opc.base }; Opc.teclas(); Opc.grava(); Sound.play('ok'); return this.diz('TECLAS DE FÁBRICA'); } Sound.play('ok'); Game.ouve = q[1]; this.diz(''); return; }
    const n = q[0], roda = (k, L, p) => { Opc.d[k] = L[(L.indexOf(Opc.d[k] ?? p) + 1) % L.length]; Opc.grava(); }; if (i < 3) return; Sound.play('ok'); if (n === 'DESEMPENHO') { roda('desemp', ['auto', 'bonito', 'leve'], 'auto'); Folga.n = 0; Store.set('folga', 0); this.diz({ auto: 'O JOGO MEDE E ALIVIA QUANDO PRECISA', bonito: 'TUDO LIGADO', leve: 'SOMBRAS E LUZES MAIS SIMPLES' }[Opc.d.desemp]); } if (n === 'BOTÕES') { roda('dedo', [0, 1, 2], 1); Toque.arruma(); } if (n === 'CONTROLE') { roda('ctl', ['souls', 'acao'], 'souls'); Pad.aplica(); this.diz(Pad.jeito() === 'souls' ? 'GOLPE EM CIMA (RB), ROLAR NO B' : 'GOLPE NO X, ROLAR NO A'); } if (n === 'CLARÕES') { Opc.d.suave = Opc.d.suave ? 0 : 1; Opc.grava(); } if (n === 'TELA CHEIA') { const nao = () => this.diz('AQUI O NAVEGADOR NÃO DEIXA. TENTE F11'); try { const r = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); if (r && r.catch) r.catch(nao); } catch (e) { nao(); } } if (n === 'MINIMAPA') { Opc.d.mini = Opc.d.mini ? 0 : 1; Opc.grava(); } if (n === 'TECLAS') { this.pag = 'teclas'; this.i = Game.menu = 0; } if (n === 'VOLTAR') this.sai();
  },
  /** Barra com o mouse: o valor vai para onde ele aponta */
  arrasta(i = this.arr) { const q = this.itens()[i]; if (this.pag !== 'geral' || !q || typeof q[2] !== 'number') return; const B = this.barra(i), v = clamp(Math.round((Game.rx * VW - B.x) / B.w / q[2]) * q[2], 0, 1); if (v !== Opc.d[q[1]]) { Opc.d[q[1]] = v; if (Sound.muted) Sound.toggle(); Opc.grava(); this.prova(q[1]); } },
  pas() { return Math.min(18, 148 / this.itens().length); }, barra(i) { return { x: 200, y: Math.round(37 + i * this.pas()), w: 90 }; },
  passo(P) {
    if (this.mt > 0) this.mt--; if (this.bal > 0) this.bal = Math.max(0, this.bal - .02); if (Game.ouve) { if (P.pause) { Game.ouve = null; } Game.click = null; return; } const L = this.itens(), n = L.length; if (Game.menu !== this.i) this.i = Game.menu; const anda = d => { this.i = (this.i + d + n) % n; Game.menu = this.i; Sound.play('menu'); }; if (P.up) anda(-1); if (P.down) anda(1); if (P.left || P.right) { const s = P.right ? 1 : -1; if (this.pag === 'teclas') { if (this.i < 10) { this.i = Game.menu = (this.i + 5) % 10; Sound.play('menu'); } else { this.i = Game.menu = this.i === 10 ? 11 : 10; Sound.play('menu'); } } else if (this.i < 3) this.muda(this.i, s); else if (/CLARÕES|MINIMAPA|DESEMPENHO|BOTÕES|CONTROLE/.test(L[this.i][0])) this.usa(this.i); }
    const c = Game.click; Game.click = null; if (c !== null && c !== undefined) { this.i = Game.menu = c; if (this.pag === 'geral' && c < 3) { this.arr = c; this.arrasta(c); } else this.usa(c); } else if (P.ok || P.fire || P.use) this.usa(this.i); if (P.pause) this.sai();
  },
  pinta(h) {
    if (this.volta === 'capa') Papel.capa && 0; h.fillStyle = 'rgba(10,6,28,.66)'; h.fillRect(0, 0, VW, VH); Game.hits = []; const L = this.itens(), T = this.pag === 'teclas', w = T ? 344 : 276, H = T ? 178 : 180, x = (VW - w) / 2 | 0, y = 22, tr = this.bal > 0 ? this.bal * Opc.d.tremor * 9 : 0; h.save(); h.translate(rnd(-tr, tr), rnd(-tr, tr)); h.drawImage(Fala.folha(w, H, '#5b3aa0'), x, y); Fala.fita(h, T ? 'TECLAS' : 'OPÇÕES', VW / 2 - (T ? 26 : 25), y - 7, '#5b3aa0');
    L.forEach((q, i) => {
      const on = this.i === i; if (!T) {
        const ps = this.pas(), A = Math.ceil(ps) + 1, Y = Math.round(31 + i * ps), ult = i === L.length - 1; if (ult) { const bw = 96, bx = VW / 2 - bw / 2; this.botao(h, q[0], bx, 178, bw, on, i); return; } Game.hits.push({ i, x: x + 8, y: Y, w: w - 16, h: A }); if (on) { h.fillStyle = 'rgba(91,58,160,.16)'; h.fillRect(x + 8, Y, w - 16, A); h.fillStyle = '#5b3aa0'; h.fillRect(x + 8, Y, 3, A); } Font.draw(h, q[0], x + 18, Y + (A >> 1) - 3, COR.tinta, { shadow: null });
        if (typeof q[2] === 'number') { const B = this.barra(i), v = Opc.d[q[1]]; h.fillStyle = COR.tinta; h.fillRect(B.x - 1, B.y, B.w + 2, 7); h.fillStyle = '#d9c48c'; h.fillRect(B.x, B.y + 1, B.w, 5); h.fillStyle = on ? '#5b3aa0' : '#1f7f78'; h.fillRect(B.x, B.y + 1, B.w * v, 5); const X = B.x + B.w * v | 0; h.fillStyle = COR.tinta; h.fillRect(X - 4, B.y - 3, 8, 13); h.fillStyle = on ? '#ffd45e' : '#f2e2b8'; h.fillRect(X - 3, B.y - 2, 6, 11); Font.draw(h, v ? String(Math.round(v * 100)) : 'NÃO', x + w - 10, Y + (A >> 1) - 3, '#6a4432', { align: 'r', shadow: null }); } else { const W2 = Font.width(q[1]) + 16; h.fillStyle = COR.tinta; h.fillRect(x + w - 12 - W2, Y + 1, W2, A - 2); h.fillStyle = on ? '#5b3aa0' : COR.papel2; h.fillRect(x + w - 11 - W2, Y + 2, W2 - 2, A - 4); Font.draw(h, q[1], x + w - 12 - W2 / 2, Y + (A >> 1) - 3, on ? COR.claro : COR.tinta, { align: 'c', shadow: null }); }
      } else if (i < 10) {
        const c = i / 5 | 0, X = x + 8 + c * 166, Y = 38 + i % 5 * 22, ouve = Game.ouve === q[1]; Game.hits.push({ i, x: X, y: Y, w: 162, h: 20 }); if (on || ouve) { h.fillStyle = 'rgba(91,58,160,.16)'; h.fillRect(X, Y, 162, 20); h.fillStyle = '#5b3aa0'; h.fillRect(X, Y, 3, 20); } const nm = q[0].replace('ANDAR PARA A ', 'ANDAR: ').replace('ANDAR PARA ', 'ANDAR: '); Font.draw(h, nm, X + 9, Y + 6, COR.tinta, { shadow: null }); if (ouve) { if (Game.t % 40 < 26) Font.draw(h, 'APERTE...', X + 158, Y + 6, '#b5322f', { align: 'r', shadow: null }); } else { const s = Opc.rot(Opc.d.teclas[q[1]]), kw = Math.max(15, Font.width(s) + 9); Arte.cap(h, on && Game.t % 44 < 9, X + 158 - kw, Y + 2, kw); Font.draw(h, s, X + 158 - kw + Math.floor((kw + 1 - Font.width(s)) / 2), Y + 6, COR.tinta, { shadow: null }); }
      } else this.botao(h, q[0], i === 10 ? x + 36 : x + 206, 154, i === 10 ? 148 : 96, on, i);
    });
    if (T) Font.draw(h, Game.ouve ? 'APERTE A TECLA NOVA. ESC DESISTE' : 'GOLPE E GUARDA FICAM NO MOUSE', VW / 2, 182, '#6a4432', { align: 'c', shadow: null }); h.restore(); if (this.mt > 0 && this.msg) { const mw = Font.width(this.msg) + 22; h.drawImage(Fala.noite(mw, 17), (VW - mw) / 2 | 0, 198); Font.draw(h, this.msg, VW / 2, 203, '#ffe9a0', { align: 'c', shadow: null }); }
  },
  botao(h, s, x, y, w, on, i) { Game.hits.push({ i, x, y, w, h: 18 }); h.fillStyle = COR.tinta; h.fillRect(x, y, w, 18); h.fillStyle = on ? '#5b3aa0' : COR.papel2; h.fillRect(x + 1, y + 1, w - 2, 16); Font.draw(h, s, x + w / 2, y + 5, on ? COR.claro : COR.tinta, { align: 'c', shadow: null }); }
};
addEventListener('pointermove', e => { if (Game.state === 'opcoes' && e.buttons & 1 && Opcoes.arr >= 0) Opcoes.arrasta(); }); addEventListener('pointerup', () => { Opcoes.arr = -1; });
/* ---------- encaixes no menu ---------- */
{ const V = { op: Game.opcoes, es: Game.escolhe, passo: Game.passo, pausa: Game.pause };
  Object.assign(Game, {
    ouve: null,
    capta(e) { if (!this.ouve) return false; if (e.repeat) return true; if (e.code === 'Escape') { this.ouve = null; Sound.play('menu'); return true; } if (!Opc.pode(e.code)) { Sound.play('bip'); Opcoes.diz('USE LETRA, ESPAÇO, TAB OU SETA'); return true; } const a = this.ouve, o = Opc.liga(a, e.code); this.ouve = null; Sound.play('check'); if (o) { const N = Opcoes.itens().find(q => q[1] === o); Opcoes.diz(N[0] + ' FICOU COM ' + Opc.rot(Opc.d.teclas[o])); } return true; },
    /** Saiu da janela: o jogo espera */
    saiu() { if (this.state === 'jogo') { this.pause(); Sound.calado = 0; } },
    opcoes() { const S = s => s.startsWith('SOM:') ? 'OPÇÕES' : s; if (this.state === 'pausa' && Cine.on) return ['CONTINUAR', 'PULAR A CENA', 'OPÇÕES', 'SAIR']; return V.op.call(this).map(S); },
    escolhe(s) { if (s === 'OPÇÕES') { Sound.play('ok'); return Opcoes.abre(); } if (this.state === 'pausa' && Cine.on) { Sound.play('ok'); if (s === 'CONTINUAR') { this.state = 'jogo'; return; } if (s === 'PULAR A CENA') { this.state = 'jogo'; return Cine.pula(); } if (/festa|tremor/.test(Cine.on.n)) return this.abreCapa(); Cine.pula(); Praca.guarda(); return this.abreCapa(); } return V.es.call(this, s); },
    passo() {
      Som2.passo(); if (this.state !== 'opcoes') return V.passo.call(this); Cursor.passo(); this.t++; Input.poll(); if (this.iris < 1.4) this.iris = 1.4; Opcoes.passo(Input.press);
    }
  });
}
document.addEventListener('visibilitychange', () => { const c = Sound.ctx; if (document.hidden) { Game.saiu(); Input.clear(); if (c && c.state === 'running') c.suspend(); } else if (c && c.state === 'suspended') c.resume(); });
addEventListener('gamepaddisconnected', () => { if (Input.modo === 'pad') Game.saiu(); });
/* ---------- som: volumes, fala por cima da música e golpes que variam ---------- */
const Som2 = {
  VARIA: /^(sword|slash|hit|stomp|clang|parry|crack|dash|hurt|pand|whoosh|casco|pingo|mgFita|mgToada|boom)$/, va: 1, vv: 1, alvo: 1,
  passo() { const D = Sound.duck, c = Sound.ctx; if (!D || !c || Game.t % 6) return; const g = Game.state === 'pausa' || (Game.state === 'opcoes' && Opcoes.volta === 'pausa') ? .4 : Game.state === 'jogo' && (Praca.dlg || (Cine.on && Cine.fala)) ? .55 : 1; if (g !== this.alvo) { this.alvo = g; D.gain.setTargetAtTime(g, c.currentTime, g < 1 ? .1 : .35); } }
};
{ const S = Sound, V = { un: S.unlock, play: S.play, tone: S.tone, noise: S.noise };
  Object.assign(S, {
    unlock() { V.un.call(this); if (this.ctx && this.mus && !this.duck) { this.duck = this.ctx.createGain(); this.mus.disconnect(); this.mus.connect(this.duck); this.duck.connect(this.master); Opc.som(); } },
    play(n, ...a) { if (Som2.VARIA.test(n)) { Som2.va = rnd(.92, 1.09); Som2.vv = rnd(.8, 1.08); } try { V.play.call(this, n, ...a); } finally { Som2.va = Som2.vv = 1; } },
    tone(t, a, b, d, v, ...r) { return V.tone.call(this, t, a * Som2.va, b * Som2.va, d, v * Som2.vv, ...r); }, noise(d, v, t, a, b, ...r) { return V.noise.call(this, d, v * Som2.vv, t, a * Som2.va, b * Som2.va, ...r); }
  });
}
/* ---------- tremor, clarão e controle que vibra ---------- */
{ const V = { treme: Praca.treme, luz: Praca.luz, item: Gente3.prototype.item, pinta: Cena3.pinta };
  Praca.treme = function (k) { const q = Opc.d.tremor; if (Input.modo === 'toque' && q > 0 && k > .1 && navigator.vibrate) try { navigator.vibrate(Math.min(45, k * 130 * q | 0)); } catch (e) { } if (Input.modo === 'pad' && q > 0 && k > .05) try { for (const g of [...navigator.getGamepads()].sort((a, b) => (b && b.index === Pad.i) - (a && a.index === Pad.i))) if (g && g.connected && g.vibrationActuator) { const r = g.vibrationActuator.playEffect('dual-rumble', { duration: 60 + k * 420, strongMagnitude: Math.min(1, k * 2.2 * q), weakMagnitude: Math.min(1, k * 1.4 * q) }); if (r && r.catch) r.catch(() => { }); break; } } catch (e) { } if (q > 0) V.treme.call(this, k * q); };
  Praca.luz = function (x, y, z, r, c, i, d) { V.luz.call(this, x, y, z, r, c, Opc.d.suave && d < .6 ? i * .4 : i, d); };
  Gente3.prototype.item = function () { const i = V.item.call(this); if (Opc.d.suave && i.fl) i.fl = .16; return i; };
  Cena3.pinta = function (...a) { const f = this.flash; if (Opc.d.suave) this.flash = Math.min(f, .16); V.pinta.apply(this, a); this.flash = f; };
}
/* ---------- jogo salvo com cópia ---------- */
const Cofre = {
  bom(s) { return !!s && typeof s === 'object' && Array.isArray(s.flags) && typeof s.rede === 'string' && Array.isArray(s.lv) && s.lv.length === 4; }, voltou: 0,
  cru(k) { try { return localStorage.getItem('guerreiro.' + k); } catch (e) { return Store.mem[k] ?? null; } }, le(k) { const t = this.cru(k); if (t === null || t === undefined) return [0, null]; try { return [1, JSON.parse(t)]; } catch (e) { return [2, null]; } }
};
{ const V = { get: Store.get, set: Store.set, nova: Praca.nova, guarda: Praca.guarda };
  Store.get = function (k, d) { if (k !== 'praca2') return V.get.call(this, k, d); const [e, s] = Cofre.le('praca2'); if (e === 1 && s === null) return d; if (e === 1 && Cofre.bom(s)) return s; const [f, c] = Cofre.le('praca2b'); if (f === 1 && Cofre.bom(c)) { Cofre.voltou = 1; return c; } return d; };
  Store.set = function (k, v) { if (k !== 'praca2') return V.set.call(this, k, v); if (v === null) { V.set.call(this, 'praca2b', null); return V.set.call(this, k, null); } const [e, s] = Cofre.le('praca2'); if (e === 1 && Cofre.bom(s)) V.set.call(this, 'praca2b', s); const ok = V.set.call(this, k, v); if (!ok && !Cofre.avisou) { Cofre.avisou = 1; Praca.diz('O NAVEGADOR NÃO DEIXOU GUARDAR O JOGO', 260); } return ok; };
  Praca.nova = function (sv) { const v = sv && !Array.isArray(sv) ? Object.assign(sv, { ...novoSave(), ...JSON.parse(JSON.stringify(sv)) }) : sv; V.nova.call(this, v); if (sv && Cofre.voltou) { Cofre.voltou = 0; this.diz('JOGO RECUPERADO DA CÓPIA', 240); this.guarda(); } };
}
/* ---------- placa de vídeo que cai ---------- */
{ const v = Cena3.liga; Cena3.liga = function (cv) { cv.addEventListener('webglcontextlost', e => { e.preventDefault(); Game.saiu(); }); cv.addEventListener('webglcontextrestored', () => location.reload()); return v.call(this, cv); }; }
