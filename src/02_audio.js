/* =====================================================================
   MÓDULO 2 — ÁUDIO: efeitos e trilha sintetizados com Web Audio API
   ===================================================================== */
const Sound = {
  ctx: null, muted: Store.get('mute', false), last: {},
  unlock() {
    if (this.ctx) { if (this.ctx.state !== 'running') { const r = this.ctx.resume(); if (r && r.catch) r.catch(() => { }); } return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { let fino = false; try { fino = matchMedia('(pointer: coarse)').matches; } catch (e) { } this.ctx = new AC(fino ? { latencyHint: 'playback' } : undefined); } catch (e) { return; }
    const c = this.ctx, comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 6;
    this.master = c.createGain(); this.master.gain.value = this.muted ? 0 : .8; this.master.connect(comp); comp.connect(c.destination);
    this.sfx = c.createGain(); this.sfx.gain.value = .75; this.sfx.connect(this.master);
    this.mus = c.createGain(); this.mus.gain.value = .5; this.mus.connect(this.master);
    const n = c.sampleRate * 2; this.nb = c.createBuffer(1, n, c.sampleRate); const d = this.nb.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    setInterval(() => Music.tick(), 40);
  },
  toggle() { this.muted = !this.muted; Store.set('mute', this.muted); if (this.ctx) this.master.gain.value = this.muted ? 0 : .8; },
  tone(type, f0, f1, dur, vol, delay = 0, out = this.sfx, atk = .002) {
    const c = this.ctx, t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(Math.max(20, f0), t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + atk); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .02);
  },
  noise(dur, vol, type, f0, f1, delay = 0, q = .8, out = this.sfx) {
    const c = this.ctx, t = c.currentTime + delay, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.nb; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur);
    s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + dur + .02);
  },
  play(n, ...a) { if (this.calado) return;
    if (!this.ctx || this.muted) return; const now = performance.now(), gap = n === 'boom' ? 60 : 35;
    if (now - (this.last[n] || 0) < gap) return; this.last[n] = now; const f = this.lib[n]; if (f) f.call(this, ...a);
  },
  lib: {
    pistol() { this.noise(.09, .5, 'bandpass', 2600, 700); this.tone('square', 520, 90, .08, .22); },
    mg() { this.noise(.07, .55, 'bandpass', 1900, 500); this.tone('sawtooth', 300, 70, .07, .25); },
    shotgun() { this.noise(.32, .95, 'lowpass', 3800, 200); this.tone('square', 170, 40, .2, .4); this.noise(.05, .3, 'highpass', 3000, 3000, .3); this.noise(.05, .3, 'highpass', 2200, 2200, .38); },
    rocket() { this.noise(.5, .5, 'bandpass', 500, 2400); this.tone('sawtooth', 90, 240, .35, .2); },
    flame() { this.noise(.22, .3, 'bandpass', 700, 300, 0, .5); },
    cannon() { this.noise(.4, .9, 'lowpass', 1600, 90); this.tone('sine', 180, 35, .35, .8); },
    enemyShot() { this.noise(.06, .3, 'bandpass', 1500, 600); this.tone('square', 380, 140, .08, .12); },
    boom(big = 1) { this.noise(.35 + .45 * big, .7 + .25 * big, 'lowpass', 1400, 50); this.tone('sine', 150, 28, .3 + .35 * big, .8); this.noise(.12, .4, 'highpass', 1800, 900); },
    jump() { this.tone('square', 210, 430, .12, .13); },
    land() { this.noise(.07, .25, 'lowpass', 500, 120); },
    pickup() { [660, 880, 1320].forEach((f, i) => this.tone('square', f, f, .09, .17, i * .06)); },
    coin() { this.tone('square', 990, 990, .06, .14); this.tone('square', 1480, 1480, .14, .14, .06); },
    rescue() { [523, 659, 784, 1047].forEach((f, i) => this.tone('triangle', f, f, .14, .35, i * .08)); },
    knife() { this.noise(.1, .4, 'highpass', 2500, 6000); this.tone('triangle', 1200, 500, .06, .12); },
    hit() { this.tone('square', 240, 120, .05, .14); },
    clang() { this.tone('square', 1250, 900, .06, .1); this.tone('triangle', 2100, 1700, .12, .14); },
    hurt() { this.tone('sawtooth', 420, 160, .22, .3); },
    die() { this.tone('sawtooth', 620, 90, .8, .32); this.tone('square', 900, 120, .7, .12, .05); },
    scream() { const f = rnd(560, 780); this.tone('sawtooth', f, f * .45, .28, .13); this.tone('square', f * 1.5, f * .7, .22, .05); },
    eek() { const f = rnd(700, 950); this.tone('square', f, f * 1.7, .13, .12); },
    laugh() { for (let i = 0; i < 4; i++) this.tone('square', 480 - i * 30, 330 - i * 20, .07, .08, i * .1); },
    nade() { this.noise(.1, .2, 'bandpass', 900, 1800); },
    bounce() { this.tone('triangle', 420, 260, .05, .22); },
    splash() { this.noise(.3, .4, 'bandpass', 900, 350, 0, .6); },
    crack() { this.noise(.16, .5, 'bandpass', 1100, 300); this.tone('square', 130, 60, .1, .2); },
    engine() { this.tone('sawtooth', 62, 55, .12, .1); },
    luz() { this.tone('sine', 1320, 1980, .12, .16); this.tone('triangle', 660, 990, .1, .14); },
    tri() { this.tone('triangle', 2640, 2600, .16, .15); this.tone('sine', 3960, 3900, .1, .06); this.noise(.03, .12, 'highpass', 6000, 6000); },
    pand() { this.noise(.05, .6, 'lowpass', 900, 200); this.tone('sine', 210, 120, .12, .5); for (let i = 0; i < 4; i++) this.noise(.05, .22, 'highpass', 7000, 9000, i * .035); },
    sol() { [880, 1108, 1318].forEach((f, i) => this.tone('sine', f, f * 1.02, .22, .11, i * .015)); },
    bip() { [980, 740, 520, 300].forEach((f, i) => this.tone('square', f, f * .9, .06, .09, i * .06)); this.noise(.12, .25, 'bandpass', 2400, 600); },
    cuspe() { this.tone('sine', 620, 190, .14, .2); this.tone('triangle', 930, 300, .08, .08); },
    fala() { this.tone('square', rnd(300, 420), rnd(260, 380), .03, .035); },
    sword() { this.noise(.13, .5, 'bandpass', 1400, 5200, 0, 1.2); this.tone('triangle', 900, 1900, .09, .1); },
    slash() { this.noise(.1, .6, 'bandpass', 3200, 700); this.tone('sawtooth', 240, 70, .1, .25); },
    parry() { this.tone('square', 1800, 1500, .08, .16); this.tone('triangle', 2700, 2300, .2, .22); },
    bow() { this.tone('triangle', 190, 90, .14, .5); this.noise(.12, .25, 'bandpass', 2500, 900); },
    plasma() { this.tone('sawtooth', 1500, 260, .16, .2); this.tone('square', 760, 1500, .08, .1); },
    cloak() { this.tone('sine', 320, 1400, .3, .18); this.noise(.3, .15, 'highpass', 5000, 2500); },
    snipe() { this.noise(.3, .9, 'lowpass', 4200, 300); this.tone('square', 900, 60, .12, .3); },
    djump() { this.tone('square', 330, 760, .13, .13); this.tone('triangle', 500, 1100, .1, .12, .03); },
    dash() { this.noise(.2, .5, 'bandpass', 700, 3200); this.tone('sawtooth', 160, 420, .14, .16); },
    spring() { this.tone('square', 180, 900, .22, .16); this.tone('triangle', 260, 1300, .2, .2); },
    power() { [392, 523, 659, 784, 1047, 1319].forEach((f, i) => { this.tone('square', f, f, .16, .15, i * .09); this.tone('triangle', f / 2, f / 2, .2, .25, i * .09); }); },
    gate() { this.noise(1, .6, 'lowpass', 300, 90); this.tone('sawtooth', 60, 90, .9, .25); },
    enter() { this.tone('square', 180, 360, .14, .2); this.noise(.1, .3, 'lowpass', 900, 300, .1); },
    check() { [784, 988, 1175, 1568].forEach((f, i) => this.tone('square', f, f, .12, .13, i * .07)); },
    menu() { this.tone('square', 660, 660, .04, .12); },
    ok() { this.tone('square', 660, 660, .06, .15); this.tone('square', 990, 990, .12, .15, .06); },
    whoosh() { this.noise(.35, .35, 'bandpass', 300, 1500); },
    alarm() { for (let i = 0; i < 3; i++) { this.tone('sawtooth', 440, 700, .28, .16, i * .36); } },
    laser() { this.tone('sawtooth', 1200, 180, .5, .2); this.noise(.5, .2, 'highpass', 2500, 5000); },
    stomp() { this.noise(.3, .9, 'lowpass', 400, 40); this.tone('sine', 90, 28, .35, .9); },
    steam() { this.noise(.6, .3, 'highpass', 3500, 6000); },
    roar() { this.tone('sawtooth', 95, 45, 1.1, .5); this.tone('square', 142, 60, 1, .2); this.noise(.9, .4, 'lowpass', 900, 150); }
  }
};

/** A trilha mora no módulo 2C; aqui fica só o nome */
const Music = {};
