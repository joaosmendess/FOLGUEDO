/* =====================================================================
   MÓDULO 34 — PRIMEIRA FASE: achar Tonho, juntar o nome do mestre e
   chamar o Capitão por ele
   ===================================================================== */
/* ---------- textos ---------- */
Object.assign(LEMBRA, {
  l2: ['RETRATO NO QUINTAL', 'VÔ MENINO, AO LADO DE UM MESTRE COM APITO NO PESCOÇO. ATRÁS, A TINTA BORROU: "EU E O MESTRE VIR..." E EMBAIXO: "UM DIA, SEREI EU."'],
  l3: ['O CADERNO DE JÚLIA', '"QUEM ENSINA BOLA PRA GENTE É O MESTRE ...GÍ..." A FOLHA RASGOU DOS DOIS LADOS. NO CANTO: "HOJE TODO MUNDO SONHOU QUE O CHÃO PEDIA PRA ALGUÉM DANÇAR."']
});
const NOME1 = [['l2', 'VIR'], ['l3', 'GÍ'], ['tonho', 'LIO']];
const DEPOIS1 = {
  nome: [['', 'O APITO CAI NA TERRA. DENTRO DA ROUPA, UM RESTO DE VOZ.'], ['', '"VIRGÍLIO... É. SOU EU. O MENINO DO DORGIVAL CHUTAVA TORTO."'], ['caio', 'CHUTA ATÉ HOJE, MESTRE.'], ['boi', 'UM NOME DEVOLVIDO. AGORA EU POSSO CORRER COM VOCÊ. QUANDO FALTAR CHÃO, ME CHAME.']],
  sem: [['', 'A ROUPA CAI DE JOELHOS, CANSADA. E ELA MESMA SOPRA, BAIXINHO: "VIR... GÍ... LIO."'], ['caio', 'MESTRE VIRGÍLIO. DESSA VEZ EU NÃO ESQUEÇO.'], ['boi', 'UM NOME DEVOLVIDO. AGORA EU POSSO CORRER COM VOCÊ. QUANDO FALTAR CHÃO, ME CHAME.']]
};
CHEFES.capitao.antes = [['', 'NO MEIO DO CAMPO, UMA ROUPA DE GUERREIRO DO TAMANHO DE UMA PORTA. ELA APITA. A ARQUIBANCADA NÃO RESPONDE.'], ['caio', 'O JOGO ACABOU FAZ TEMPO, MESTRE.']];
/* ---------- quem está na fase ---------- */
FIG.porteiro = { ...FIG.guarda, k: 1.44, g: 1.24, top: 'veludo', mangaM: 'veludo', elmo: 'ouro', escudo: 'ouro', saiaM: 'rubro', barra: 'ouro', olho: 'brasa', tam: 1.25 };
TIPO.porteiro = { ...TIPO.guarda, n: 'O PORTEIRO', hp: 330, po: 104, vel: 2.4, dist: 1.8, atq: [['escudada', 'cima'], ['cima'], ['volta', 'cima']], elite: 1, luz: [1, .7, .35] }; ALENTO.porteiro = 90;
{ const fora = q => (q[1] < -13 && q[1] > -43 && Math.abs(q[2]) < 4) || (q[0] === 'brincante' && q[1] < -48 && q[1] > -52) || (q[0] === 'guarda' && q[1] === -54.7); for (let i = POSTOS.length - 1; i >= 0; i--) if (fora(POSTOS[i])) POSTOS.splice(i, 1); }
POSTOS.push(['brincante', -18.6, .5, -1.57, 'parado'], ['brincante', -23.4, -.9, 1.5, 'danca'], ['lanceiro', -30, .6, -1.57, 'ronda', [-31, .6], { t: 'cortejo', i: 0 }], ['brincante', -28.7, .6, -1.57, 'ronda', [-31, .6], { t: 'cortejo', i: 1 }], ['brincante', -27.4, .6, -1.57, 'ronda', [-31, .6], { t: 'cortejo', i: 2 }],
  ...[0, 1, 2].map(i => ['brincante', -52 + Math.sin(i * TAU / 3) * 2.3, .6 + Math.cos(i * TAU / 3) * 2.3, 0, 'ronda', [-52, .6], { t: 'ciranda', i }]), ['porteiro', -54.7, -5.9, 0, 'parado']);
