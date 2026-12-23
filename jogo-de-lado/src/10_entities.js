/* =====================================================================
   MÓDULO 10 — ENTIDADES BÁSICAS: base, projéteis, itens, prisioneiros
   ===================================================================== */
const iconMap = theme => ({ theme, col: () => 0, get: () => 0 });
/** Ícone 16x16 de um tile isolado (editor, blocos caindo) */
const tileSpr = (layer, id, theme) => spr(`ti:${layer}:${id}:${theme}`, () => { const P = new Pix(16, 16), m = iconMap(theme), th = THEMES[theme]; if (layer === 'col' && id === 7) return Tiles.water(theme, 0).p; for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) P.d[y * 16 + x] = layer === 'bg' ? Tiles.bgPx(id, x, y, x, y, th) : Tiles.colPx(m, id, 0, 0, x, y, { th, L: 1, R: 1, U: 0, D: 1 }); return P; });

class Entity {
  constructor(w, x, y, W, H) { this.world = w; this.w = W; this.h = H; this.x = x - W / 2; this.y = y - H; this.vx = this.vy = 0; this.f = 1; this.ground = false; this.dead = false; this.flash = 0; this.t = 0; }
  get cx() { return this.x + this.w / 2; } get cy() { return this.y + this.h / 2; } get by() { return this.y + this.h; }
  phys(g = .3, max = 6) { this.vy = Math.min(max, this.vy + g); const vy = this.vy; Phys.move(this, this.world.map, this.vx, this.vy); if (this.ground && vy > 0) { this.fallV = vy; this.vy = 0; } if (this.head && this.vy < 0) this.vy = 0; if (this.y > this.world.map.h * T + 40) this.fell(); }
  fell() { this.dead = true; }
  /** Caixas que recebem dano; o chefe devolve várias */
  boxes() { return [this]; }
  update() { } draw() { }
}

