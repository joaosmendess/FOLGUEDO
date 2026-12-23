/* =====================================================================
   MÓDULO 14C — A VILA TEM UM PORQUÊ
   Primeira fase: tocar o sino, achar quem faltou, descer juntos.
   No sonho, o Boi anda na frente e ensina.
   ===================================================================== */
Object.assign(Story.scene, {
  sino: W => W.say([
    ['', 'O SINO ACORDA A VILA INTEIRA. E, NO ESCURO, ALGUÉM RESPONDE.'],
    ['', 'DA ESCOLINHA, UM GRITO: "TÔ AQUI EM CIMA!"', undefined, [80, 34]],
    ['', 'DO FIM DO TRAPICHE, UM APITO DE BARCO.', undefined, [176, 48]],
    ['', 'E DO FUNDO DA TERRA, TRÊS BATIDAS NA PEDRA. DEVAGAR, COMO QUEM TEM MEDO DE ACORDAR ALGUÉM.', undefined, [8, 83]],
    ['caio', 'TONHO. SEU BIU. JÚLIA. FIQUEM AÍ. EU TÔ INDO.']], () => { W.persist(); W.novoAlvo = 1; }),
  guaia: W => W.say([['', 'UM GUAIÁ DO TAMANHO DE UMA CARROÇA. NO CASCO, A MARCA GASTA DE UMA SELA.'], ['caio', 'VOCÊ ESPEROU ALGUÉM AQUI ESSE TEMPO TODO, NÃO FOI?'], ['', 'ELE ABAIXA O CASCO. CHEGUE PERTO E APERTE E PARA MONTAR.']]),
  sonho0: W => W.say([['boi', 'VOCÊ DISSE QUE NÃO SABE SEGURAR NADA. EU OUVI.'], ['caio', 'ISSO É UM SONHO?'], ['boi', 'É. POR ISSO DÁ PRA ERRAR À VONTADE. ANDE COMIGO.'], ['boi', 'CADA VÉU É UMA COISA QUE SEU AVÔ SABIA FAZER. APRENDA COM O CORPO, QUE ELE SE ABRE.']]),
  sonho1: W => W.say([['boi', 'DAQUI PRA FRENTE EU NÃO POSSO IR.'], ['caio', 'O QUE É QUE TEM LÁ?'], ['boi', 'O QUE SOBRA DE UMA FESTA QUANDO TODO MUNDO VAI EMBORA. SE VOCÊ CAIR, NÃO FAZ MAL. LEVANTAR TAMBÉM SE APRENDE.']]),
  s_tonho: W => W.say([['tonho', 'CAIO? É TU MESMO, OU É UM DELES COM A TUA ROUPA?'], ['caio', 'SOU EU. AINDA TE DEVO UM GOL.'], ['tonho', 'EU VIM ATRÁS DA MINHA BOLA. AÍ ISSO AQUI CAIU DO CÉU, BRILHANDO, E ELES VIERAM ATRÁS. EU ESCONDI NA CAMISA.'], ['caio', 'É UMA ESTRELA, TONHO. VOCÊ SEGUROU SOZINHO ESSE TEMPO TODO?'], ['tonho', 'PESA. PODE LEVAR?'], ['caio', 'POSSO. CORRE PRA CAPELA. SEGUE O SINO.']]),
  s_biu: W => W.say([['biu', 'OUVI O SINO. ACHEI QUE ERA FESTA. DEPOIS LEMBREI.'], ['caio', 'TÁ TODO MUNDO NA CAPELA, SEU BIU. VAMOS.'], ['biu', 'CINQUENTA ANOS PUXANDO REDE AQUI. ONTEM ELA SÓ TROUXE ISSO. PESADA FEITO ÂNCORA, QUENTE FEITO PÃO.'], ['caio', 'OUTRA ESTRELA.'], ['biu', 'LEVE. MINHAS MÃOS JÁ SEGURARAM MUITA COISA. ESSA AÍ É PRA MAIS DE UM.']]),
  s_julia: W => W.say([['julia', 'PSIU. ENCOSTE O OUVIDO NO CHÃO.'], ['caio', 'NÃO TEM NADA.'], ['julia', 'ESSE É O PROBLEMA. TINHA UM CORAÇÃO BATENDO AÍ. PUXARAM A LUZ DELE, FIO POR FIO.'], ['julia', 'EU SEGUI OS FIOS E O ESPINHEIRO FECHOU ATRÁS DE MIM. ACHEI ESSA ESTRELA. E ACHEI PEGADA DE SANDÁLIA. DO SEU AVÔ.'], ['caio', 'PRA ONDE ELA VAI?'], ['julia', 'PRO PORTÃO, NO OUTRO LADO DO SALÃO. PRA DENTRO. E NÃO VOLTA.']])
});
/** Morador perdido: acena com uma lanterna, entrega a estrela e corre para a capela */
class Perdido extends Npc {
  constructor(w, x, y, id) { super(w, x, y, id); this.foi = 0; }
  guarda() { return this.world.ents.some(e => e instanceof Oco && !e.dead && e.F.elite && Math.abs(e.cx - this.cx) < 190 && Math.abs(e.by - this.by) < 40); }
  near() { return !this.foi && !this.guarda() && super.near(); }
  update() {
    this.t++; const W = this.world, p = W.player; this.phys(); if (this.foi) { this.foi++; this.f = this.id === 'biu' ? -1 : 1; if (this.foi < 60) this.x += this.foi > 14 ? 1.9 * this.f : 0; if (this.foi === 60) this.dead = true; return; } if (p) this.f = p.cx < this.cx ? -1 : 1; if (this.t % 50 === 1) W.clarao(this.cx, this.cy - 6, 96, '#ffd98a', 50);
    if (this.near() && W.I && (W.I.press.use || W.I.press.ok)) { Sound.play('menu'); Story.scene['s_' + this.id](W); W.dlg.cb = () => { W.flag.add('s_' + this.id); W.flag.add('t_' + this.id); W.mark(this); W.special('key', this.cx, this.cy); const n = W.need - W.keys; W.tip = { a: this.id === 'biu' ? 'SEU BIU VOLTOU PRA CAPELA' : (FOLK[this.id].n + ' VOLTOU PRA CAPELA'), b: n ? 'ESTRELA ' + W.keys + ' DE ' + W.need + (n > 1 ? '. FALTAM DOIS' : '. FALTA UM') : 'AS TRÊS ESTRELAS ESTÃO JUNTAS', t: 260 }; this.foi = 1; W.novoAlvo = 1; }; }
  }
  draw(g, cx, cy) { const x = this.cx - cx, y = this.by - cy, W = this.world, fala = W.dlg && W.dlg.l[W.dlg.i][0] === this.id; g.globalAlpha = this.foi > 40 ? (60 - this.foi) / 20 : 1; Folk.vivo(g, this, this.id, this.foi ? 'fuga' : fala ? 'talk' : 'glow', this.t, x, y, this.f < 0); g.globalAlpha = 1; if (this.foi || W.dlg) return; if (this.near()) { Livro.tecla(g, x - 6 | 0, y - 54 | 0, 'E', this.t % 40 < 8); } else if (this.t % 90 < 60) Font.draw(g, 'AQUI!', x, y - 50 - Math.sin(this.t / 8) * 2 | 0, '#ffe680', { align: 'c', outline: 1 }); }
}
/** Lugar guardado na capela: só aparece depois que a pessoa foi salva */
class Volta extends Npc {
  get oculto() { return !this.world.flag.has('s_' + this.id); }
  near() { return !this.oculto && super.near(); }
  draw(g, cx, cy) { if (!this.oculto) super.draw(g, cx, cy); }
}
/** Seta de giz de Júlia. d: 0 direita, 1 desce, 2 esquerda */
class Giz extends Entity {
  constructor(w, x, y, d) { super(w, x, y, 10, 10); this.d = d || 0; }
  update() { this.t++; }
  draw(g, cx, cy) { const x = this.cx - cx | 0, y = this.by - cy - 34 | 0, L = this.d === 1 ? [[0, -7], [0, 7], [-4, 3], [4, 3]] : this.d === 2 ? [[8, 0], [-8, 0], [-4, -4], [-4, 4]] : [[-8, 0], [8, 0], [4, -4], [4, 4]]; g.fillStyle = '#f3ecff'; const ln = (a, b) => { const n = 14; for (let i = 0; i <= n; i++) if (hash2(i + this.x, a[0] + 9) > .12) g.fillRect(x + lerp(a[0], b[0], i / n) | 0, y + lerp(a[1], b[1], i / n) | 0, 2, 2); }; ln(L[0], L[1]); ln(L[1], L[2]); ln(L[1], L[3]); Font.draw(g, 'J', x + (this.d === 1 ? 8 : -2), y - 15, '#f3ecff', { shadow: null }); }
}
/** O Boi do sonho vai na frente, espera depois de cada véu e olha para trás */
class Guia extends Entity {
  constructor(w, x, y) { super(w, x, y, 20, 60); this.chao = y; this.passo = 0; this.v = 0; this.f = -1; }
  update() {
    this.t++; const W = this.world, p = W.player; if (!p) return; if (this.t === 40) W.umavez('sonho0'); let alvo = p.cx + 104; for (const e of W.ents) if (e instanceof Veu && !e.abre && e.cx > p.cx - 20 && e.cx - p.cx < 420) alvo = Math.min(alvo, e.cx + 62); for (const e of W.pending) if (e.t === 'veu' && e.x * T > p.cx) alvo = Math.min(alvo, e.x * T + 62);
    const fim = 201 * T; alvo = Math.min(alvo, fim); const d = alvo - this.cx; this.v = lerp(this.v, d > 14 ? clamp(d / 34, .7, 2.7) : 0, .08); if (this.v < .12) this.v = 0; this.x += this.v; this.passo += this.v; this.f = this.v > .2 ? 1 : p.cx < this.cx ? -1 : 1; if (this.t % 2 === 0) W.clarao(this.cx, this.chao - 34, 118, '#ffe0a0', 3); if (this.t % 9 === 0) W.parts.dot(this.cx + rnd(-34, 34), this.chao - rnd(4, 66), 0, -.35, R.yellow, 60, 0, 1);
  }
  draw(g, cx, cy) { const x = this.cx - cx, y = this.chao - cy; if (x < -90 || x > VW + 90) return; const W = this.world, d = W.dlg, fala = d && d.l[d.i][0] === 'boi'; g.globalAlpha = this.cx > 200 * T && W.flag.has('c_sonho1') ? .55 : .94; BoiArt.draw(g, this.v > .2 ? 'anda' : fala ? 'baixa' : 'para', this.v > .2 ? this.passo / 3.1 : (d ? d.vt || 0 : this.t) / 12, x, y, this.f < 0); g.globalAlpha = 1; }
}
/* ---------- para onde ir ---------- */
const FALTOU = ['tonho', 'biu', 'julia'];
Object.assign(World.prototype, {
  /** O que fazer agora: { s frase, x, y em blocos } */
  alvo() {
    const F = this.flag, p = this.player, by = p.by / T; if (this.key === 2) return { s: F.has('c_sonho1') ? 'ENFRENTE O QUE RESTOU DA FESTA' : 'SIGA O BOI' }; if (this.key === 1) return this.boss && this.boss.ph ? null : { s: this.keys >= this.need ? 'ABRA O SALÃO DO BAILE' : F.has('t_mestre') ? 'JUNTE AS TRÊS ESTRELAS DA LAGOA' : 'ENCONTRE SEU AVÔ NA PRAÇA' }; if (this.key !== 0 || this.test) return null; if (this.boss && this.boss.ph) return null;
    if (!Hero.hat) return { s: 'VEJA O QUE BRILHA NA PAREDE', x: 15, y: 28 }; if (!F.has('t_marlene') && !F.has('sino')) return { s: 'TEM LUZ NA CAPELA. VÁ ATÉ LÁ', x: 31, y: 28 }; if (!F.has('sino')) return { s: 'SUBA NA TORRE E TOQUE O SINO', x: 41, y: 12 }; const fundo = by > 48;
    if (this.keys >= this.need) return { s: 'DESÇA ATÉ O PORTÃO DO FUNDO', ...(by < 50 ? { x: 58, y: 35 } : by < 66 ? { x: 98, y: 63 } : { x: 104, y: 82 }) };
    const q = FALTOU.filter(k => !F.has('s_' + k)); if (q[0] === 'tonho') return { s: 'ACHE TONHO NA ESCOLINHA', ...(p.cx / T > 74 && p.cx / T < 93 && by > 38 ? { x: 88, y: 40 } : { x: 80, y: 34 }) }; if (!this.ab.wall) return { s: 'PEGUE O DOM QUE BRILHA NA ESCOLINHA', x: 78, y: 34 }; if (q[0] === 'biu') return { s: 'ACHE SEU BIU NO FIM DO TRAPICHE', x: 176, y: 48 };
    if (!fundo) return { s: 'ACHE JÚLIA. DESÇA PELA FENDA', x: 58, y: 35 }; if (!this.ab.dash && F.has('viu19')) return { s: 'ACHE A FORÇA DO BOI NOS TÚNEIS', ...(by > 67 ? { x: 98, y: 66 } : { x: 11, y: 53 }) }; return { s: 'SIGA AS SETAS DE GIZ DE JÚLIA', ...(by < 66 && !this.ab.dash ? { x: 98, y: 63 } : { x: 8, y: 83 }) };
  }
});
const antes14c = { hud: World.prototype.hud, talk: World.prototype.talkStep };
Object.assign(World.prototype, {
  /** Uma fala pode levar a câmera a outro lugar: [quem, texto, sonho, [bloco x, bloco y]] */
  talkStep(I) {
    const d = this.dlg; antes14c.talk.call(this, I); const c = this.cam; if (this.dlg !== d) { if (d.foi) this.snapCam(); return; } const q = d.l[d.i][3]; if (q) { d.foi = 1; const X = clamp(q[0] * T + 8 - VW / 2, 0, this.map.w * T - VW), Y = clamp(q[1] * T - 86, 0, this.map.h * T - VH); if (d.lk !== d.i) { d.lk = d.i; c.x = clamp(X - 60, 0, this.map.w * T - VW); c.y = Y; for (const e of this.pending) if (e.t === 'perdido' && Math.abs(e.x - q[0]) < 3) { this.make(e); this.pending = this.pending.filter(k => k !== e); break; } } c.x += (X - c.x) * .05; for (const e of this.ents) if (e instanceof Perdido) { if (e.t % 50 === 1) this.clarao(e.cx, e.cy - 6, 110, '#ffd98a', 50); } } else if (d.foi && d.lk !== d.i) { d.lk = d.i; this.snapCam(); }
  },
  hud(g) {
    if (this.dlg) return; const n = this.need, tip = this.tip; if (this.key === 0) this.need = 0; this.tip = null; antes14c.hud.call(this, g); this.need = n; this.tip = tip; if (tip) this.pintaDica(g, tip); const b = this.boss; if (b && b.ph > 0 && b.ph < 4) return;
    if (this.key === 0 && this.flag.has('sino')) FALTOU.forEach((k, i) => { const ok = this.flag.has('s_' + k), x = VW - 62 + i * 19, y = 30; g.fillStyle = COR.tinta; g.fillRect(x - 1, y - 1, 18, 18); g.fillStyle = ok ? '#d08a1c' : '#2a1d52'; g.fillRect(x, y, 16, 16); g.save(); g.beginPath(); g.rect(x, y, 16, 16); g.clip(); g.globalAlpha = ok ? 1 : .42; bustoG(k, ok ? 'joy' : 'scared').draw(g, x + 8, y + (k === 'biu' ? 10 : 9), false, false, .5); g.restore(); if (!ok) Font.draw(g, '?', x + 9, y + 5, '#ffd45e', { outline: 1 }); });
    const A = this.alvo(); if (!A) return; if (A.s !== this.ultAlvo) { this.ultAlvo = A.s; this.mostraA = 330; } const p = this.player; this.quieto = Math.abs(p.vx) < .1 && !p.act ? (this.quieto || 0) + 1 : 0; if (this.quieto === 260) this.mostraA = 200; if (this.mostraA > 0) { this.mostraA--; const m = this.mostraA, e = Math.min(1, m / 20, (330 - m) / 20 || .05), w = Font.width(A.s) + 34, x = (VW - w) >> 1, y = Math.round(-22 + 48 * macio(clamp(e, 0, 1))); if (!this.banner && !(this.areaT > 0)) { g.drawImage(Fala.noite(w, 19), x, y); Fala.estrela(g, x + 12, y + 9, '#ffd45e'); Font.draw(g, A.s, x + 22, y + 6, '#fff3d6', { shadow: '#0b0620' }); } else this.mostraA = Math.max(this.mostraA, m + 1); }
    if (A.x !== undefined && !p.gone) { const X = A.x * T + 8 - this.cam.x, Y = A.y * T - this.cam.y, dentro = X > 12 && X < VW - 12 && Y > 20 && Y < VH - 12; if (dentro) { const q = Math.sin(this.t / 10) * 2; if (Math.hypot(X - (p.cx - this.cam.x), Y - (p.cy - this.cam.y)) > 46) { g.fillStyle = COR.tinta; g.fillRect(X - 5 | 0, Y - 42 + q | 0, 11, 4); for (let i = 0; i < 5; i++) { g.fillStyle = '#ffd45e'; g.fillRect(X - 4 + i | 0, Y - 41 + q + i | 0, 9 - i * 2, 1); } } } else { const cx = VW / 2, cy = VH / 2, a = Math.atan2(Y - cy, X - cx), k = Math.min((VW / 2 - 14) / Math.abs(Math.cos(a) || 1e-6), (VH / 2 - 26) / Math.abs(Math.sin(a) || 1e-6)), x = cx + Math.cos(a) * k, y = cy + Math.sin(a) * k, b = Math.sin(this.t / 12) * 1.5; g.save(); g.globalAlpha = .9; g.translate(x + Math.cos(a) * b, y + Math.sin(a) * b); g.rotate(a); g.fillStyle = COR.tinta; g.beginPath(); g.moveTo(8, 0); g.lineTo(-6, -7); g.lineTo(-3, 0); g.lineTo(-6, 7); g.fill(); g.fillStyle = '#ffd45e'; g.beginPath(); g.moveTo(6, 0); g.lineTo(-4, -5); g.lineTo(-1.5, 0); g.lineTo(-4, 5); g.fill(); g.restore(); } }
  },
  /** Aviso curto numa tira de cordel. No sonho, quem ensina é o Boi */
  pintaDica(g, t) { const boi = this.key === 2, w = Math.max(Font.width(t.a), Font.width(t.b)) + 24 + (boi ? 38 : 0), h = 34, x = (VW - w) >> 1, y = VH - h - 10; g.fillStyle = 'rgba(8,4,24,.4)'; g.fillRect(x + 2, y + 3, w, h); g.drawImage(Fala.folha(w, h, boi ? '#5b3aa0' : '#b5322f'), x, y); const cx = x + (w + (boi ? 38 : 0)) / 2; if (boi) { g.fillStyle = COR.tinta; g.fillRect(x + 7, y - 5, 34, 35); g.fillStyle = '#5b3aa0'; g.fillRect(x + 8, y - 4, 32, 33); g.save(); g.beginPath(); g.rect(x + 8, y - 4, 32, 33); g.clip(); BoiArt.draw(g, 'cara', 0, x + 39, y - 4, true); g.restore(); } Font.draw(g, t.a, cx, y + 9, COR.rubro, { align: 'c', shadow: null }); Font.draw(g, t.b, cx, y + 21, COR.tinta, { align: 'c', shadow: null }); }
});
