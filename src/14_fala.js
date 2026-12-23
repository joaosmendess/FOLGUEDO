/* Papel de cordel, retratos e placas de fala: vieram do jogo de lado */
const COR = { papel: '#f2e2b8', papel2: '#e6d09a', sombra: '#c9ab6c', tinta: '#2b1626', fraca: '#8a6a58', rubro: '#b5322f', mata: '#1f7f78', ouro: '#d08a1c', roxo: '#7a3f8f', claro: '#fffaf0' };
const Livro = {
  tecla() { return 0; },
};
const NOMES = { caio: 'CAIO', marlene: 'MARLENE', zefinha: 'DONA ZEFINHA', tonho: 'TONHO', biu: 'SEU BIU', vo: 'VÔ DORGIVAL', virgilio: 'MESTRE VIRGÍLIO', boi: 'O BOI', lampada: 'O HOMEM DA LÂMPADA', bento: 'BENTO', mae: 'A MÃE DO CHÃO' };
const DREAM = {};
const TINTAS = { caio: '#b5322f', boi: '#5b3aa0', mae: '#a4552a', bento: '#3a2f58', lampada: '#8a6a20', dom: '#7a3f8f', memo: '#1f7f78', sabia: '#1f7f78', marlene: '#b8306c', tonho: '#b5322f', zefinha: '#c0601c', biu: '#8a6a20', vo: '#b5322f', julia: '#5b3aa0', mestre: '#b8306c', moca: '#33265e', lindalva: '#12706c', cicero: '#23703c' };
/** Cabeça do Caio no retrato: cachos altos, lado raspado, faixa na testa com o nó solto atrás */
const CRIA = {
  topo: ['....hHh.hHHh...', '..hHiHHhHiIHh..', '.hHiIHhHHiHHHHh', 'hHHiHhHiHhHHiIH', 'hHiHHhHHIihHHHh', 'hhHHhHiHhHHhHiH', '.thhHhHHhHHihH.'],
  rosto: { ok: ['rrRRRRRRRRRihH.', 'trrRRRRRRRRQiQ.', '.tudsssssssss..', '.ttudskkskkss..', '.ttSdswkswkss..', '..udsswkswksSS.', '..uddssssssSSs.', '...ddssssssss..', '....ddsmmmss...', '.....ddssss....', '......dds......'],
    blink: { 4: '.ttSdssssssss..', 5: '..udsskkskksSS.' }, talk: { 8: '....ddsmmmms...', 9: '.....ddmmss....' }, shout: { 7: '...ddssmmmss...', 8: '....ddsmmmm....', 9: '.....ddmms.....' }, hurt: { 3: '.ttudsksskss...', 4: '.ttSdskssskss..', 5: '..udsssksksSS..' } }
};
function cabecaCria(M, m) {
  const f = PX.rubro, p = PX.pele, K = { h: hex('#21131b'), H: hex('#3d2320'), i: hex('#5f3a2c'), I: hex('#94603a'), t: hex('#4a2a2b'), u: hex('#7a4b39'), s: p[3], S: p[4], d: p[2], k: hex('#1a0c1c'), w: hex('#fff6e8'), m: f[1], r: f[1], R: f[2], Q: f[3] }, R = CRIA.rosto, L = R.ok.map((l, i) => (R[m] && R[m][i]) || l);
  M.tubo([[-6.4, -3.4, 1.3], [-9.4, -1.6, 1.4], [-11, 2, 1.1]], f); M.tubo([[-6.4, -2.8, 1.1], [-8, 1, 1.2], [-7.8, 5, .9]], f, { b: -1 }); M.carimbo([...CRIA.topo, ...L], K, 0, -3, 6.5, 8.5, 0); M.p(-3, 1, PX.ouro[3]); M.p(-3, 2, PX.ouro[4]);
}
const Retrato = {
  /** Meio corpo de Caio, no traje que ele estiver usando */
  caio(m) { return sprF(`bc:${Hero.hat}:${Hero.nv}:${m}`, () => { const F = Hero.id(), M = new Mini(34, 40, 15, 22); M.tubo([[-6, 14, 3.4], [5, 14, 3.4]], F > 3 ? PX.pano : PX.pano); M.tubo([[0, 14, 6], [0, 22, 6.4]], PX.pano); M.tubo([[-.5, 6, 2.2], [0, 9.6, 2.4]], PX.pele, { b: 1 }); cabecaCria(M, m); M.tubo([[-5, 10.6, 1.7], [0, 12.2, 2], [5, 10.6, 1.6]], PX.rubro); M.tubo([[-5.4, 12, 1.6], [-7, 18, 1.8]], PX.rubro); return M.borda(PXBORDA).spr(); }); },
  /** O Homem da Lâmpada: terno claro e bulbo aceso */
  lampada(b) { return sprF('bl:' + b, () => { const M = new Mini(34, 40, 15, 22), W = ramp('6a6078 958ca0 c4bcc8 e8e2e4 fffaf0'), V = b ? ramp('b0762a e8b040 ffe07a fff2b8 ffffff') : ramp('6a4a2a a87a3a d8b060 f0d490 fff0c0'); M.tubo([[-6, 15, 3.6], [6, 15, 3.6]], W); M.tubo([[0, 15, 6.4], [0, 22, 6.8]], W); M.tubo([[0, 13, 2], [0, 20, 1]], PX.pano, { b: 4 }); M.tubo([[0, 13.4, 1.1], [0, 19, 1.4]], PX.rubro, { b: 1 }); M.tubo([[0, 6.4, 3.2], [0, 9.6, 3]], PX.ouro, { b: 2 }); for (const y of [7, 9]) M.linha([-3, y], [3, y], PX.ouro[1]); M.tubo([[0, -5, 8.6], [0, 3, 4.6]], V, { b: 3 }); for (const [x, y] of [[-3, 3], [-3, -2], [-1, -5], [0, -2], [1, -5], [3, -2], [3, 3]]) M.p(x, y, hex('#a8501c')); M.linha([-3, 2], [-3, -2], hex('#c8702c')); M.linha([3, 2], [3, -2], hex('#c8702c')); return M.borda(PXBORDA).spr(); }); },
  /** Bento, sempre meio na sombra */
  bento() { return this.bt || (this.bt = (() => { const c = document.createElement('canvas'); c.width = 34; c.height = 40; const g = c.getContext('2d'), H = [Hero.hat, Hero.nv]; Hero.hat = true; Hero.nv = 1; const S = this.caio('ok'); [Hero.hat, Hero.nv] = H; S.draw(g, 15, 22); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(24,14,58,.68)'; g.fillRect(0, 0, 34, 40); g.fillStyle = '#c79bf5'; g.fillRect(18, 20, 1, 2); g.fillRect(21, 20, 1, 2); return c; })()); },
  /** Pinta o retrato na moldura de 50 × 52 em (x, y). dir: olha para a direita */
  pinta(h, q, x, y, fala, t, dir) {
    const cor = TINTAS[q.c] || TINTAS.dom, abre = fala && t % 14 < 7, pisca = !fala && t % 170 < 7, m = abre ? 'talk' : pisca ? 'blink' : 'ok'; h.fillStyle = COR.tinta; h.fillRect(x - 3, y - 3, 56, 58); h.fillStyle = '#d08a1c'; h.fillRect(x - 2, y - 2, 54, 56); h.fillStyle = '#ffd97a'; h.fillRect(x - 2, y - 2, 54, 1); h.fillRect(x - 2, y - 2, 1, 56); h.fillStyle = COR.tinta; h.fillRect(x - 1, y - 1, 52, 54); h.fillStyle = cor; h.fillRect(x, y, 50, 52);
    h.save(); h.beginPath(); h.rect(x, y, 50, 52); h.clip(); h.fillStyle = 'rgba(255,244,214,.13)'; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t / 900; h.beginPath(); h.moveTo(x + 25, y + 26); h.lineTo(x + 25 + Math.cos(a) * 60, y + 26 + Math.sin(a) * 60); h.lineTo(x + 25 + Math.cos(a + .26) * 60, y + 26 + Math.sin(a + .26) * 60); h.fill(); } h.fillStyle = 'rgba(12,6,30,.28)'; h.fillRect(x, y + 40, 50, 12); h.imageSmoothingEnabled = false; const bob = fala ? (t % 14 < 7 ? 0 : .5) : Math.sin(t / 26) > 0 ? .5 : 0;
    const poe = S => { h.save(); h.translate(x + 25, y + (q.id === 'mestre' ? 32 : q.id === 'marlene' ? 31 : 28) + bob); h.scale(dir ? 2 : -2, 2); S.draw ? S.draw(h, 0, 0) : h.drawImage(S, -15, -22); h.restore(); };
    if (q.k === 'caio') poe(this.caio(m)); else if (q.k === 'gente') poe(bustoG(q.id, m)); else if (q.k === 'lampada') poe(this.lampada(fala ? t % 9 < 6 : t % 90 > 4)); else if (q.k === 'bento') poe(this.bento()); else if (q.k === 'boi') { h.save(); h.translate(x + 25, y + 22 + bob); h.scale(dir ? 1.5 : -1.5, 1.5); BoiArt.draw(h, 'cara', 0, -15, -15, false); h.restore(); }  else if (q.k === 'memo') { const S = MemoArt.get(q.id, 0); S.draw(h, x + 25, y + 42); } else if (q.k === 'item') { const A = { H: 'mare', S: 'vento', F: 'fogo' }[q.id], S = A ? Items[A]((t >> 3) % 6) : Items.loot(q.id), z = Math.min(1.6, 40 / Math.max(S.w, S.h)); if (A) S.draw(h, x + 25, y + (A === 'fogo' ? 26 : 34), false, false, .62); else h.drawImage(S.get(), x + 25 - S.w * z / 2, y + 26 - S.h * z / 2 + Math.sin(t / 20) * 1.5, S.w * z, S.h * z); }
    h.restore();
  }
};
const Fala = {
  /** Quem fala: nome, cor e tipo de retrato */
  quem(w, W) {
    if (!w) return null; const k = w[0]; if (k === '@') return { n: Story.memo[w.slice(1)].n, c: 'memo', k: 'memo', id: w.slice(1) }; if (k === '#') return { n: 'VOCÊ SABIA?', c: 'sabia', k: 'memo', id: w.slice(1) };
    if (k === '~') { const d = w.slice(1); if (d === 'duelo') { const sabe = W && (W.found.has('chapeu') || (W.sv.found[1] || []).includes('chapeu')); return { n: sabe ? 'BENTO' : '???', c: 'bento', k: 'bento' }; } if (d === 'mae') return { n: DREAM.mae ? DREAM.mae.n : NOMES.mae, c: 'mae', k: 'mae' }; if (d === 'R' || d === 'abDash') return { n: DREAM[d].n, c: 'boi', k: 'boi' }; return { n: DREAM[d] ? DREAM[d].n : '', c: 'dom', k: DREAM[d] && !/^[HSF]$/.test(d) ? 'item' : 'item', id: d === 'L' ? 'hat' : d }; }
    if (w === 'caio' || w === 'bento' || w === 'boi' || w === 'lampada' || w === 'mae') return { n: NOMES[w], c: w, k: w }; return { n: NOMES[w] || (FOLK[w] ? FOLK[w].n : w), c: w, k: VESTE[w] ? 'gente' : '', id: w };
  },
  linhas(s, n) { const k = n + ':' + s; return this.cache?.[0] === k ? this.cache[1] : (this.cache = [k, wrap(s, n)])[1]; },
  /** Folha de papel com borda de xilogravura, guardada por tamanho */
  folha(w, h, cor) { const k = w + ':' + h + ':' + cor, C = this.fl || (this.fl = new Map()); if (C.has(k)) return C.get(k); if (C.size > 40) C.clear(); const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), R = (x, y, a, b, q) => { g.fillStyle = q; g.fillRect(x, y, a, b); }; R(2, 0, w - 4, h, COR.tinta); R(0, 2, w, h - 4, COR.tinta); R(1, 1, w - 2, h - 2, COR.tinta); R(2, 2, w - 4, h - 4, COR.papel); for (let i = 0; i < w * h / 34; i++) R(2 + hash2(i, 7) * (w - 6) | 0, 2 + hash2(i, 9) * (h - 5) | 0, hash2(i, 3) > .8 ? 2 : 1, 1, hash2(i, 5) > .5 ? COR.papel2 : '#f9efd0'); R(2, h - 4, w - 4, 2, COR.sombra); for (let x = 4; x < w - 8; x += 6) for (let j = 0; j < 3; j++) { R(x + j, 2 + j, 5 - j * 2, 1, x % 12 > 5 ? cor : COR.tinta); } C.set(k, c); return c; },
  noite(w, h) { const k = 'n' + w + ':' + h, C = this.fl || (this.fl = new Map()); if (C.has(k)) return C.get(k); const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), R = (x, y, a, b, q) => { g.fillStyle = q; g.fillRect(x, y, a, b); }; R(2, 0, w - 4, h, '#0b0620'); R(0, 2, w, h - 4, '#0b0620'); R(1, 1, w - 2, h - 2, '#0b0620'); R(2, 2, w - 4, h - 4, '#1b1140'); R(2, h >> 1, w - 4, (h >> 1) - 2, '#170e38'); for (let i = 0; i < w * h / 260; i++) R(3 + hash2(i, 31) * (w - 6) | 0, 3 + hash2(i, 37) * (h - 6) | 0, 1, 1, hash2(i, 5) > .7 ? '#8d78d8' : '#3f2f7c'); for (const y of [2, h - 3]) for (let x = 5; x < w - 5; x += 4) R(x, y, 2, 1, '#d08a1c'); C.set(k, c); return c; },
  estrela(h, x, y, c) { h.fillStyle = c; h.fillRect(x - 3, y, 7, 1); h.fillRect(x, y - 3, 1, 7); h.fillRect(x - 1, y - 1, 3, 3); },
  /** Escreve letra por letra */
  texto(h, L, n, x, y, c, som, meio) { for (const l of L) { if (n > 0) Font.draw(h, l.slice(0, n), meio ? x - Math.floor(Font.width(l) / 2) : x, y, c, { shadow: som || null }); n -= l.length + 1; y += 11; } },
  /** Nome numa fita de cetim com as pontas cortadas */
  fita(h, s, x, y, cor, dir) { const w = Font.width(s) + 14; if (dir) x -= w; h.fillStyle = COR.tinta; h.fillRect(x - 5, y + 3, w + 10, 13); h.fillStyle = cor; h.fillRect(x - 4, y + 4, w + 8, 11); h.fillStyle = 'rgba(0,0,0,.38)'; h.fillRect(x - 4, y + 4, 4, 11); h.fillRect(x + w, y + 4, 4, 11); h.fillStyle = COR.tinta; for (let i = 0; i < 4; i++) { h.fillRect(x - 5, y + 6 + i, 4 - Math.abs(i - 1.5) | 0, 1); h.fillRect(x + w + 5 - (4 - Math.abs(i - 1.5) | 0), y + 6 + i, 4 - Math.abs(i - 1.5) | 0, 1); } h.fillRect(x, y, w, 14); h.fillStyle = cor; h.fillRect(x + 1, y + 1, w - 2, 12); h.fillStyle = 'rgba(255,255,255,.25)'; h.fillRect(x + 1, y + 1, w - 2, 1); Font.draw(h, s, x + 7, y + 3, COR.claro, { shadow: 'rgba(20,8,20,.6)' }); },
  /** A placa inteira. o: { w quem, s texto, n letras, t relógio, e entrada 0..1, bx boca na tela, base, dica } */
  placa(h, o) {
    const q = this.quem(o.w, o.W), base = o.base ?? VH - 6, sobe = Math.round((1 - macio(clamp(o.e ?? 1, 0, 1))) * 18), pronto = o.n >= o.s.length; h.save(); h.globalAlpha = clamp((o.e ?? 1) * 1.5, 0, 1); h.translate(0, sobe);
    if (!q) { const L = this.linhas(o.s, 52), w = Math.min(VW - 24, Math.max(...L.map(l => Font.width(l))) + (o.dica ? 64 : 44)), H = 16 + L.length * 11, x = (VW - w) >> 1, y = base - H; h.drawImage(this.noite(w, H), x, y); this.estrela(h, VW / 2, y + 1, '#ffd45e'); this.texto(h, L, o.n | 0, VW / 2, y + 9, '#fff3d6', '#0b0620', 1); if (pronto && o.dica) this.dica(h, x + w - 9, y + H - 5, o.t); h.restore(); return; }
    const eu = q.k === 'caio', L = this.linhas(o.s, 47), H = Math.max(49, 21 + L.length * 11), w = VW - 20, x = 10, y = base - H, fx = eu ? x + 5 : x + w - 55, fy = base - 56, tx = eu ? x + 66 : x + 12; h.fillStyle = 'rgba(8,4,24,.4)'; h.fillRect(x + 2, y + 3, w, H); h.drawImage(this.folha(w, H, TINTAS[q.c] || TINTAS.dom), x, y);
    if (o.bx !== undefined) { const bx = clamp(o.bx, eu ? tx + 20 : tx + 90, eu ? x + w - 24 : fx - 22) | 0; for (let i = 0; i < 7; i++) { h.fillStyle = COR.tinta; h.fillRect(bx - 6 + i, y - i, 13 - i * 2 > 0 ? 13 - i * 2 : 1, 1); if (i < 6) { h.fillStyle = COR.papel; h.fillRect(bx - 5 + i, y - i + 1, Math.max(1, 11 - i * 2), 1); } } h.fillStyle = COR.papel; h.fillRect(bx - 5, y + 1, 11, 4); }
    Retrato.pinta(h, q, fx, fy, !pronto, o.t, eu); this.fita(h, q.n, tx + 2, y - 7, TINTAS[q.c] || TINTAS.dom); this.texto(h, L, o.n | 0, tx, y + 14, COR.tinta); if (pronto && o.dica) this.dica(h, eu ? x + w - 9 : fx - 10, base - 6, o.t); h.restore();
  },
  dica(h, x, y, t) { const on = t % 40 < 8; Livro.tecla(h, x - 12, y - 11, 'OK', on); },
  /** Legenda de cinema: faixa de baixo é o palco da fala */
  cinema(h, C) {
    const f = C.fala(), t = C.t; h.fillStyle = '#07040f'; h.fillRect(0, 0, VW, 20); h.fillRect(0, VH - 44, VW, 44); for (const [y, s] of [[20, 1], [VH - 45, -1]]) for (let x = 0; x < VW; x += 8) for (let j = 0; j < 3; j++) { h.fillStyle = j ? '#07040f' : x % 16 ? '#8a3a50' : '#b9822a'; h.fillRect(x + j, y + j * s, 7 - j * 2, 1); }
    if (f) { const d = t - f[0], n = this.letras(f[2], d); this.placa(h, { w: f[1], s: f[2], n, t, e: d / 12, base: f[1] ? VH - 5 : VH - 6 }); }
    const N = C.list.filter(c => c.k !== 'fim').length; if (N > 1) for (let i = 0; i < N; i++) { h.fillStyle = i === C.i ? '#ffd45e' : i < C.i ? '#8a6a30' : '#33265e'; h.fillRect(10 + i * 8, 8, i === C.i ? 5 : 3, 3); }
    const a = C.i === 0 ? clamp((420 - t) / 60, 0, 1) : 0; if (a > 0) { h.save(); h.globalAlpha = a; Font.draw(h, 'AVANÇA', VW - 116, 6, '#a898d8', { shadow: null }); Livro.tecla(h, VW - 132, 3, 'J'); Font.draw(h, 'PULA', VW - 32, 6, '#a898d8', { shadow: null }); Livro.tecla(h, VW - 58, 3, 'ESC'); h.restore(); }
  },
  /** Quantas letras já saíram, respirando na pontuação */
  letras(s, d) { let c = 0; const v = 1.05; for (let i = 0; i < s.length; i++) { c += /[.!?]/.test(s[i]) && s[i + 1] === ' ' ? 13 : s[i] === ',' ? 6 : 1 / v; if (c > d) return i; } return s.length; }
};