/* ---------- projéteis ---------- */
const SHOT = {
  P: { spd: 5, dmg: 2.4, life: 80, r: 4 }, F: { spd: 4, dmg: 4, life: 75, r: 9, pierce: 1, walk: 9 }, H: { spd: 3.1, dmg: 6, life: 70, r: 14, pierce: 1, walk: 14 }, S: { spd: 1.7, dmg: 1.3, life: 120, r: 15, pierce: 1, walk: 20 }, R: { spd: 5.2, dmg: 13, life: 90, r: 15, pierce: 1, walk: 15 }, L: { spd: 6, dmg: 6, life: 90, r: 6, boom: 1 }, m: { spd: 5.4, dmg: 3, life: 26, r: 11, pierce: 1, ghost: 1 }, f: { spd: 3.7, dmg: 1, life: 30, r: 7, pierce: 1 }, V: { spd: 5, dmg: 1.6, life: 50, r: 4 },
  T: { spd: 4.4, dmg: 12, life: 90, r: 8, boom: 1 }, E: { spd: 2.7, dmg: 1, life: 170, r: 3 }, C: { spd: 3.4, dmg: 1, life: 140, r: 6, boom: 1, g: .04 }, M: { spd: 1.6, dmg: 1, life: 260, r: 5, boom: 1, hp: 1 }, O: { spd: 0, dmg: 1, life: 240, r: 6, g: .12, boom: 1 }, N: { spd: 9, dmg: 1, life: 60, r: 3 }, Z: { spd: 3.6, dmg: 1, life: 110, r: 5 }, W: { spd: 2.7, dmg: 1, life: 130, r: 8, ghost: 1 }
};
const starSpr = f => spr(`fst:${f}`, () => { const P = new Fig(34, 34, 17, 17); starArt(P, 0, 0, 7, f & 1 ? R.yellow : R.volt); return P.rot(f * .31).outline(.7); });
class Bullet {
  constructor(w, k, x, y, a, team, o = {}) { const s = SHOT[k]; this.world = w; this.k = k; this.x = x; this.y = y; this.a = a; this.team = team; this.s = s; const v = o.spd || s.spd; this.vx = Math.cos(a) * v; this.vy = Math.sin(a) * v; this.life = o.life || s.life; this.dmg = o.dmg || s.dmg; this.r = s.r; this.t = 0; this.hits = s.pierce ? new Map() : null; this.v = irnd(0, 4); this.hp = s.hp || 0; this.wet = false; }
  update() {
    const W = this.world, m = W.map, s = this.s; this.t++; if (--this.life <= 0) { if (s.boom) this.explode(); return this.dead = true; }
    if (s.walk) return this.roam(); if (s.g) this.vy += s.g; if (this.k === 'f') { this.vx *= .955; this.vy = this.vy * .955 - .02; this.r = 5 + this.t * .3; } if (this.k === 'm' && this.t % 2) W.parts.dot(this.x, this.y + rnd(-9, 9), 0, 0, R.volt, 12, 0);
    if (this.k === 'P') { const v = 5.2; let best = null, bd = 150; for (const e of W.ents) if (e.foe && !e.down && !e.dead) { const b = e.boxes()[0]; if (!b) continue; const dx = b.x + b.w / 2 - this.x, dy = b.y + b.h / 2 - this.y, d = Math.hypot(dx, dy); if (d < bd && Math.abs(angDiff(this.a, Math.atan2(dy, dx))) < 1.1) { bd = d; best = Math.atan2(dy, dx); } } if (best !== null) this.a += clamp(angDiff(this.a, best), -.13, .13); this.vx = Math.cos(this.a) * v; this.vy = Math.sin(this.a) * v; if (this.t % 2) W.parts.dot(this.x, this.y, rnd(-.3, .3), rnd(-.3, .3), R.yellow, 18, 0); }
    if (this.k === 'M') { const p = W.target(); if (this.t > 24 && p) this.a += clamp(angDiff(this.a, Math.atan2(p.cy - this.y, p.cx - this.x)), -.032, .032); const v = Math.min(2.7, 1.2 + this.t * .03); this.vx = Math.cos(this.a) * v; this.vy = Math.sin(this.a) * v; if (this.t % 4 === 0) W.parts.puff(this.x - this.vx * 3, this.y - this.vy * 3, 0, -.1, 'smoke', 2); }
    if (this.k === 'W') { const y = Phys.surf(m, this.x + this.vx, this.y, 20, 20); if (!y) return this.dead = true; this.y = y.y; if (this.t % 3 === 0) W.parts.puff(this.x, this.y - 4, 0, -.6, 'sand', 2.4); if (this.t % 6 === 0) W.parts.debris(this.x, this.y - 3, 'stone', 1, .5); }
    if (s.g || this.k === 'M') this.a = Math.atan2(this.vy, this.vx);
    const n = Math.max(1, Math.ceil(Math.hypot(this.vx, this.vy) / 5));
    for (let i = 0; i < n && !this.dead; i++) {
      this.x += this.vx / n; this.y += this.vy / n; if (this.x < 0 || this.x > m.w * T || this.y > m.h * T || this.y < -200) return this.dead = true;
      if (!s.ghost && Phys.point(m, this.x, this.y)) { const tx = Math.floor(this.x / T), ty = Math.floor(this.y / T); if (this.team === 0 || s.boom) W.hitTile(tx, ty, this.dmg); if (s.boom) this.explode(); else if (this.k !== 'f') { W.parts.sparks(this.x - this.vx / n, this.y - this.vy / n, this.a + Math.PI, 4); } else if (this.t > 6 && chance(.5)) { this.vx *= .3; this.life = Math.min(this.life, 8); return; } return this.dead = true; }
      const wet = !s.ghost && Phys.water(m, this.x, this.y); if (wet && !this.wet) { this.wet = true; if (this.k !== 'f') { W.parts.add({ k: 'an', x: this.x, y: Math.floor(this.y / T) * T + 4, vx: 0, vy: 0, f: q => Boom.splash(q), n: 6, d: 2 }); if (chance(.3)) Sound.play('splash'); } else return this.dead = true; } if (this.wet) { this.vx *= .96; this.vy *= .96; }
      if (this.collide()) return;
    }
  }
  /** Espíritos que correm pelo chão: fogo, maré, vento e o Boi */
  roam() {
    const W = this.world, m = W.map, s = this.s, d = Math.sign(this.vx) || 1, k = this.k; this.t++; const q = Phys.surf(m, this.x + this.vx, this.y, 14, 12); if (q) { this.y = q.y; this.fall = 0; } else { this.fall = Math.min(6, (this.fall || 0) + .4); this.y += this.fall; if (this.y > m.h * T) return this.dead = true; }
    const ax = this.x + this.vx + d * 8, tx = Math.floor(ax / T); let wall = false; for (const oy of [10, 22]) { const ty = Math.floor((this.y - oy) / T), id = m.get('col', tx, ty); if (TILES[id]?.hp) { W.hitTile(tx, ty, k === 'R' ? 9 : 5); if (k !== 'R') wall = oy === 10 || wall; } else if (id === 19 && k === 'R') W.smash(tx, ty, 19); else if (Phys.solid(m, tx, ty) && oy === 10) wall = true; } const wet = Phys.water(m, this.x, this.y - 8);
    if (wall || (wet && k === 'F')) { this.dead = true; for (let i = 0; i < 6; i++) W.parts.puff(this.x + rnd(-8, 8), this.y - rnd(2, 20), rnd(-.4, .4), -.5, 'white'); if (k === 'R') { W.shake(6); Sound.play('stomp'); } return; } this.x += this.vx;
    if (k === 'F' && this.t % 2) W.parts.dot(this.x - d * 8, this.y - rnd(2, 14), -d * .4, -rnd(.3, 1), R.fire, 20, 0, 2); if (k === 'H' && this.t % 2) W.parts.dot(this.x + rnd(-14, 14), this.y - rnd(4, 24), -d * .5, -1, R.agua, 22, .1); if (k === 'S') { if (this.t % 2) W.parts.dot(this.x + rnd(-14, 14), this.y - rnd(0, 44), rnd(-1, 1), -1, R.brisa, 18, 0); for (const e of W.ents) if (e instanceof Trooper1 && !e.dead && Math.abs(e.cx - this.x) < 46 && Math.abs(e.by - this.y) < 60) { e.vx = clamp((this.x - e.cx) * .1, -2, 2); if (Math.abs(e.cx - this.x) < 14) e.vy = Math.min(e.vy, -1.2); } } if (k === 'R') { if (this.t % 7 === 0) { Sound.play('land'); W.parts.puff(this.x - d * 10, this.y - 2, -d * .5, -.2, 'sand'); } if (this.t % 2) W.parts.dot(this.x - d * 14, this.y - rnd(4, 24), -d, 0, R.yellow, 26, 0, 2); }
    const y = this.y; this.y -= s.walk; this.collide(); this.y = y;
  }
  collide() {
    const W = this.world; if (this.team === 0) {
      for (const b of W.shots) if (b.hp && b.team === 1 && !b.dead && Math.abs(b.x - this.x) < b.r + this.r + 2 && Math.abs(b.y - this.y) < b.r + this.r + 2) { b.explode(); b.dead = true; W.score(50, b.x, b.y); if (!this.s.pierce) { if (this.s.boom) this.explode(); this.dead = true; return true; } }
      for (const e of W.ents) {
        if (e.dead || e.down || !e.hurt || e instanceof Tank) continue; for (const b of e.boxes()) {
          if (this.x + this.r < b.x || this.x - this.r > b.x + b.w || this.y + this.r < b.y || this.y - this.r > b.y + b.h) continue;
          if (this.hits) { const l = this.hits.get(e); if (l !== undefined && this.t - l < (this.k === 'f' ? 6 : this.k === 'S' ? 9 : 99)) continue; this.hits.set(e, this.t); } if (this.s.boom) { this.explode(e); this.dead = true; return true; }
          e.hurt(this.dmg, 'FHSRm'.includes(this.k) ? 'boom' : 'bullet', Math.sign(this.vx) || 1, this.x, this.y, b); if (this.k !== 'f') { W.parts.sparks(this.x, this.y, this.a + Math.PI, 3); if (!this.s.pierce) { this.dead = true; return true; } } break;
        }
      }
    } else { const p = W.target(true); if (p && this.x + this.r > p.x + 2 && this.x - this.r < p.x + p.w - 2 && this.y + (this.k === 'W' ? 0 : this.r) > p.y + 2 && this.y - (this.k === 'W' ? 12 : this.r) < p.y + p.h) { if (W.player.hurt(this.dmg, Math.sign(this.vx) || 1) !== false) { if (this.s.boom) this.explode(); if (!this.s.ghost) this.dead = true; return true; } } }
  }
  explode(direct) { const big = this.k === 'T'; this.world.explode(this.x, this.y, 1, this.dmg, this.team, big ? 34 : 24, direct); }
  draw(g, cx, cy) {
    const x = this.x - cx, y = this.y - cy, i = Math.round(((this.a + TAU) % TAU) / TAU * 16) % 16; switch (this.k) {
      case 'P': case 'm': case 'L': { const q = this.t >> 1, S = this.k === 'P' ? Items.vagalume(q) : this.k === 'L' ? Items.estrela(q) : Items.lua(this.team ? 'R' : Hero.el, q), r = this.k === 'L' ? Math.atan2(this.vy, this.vx) : this.a; g.save(); g.translate(x, y); g.rotate(r); if (Math.cos(r) < 0) g.scale(1, -1); S.draw(g, 0, 0, false, false, this.k === 'm' ? .72 : 1); g.restore(); break; } case 'V': Items.bubble(0).draw(g, x, y); break; case 'T': Items.bubble(1).draw(g, x, y); break; case 'F': Items.fogo(this.t >> 1).draw(g, x, y, this.vx < 0); break; case 'H': g.globalAlpha = Math.min(1, this.life / 14); Items.mare(this.t >> 2).draw(g, x, y, this.vx < 0); g.globalAlpha = 1; break; case 'S': g.globalAlpha = Math.min(.92, this.life / 20); Items.vento(this.t >> 1).draw(g, x, y); g.globalAlpha = 1; break; case 'R': g.globalAlpha = Math.min(1, this.life / 14); Items.boi(this.t >> 1).draw(g, x, y, this.vx < 0); g.globalAlpha = 1; break; case 'E': Items.bullet('E', 0).draw(g, x, y + (this.t >> 2 & 1)); break;
      case 'f': Boom.flame(Math.min(9, this.t / 3 | 0), this.v).draw(g, x, y); break; case 'M': Items.wisp(i).draw(g, x, y); break; case 'C': Items.shell(this.t >> 2 & 15).draw(g, x, y); break; case 'O': spr('oil', () => { const P = new Pix(18, 18, 9, 9); P.ball(0, 0, 6, 6, R.oco); P.ball(-1, -1, 3.4, 3.4, R.rosa); return P.outline(); }).draw(g, x, y); break; case 'W': break; case 'N': Items.trace(Math.round(((this.a + TAU) % TAU) / TAU * 32) % 32).draw(g, x, y); break; case 'Z': Items.orb(this.t >> 2 & 3, false).draw(g, x, y); break;
    }
  }
}

