/* =====================================================================
   MÓDULO 5G — A MÃE DO CHÃO
   Entidade inventada para esta história: mulher de barro que segura a vila
   com as duas mãos. O jeito vem da cerâmica de cabeça e da renda filé.
   ===================================================================== */
const BARRO = ramp('2c1420 5a2a24 95502f c67f4b edb97e'), CINZA = ramp('15162a 282b45 434a68 646e8c 8f9ab4');
const MaeArt = {
  H: 236,
  get(v) { v = clamp(Math.round(v * 4), 0, 4); return spr('mae:' + v, () => {
    const P = new Pix(190, 240, 95, 238), k = v / 4, mis = (a, b) => a.map((c, i) => mixc(c, b[i], k)), B = mis(CINZA, BARRO), O = mis(ramp('1c1d30 34364e 565a74 7c829a a4aac0'), R.yellow), A = mis(CINZA, R.teal), V = mis(CINZA, R.red), W = mis(ramp('22243a 3c405a 60667f 8a92ac b4bccf'), R.white);
    // raízes que viram cabelo e sobem até o teto
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { let x = s * (7 + i * 3), y = -196; for (let j = 0; j < 46; j++) { const X = x + s * (j * .55 + Math.sin(j / 6 + i * 1.7) * 4), Y = y - j * (.55 + i * .12) + Math.sin(j / 9 + i) * 3; P.rect(X, Y, j < 26 ? 3 : 2, 2, B[j % 7 < 2 ? 2 : 1]); } }
    // saia de renda filé, que desce e vira chão
    for (let y = -96; y <= 0; y++) { const u = (y + 96) / 96, w = 20 + 58 * Math.pow(u, 1.35) + Math.sin(u * 9) * 1.6; for (let x = -w; x <= w; x++) { const q = x / w, dob = Math.sin(q * 11 + u * 1.5), b = clamp(Math.round(2.2 + dob * .9 - Math.abs(q) * 1.3 - q * .5), 0, 4), f = Math.floor((y + 96) / 16); const a = ((Math.round(x + 400) + y + 400) % 8 + 8) % 8, c = ((Math.round(x + 400) - y + 400) % 8 + 8) % 8; let C = f % 3 === 0 ? V : f % 3 === 1 ? A : B; let cor = C[b]; if (f % 3 !== 2 && (a === 0 || c === 0)) cor = W[clamp(b + 1, 1, 4)]; if (f % 3 !== 2 && a === 4 && c === 4) cor = O[4]; if ((y + 96) % 16 < 2) cor = O[clamp(b + 1, 1, 4)]; P.p(x, y, cor); } }
    // braços erguidos: ombro, cotovelo, palma no teto
    for (const s of [-1, 1]) { P.limb(s * 17, -150, s * 50, -158, 9, 7.5, B); P.limb(s * 50, -158, s * 52, -212, 7.5, 5.5, B); P.ball(s * 50, -158, 8.4, 8, B); for (const y of [-172, -177, -204]) for (let x = -7; x <= 7; x++) P.p(s * 51 + x, y + Math.abs(x) * .18, O[x < -3 ? 4 : x < 3 ? 3 : 2]), P.p(s * 51 + x, y + 1 + Math.abs(x) * .18, O[1]); P.ball(s * 53, -219, 12, 6, B); for (let i = -2; i <= 2; i++) P.limb(s * 53 + i * 5, -221, s * 53 + i * 7.4, -231 + Math.abs(i) * 1.5, 2.7, 2.1, B); }
    // tronco
    P.limb(0, -98, 0, -138, 18, 20, B); P.ball(0, -146, 25, 14, B); for (let x = -20; x <= 20; x++) { P.p(x, -99 + Math.abs(x) * .1, O[3]); P.p(x, -98 + Math.abs(x) * .1, O[1]); P.p(x, -97 + Math.abs(x) * .1, V[2]); }
    for (const y of [-106, -110]) for (let x = -17; x <= 17; x += 2) P.p(x, y + (x / 2 & 1), B[1]);
    // vão do peito, onde a luz mora
    P.ball(0, -126, 12, 13, B, (x, y) => true); for (let y = -11; y <= 11; y++) for (let x = -10; x <= 10; x++) { const d = Math.hypot(x / 10, y / 11); if (d < 1) P.p(x, -126 + y, k > .05 ? mixc(hex('#160b22'), [hex('#fff6cc'), hex('#ffd768'), hex('#e8862c'), hex('#8c2c22')][Math.min(3, d * 4 | 0)], .2 + k * .8) : hex(d > .8 ? '#1d1a34' : '#0b0818')); }
    // colares de conta
    [[15, 19, V], [12, 14, O], [19, 24, A]].forEach(([h, w, C], n) => { for (let i = 0; i <= 22; i++) { const a = Math.PI * (i / 22), x = Math.cos(a) * w, y = -158 + Math.sin(a) * h; if (y > -139 && Math.abs(x) < 9) continue; P.rect(x, y, 2, 2, C[i & 1 ? 3 : 2]); P.p(x, y, C[4]); } });
    // pescoço e cabeça de cerâmica, inclinada
    P.limb(0, -156, 1, -168, 8, 7, B); P.ball(1, -184, 17, 20, B); P.ball(-16, -182, 3, 5, B); P.ball(18, -182, 3, 5, B); for (const x of [-17, 19]) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; P.p(x + Math.cos(a) * 4, -173 + Math.sin(a) * 5, O[3 + (i & 1)]); }
    P.ball(1, -207, 11, 6, B); P.ball(1, -214, 7, 6, B); P.ball(1, -221, 4, 4, B); for (let x = -12; x <= 14; x++) { P.p(x, -200 + (x - 1) ** 2 * .02, V[3]); P.p(x, -199 + (x - 1) ** 2 * .02, O[3]); P.p(x, -198 + (x - 1) ** 2 * .02, O[1]); }
    // rosto: olhos fechados, nariz largo, boca firme, riscos na pele
    for (const s of [-1, 1]) { for (let i = -5; i <= 5; i++) { P.p(1 + s * 7 + i, -186 + (1 - (i / 5) ** 2) * 2.4, INK); P.p(1 + s * 7 + i, -192 - (1 - (i / 5) ** 2) * 2, B[1]); if (Math.abs(i) < 4) P.p(1 + s * 7 + i, -188 + (1 - (i / 5) ** 2) * 2, B[4]); } for (let i = 0; i < 3; i++) P.rect(1 + s * 9 - 1, -179 + i * 3, 3, 1, B[1]); }
    P.limb(1, -188, 1, -180, 1.6, 2.6, B); P.rect(-2, -179, 7, 1, B[1]); for (let i = -5; i <= 5; i++) { P.p(1 + i, -173 - Math.abs(i) * .12, INK); P.p(1 + i, -172 + (Math.abs(i) < 4 ? 1 : 0), B[4]); P.p(1 + i, -174, B[3]); }
    // rachaduras de quem ficou vazia
    if (v < 3) for (const L of [[[-6, -160], [-3, -148], [-9, -138], [-5, -128]], [[12, -196], [8, -186], [12, -176]], [[-50, -200], [-54, -188], [-49, -178]], [[52, -170], [47, -160], [55, -152]], [[20, -88], [28, -66], [22, -48], [34, -22]]]) for (let i = 1; i < L.length; i++) { P.line(...L[i - 1], ...L[i], INK); P.line(L[i - 1][0] + 1, L[i - 1][1], L[i][0] + 1, L[i][1], B[1]); }
    return P.outline(.8); }); },
  draw(g, x, y, v, t = 0) { const S = this.get(v); S.draw(g, x, y); if (v > .05) { const r = 5 + Math.sin(t / 16) * 1.5; g.globalAlpha = .5 * v; g.fillStyle = '#fff6cc'; g.beginPath(); g.arc(x, y - 126, r, 0, TAU); g.fill(); g.globalAlpha = 1; } }
};
