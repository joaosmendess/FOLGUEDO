/* =====================================================================
   MÓDULO 7 — MAPA: formato de dados, serialização JSON (RLE), catálogo
   de entidades e renderização em blocos (chunks) com cache
   ===================================================================== */
const ENT = { // catálogo usado pelo jogo e pelo editor
  start: { n: 'Início da fase', one: 1 }, npc: { n: 'Morador (conversa)' }, perdido: { n: 'Morador perdido (guarda uma estrela)' }, volta: { n: 'Morador salvo (aparece depois)' }, giz: { n: 'Seta de giz' }, guia: { n: 'Boi guia do sonho', one: 1 }, cena: { n: 'Cena da história' }, hat: { n: 'Estrela do sonho', one: 1 }, end: { n: 'Fim da fase', one: 1 }, checkpoint: { n: 'Rede de descanso' }, lock: { n: 'Trava de câmera (combate)' },
  brincante: { n: 'Oco Brincante (espada de pau)', foe: 1 }, guarda: { n: 'Oco Guarda (escudo de espelho)', foe: 1 }, lanceiro: { n: 'Oco Lanceiro (alcance)', foe: 1 }, papangu: { n: 'Oco Papangu (ágil)', foe: 1 }, capitao: { n: 'Oco Capitão (elite)', foe: 1 },
  soldier: { n: 'Barrinho (joga caroços)', foe: 1 }, shield: { n: 'Tatu-pedra (bloqueia)', foe: 1 }, sniper: { n: 'Rasga-mortalha (clarão)', foe: 1 }, drone: { n: 'Morcego do Oco', foe: 1 }, specter: { n: 'Visagem (invisível)', foe: 1 }, runner: { n: 'Calango de cristal', foe: 1 }, gunner: { n: 'Carranca + espinheiro', foe: 1 }, grenadier: { n: 'Mandacaru zangado', foe: 1 },
  turret: { n: 'Flor do Oco (chão)', foe: 1 }, turretC: { n: 'Flor do Oco (teto)', foe: 1 }, door: { n: 'Boca do Oco (chama criaturas)', foe: 1 }, boss: { n: 'Chefe: Gigante Oco', one: 1 }, boss2: { n: 'Chefe: a Capa', one: 1 }, duelo: { n: 'Chefe: Primeiro Guerreiro', one: 1 }, amuleto: { n: 'Amuleto' },
  prisoner: { n: 'Lembrança presa no cristal' }, tank: { n: 'Guaiá (montaria)' },
  boxH: { n: 'Poder: Maré' }, boxF: { n: 'Poder: Fogo-Corredor' }, boxR: { n: 'Poder: Boi de Luz' }, boxS: { n: 'Poder: Redemoinho' }, boxL: { n: 'Poder: Chuva de Estrela' }, boxG: { n: 'Brilho (energia)' }, boxV: { n: 'Caldo de sururu (vida)' },
  key: { n: 'Estrela perdida' }, spring: { n: 'Vitória-régia (pula-pula)' }, abJump: { n: 'Dom: Borboleta (pulo duplo)', one: 1 }, abDash: { n: 'Dom: Boi (arrancada)', one: 1 }, abWall: { n: 'Dom: Caboclinho (parede)', one: 1 }, heart: { n: 'Espelho de vida' },
  coin: { n: 'Concha' }, gem: { n: 'Caco de estrela' }
};
class GameMap {
  constructor(w, h, theme = 'jungle', name = 'NOVO MAPA') { this.w = w; this.h = h; this.theme = theme; this.name = name; this.layers = { bg: new Uint8Array(w * h), col: new Uint8Array(w * h), deco: new Uint8Array(w * h) }; this.ents = []; this.areas = []; }
  get(l, x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? 0 : this.layers[l][y * this.w + x]; }
  set(l, x, y, v) { if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.layers[l][y * this.w + x] = v; }
  /** Leitura para desenho: bordas repetem o vizinho */
  col(x, y) { return y < 0 ? 0 : this.layers.col[Math.min(y, this.h - 1) * this.w + clamp(x, 0, this.w - 1)]; }
  at(px, py) { return this.get('col', Math.floor(px / T), Math.floor(py / T)); }
  clone() { return GameMap.from(this.toJSON()); }
  resize(w, h) { const o = this.layers, ow = this.w, oh = this.h, dy = h - oh; this.layers = {}; for (const l in o) { const a = new Uint8Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < Math.min(w, ow); x++) { const sy = y - dy; if (sy >= 0 && sy < oh) a[y * w + x] = o[l][sy * ow + x]; } this.layers[l] = a; } this.w = w; this.h = h; this.ents = this.ents.map(e => ({ ...e, y: e.y + dy })).filter(e => e.x < w && e.y >= 0 && e.y < h); this.areas = this.areas.map(a => ({ ...a, y: a.y + dy })); }
  toJSON() { const rle = a => { let s = [], i = 0; while (i < a.length) { let n = 1; while (i + n < a.length && a[i + n] === a[i]) n++; s.push(n > 1 ? a[i] + 'x' + n : '' + a[i]); i += n; } return s.join(' '); }; return { formato: 'ultimo-guerreiro', v: 1, name: this.name, theme: this.theme, w: this.w, h: this.h, layers: { bg: rle(this.layers.bg), col: rle(this.layers.col), deco: rle(this.layers.deco) }, ents: this.ents.map(e => ({ ...e })), areas: this.areas.map(a => ({ ...a })) }; }
  static from(j) {
    if (typeof j === 'string') j = JSON.parse(j); const w = j && j.w | 0, h = j && j.h | 0; if (!j || !j.layers || !(w >= 8 && w <= 600 && h >= 8 && h <= 120)) throw new Error('Arquivo não é um mapa válido');
    const m = new GameMap(w, h, THEMES[j.theme] ? j.theme : 'jungle', String(j.name || 'MAPA').slice(0, 40)), ok = { bg: BGT, col: TILES, deco: DECO };
    for (const l in ok) { let i = 0; for (const t of String(j.layers[l] || '').split(' ')) { if (!t) continue; const [v, n] = t.split('x'), id = ok[l][+v] ? +v : 0, c = Math.min(n ? +n : 1, w * h - i); if (c > 0) { m.layers[l].fill(id, i, i + c); i += c; } } }
    m.ents = (Array.isArray(j.ents) ? j.ents : []).filter(e => e && ENT[e.t] && e.x >= 0 && e.y >= 0 && e.x < w && e.y < h).map(e => { const o = { t: e.t, x: e.x | 0, y: e.y | 0 }; if (e.f) o.f = 1; if (e.id && /^[a-z0-9_]{1,20}$/i.test(e.id)) o.id = e.id; if (e.item && 'HFRSGVAL$'.includes(e.item)) o.item = e.item; return o; }); m.areas = (Array.isArray(j.areas) ? j.areas : []).filter(a => a && a.w > 0 && a.h > 0).slice(0, 60).map(a => ({ n: String(a.n).slice(0, 30), x: a.x | 0, y: a.y | 0, w: a.w | 0, h: a.h | 0 })); return m;
  }
}
/** Pinta o mapa em blocos de 16x16 tiles e só refaz as células alteradas */
class MapView {
  constructor(m) { this.m = m; this.ch = { bg: new Map(), col: new Map() }; this.im = new ImageData(16, 16); this.scan(); }
  scan() { this.decos = []; const m = this.m; for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { const d = m.get('deco', x, y); if (d) this.decos.push([d, x, y]); } this.decos.sort((a, b) => a[1] - b[1]); this.escora(); }
  /** Toda tábua ou raiz solta ganha sustentação: esteio até o chão, corda até o teto ou, no céu da lagoa, a amarra do barco */
  escora() {
    this.esc = []; const m = this.m, S = (x, y) => { const t = TILES[m.get('col', x, y)]; return !!t && (!!t.solid && !t.hp || !!t.slope); }; for (let y = 1; y < m.h - 1; y++) for (let x = 0; x < m.w; x++) {
      const id = m.get('col', x, y); if (id !== 4 && id !== 5 && id !== 24 || m.get('col', x - 1, y) === id) continue; let e = x; while (m.get('col', e + 1, y) === id) e++; const L = S(x - 1, y), D = S(e + 1, y), esc = m.get('col', x - 1, y) === 6 || m.get('col', e + 1, y) === 6, n = e - x + 1; if (id === 24 && !m.get('bg', x + 1, y + 1) || (L && D) || ((L || D) && n < 6) || (esc && n < 3)) continue;
      const P = [...(L ? [] : [x]), ...(n > 9 ? [x + (n >> 1)] : []), ...(D || n < 2 ? [] : [e])]; for (const q of P) { let b = 1, t = 1; while (b < 20 && y + b < m.h && !S(q, y + b)) b++; while (t < 16 && y - t >= 0 && !S(q, y - t)) t++; const bx = q * 16 + (q === x && !L ? 5 : q === e ? 8 : 6); if (id === 5 && t < 16 && y - t >= 0) this.esc.push([1, bx, (y - t + 1) * 16, y * 16, q]); else if (b < 16) this.esc.push([0, bx, y * 16 + 5, (y + b) * 16, q, q === x ? 1 : q === e ? -1 : 0]); else if (t < 16 && y - t >= 0) this.esc.push([2, bx, (y - t + 1) * 16, y * 16, q]); else this.esc.push([3, bx, y * 16 + 5, (y + 11) * 16, q]); }
    }
  }
  escoras(g, cx, cy, vw, vh) {
    const W = R.wood.map(corCss), F = R.leaf.map(corCss), C = R.sand.map(corCss); for (const [k, x, y0, y1, q, d] of this.esc) { const X = x - cx; if (X < -30 || X > vw + 30 || y1 < cy || y0 > cy + vh) continue; const Y = y0 - cy, h = y1 - y0;
      if (k === 0) { g.fillStyle = W[0]; g.fillRect(X - 1, Y, 6, h); g.fillStyle = W[2]; g.fillRect(X, Y, 3, h); g.fillStyle = W[3]; g.fillRect(X, Y, 1, h); if (d && h > 40) for (let i = 0; i < 12; i++) { g.fillStyle = W[0]; g.fillRect(X + 2 + d * i, Y + 13 - i, 2, 4); g.fillStyle = W[2]; g.fillRect(X + 2 + d * i, Y + 13 - i, 2, 2); } for (let i = 26; i < h - 12; i += 44) { g.fillStyle = C[1]; g.fillRect(X - 1, Y + i, 6, 3); g.fillStyle = C[3]; g.fillRect(X - 1, Y + i, 6, 1); } }
      else if (k === 1) for (let i = 0; i < h; i++) { const s = Math.sin((i + q * 9) / 11) * 2.4 | 0; g.fillStyle = W[0]; g.fillRect(X - 1 + s, Y + i, 5, 1); g.fillStyle = W[i % 7 < 2 ? 3 : 2]; g.fillRect(X + s, Y + i, 3, 1); if (i % 13 === 4) { g.fillStyle = F[3]; g.fillRect(X + s + (i % 26 > 13 ? -4 : 3), Y + i, 4, 2); } }
      else { g.globalAlpha = 1; for (let i = 0; i < h; i += 2) { if (k === 3) g.globalAlpha = Math.max(0, 1 - i / h); const s = k === 3 ? Math.sin(i / 23 + q) * i * .02 | 0 : 0; g.fillStyle = C[i % 6 < 3 ? 3 : 1]; g.fillRect(X + s, Y + i, 2, 2); } g.globalAlpha = 1; } }
  }
  chunk(l, cx, cy) {
    const k = cx + ',' + cy, M = this.ch[l]; let c = M.get(k); if (c !== undefined) return c; c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); let any = false;
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const tx = cx * 16 + x, ty = cy * 16 + y; if (tx < this.m.w && ty < this.m.h && Tiles.paint(this.im, this.m, l, tx, ty)) { g.putImageData(this.im, x * 16, y * 16); any = true; } } M.set(k, c = any ? { c, g } : null); return c;
  }
  /** Gera no máximo um bloco por chamada, à frente da câmera, para não engasgar */
  prefetch(px, py = 0) { const c = Math.floor(px / 256), cy = Math.floor(py / 256), H = Math.ceil(this.m.h / 16), W = Math.ceil(this.m.w / 16); for (let x = Math.max(0, c - 1); x <= Math.min(W - 1, c + 4); x++) for (let y = Math.max(0, cy - 1); y < Math.min(H, cy + 3); y++) for (const l of ['bg', 'col']) if (!this.ch[l].has(x + ',' + y)) { this.chunk(l, x, y); return true; } return false; }
  /** Repinta a vizinhança de um tile (autotile depende dos vizinhos) */
  dirty(tx, ty, deep = 5) { for (const l of ['bg', 'col']) for (let y = ty - 1; y <= ty + deep; y++) for (let x = tx - 1; x <= tx + 1; x++) { if (x < 0 || y < 0 || x >= this.m.w || y >= this.m.h) continue; const k = (x >> 4) + ',' + (y >> 4); let c = this.ch[l].get(k); if (c === undefined) continue; const any = Tiles.paint(this.im, this.m, l, x, y); if (!c) { if (!any) continue; this.ch[l].delete(k); this.chunk(l, x >> 4, y >> 4); continue; } c.g.putImageData(this.im, (x & 15) * 16, (y & 15) * 16); } }
  reset() { this.ch.bg.clear(); this.ch.col.clear(); this.scan(); }
  draw(g, l, cx, cy, vw = VW, vh = VH) { for (let y = Math.max(0, Math.floor(cy / 256)); y * 256 < cy + vh && y * 16 < this.m.h; y++) for (let x = Math.max(0, Math.floor(cx / 256)); x * 256 < cx + vw && x * 16 < this.m.w; x++) { const c = this.chunk(l, x, y); if (c) g.drawImage(c.c, x * 256 - cx, y * 256 - cy); } }
  deco(g, cx, cy, vw = VW, vh = VH) { this.escoras(g, cx, cy, vw, vh); for (const [d, x, y] of this.decos) { const X = x * 16 + 8 - cx; const Y = y * 16 - cy; if (X < -90 || X > vw + 90 || Y < -80 || Y > vh + 170) continue; const s = decoSpr(d); s.draw(g, X, DECO[d].top ? Y : Y + 16); } }
  /** Água sob as rampas das margens (desenhada atrás do terreno) */
  banks(g, cx, cy, t, vw = VW, vh = VH) { const m = this.m, f = (t >> 3) & 7; for (let y = Math.max(0, Math.floor(cy / 16)); y * 16 < cy + vh && y < m.h; y++) for (let x = Math.max(0, Math.floor(cx / 16)); x * 16 < cx + vw && x < m.w; x++) if (TILES[m.get('col', x, y)]?.slope && (m.get('col', x - 1, y) === 7 || m.get('col', x + 1, y) === 7)) { const n = m.get('col', x - 1, y) === 7 ? x - 1 : x + 1; g.drawImage((m.get('col', n, y - 1) !== 7 ? Tiles.water(m.theme, f) : Tiles.waterDeep(m.theme, f, (x + y * 3) & 3)).v[0], x * 16 - cx, y * 16 - cy); } }
  water(g, cx, cy, t, vw = VW, vh = VH) { const m = this.m, f = (t >> 3) & 7; for (let y = Math.max(0, Math.floor(cy / 16)); y * 16 < cy + vh && y < m.h; y++) for (let x = Math.max(0, Math.floor(cx / 16)); x * 16 < cx + vw && x < m.w; x++) if (m.get('col', x, y) === 7) { const top = m.get('col', x, y - 1) !== 7; g.drawImage((top ? Tiles.water(m.theme, f) : Tiles.waterDeep(m.theme, f, (x + y * 3) & 3)).v[0], x * 16 - cx, y * 16 - cy); } }
}