/** Fruto do mandacaru: arco, quique e pavio */
class Lob extends Entity {
  constructor(w, x, y, vx, vy, team) { super(w, x, y + 4, 8, 8); this.vx = vx; this.vy = vy; this.team = team; this.fuse = team ? 110 : 78; this.rot = 0; }
  update() {
    const W = this.world, pv = this.vy, px = this.vx; this.t++; this.phys(.22, 7); if (this.hitX) { this.vx = -px * .5; Sound.play('bounce'); } if (this.ground) { if (pv > 1.2) { this.vy = -pv * .48; this.ground = false; Sound.play('bounce'); W.parts.puff(this.cx, this.by, 0, -.1, 'sand', 2); } this.vx *= .72; } this.rot += this.vx * .12;
    if (this.t % 3 === 0) W.parts.dot(this.cx, this.y, rnd(-.4, .4), -rnd(.3, 1), R.rosa, 14, .02); let go = --this.fuse <= 0;
    if (this.team === 0) { for (const e of W.ents) if (e.foe && !e.down && !e.dead && e.boxes().some(b => overlap(b, this))) go = true; } else { const p = W.target(true); if (p && overlap(p, this)) go = true; if (this.ground && this.t > 10 && this.team) this.fuse = Math.min(this.fuse, 26); }
    if (Phys.water(W.map, this.cx, this.cy)) { this.vx *= .9; this.vy = Math.min(this.vy, 1); } if (go) { this.dead = true; W.explode(this.cx, this.cy, 1, this.team ? 1 : 7, this.team, this.team ? 22 : 34); }
  }
  draw(g, cx, cy) { const i = ((Math.floor(this.rot * 1.3) % 8) + 8) % 8; (this.team ? Items.pot(i) : Items.nade(i)).draw(g, this.cx - cx, this.cy - cy, false, this.fuse < 24 && this.fuse & 4); }
}

