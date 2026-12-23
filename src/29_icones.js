/* Ícones em pixel art de 34 × 34 e teclas de 16 × 16, tirados das folhas prontas */
const Arte = {
  im: {}, liga() { for (const k of ['ic', 'tk']) { const i = new Image(); i.src = 'data:image/png;base64,' + FOLHAS[k]; this.im[k] = i; } },
  /** Ícone centrado em x, y com lado s; encaixa nos pontos da tela quando dá */
  ic(h, n, x, y, s = 34, a = 1) {
    const i = FOLHAS.icN.indexOf(n), m = this.im.ic; if (i < 0 || !m || !m.width) return; const T = h.getTransform(), k = Math.hypot(T.a, T.b) || 1, e = Math.round(s / 34 * k) / k, w = e > 0 && Math.abs(e * 34 - s) / s < .14 ? e * 34 : s, A = h.globalAlpha; h.globalAlpha = A * a; h.imageSmoothingEnabled = false;
    if (Math.abs(T.b) < 1e-4) { const X = (Math.round((x - w / 2) * k + T.e) - T.e) / k, Y = (Math.round((y - w / 2) * k + T.f) - T.f) / k; h.drawImage(m, i % 8 * 34, (i >> 3) * 34, 34, 34, X, Y, w, w); } else h.drawImage(m, i % 8 * 34, (i >> 3) * 34, 34, 34, x - w / 2, y - w / 2, w, w); h.globalAlpha = A;
  },
  /** Só a silhueta, para o que ainda não é seu */
  vulto(h, n, x, y, s = 34, c = '#0f0826') { const C = this.vt || (this.vt = {}), k = n + c; let v = C[k]; if (!v) { const m = this.im.ic; if (!m || !m.width) return; v = C[k] = document.createElement('canvas'); v.width = v.height = 34; const g = v.getContext('2d'); this.ic(g, n, 17, 17); g.globalCompositeOperation = 'source-in'; g.fillStyle = c; g.fillRect(0, 0, 34, 34); } h.imageSmoothingEnabled = false; h.drawImage(v, x - s / 2, y - s / 2, s, s); },
  tk(h, n, x, y) { const i = FOLHAS.tkN.indexOf(n), m = this.im.tk; if (i < 0 || !m || !m.width) return; h.imageSmoothingEnabled = false; h.drawImage(m, i * 16, 0, 16, 16, x, y, 16, 16); },
  /** Tecla vazia esticada para caber a palavra */
  cap(h, on, x, y, w) { const i = on ? 16 : 0, m = this.im.tk; if (!m || !m.width) return; h.imageSmoothingEnabled = false; h.drawImage(m, i, 0, 7, 16, x, y, 7, 16); if (w > 14) h.drawImage(m, i + 7, 0, 1, 16, x + 7, y, w - 14, 16); h.drawImage(m, i + 8, 0, 8, 16, x + w - 7, y, 8, 16); }
};
Arte.liga();
/** O mesmo comando no controle e no mouse */
const NOPAD = { J: 'X', U: 'RT', I: 'LB', H: 'LT', L: 'B', F: 'RB', Q: 'R3', E: 'Y', W: 'cima', A: 'esq', S: 'baixo', D: 'dir', ESC: 'start', TAB: 'back' };
