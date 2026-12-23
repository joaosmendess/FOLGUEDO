/* =====================================================================
   MÓDULO 1 — NÚCLEO: constantes, utilidades, ruído e entrada
   ===================================================================== */
const VW = 384, VH = 216, T = 16;
const TAU = Math.PI * 2;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const irnd = (a, b) => Math.floor(rnd(a, b + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const chance = p => Math.random() < p;
const approach = (v, t, s) => v < t ? Math.min(v + s, t) : Math.max(v - s, t);
const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const inBox = (px, py, b) => px >= b.x && px < b.x + b.w && py >= b.y && py < b.y + b.h;

/** Gerador pseudoaleatório com semente (arte sempre igual entre execuções) */
function RNG(seed) {
  let s = seed >>> 0;
  return (a = 1, b) => {
    s = (s + 0x6D2B79F5) >>> 0; let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    const r = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    return b === undefined ? r * a : a + r * (b - a);
  };
}
function hash2(x, y) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
/** Ruído de valor; px = período horizontal em células (para texturas que se repetem) */
function vnoise(x, y, px = 0) {
  const xi = Math.floor(x), yi = Math.floor(y); let fx = x - xi, fy = y - yi;
  fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
  const w = v => px ? ((v % px) + px) % px : v;
  const a = hash2(w(xi), yi), b = hash2(w(xi + 1), yi), c = hash2(w(xi), yi + 1), d = hash2(w(xi + 1), yi + 1);
  return lerp(lerp(a, b, fx), lerp(c, d, fx), fy);
}
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
const bayer = (x, y) => BAYER[((y & 3) << 2) | (x & 3)];

/** Entrada: teclado + gamepad. poll() roda uma vez por passo fixo de física. */
const Input = {
  map: {
    ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down',
    KeyJ: 'fire', KeyK: 'jump', KeyL: 'nade', KeyE: 'use', KeyI: 'dash', KeyU: 'sword', Tab: 'map', KeyQ: 'swap', KeyH: 'guard', ShiftLeft: 'guard', KeyT: 'runas', KeyO: 'sword', KeyP: 'pause', Escape: 'pause', Enter: 'ok', Space: 'jump', KeyM: 'mute', KeyF: 'heal', KeyR: 'heal', KeyG: 'encanto'
  },
  keys: {}, latch: {}, held: {}, press: {}, enabled: true, padName: '',
  init() {
    addEventListener('keydown', e => {
      if (!this.enabled) return;
      const a = this.map[e.code] || (window.Game && Game.ouve ? 'nada' : 0); if (!a) return;
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName || '')) return;
      e.preventDefault(); Sound.unlock();
      if (window.Game && Game.capta && Game.capta(e)) return; if (!e.repeat) { this.keys[e.code] = true; this.latch[a] = true; if (/^(Key[JUIHKLO]|Arrow)/.test(e.code) && !Object.values(Opc.d.teclas).includes(e.code)) this.modo = 'teclas'; else if (/pad|toque/.test(this.modo)) this.modo = 'rato'; }
    });
    addEventListener('keyup', e => { delete this.keys[e.code]; });
    addEventListener('blur', () => { this.clear(); if (window.Game && Game.saiu) Game.saiu(); });
  },
  pad() {
    const out = {}; let pads = []; try { pads = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) { }
    for (const g of pads) {
      if (!g || !g.connected) continue; this.padName = g.id;
      const b = i => g.buttons[i] && (g.buttons[i].pressed || g.buttons[i].value > .4), ax = g.axes[0] || 0, ay = g.axes[1] || 0; { const l = Math.hypot(ax, ay), q = l > .2 ? Math.min(1, (l - .2) / .72) : 0; this.eixo = { x: q ? ax / l : 0, y: q ? ay / l : 0, l: q }; }
      if (ax < -.4 || b(14)) out.left = 1; if (ax > .4 || b(15)) out.right = 1;
      if (ay < -.5 || b(12)) out.up = 1; if (ay > .5 || b(13)) out.down = 1;
      if (b(0)) { out.jump = 1; out.ok = 1; } if (b(2)) out.fire = 1; if (b(7)) out.sword = 1; if (b(1)) out.nade = 1; if (b(5)) out.heal = 1; if (b(6)) out.guard = 1; if (b(11)) out.swap = 1; if (b(10)) out.runas = 1;
      if (b(3)) out.use = 1; if (b(4)) out.dash = 1; if (b(8)) out.map = 1; if (b(9)) out.pause = 1;
      break;
    }
    return out;
  },
  poll() {
    const now = this.pad(); if (Object.keys(now).length || (this.eixo && this.eixo.l > .15)) this.modo = 'pad'; for (const k in this.keys) now[this.map[k]] = 1; for (const k in this.latch) now[k] = 1;
    this.latch = {}; this.press = {};
    for (const k in now) if (!this.held[k]) this.press[k] = 1;
    this.held = now;
  },
  clear() { this.keys = {}; this.latch = {}; this.press = {}; }
};
const Store = {
  mem: {},
  get(k, d) { try { const v = localStorage.getItem('guerreiro.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return this.mem[k] === undefined ? d : JSON.parse(this.mem[k]); } },
  set(k, v) { this.mem[k] = JSON.stringify(v); try { localStorage.setItem('guerreiro.' + k, JSON.stringify(v)); return true; } catch (e) { return false; } }
};
