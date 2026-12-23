/* =====================================================================
   MÓDULO 26b — DUREZA: o que faz a roda ser difícil. O golpe inimigo muda
   de tempo, emenda, castiga quem cura ou aperta sem parar. O aviso (o
   brilho na arma) vem sempre com a mesma antecedência: dá para aprender.
   ===================================================================== */
const Dureza = {
  F: { porteiro: 1.1, capitao: .85, lampada: 1.25, carregador: 1 },
  /** Antes do golpe: o brilho aparece sempre este tanto antes da pancada */
  aviso(A) { return Math.max(.12, (A.forte ? .42 : .37) - Math.max(0, (A.h[0] > 8 ? 0 : A.h[0] - (A.t0 || 0) - A.pv) / 1.05)); },
  /** Quanto o inimigo segura a arma no alto: normal, ligeiro ou atrasado */
  tempo(e) { const A = e.A, r = Math.random(), ch = e.T.chefe || e.T.elite; let k = e.pri ? (r < .5 ? rnd(.92, 1.08) : r < .72 ? .8 : rnd(1.3, ch ? 1.7 : 1.5)) : (r < .7 ? rnd(.85, 1) : r < .85 ? .75 : rnd(1.5, 2)); if (e.revida) { k = .62; e.revida = 0; } if (e.irado) k *= .9; return Math.max(e.pri ? .42 : .36, A.prep * k); },
  /** A arma sobe depressa, fica parada lá em cima e desce de uma vez */
  arma(e, dt) { const A = e.A, u = clamp(e.k0 / e.pr, 0, 1), s = u < .45 ? macio(u / .45) * .82 : .82 + (u - .45) / .55 * .18; e.b.v = 0; e.b.t = (A.t0 || 0) + A.pv * s; },
  dano(e, A) { return Math.round(A.d * (this.F[e.k] || 1) * 2) / 2; },
  tiro(q) { return q.de && q.de.T.chefe ? 1.5 : 1; },
  /** Quantos atacam ao mesmo tempo */
  juntos(W) { return W.chefe ? 2 : W.flag.has('b_capitao') || /tunel|afundou|cristal|lampadas|fenda/.test(W.zona) ? 3 : 2; },
  SEGUE: { corte: 'volta', volta: 'corte', garra: 'garra', lanca: 'lanca', escudada: 'cima', bengala: 'volta', bote: 'volta', marreta: 'escudada', salto: 'corte', cima: 'volta' },
  /** Acabou o golpe e Caio continua na frente: talvez venha mais um */
  emenda(e, d) { const n = this.SEGUE[e.nA], ch = e.T.chefe, mx = ch ? (e.irado ? 2 : 1) : 1; if (!n || d > (ch ? 3.6 : 2.7) || (e.ext || 0) >= mx || Math.random() > (ch ? .45 : e.T.elite ? .42 : .3)) return; e.ext = (e.ext || 0) + 1; e.fila.push(n); },
  /** Lê o que Caio faz: castiga o caldo e salta para trás quando vê o golpe armar */
  le(e, p, d, dt) {
    if (Praca.palco) return false;
    if (p.act === 'bebe') { if (e.sede !== p.caldo && d < 8.5 && p.at < .6) { e.sede = p.caldo; const W = Praca; if (e.T.chefe) { if (Math.random() < .35) return false; W.atac.add(e); e.revida = 1; e.ataca(e.T.tele ? (d < 3 ? ['bengala', 'volta'] : ['tiro']) : d > 2.6 ? ['bote'] : ['corte', 'volta']); return true; } if (!e.T.foge && W.vez(e)) e.esp = 0; } } else e.sede = null;
    const R = { lanceiro: .4, brincante: .2, fiscal: .5 }[e.k]; if (R && p.act === 'golpe' && p.foi && e.vi !== p.foi && d < 2.5 && p.at < p.G.h[0]) { e.vi = p.foi; if (Math.random() < R && Math.abs(difAng(p.g, Math.atan2(e.x - p.x, e.z - p.z))) < 1.1) { e.vai('recua'); e.b.toca('desviaT', { f: .05, v: 1.15, de0: 1 }); e.b.sobre(null); return true; } } return false;
  },
  /** Depois da sequência sobra tempo para bater: quanto maior o golpe, maior a brecha */
  folga(e) { return e.T.chefe ? (e.irado ? 1.25 : 1.4) : e.T.elite ? 1.15 : 1; },
  /** Chefe não deixa bater sem parar: depois de alguns golpes ele abre espaço */
  encosta(e) { const t = Praca.t, W = Praca; if (t - (e.ulT || -9) > 1.6) e.nt = 0; e.ulT = t; e.nt = (e.nt || 0) + 1; if (e.nt < (e.irado ? 4 : 5) || !/cerca|pausa|vai/.test(e.st)) return false; e.nt = 0; W.atac.add(e); if (e.T.tele) { e.prox1 = 'longe'; e.vai('sumir'); e.b.sobre(null); Sound.play('cloak'); } else { e.revida = 1; e.ataca(['giro']); } return true; },
  /** Depois de duas pancadas seguidas ele trinca os dentes: não trava mais e devolve */
  aguenta(e, G) {
    if (Praca.palco) return false;
    const t = Praca.t; if (t - (e.ulT || -9) > 1.7) e.nt = 0; e.ulT = t; e.nt = (e.nt || 0) + 1; if (e.brio && /prep|ataque/.test(e.st)) return true; if (e.st === 'prep' && e.k0 > e.pr * .45 && !G.forte) return true; if (e.st === 'ataque' && !G.forte) return true;
    if (e.nt > (e.T.mole ? 2 : 1) && !G.fatal && !e.T.foge && !e.aux) { e.nt = 0; if (e.st === 'prep' || e.st === 'ataque') return true; Praca.atac.add(e); e.revida = 1; e.b.sobre(null); Praca.pisca(e.b.ponto(CAB, e.f.J[CAB]), e); e.ataca([e.T.atq[0][0]]); return true; } return false;
  },
  /** O Capitão escolhe pela distância e não repete a mesma sequência */
  capitao(e, d) { const i = e.irado, L = d > 3.4 ? [['bote'], ['salto'], ['bote', 'volta'], ...(i ? [['bote', 'bote'], ['salto', 'bote']] : [])] : [['corte', 'volta', 'cima'], ['corte', 'corte', 'volta'], ['giro'], ['cima', 'salto'], ...(i ? [['corte', 'volta', 'giro'], ['volta', 'cima', 'salto']] : [])]; let q; do q = Math.random() * L.length | 0; while (L[q].join() === e.ulS); e.ulS = L[q].join(); return L[q]; }
};
