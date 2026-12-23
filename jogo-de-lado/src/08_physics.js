/* =====================================================================
   MÓDULO 8 — FÍSICA: AABB contra tiles em subpassos de até 5 px (nada
   atravessa paredes), rampas, plataformas atravessáveis e escadas
   ===================================================================== */
const Phys = {
  solid(m, tx, ty) { if (tx < 0 || tx >= m.w) return true; if (ty < 0 || ty >= m.h) return false; const t = TILES[m.layers.col[ty * m.w + tx]]; return !!(t && t.solid); },
  point(m, x, y) { const tx = Math.floor(x / T), ty = Math.floor(y / T); if (this.solid(m, tx, ty)) return true; const id = m.get('col', tx, ty), t = TILES[id]; return !!(t && t.slope && y >= (ty + 1) * T - slopeH(id, x - tx * T)); },
  oneWay(m, tx, ty) { const id = m.get('col', tx, ty), t = TILES[id]; return !!t && (!!t.one || (!!t.ladder && !TILES[m.get('col', tx, ty - 1)]?.ladder)); },
  /** Altura da superfície na coluna px, entre feet-up e feet+dn (null se não há) */
  surf(m, px, feet, up, dn, onlySlope) {
    const tx = Math.floor(px / T); for (let r = Math.floor((feet - up) / T); r <= Math.floor((feet + dn) / T); r++) {
      const id = m.get('col', tx, r), t = TILES[id]; let y = null; if (t?.slope) y = (r + 1) * T - slopeH(id, px - tx * T); else if (!onlySlope && this.solid(m, tx, r) && !this.solid(m, tx, r - 1)) y = r * T;
      if (y !== null && y >= feet - up && y <= feet + dn) return { y, slope: !!t?.slope };
    } return null;
  },
  move(e, m, dx, dy) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 5)); e.hitX = 0; e.head = false; e.was = e.ground; const was = e.ground; e.ground = false; let g = was;
    for (let i = 0; i < n; i++) { if (dx) this.stepX(e, m, dx / n, g); this.stepY(e, m, dy / n, g, Math.abs(dx / n)); g = e.ground; if (e.ground) dy = 0; if (e.head && dy < 0) dy = 0; if (e.hitX) dx = 0; }
  },
  stepX(e, m, s, ground) {
    const lo = Math.min(8, e.h / 3), led = ground ? (e.ledge || lo) : lo, nx = e.x + s, edge = s > 0 ? nx + e.w - .001 : nx, tx = Math.floor(edge / T);
    for (let r = Math.floor((e.y + .01) / T); r <= Math.floor((e.y + e.h - led - .01) / T); r++) if (this.solid(m, tx, r)) { e.x = s > 0 ? tx * T - e.w : (tx + 1) * T; e.hitX = Math.sign(s); return; }
    // degrau dentro da tolerância: só sobe se houver espaço livre para a cabeça
    if (led > 8 && this.solid(m, tx, Math.floor((e.y + e.h - .5) / T)) && this.solid(m, tx, Math.floor((e.y - led + 8) / T))) { e.x = s > 0 ? tx * T - e.w : (tx + 1) * T; e.hitX = Math.sign(s); return; }
    e.x = nx;
  },
  stepY(e, m, s, was, adx) {
    if (s < 0) {
      const ny = e.y + s, r = Math.floor(ny / T), a = Math.floor((e.x + .01) / T), b = Math.floor((e.x + e.w - .01) / T); let L = this.solid(m, a, r), Rr = this.solid(m, b, r), M = false; for (let x = a + 1; x < b; x++) M = M || this.solid(m, x, r);
      if (L || Rr || M) { // correção de quina: empurra até 5 px para o lado livre
        if (!M && L !== Rr && a !== b) { const off = L ? (a + 1) * T - e.x : b * T - (e.x + e.w); if (Math.abs(off) <= 5) { e.x += off; e.y = ny; return; } } e.y = (r + 1) * T; e.head = true; return;
      } e.y = ny; return;
    }
    const pf = e.y + e.h, feet = pf + s, cx = e.x + e.w / 2, snap = was ? adx + 4 : 0, lo = Math.min(8, e.h / 3), led = was ? (e.ledge || lo) : lo; let best = null, sl = false;
    for (const o of e.feet || [0]) { const q = this.surf(m, cx + o, feet, was ? Math.max(led, 10) : 13, snap, !e.feet); if (q) { if (q.slope) sl = true; if (best === null || q.y < best) best = q.y; } }
    if (sl && best !== null && (feet >= best || was)) { e.y = best - e.h; e.ground = true; e.slope = true; return; } e.slope = false;
    const a = Math.floor((e.x + 1) / T), b = Math.floor((e.x + e.w - 1) / T);
    for (let r = Math.floor((pf - led) / T); r <= Math.floor((feet + snap) / T); r++) { const top = r * T; if (top < pf - led || (top > feet && !was) || top > feet + snap) continue; for (let x = a; x <= b; x++) { if (this.solid(m, x, r) && !this.solid(m, x, r - 1)) { e.y = top - e.h; e.ground = true; return; } if (!e.drop && top >= pf - .5 && this.oneWay(m, x, r) && (feet >= top || was)) { e.y = top - e.h; e.ground = true; e.one = true; return; } } }
    e.one = false; e.y += s;
  },
  water(m, x, y) { return m.at(x, y) === 7; }, ladder(m, x, y) { return m.at(x, y) === 6; }
};