class FallingBlock extends Entity { // caixote/barril que perdeu o apoio
  constructor(w, tx, ty, id) { super(w, tx * T + 8, (ty + 1) * T, 14, 16); this.id = id; }
  update() { const W = this.world; this.phys(.3, 6); const p = W.player; if (this.ground) { this.dead = true; const tx = Math.floor(this.cx / T), ty = Math.floor((this.by - 1) / T); if (p && !p.gone && overlap(p, { x: tx * T, y: ty * T, w: 16, h: 16 })) { this.dead = false; this.y -= .3; if (this.t++ > 60) { this.dead = true; W.breakFx(tx, ty, this.id); } return; } W.map.set('col', tx, ty, this.id); W.view.dirty(tx, ty); W.parts.puff(this.cx, this.by, 0, -.1, 'sand'); Sound.play('land'); } }
  draw(g, cx, cy) { tileSpr('col', this.id, this.world.map.theme).draw(g, this.x - 1 - cx, this.y - cy); }
}

class Pickup extends Entity {
  constructor(w, x, y, k, pop) { const box = 'HFRSGVLP'.includes(k); super(w, x, y, box ? 20 : 12, box ? 18 : 12); this.k = k; this.box = box; if (pop) { this.vy = -3.4; this.vx = pop * .8; } this.life = pop ? 900 : 1e9; }
  update() {
    const W = this.world, p = W.player; this.t++; if (this.box || this.life < 1e9) { this.phys(.22, 4); if (this.ground) this.vx *= .8; if (Phys.water(W.map, this.cx, this.by - 4)) this.vy = Math.min(this.vy, -.2); }
    if (--this.life <= 0) this.dead = true; if (p && !p.gone && this.t > 12 && overlap(this, p.tank || p)) { this.dead = true; W.mark(this); W.collect(this.k, this.cx, this.y); }
  }
  draw(g, cx, cy) { if (this.life < 120 && this.life & 4) return; const big = /^(key|heart|ab|hat)/.test(this.k); if (big) { const x = this.cx - cx, yy = this.by - cy - 7; for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + this.t / 40, d = 13 + Math.sin(this.t / 10) * 2; g.fillStyle = i & 1 ? '#fbd348' : '#fffbe0'; g.fillRect(x + Math.cos(a) * d | 0, yy + Math.sin(a) * d | 0, 2, 2); } } const y = this.by - cy + (this.box ? 0 : Math.round(Math.sin(this.t / 12 + this.x) * 1.5)); (this.box ? Items.crate(this.k) : Items.loot(this.k)).draw(g, this.cx - cx, y, false, this.box && this.t % 90 > 86); if (this.box && this.t % 40 < 8) { g.fillStyle = '#fff'; const q = this.t % 40; g.fillRect(this.cx - cx - 8 + q * 2 | 0, this.y - cy + 2 | 0, 1, 4); } }
}