/* ciladas: quem corre até o que brilha sem olhar em volta paga por isso */
POSTOS.push(['papangu', -20.2, -14.8, 0, 'tocaia'], ['papangu', -50.2, -11.2, 0, 'tocaia'], ['papangu', -31.4, 10.2, 0, 'tocaia'], ['brincante', 38.4, -5, 0, 'tocaia'], ['papangu', 38.6, 5.6, 0, 'tocaia'], ['papangu', DX + 35.6, -22.6, 0, 'tocaia'], ['lanceiro', DX + 21.6, 19, 0, 'tocaia'], ['brincante', DX + 33.6, -27, 0, 'tocaia'], ['papangu', DX + 38.4, 27.6, 0, 'tocaia']);
QUEBRA.push(['caixote', 3.55, 14.2], ['caixote', 4.6, 14.35], ['caixote', 5.65, 14.2], ['pote', -43.4, -10.6], ['pote', -50.4, -8.2]);
const CAIS = [3.55, 4.6, 5.65];
{ const v = Oco3.prototype.passo; Oco3.prototype.passo = function (dt) {
  if (this.st === 'ajoelha') { this.vx = this.vz = 0; this.k0 += dt; this.posa(dt); if (Math.random() < .25) Praca.brilho3(this.x + rnd(-.5, .5), rnd(.3, 1.4), this.z + rnd(-.4, .4), 'ouro', 1); return; }
  /* cortejo e ciranda: cada um segue o seu ponto na dança */
  const e = this.po0 && this.po0[6]; if (e && this.st === 'posto') { if (!this.transe) { this.transe = 1; this.po0 = [...this.po0]; } this.volta = false; this.espR = 1e9; const t = Praca.t; if (e.t === 'cortejo') { const s = t * 1.12 - e.i * 1.5 + 200, L = 11, u = ((s % (2 * L)) + 2 * L) % (2 * L); this.po0[5] = [-29 - (u < L ? u : 2 * L - u), .6 + (u < L ? 0 : .5)]; } else { const a = t * .5 + e.i * TAU / 3; this.po0[5] = [-52 + Math.sin(a) * 2.3, .6 + Math.cos(a) * 2.3]; } }
  v.call(this, dt);
}; }
/* ---------- a fase ---------- */
const V1 = { nova: Praca.nova, repovoa: Praca.repovoa, roda: Praca.roda, usa: Praca.usa, pega: Praca.pega, marlene: Praca.marlene, descansou: Praca.descansou, venceu: Praca.venceu, corta: Praca.corta, volta: Praca.volta, hud: Papel.hud };
Object.assign(Praca, {
  nova(sv) {
    V1.nova.call(this, sv); this.joelho = null; this.fecho = null; this.aFecho = 0; this.pedT = 0; this.licao = null; this.sopro = null; this.S.lic = this.S.lic || {}; this.S.quedas1 = this.S.quedas1 || 0; this.bola = this.flag.has('b_capitao') ? { x: -82, z: 2, y: .22, vx: 0, vz: 0, r: 0 } : null; this.abre1 = sv ? 0 : 1; this.montaTorcida(); if (sv && this.flag.has('marlene')) this.miraObj(); if (sv) this.objT = 99;
  },
  repovoa() { V1.repovoa.call(this); if (this.flag.has('b_porteiro')) this.ocos = this.ocos.filter(e => e.k !== 'porteiro'); if (this.p && (this.flag.has('marlene') || this.p.z < 13)) this.soltos = this.soltos.filter(q => !(CAIS.includes(q.x) && q.z > 14)); },
  /** A arquibancada: roupas vazias que vieram ver o jogo */
  montaTorcida() { this.torcida = this.flag.has('b_capitao') ? null : Array.from({ length: 9 }, (_, i) => { const f = i % 3, x = -87.6 + i * 1.42 + (f & 1) * .3, e = new Gente3(['brincante', 'lanceiro', 'brincante', 'papangu', 'brincante', 'brincante', 'lanceiro', 'brincante', 'papangu'][i], x, -10.3 - f * .6); e.y = .16 + f * .34; e.g = 0; e.some = .22; e.ph = i; e.x = x; e.z = -10.2 - f * .6; e.b.toca('senta', { t: i * .3 }); return e; }); },
  pistas() { return NOME1.map(([k]) => this.flag.has(k)); }, sabeNome() { return this.pistas().every(Boolean); },
  /** O que fazer agora, e onde fica no mapa */
  alvoFase() {
    const F = this.flag; if (!F.has('marlene')) return ['FALE COM MARLENE, NA PORTA DA CAPELA', [1.9, -8.7]]; if (F.has('b_capitao')) return null; if (!F.has('tonho')) return [this.zona === 'escola' ? 'TONHO DEVE ESTAR NA SALA DE AULA' : 'ACHE TONHO. ELE FOI PRO LADO DA ESCOLINHA', [-59, -11]];
    if (this.sabeNome()) return ['CAMPINHO: CHAME O MESTRE PELO NOME', [-82, 1]]; const p = this.pistas(); return [!p[0] ? 'FALTA O COMEÇO DO NOME. VEJA NOS QUINTAIS' : 'FALTA O MEIO DO NOME. VEJA NA SALA DE AULA', !p[0] ? [-31.4, -10.9] : [-53.6, -13.3]];
  },
  miraObj() { const a = this.alvoFase(); if (a) { if (this.obj !== a[0]) this.muda(a[0]); } },
  ganhaPista(k) { this.pedT = 200; this.pedK = NOME1.findIndex(q => q[0] === k); Sound.play('power'); this.luz(this.p.x, 1.4, this.p.z, 5, [1, .85, .5], 1.2, .8); if (this.sabeNome()) this.fala([['caio', 'VIR... GÍ... LIO.'], ['caio', 'VIRGÍLIO! O MESTRE VIRGÍLIO. VÔ FALAVA DELE TODO SÃO JOÃO.']], () => this.miraObj()); else this.miraObj(); this.guarda(); },
  pega(q) { V1.pega.call(this, q); if (NOME1.some(n => n[0] === q.id) && !this.flag.has('b_capitao') && this.dlg) { const cb = this.dlg.cb; this.dlg.cb = () => { if (cb) cb(); this.ganhaPista(q.id); }; } },
  marlene() {
    const F = this.flag; if (!F.has('marlene')) return this.fala([['marlene', 'CAIO! AINDA BEM. OLHE PRO CHÃO: A RODA APAGOU.', [0, -.5]], ['caio', 'CADÊ VÔ?'], ['marlene', 'DESCEU ATRÁS DOS MESTRES, NA NOITE EM QUE O CHÃO TREMEU.'], ['marlene', 'E AGORA FOI TONHO. SAIU PRA BUSCAR A BOLA NO CAMPINHO E NÃO VOLTOU.', [-52, 1]], ['caio', 'EU TRAGO ELE.'], ['zefinha', 'CUIDADO COM AS ROUPAS ANDANDO. ERA GENTE DA FESTA. QUEM NINGUÉM CHAMA PELO NOME VAI ESQUECENDO QUEM É.'], ['marlene', 'SE CAIR, DEITE NUMA REDE. SE SE PERDER, TOQUE O SINO.']], () => { F.add('marlene'); this.miraObj(); this.guarda(); });
    if (!F.has('b_capitao')) { const n = this.pistas().filter(Boolean).length; return this.fala(!F.has('tonho') ? [['marlene', 'A RUA DAS PORTAS É ALI, DO LADO DO POENTE. DEPOIS DELA, A ESCOLINHA. TONHO SEMPRE SE ESCONDE NA SALA.']] : !this.sabeNome() ? [['marlene', n < 2 ? 'O MESTRE DO CAMPINHO? EU SEI QUEM É, MAS O NOME... FOGE. PROCURE NAS COISAS QUE FICARAM.' : 'FALTA UM PEDACINHO SÓ, CAIO. TÁ NA PONTA DA LÍNGUA DA VILA INTEIRA.']] : [['marlene', 'VIRGÍLIO! É ISSO! VÁ LÁ E CHAME. CHAME ALTO.']]); }
    if (!F.has('m2') && !F.has('b_lampada')) { F.add('m2'); return this.fala([['caio', 'ERA O MESTRE VIRGÍLIO.'], ['marlene', 'VIRGÍLIO... ELE ME ENSINOU A BATER PÊNALTI. COMO É QUE EU FUI ESQUECER?'], ['marlene', 'SÃO CINCO MESTRES, CAIO. ERAM ELES QUE SEGURAVAM O CHÃO, DANÇANDO. SEU VÔ FOI ATRÁS DELES.', [0, -.5]], ['marlene', 'E TEM GENTE GANHANDO COM ESSE ESQUECIMENTO. DEPOIS DO ESPINHAL, NO LADO DO NASCENTE, PUSERAM UNS POSTES. DE NOITE ELES ZUMBEM.']]); } return V1.marlene.call(this);
  },
  usa() {
    const p = this.p, e = this.joelho; if (e) { if (this.passa) return null; const d = Math.hypot(e.x - p.x, e.z - p.z); return d < 3 ? [e.x, e.z + .4, 'CHAMAR PELO NOME', () => this.chamaNome(), d] : null; } const u = V1.usa.call(this), F = this.flag; if (u && u[2] === 'FALAR' && !F.has('tonho')) { const t = this.gente.find(q => q.k === 'tonho'); if (t && Math.hypot(t.x - u[0], t.z - u[1]) < .01) u[3] = () => { t.g = Math.atan2(p.x - t.x, p.z - t.z); p.g = Math.atan2(t.x - p.x, t.z - p.z); this.fala(F.has('b_capitao') ? [['tonho', 'CAIO! O APITO PAROU. FOI VOCÊ?'], ['caio', 'FOI ELE, QUANDO LEMBROU QUEM ERA. VAI PRA CASA, TONHO. MARLENE TÁ DOIDA ATRÁS DE VOCÊ.'], ['tonho', 'TOMA ESSA CUIA, CABE MAIS UM CALDO. EU VOU PELA SOMBRA.']] : [['tonho', 'PSIU! ABAIXA! ELES SÓ OUVEM QUEM CORRE.'], ['caio', 'TONHO! MARLENE TÁ DOIDA ATRÁS DE VOCÊ.'], ['tonho', 'O MESTRE TÁ LÁ NO CAMPINHO, APITANDO SOZINHO. FALEI COM ELE E ELE NÃO ME CONHECEU. NEM ELE SE CONHECE.', [-82, 1]], ['tonho', 'ELE ASSINOU MINHA BOLA, OLHA. MOLHOU. SÓ SOBROU O FIM: "...LIO".'], ['caio', 'UM PEDAÇO DO NOME.'], ['tonho', 'TOMA ESSA CUIA, CABE MAIS UM CALDO. EU VOU PELA SOMBRA.']], () => { F.add('tonho'); this.S.cuia++; p.caldo = this.cuias(); t.foge = 1; if (F.has('b_capitao')) this.guarda(); else this.ganhaPista('tonho'); }); }; } return u;
  },
  /* ---- o Capitão só escuta o nome ---- */
  descansou(e) {
    if (e.k === 'porteiro') { this.flag.add('b_porteiro'); this.S.caco++; this.aplica(); V1.descansou.call(this, e); this.para(16); this.treme(.3); this.luz(e.x, 1.4, e.z, 7, [1, .85, .5], 1.6, 1); this.diz('CACO DE ESTRELA: A LÂMINA FERE MAIS', 170); this.guarda(); return; }
    if (e.k !== 'capitao' || !e.T.chefe || e.nomeado || this.flag.has('b_capitao')) return V1.descansou.call(this, e);
    if (this.sabeNome()) { this.para(20); this.treme(.36); Sound.play('gate'); this.proj = []; this.ondas = []; for (const o of this.ocos) if (o !== e && !o.morto && o.aux) { o.morto = 1; o.vai('morre'); o.kx = o.kz = 0; o.b.toca('voa', { f: .1, de0: 1 }); } e.vai('ajoelha'); e.b.toca('agacha', { f: .4, v: .5, ate: .9, de0: 1 }); e.b.sobre(null); this.joelho = e; this.sopro = { s: 'ELE PAROU. CHAME.', t: 260 }; return; }
    if (!e.renasceu) { e.renasceu = 1; e.morto = 0; e.hp = e.mx * .34; e.po = e.pm; e.vai('leva'); e.kx = e.kz = 0; e.b.toca('levaC', { f: .1, de0: 1 }); this.para(18); this.treme(.42); Sound.play('roar'); this.onda3(e.x, e.z); this.sopro = { s: 'SEM O NOME, ELE NÃO ESCUTA', t: 220 }; return; } return V1.descansou.call(this, e);
  },
  chamaNome() { const e = this.joelho; this.p.g = Math.atan2(e.x - this.p.x, e.z - this.p.z); this.sopro = null; this.fala([['caio', 'MESTRE VIRGÍLIO!']], () => { this.joelho = null; e.nomeado = 1; this.S.chamou = 1; Som.sino(); this.luz(e.x, 1.6, e.z, 11, [1, .9, .6], 2.4, 1.8); for (let i = 0; i < 5; i++) this.brilho3(e.x + rnd(-.8, .8), rnd(.4, 2), e.z + rnd(-.6, .6), pick(['ouro', 'aceso', 'rosa']), 10); e.vai('morre'); e.kx = e.kz = 0; e.b.toca('morre', { f: .2, v: .9, de0: 1 }); V1.descansou.call(this, e); }); },
  venceu(id) { if (id === 'capitao') { CHEFES.capitao.depois = this.S.chamou ? DEPOIS1.nome : DEPOIS1.sem; this.aFecho = 1; if (this.torcida) for (const e of this.torcida) this.brilho3(e.x, e.y + .8, e.z, pick(['ouro', 'aceso', 'rosa']), 9); this.torcida = null; this.bola = { x: -82, z: 3, y: .22, vx: 0, vz: 0, r: 0 }; } V1.venceu.call(this, id); },
  volta() { this.joelho = null; this.S.quedas1 += this.flag.has('b_capitao') ? 0 : 1; V1.volta.call(this); this.montaTorcida(); this.bola = this.flag.has('b_capitao') ? this.bola || { x: -82, z: 2, y: .22, vx: 0, vz: 0, r: 0 } : null; },
  corta(p, G) { V1.corta.call(this, p, G); const b = this.bola; if (b && G.r && !p.foi.has(b)) { const d = Math.hypot(b.x - p.x, b.z - p.z), a = Math.atan2(b.x - p.x, b.z - p.z); if (d < G.r + .4 && (d < .7 || Math.abs(difAng(p.g, a)) < G.arco / 2 + .3)) { p.foi.add(b); const v = G.forte ? 17 : 12; b.vx = Math.sin(p.g) * v; b.vz = Math.cos(p.g) * v; b.vy = G.forte ? 4.6 : 2.6; Sound.play('hit'); this.faisca(b.x, .4, b.z, 6, 'risco'); } } },
  passoBola(dt) {
    const b = this.bola, p = this.p; if (!b || Math.abs(b.x - p.x) > 24) return; const d = Math.hypot(b.x - p.x, b.z - p.z); if (d < .52 && d > .001) { const v = Math.hypot(p.vx, p.vz), k = Math.max(2, v * 1.35); b.vx = (b.x - p.x) / d * k; b.vz = (b.z - p.z) / d * k; }
    b.vy = (b.vy || 0) - 13 * dt; b.y += b.vy * dt; if (b.y < .22) { b.y = .22; b.vy = b.vy < -1.4 ? -b.vy * .5 : 0; } const f = Math.exp(-dt * (b.y > .3 ? .2 : 1.1)); b.vx *= f; b.vz *= f; b.x += b.vx * dt; b.z += b.vz * dt; b.r += Math.hypot(b.vx, b.vz) * dt / .22; if (Math.hypot(b.vx, b.vz) > .1) b.g = Math.atan2(b.vx, b.vz);
    const gol = b.z > -.72 && b.z < 2.72 && b.y < 1.8; if (gol && (b.x < -93.5 || b.x > -70.5) && !b.gol) { b.gol = 1; this.diz('GOOOL!', 130); Sound.play('power'); Som.sino(); this.brilho3(b.x, 1, b.z, 'ouro', 24); this.treme(.12); if (!this.flag.has('gol')) { this.flag.add('gol'); this.ganha(60, p.x, p.z); this.guarda(); } } if (b.gol && ++b.gol > 110) Object.assign(b, { x: -82, z: 1, y: 2.4, vx: 0, vz: 0, vy: 0, gol: 0 });
    if (!b.gol) { if (b.x < -94.2) { b.x = -94.2; b.vx = Math.abs(b.vx) * .6; } if (b.x > -69.9) { b.x = -69.9; b.vx = -Math.abs(b.vx) * .6; } } else { b.x = clamp(b.x, -94.6, -69.4); } if (b.z < -8.6) { b.z = -8.6; b.vz = Math.abs(b.vz) * .6; } if (b.z > 10.6) { b.z = 10.6; b.vz = -Math.abs(b.vz) * .6; }
  },
  roda(dt, I) {
    const p = this.p, F = this.flag;
    if (this.fecho) { this.fecho.t += dt; if (I && this.fecho.t > 1.4 && (I.press.ok || I.press.fire || I.press.use || I.press.jump || I.press.pause)) { this.fecho = null; Sound.play('ok'); this.muda('O BOI DERRUBA ESPINHAL. FALE COM MARLENE'); } I = null; }
    if (this.entra && p.z < 16.7) { this.entra = 0; p.roteiro = null; } if (this.abre1 && !this.entra && !p.roteiro && !this.dlg && Game.iris > 1.2) { this.abre1 = 0; this.fala([['', 'CAIO VOLTOU NA ÚLTIMA BARCA DO DIA. NA PRAÇA, NINGUÉM DANÇA.', [0, 0]], ['', 'LONGE, DO LADO DO POENTE, ALGUÉM APITA UM JOGO QUE JÁ ACABOU.', [-82, 1]], ['caio', 'VÔ?']], () => { this.objT = 0; }); }
    V1.roda.call(this, dt, I);
    if (!F.has('marlene') && p.z > 13 && p.z < 14.95 && this.soltos.some(q => q.vivo && q.z > 14 && CAIS.includes(q.x) && Math.abs(q.x - p.x) < .62)) p.z = 14.95;
    if (this.stop > 0) return; this.passoBola(dt); if (this.pedT > 0) this.pedT--; if (this.sopro && --this.sopro.t <= 0) this.sopro = null;
    if (this.torcida && Math.abs(p.x + 82) < 24) { const luta = this.chefe && !this.dlg; for (const e of this.torcida) { e.b.toca(luta && !this.joelho && Math.sin(this.t * .7 + e.ph * 2) > .1 ? 'festa' : 'senta', { f: .3, v: .9 }); e.b.olA = [clamp(Math.atan2(p.x - e.x, p.z - e.z), -.8, .8), .2]; e.posa(dt); } }
    if (!this.dlg && !this.menu && F.has('marlene') && !F.has('b_capitao') && this.zona !== this.zonaO) { this.zonaO = this.zona; this.miraObj(); }
    if (this.aFecho && F.has('b_capitao') && !this.dlg && !this.passa && p.act !== 'morto') { this.aFecho = 0; this.fala([['', 'NA PRAÇA, SEM NINGUÉM TOCAR, UM PEDAÇO DA RODA ACENDE.', [0, 0]]], () => { this.fecho = { t: 0, s: this.S.t, q: this.S.quedas1 }; Sound.play('rescue'); }); }
    this.passoLicao(dt, I);
  }
});
/* ---------- lições: aparecem na hora em que servem e somem quando a pessoa faz ---------- */
const LICOES = [
  { id: 'anda', k: ['W', 'A', 'S', 'D'], s: 'ANDE', se: (W, p) => !W.flag.has('marlene') && p.z > 15, ok: (W, p) => Math.hypot(p.vx, p.vz) > 1 && (W.andou = (W.andou || 0) + 1) > 30 },
  { id: 'caixote', k: ['J'], s: 'QUEBRE OS CAIXOTES', se: (W, p) => p.z < 17.2 && p.z > 14 && W.soltos.some(q => q.vivo && q.z > 14 && q.x < 6 && q.x > 3), ok: W => !W.soltos.some(q => q.vivo && CAIS.includes(q.x) && q.z > 14) || W.soltos.filter(q => CAIS.includes(q.x) && q.z > 14 && q.vivo).length < 3 },
  { id: 'costas', k: ['H'], s: 'ANDE EM GUARDA: ELE NÃO OUVE ATRÁS', t: 14, se: (W, p) => W.zona === 'rua' && W.ocos.some(e => e.st === 'posto' && e.modo === 'parado' && Math.hypot(e.x - p.x, e.z - p.z) < 8 && Math.abs(difAng(e.g, Math.atan2(p.x - e.x, p.z - e.z))) > 1.5), ok: (W, p) => W.av && W.av.s === 'PELAS COSTAS', larga: W => W.lutando },
  { id: 'rola', k: ['I'], s: 'ROLE QUANDO A ARMA BRILHAR', se: (W, p) => W.ocos.some(e => e.st === 'prep' && Math.hypot(e.x - p.x, e.z - p.z) < 5), ok: (W, p) => /rola|desvia/.test(p.act || '') },
  { id: 'fatal', k: ['J'], s: 'ELE ABRIU A GUARDA: GOLPE FATAL', se: (W, p) => W.ocos.some(e => e.st === 'quebrado' && Math.hypot(e.x - p.x, e.z - p.z) < 4), ok: (W, p) => p.act === 'golpe' && p.n === 'fatal', larga: W => !W.ocos.some(e => e.st === 'quebrado') },
  { id: 'escudo', k: ['U'], s: 'GOLPE PESADO QUEBRA O ESCUDO', se: (W, p) => W.ocos.some(e => e.T.escudo && e.acordado && Math.hypot(e.x - p.x, e.z - p.z) < 6), ok: (W, p) => p.act === 'golpe' && /^p/.test(p.n || '') },
  { id: 'caldo', k: ['F'], s: 'BEBA O CALDO', se: (W, p) => p.hp <= p.mx / 2 && p.caldo > 0 && p.act !== 'morto', ok: (W, p) => p.act === 'bebe' },
  { id: 'apara', k: ['H'], s: 'SEGURE A GUARDA NA HORA DO GOLPE', t: 12, se: (W, p) => W.S.lic.rola && W.S.lic.combo && W.ocos.some(e => e.st === 'prep' && Math.hypot(e.x - p.x, e.z - p.z) < 4), ok: (W, p) => p.act === 'guarda' && p.gd > .3 },
  { id: 'combo', k: ['J', 'J', 'J'], s: 'TRÊS SEGUIDOS FECHAM A DANÇA', se: (W, p) => W.lutando && W.S.lic.rola && p.act === 'golpe', ok: (W, p) => p.act === 'golpe' && p.n === 'l3' },
  { id: 'magia', k: ['L'], s: 'BRILHO CHEIO: SOLTE A MAGIA', se: (W, p) => W.lutando && p.brilho >= W.custo(), ok: (W, p) => p.act === 'arte', larga: W => !W.lutando },
  { id: 'corre', k: ['I'], s: 'SEGURE PARA CORRER', t: 10, se: (W, p) => !W.lutando && W.S.lic.rola && W.zona === 'rua' && Math.hypot(p.vx, p.vz) > 3, ok: (W, p) => p.corridaT > .5 },
  { id: 'mapa', k: ['TAB'], s: 'ABRA O MAPA. A ESTRELA É O SEU RUMO', t: 12, se: (W, p) => W.flag.has('marlene') && W.vistos.has('quintal') && !W.lutando, ok: W => W.mapa, larga: W => W.lutando },
  { id: 'arma', k: ['Q'], s: 'TROQUE DE ARMA', t: 12, se: W => W.minhas().length > 1 && !W.lutando, ok: (W, p) => W.armaT > 100 && W.licao && W.licao.t > .5 }
];
Praca.passoLicao = function (dt, I) {
  const p = this.p, S = this.S.lic || (this.S.lic = {}); if (this.licF > 0) this.licF -= dt; const L = this.licao; if (this.joelho) { this.licao = null; return; } if (this.dlg || this.menu || this.passa || this.fecho || this.palco || p.act === 'morto' || p.act === 'rede' || p.act === 'saiRede') return;
  if (L) { L.t += dt; if (L.fim) { L.fim += dt; if (L.fim > .9) { this.licao = null; this.licF = .5; } return; } const q = L.q; if (q.ok(this, p)) { L.fim = .01; S[q.id] = 1; Sound.play('bip'); this.guarda(); } else if (L.t > (q.t || 20) || (q.larga && L.t > 1.2 && q.larga(this, p))) { S[q.id] = (S[q.id] || 0) + .5; this.licao = null; this.licF = 2; } return; }
  if (this.licF > 0) return; for (const q of LICOES) if (!((S[q.id] || 0) >= 1) && q.se(this, p)) { this.licao = { q, t: 0, fim: 0 }; this.andou = 0; return; }
};
/* ---------- papel ---------- */
Papel.hud = function (h) {
  const W = Praca; if (W.fecho) return this.fechaFase(h); V1.hud.call(this, h); if (W.menu || W.mapa || W.dlg || W.cartaz) return; const F = W.flag, p = W.p;
  // pedaços do nome
  if (F.has('marlene') && !F.has('b_capitao') && (W.pistas().some(Boolean) || W.pedT > 0)) { const P = W.pistas(), novo = W.pedT > 0 ? W.pedK : -1; let x = VW - 8; for (let i = 2; i >= 0; i--) { const s = P[i] ? NOME1[i][1] : '?', w = 24, k = novo === i ? 1 + Math.max(0, W.pedT - 170) / 30 * .5 : 1; x -= w; h.fillStyle = COR.tinta; h.fillRect(x, 24, w - 1, 15); h.fillStyle = P[i] ? (novo === i && W.pedT % 20 < 10 ? '#fff3b0' : '#f5b53a') : '#33265e'; h.fillRect(x + 1, 25, w - 3, 13); Font.draw(h, s, x + w / 2 - .5, 28 - (k - 1) * 8, P[i] ? '#3a1a10' : '#8f7cc0', { align: 'c', shadow: null }); } if (W.pedT > 0) Font.draw(h, 'PEDAÇO DO NOME', VW - 8, 43, '#ffe9a0', { align: 'r', outline: 1 }); }
  // chefe pequeno com nome
  const E = W.ocos.find(e => e.T.elite && e.acordado); if (E && !W.chefe) { const w = 120, x = (VW - w) / 2; Font.draw(h, E.T.n, VW / 2, 40, '#ffd45e', { align: 'c', outline: 1 }); h.fillStyle = COR.tinta; h.fillRect(x - 1, 51, w + 2, 6); h.fillStyle = '#3a1a2a'; h.fillRect(x, 52, w, 4); h.fillStyle = '#d83a3e'; h.fillRect(x, 52, w * clamp(E.hp / E.mx, 0, 1), 4); h.fillStyle = '#ff9474'; h.fillRect(x, 52, w * clamp(E.hp / E.mx, 0, 1), 1); }
  if (W.sopro) { const a = clamp(Math.min(W.sopro.t / 30, 1), 0, 1); h.globalAlpha = a; Font.draw(h, W.sopro.s, VW / 2, W.joelho ? 40 : 68, '#ffe9a0', { align: 'c', outline: 1 }); h.globalAlpha = 1; }
  const L = W.licao; if (L) { const q = L.q, e = macio(clamp(L.t * 5, 0, 1)), sai = L.fim ? clamp((.9 - L.fim) * 4, 0, 1) : 1; const K = Comando.sinais(q.k); let kw = 0; for (const k of K) kw += Comando.desenha(h, 0, 0, k, 0, 1, 1); const tw = Font.width(q.s), w = kw + tw + 24 + (L.fim ? 12 : 0), tq = Input.modo === 'toque', x = Math.max(Opc.d.mini && !W.treino && !tq ? Math.min(80, 332 - w) : 0, (VW - w) / 2 | 0), y = (tq ? (Toque.larga1 || Toque.H > Toque.W ? VH - 28 : 79) : 146) + (1 - e) * 12 | 0; h.globalAlpha = e * sai; h.fillStyle = COR.tinta; h.fillRect(x - 1, y - 1, w + 2, 23); h.fillStyle = L.fim ? '#1f7f78' : '#241a48'; h.fillRect(x, y, w, 21); h.fillStyle = L.fim ? '#86eed2' : '#f5b53a'; h.fillRect(x, y, w, 1); h.fillRect(x, y, 2, 21); let X = x + 9; const on = !L.fim && Game.t % 44 < 9; for (const k of K) X += Livro.tecla(h, X, y + 4, k, on, 1); Font.draw(h, q.s, X + 5, y + 7, '#fff3d6', { shadow: '#0b0620' }); if (L.fim) { h.strokeStyle = '#eafff8'; h.lineWidth = 2; h.beginPath(); const cx = x + w - 13; h.moveTo(cx, y + 10); h.lineTo(cx + 3, y + 13); h.lineTo(cx + 8, y + 6); h.stroke(); } h.globalAlpha = 1; }
};
/** Fim da primeira fase */
Papel.fechaFase = function (h) {
  const W = Praca, C = W.fecho, S = W.S, t = C.t, F = W.flag, a = macio(clamp(t * 1.6, 0, 1)); h.fillStyle = `rgba(11,6,32,${.72 * a})`; h.fillRect(0, 0, VW, VH); h.save(); h.globalAlpha = a; h.translate(0, (1 - a) * 14); h.drawImage(Fala.noite(268, 150), 58, 30); Font.draw(h, 'PRIMEIRO NOME DEVOLVIDO', VW / 2, 43, '#b9a4e8', { align: 'c', shadow: '#0b0620' }); const n = Math.min(8, Math.floor(t * 9)); Font.draw(h, 'VIRGÍLIO'.slice(0, n), VW / 2 - Font.width('VIRGÍLIO', 3) / 2, 59, '#ffd45e', { scale: 3, shadow: '#3a1030' });
  const s = C.s | 0, L = [['TEMPO', (s / 60 | 0) + ':' + String(s % 60).padStart(2, '0')], ['QUEDAS', String(C.q)], ['CHAMOU PELO NOME', S.chamou ? 'SIM' : 'NÃO'], ['LEMBRANÇAS', ['l1', 'l2', 'l3', 'l4'].filter(k => F.has(k)).length + ' DE 4'], ['SEGREDOS', ['a_espadas', 'c1', 'e1', 'e2', 'a_pandeiro'].filter(k => F.has(k)).length + ' DE 5']]; L.forEach(([k, v], i) => { if (t < 1 + i * .16) return; const y = 96 + i * 13; Font.draw(h, k, 82, y, '#d9cdf2', { shadow: null }); h.fillStyle = 'rgba(185,168,224,.25)'; h.fillRect(86 + Font.width(k), y + 6, 212 - Font.width(k) - Font.width(v), 1); Font.draw(h, v, 302, y, '#fff3d6', { align: 'r', shadow: null }); });
  if (t > 1.4) { Livro.tecla(h, VW / 2 - 38, 163, 'OK', Game.t % 40 < 8); Font.draw(h, 'CONTINUAR', VW / 2 - 18, 166, '#b9a4e8', { shadow: '#0b0620' }); } h.restore(); h.globalAlpha = 1;
};