/** Lembrança presa no cristal: quebre para devolver a quem ela pertence */
class Prisoner extends Entity {
  constructor(w, x, y, o) { super(w, x, y, 22, 30); this.id = Story.memo[o.id] ? o.id : 'foto'; this.item = o.item || pick(['G', 'V', '$']); this.st = 'tied'; this.hp = 3; }
  hurt(d, kind, dir, x, y) { if (this.st !== 'tied') return; this.hp -= d; this.flash = 4; this.world.parts.debris(x ?? this.cx, y ?? this.cy, 'sal', 4, .8); Sound.play('crack'); if (this.hp <= 0) this.free(); }
  free() { const W = this.world, m = Story.memo[this.id]; this.st = 'free'; this.t = 0; W.rescued++; W.found.add(this.id); W.mark(this); Story.keep(this.id); W.score(1000, this.cx, this.y - 14); Sound.play('rescue'); W.parts.debris(this.cx, this.cy, 'sal', 18, 1.2); W.parts.sparks(this.cx, this.cy, -1.5, 20, R.volt); W.shake(4); W.say(m.f ? [['@' + this.id, m.t], ['#' + this.id, m.f]] : [['@' + this.id, m.t]]); }
  update() { const W = this.world; this.t++; if (this.flash) this.flash--; if (this.st === 'tied') return this.phys(); if (this.t === 10) { if (this.item === '$') for (const k of ['coin', 'gem', 'coin']) W.ents.push(new Pickup(W, this.cx, this.y + 8, k, rnd(-1.4, 1.4))); else W.ents.push(new Pickup(W, this.cx, this.y + 8, this.item, .6)); } this.y -= .5; if (this.t % 4 === 0) W.parts.dot(this.cx + rnd(-8, 8), this.cy, 0, -.6, pick([R.yellow, R.rosa, R.volt]), 30, 0); if (this.t > 110) this.dead = true; }
  draw(g, cx, cy) { const x = this.cx - cx, y = this.by - cy; if (this.st === 'free') { if (this.t < 80 || this.t & 2) MemoArt.get(this.id, 0).draw(g, x, y - 4); return; } MemoArt.get(this.id, 1).draw(g, x, y, false, this.flash > 1); const q = this.t % 70; if (q < 24) { g.fillStyle = '#ffffff'; g.fillRect(x - 10 + q * .8 | 0, y - 6 - q | 0, 2, 2); } }
}
/** Morador: chegue perto e aperte E para conversar */
class Npc extends Entity {
  constructor(w, x, y, id) { super(w, x, y, 14, 30); this.id = FOLK[id] ? id : 'marlene'; this.off = irnd(0, 60); }
  near() { const p = this.world.player; return p && !p.gone && !p.tank && Math.abs(p.cx - this.cx) < 28 && Math.abs(p.by - this.by) < 34; }
  update() { this.t++; const W = this.world, p = W.player; this.phys(); if (p) this.f = p.cx < this.cx ? -1 : 1; if (this.gone) { this.gone--; if (this.t % 2) W.parts.dot(this.cx + rnd(-8, 8), this.y + rnd(0, 30), 0, -.7, R.breu, 30, 0, 2); if (!this.gone) { this.dead = true; W.mark(this); } return; } if (this.near() && W.I && (W.I.press.use || W.I.press.ok)) { Sound.play('menu'); W.say(Story.talk(this.id, W)); } }
  draw(g, cx, cy) { const x = this.cx - cx, y = this.by - cy, n = this.near(), W = this.world, talk = W.dlg && W.dlg.who === this.id; if (this.gone) g.globalAlpha = this.gone / 40; Folk.vivo(g, this, this.id, talk ? 'talk' : 'idle', this.t + this.off, x, y, this.f < 0); g.globalAlpha = 1; if (this.gone || W.dlg) return; const b = this.t >> 4 & 1, h = this.id === 'mestre' ? 52 : this.id === 'tonho' ? 36 : 44; if (n) { g.fillStyle = '#0d0a18'; g.fillRect(x - 6 | 0, y - h - b | 0, 13, 13); g.fillStyle = '#fbd348'; g.fillRect(x - 5 | 0, y - h + 1 - b | 0, 11, 11); Font.draw(g, 'E', x - 2, y - h + 3 - b, '#0d0a18', { shadow: null }); } else if (!W.flag.has('t_' + this.id)) Font.draw(g, '!', x - 2, y - h + 2 - b, '#fbd348', { outline: 1 }); }
}
class SceneTrig extends Entity { constructor(w, x, y, id) { super(w, x, y, 10, 10); this.id = id; } update() { const W = this.world, p = W.player; if (p && !p.gone && !W.dlg && Math.abs(p.cx - this.cx) < 22 && Math.abs(p.by - this.by) < 50) { this.dead = true; W.mark(this); const f = Story.scene[this.id]; if (f && !W.flag.has('c_' + this.id)) { W.flag.add('c_' + this.id); f(W); } } } }
class Spring extends Entity { constructor(w, x, y) { super(w, x, y, 22, 10); this.k = 0; } update() { this.phys(); if (this.k) this.k--; const p = this.world.player, q = p && (p.tank || p); if (q && !p.gone && q.vy > .5 && overlap(q, this) && !p.dashT) { q.vy = -9.6; q.ground = false; q.y = this.y - q.h - 1; p.coy = 0; p.buf = 0; p.dj = 0; p.airDash = 0; p.launch = true; p.ladder = false; this.k = 16; Sound.play('spring'); } } draw(g, cx, cy) { Items.spring(this.k ? 1 : 0).draw(g, this.cx - cx, this.by - cy); } }
/** Rede de descanso: guarda a jornada, cura e acorda as criaturas */
class Checkpoint extends Entity {
  constructor(w, x, y) { super(w, x, y, 40, 30); this.on = false; }
  near() { const p = this.world.player; return p && !p.gone && !p.tank && p.ground && Math.abs(p.cx - this.cx) < 22 && Math.abs(p.by - this.by) < 20; }
  update() { this.t++; const W = this.world; if (this.on && this.t % 26 === 0) W.parts.dot(this.cx + 19 + rnd(-3, 3), this.by - 34, 0, -.4, R.yellow, 40, 0); if (W.I && this.near() && W.I.press.use && !W.lock && !W.ents.some(e => e instanceof Npc && e.near())) W.rest(this); }
  static s(f, on, d) { return spr(`rede:${f}:${on}:${d}`, () => {
    const P = new Fig(64, 56, 32, 53), b = Math.sin(f / 6 * TAU) * .8; for (const u of [-1, 1]) { soft(P, [{ p: curve([[u * 19, 0, 1.7], [u * 18.4, -14, 1.4], [u * 19.4, -30, 1.2]], 5), m: R.wood }]); P.line(u * 18.6, -23, u * 13, -15 + b, R.sand[4]); P.line(u * 18.6, -23, u * 13, -13.4 + b, R.sand[3]); }
    if (d) { colaF(P, Hero.retrato('sleep', -.5), -7, -14 + b); }
    P.part(() => P.shape([[-14, -15.6 + b], [-8, -10.4 + b], [0, -8.6 + b], [8, -10.4 + b], [14, -15.6 + b], [11, -7.6 + b], [0, -3.6 + b], [-11, -7.6 + b]], R.sand, { r: 3, add: (x) => [0, -1.2, .6, -.6][((Math.floor(x / 2.4) % 4) + 4) % 4] }), { line: .4 }); for (let i = 0; i < 11; i++) { const x = -11 + i * 2.2, y = -5 + b - Math.abs(i - 5) * .6; P.line(x, y, x, y + 2.6, R[RIBBON[i % 5]][3]); }
    P.part(() => { P.line(19.4, -30, 19.4, -33, R.steel[3]); P.box(17, -40, 5, 7, R.rust); P.rect(18, -39, 3, 5, on ? R.fire[4] : R.char[1]); if (on) P.rect(19, -38, 1, 3, R.fire[5]); P.poly([[16.4, -40], [19.4, -43], [22.4, -40]], R.rust[3]); }, { sh: 0 }); return P.outline(.8); }); }
  draw(g, cx, cy) {
    const x = this.cx - cx, y = this.by - cy, W = this.world, on = W && W.menu && W.rede === this; if (this.on) { g.globalAlpha = .16 + Math.sin(this.t / 20) * .04; g.fillStyle = '#ffd977'; for (const q of [22, 15, 9]) { g.beginPath(); g.arc(x + 19, y - 36, q, 0, TAU); g.fill(); } g.globalAlpha = 1; } Checkpoint.s((this.t >> 4) % 6, this.on ? 1 : 0, on ? 1 : 0).draw(g, x, y);
    if (W && W.player && !W.menu && !W.dlg && this.near()) { const b = this.t >> 4 & 1; g.fillStyle = '#0d0a18'; g.fillRect(x - 6 | 0, y - 50 - b | 0, 13, 13); g.fillStyle = '#fbd348'; g.fillRect(x - 5 | 0, y - 49 - b | 0, 11, 11); Font.draw(g, 'E', x - 2, y - 47 - b, '#0d0a18', { shadow: null }); if (!this.on) Font.draw(g, 'DESCANSAR', x, y - 60, '#fbd348', { align: 'c', outline: 1 }); }
  }
}
class EndFlag extends Entity {
  constructor(w, x, y) { super(w, x, y, 26, 50); }
  static s(f) { return spr(`endf:${f}`, () => { const P = new Pix(60, 66, 30, 64); P.limb(-18, 0, -18, -48, 2, 2, R.steel); P.limb(18, 0, 18, -48, 2, 2, R.steel); P.box(-26, -60, 52, 16, R.oco); P.rect(-25, -46, 50, 1, R.oco[0]); [...'SAÍDA'].forEach((c, i) => Font.bits(c).forEach(([x, y]) => P.p(-14 + i * 6 + x, -55 + y, f ? R.yellow[4] : R.yellow[2]))); for (let i = -20; i < 20; i += 5) P.p(i, -60, f ? R.red[4] : R.red[1]); return P.outline(); }); }
  update() { this.t++; const W = this.world, p = W.player; if (p && !p.gone && !W.bossAlive() && Math.abs(p.cx - this.cx) < 16 && Math.abs(p.by - this.by) < 60) W.clear(); }
  draw(g, cx, cy) { if (this.world.bossAlive()) return; EndFlag.s((this.t >> 4) & 1).draw(g, this.cx - cx, this.by - cy); }
}
/** Trava a câmera até os inimigos da área caírem */
class CamLock extends Entity {
  constructor(w, x, y) { super(w, x, y, 8, 8); this.st = 0; }
  update() { const W = this.world, p = W.player; if (!p || p.gone) return; if (this.st === 0 && p.cx > this.cx && p.cx < this.cx + 200 && Math.abs(p.by - this.by) < 70) { this.st = 1; this.t = 0; W.lock = { x: clamp(this.cx - VW / 2, 0, W.map.w * T - VW), y: null }; W.wake(W.lock.x - 40, W.lock.x + VW + 90); Sound.play('alarm'); W.banner = { s: 'EMBOSCADA!', t: 100 }; } if (this.st === 1 && Math.abs(p.cy - this.cy) > 190) { this.st = 0; W.lock = null; return; } if (this.st === 1) { this.t++; const n = W.ents.some(e => e.foe && !e.dead && !e.down && !e.calm && e.x > W.lock.x - (e instanceof Turret || e instanceof Door || e.bags ? -4 : 70) && e.x < W.lock.x + VW + (e instanceof Turret || e instanceof Door || e.bags ? -10 : 110) && Math.abs(e.cy - W.cam.y - VH / 2) < 190); if ((!n && this.t > 60) || this.t > 60 * 60) { this.dead = true; W.lock = null; W.go = 180; Sound.play('check'); } } }
  reset() { if (this.st === 1) this.st = 0; }
}
