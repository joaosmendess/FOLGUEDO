/* =====================================================================
   MÓDULO 21 — MOTOR: mundo em 3D desenhado em pixel
   Tudo é geometria de verdade, vista por uma câmera alta e inclinada, sem
   perspectiva. A luz cai em cinco tons de paleta por material, com pontilhado.
   ===================================================================== */
const LW = 480, LH = 270, PXU = 31, INC = 43 * Math.PI / 180; let CI = Math.cos(INC), SI = Math.sin(INC);
/* ---------- contas ---------- */
const V3 = { add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cr: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: a => Math.hypot(a[0], a[1], a[2]), nor: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mix: (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k] };
const Q4 = { mul: (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], eixo: (x, y, z, a) => { const s = Math.sin(a / 2); return [x * s, y * s, z * s, Math.cos(a / 2)]; }, rot: (q, v) => { const [x, y, z, w] = q, tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]); return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx]; } };
const giroPara = (a, b, k) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return a + clamp(d, -k, k); }, difAng = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
/* ---------- tintas: cinco tons por material ---------- */
const TINTA = {
  pedra: '4b5154 6b7070 8b8d86 a8a799 c6c2b0', areia: '6e4f41 9a7355 c79a6c e2bc88 f5dcae', pedraE: '33393f 4a5155 666b69 82857c a09f91', grama: '1f4a2c 33703a 4f9641 7ab84a a9d763', gramaE: '173a2a 235236 37703a 579043 82b152', terra: '3c2422 5f3a2c 8a573a b07c50 cfa272',
  marco: '14474d 1f6f70 2f9a92 58c4b0 b4f2da', aceso: '2a9a92 48c8b4 86eed2 d0ffec ffffff', agua: '10324e 17506c 1f7288 3a9ca0 8cd8c4', espuma: '3a9ca0 7ccabc b8ead8 e8fff4 ffffff',
  cal: '7a7494 a9a4ba d2cbd2 efe7dc fffaee', anil: '1c2c5e 28468a 3a68b4 5f92d2 a0c6ee', telha: '5a2420 86382a b45638 d67f4c f0ae72', madeira: '35201f 573529 7f5236 a67448 cd9f66', ferro: '1d1c2a 33344a 545872 8287a0 bcc2d2',
  rosaC: '7a2f55 a84870 d46f8e ee9caa ffd0cc', amareloC: '8a5320 bb7f2c e4ad42 f8d368 fff0ac', verdeC: '1c5a54 2a8074 46aa94 7cceb0 bdeccc', azulC: '2a3f7e 3c60a8 5a8aca 8ab4e2 c4def6', lona: '8a8478 b8b09c dcd2b8 f4ecd4 fffdf0',
  pele: '4a2229 74392f 9e5f42 c68c5e e8b98a', peleE: '341619 5a2b27 7c4333 a3633f c98a5e', peleC: '5a3030 8f5143 bd7a5b dda27a f7cfa6', cabelo: '170d18 2a1722 452634 6a3e44 936055', cacho: '120a14 21131b 38211f 57352a 7f5238', cachoL: '1a0f17 311c1a 543122 7f4f2e b07c48', raspado: '2c171e 47282a 6b4133 8f5b42 b57c58', olhoB: '6a5a78 a89ab0 d8cfd6 f6f0ea ffffff', grisalho: '545068 7c7890 aaa6b8 d6d3da fbfaf6',
  branco: '7d7896 aca6bc d6d0d6 f2ebe2 fffdf4', jeans: '1a2546 283c6c 3d5c96 5f86bc 93b6dc', rubro: '4c1226 7e1c30 b53138 e0584a ff9474', ouro: '5e3516 96601c d09a2c f5cf56 fff3b0', couro: '2e1a1a 4e2d24 754832 9c6a45 c69567', aco: '3c4660 66748e 9aaabd ccd8de ffffff', fio: '8496b0 b4c4d4 dfe8ee ffffff ffffff', acoE: '232c46 3c4a66 5a6c88 8296ae b0c2d0', osso: '8a6a4c b8966a dcc094 f4e2ba fffbe6',
  roxo: '221238 3c2060 5e368e 8a5cbc bd94e6', laranja: '5e2412 96421a d46c22 f59c3e ffd082', verde: '10382a 1c5a38 2f824a 56ac5e 98dc90', rosa: '5a1444 98265e d83f86 f774ae ffc2dc', mata: '06303a 0c5a60 159088 3fc4a8 a4f0cf', palha: '5c3c1c 8f6428 c99a40 ebc868 fdeea8', breu: '0b0818 140f28 211940 33285e 4e4088', caqui: '2c2a20 4a4634 6e694c 948e68 bcb68e',
  folha: '14402e 1f6038 368844 62b04c a0d660', cacto: '1c4a34 2c6e42 468e50 74b066 b0d48c', flor: '8c2450 c43a68 f06a8a ffa4ae ffe0d8', veludo: '1c0f3a 2f1a60 482a8c 6a48bc 9c7ce8', focinho: '6a3040 9c5058 cc7c78 eaa898 ffd8c8', tinta: '120a18 1b1026 2a1a38 3c284e 54406a',
  espelho: '4a6a92 7fa6c8 b4d6e8 e4f8ff ffffff',
  olho: '6ff2e0 6ff2e0 a4fff0 d8fff8 ffffff', lampada: 'ffcf6a ffdf8a ffefb0 fff8d8 ffffff', brasa: 'd0481c f07a28 ffae3c ffdf74 fff8c8', risco: 'b8f4e8 d4fff4 ecfffa ffffff ffffff', riscoR: 'ff7a5a ffa47c ffd0a4 fff0d4 ffffff', riscoO: 'f5b53a ffd45e ffe99a fff8d8 ffffff', janela: 'b06a28 e09a3c ffc860 ffe494 fff8d0', sombra: '0b0818 0b0818 0b0818 0b0818 0b0818'
};
const NT = Object.keys(TINTA), MT = Object.fromEntries(NT.map((k, i) => [k, i])), BRILHA = new Set(['olho', 'lampada', 'brasa', 'risco', 'riscoR', 'riscoO', 'aceso', 'janela']);
/** Molde: junta triângulos. Vértice: posição 3, normal 3, tinta, vento, ossos 2, peso */
class Molde {
  constructor() { this.v = []; this.n = 0; this.o = [0, 0]; this.p = 1; this.w = 0; }
  osso(a, b = a, p = 1) { this.o = [a, b]; this.p = p; return this; }
  vt(p, n, m, w = this.w) { this.v.push(p[0], p[1], p[2], n[0], n[1], n[2], m, w, this.o[0], this.o[1], this.p); this.n++; }
  tri(a, b, c, m, w) { const n = V3.nor(V3.cr(V3.sub(b, a), V3.sub(c, a))); for (const q of [a, b, c]) this.vt(q, n, m, w); return this; }
  quad(a, b, c, d, m, w) { return this.tri(a, b, c, m, w).tri(a, c, d, m, w); }
  /** Caixa: centro, meia medida, giro em y; tampa opcional de outra tinta */
  caixa(c, h, m, o = {}) { const g = o.g || 0, cs = Math.cos(g), sn = Math.sin(g), tp = o.topo ?? 1, P = (x, y, z) => { const k = y > 0 ? tp : 1; const X = x * h[0] * k, Z = z * h[2] * k; return [c[0] + X * cs + Z * sn, c[1] + y * h[1], c[2] - X * sn + Z * cs]; }; const T = o.tampa ?? m; this.quad(P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1), T); this.quad(P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1), m); this.quad(P(1, -1, 1), P(1, -1, -1), P(1, 1, -1), P(1, 1, 1), m); this.quad(P(-1, -1, -1), P(-1, -1, 1), P(-1, 1, 1), P(-1, 1, -1), m); this.quad(P(1, -1, -1), P(-1, -1, -1), P(-1, 1, -1), P(1, 1, -1), m); if (o.fundo) this.quad(P(-1, -1, -1), P(1, -1, -1), P(1, -1, 1), P(-1, -1, 1), m); return this; }
  /** Bola achatada; jit deixa irregular; os = [osso, osso, peso] */
  bola(c, r, m, o = {}) { const N = o.n || 8, K = o.k || 5, R = typeof r === 'number' ? [r, r, r] : r, P = (i, j) => { const a = i / N * TAU, b = j / K * Math.PI, s = Math.sin(b), q = o.jit ? 1 + (hash2(i % N * 7 + (o.s || 0), j * 13) - .5) * o.jit : 1; return [Math.cos(a) * s * q, Math.cos(b) * q, Math.sin(a) * s * q]; }, V = u => [c[0] + u[0] * R[0], c[1] + u[1] * R[1], c[2] + u[2] * R[2]], Nn = u => V3.nor([u[0] / R[0], u[1] / R[1], u[2] / R[2]]); const mm = typeof m === 'function' ? m : () => m; for (let j = o.de || 0; j < (o.ate || K); j++) for (let i = 0; i < N; i++) { const a = P(i, j), b = P(i + 1, j), d = P(i, j + 1), e = P(i + 1, j + 1), t = mm((i + .5) / N, (j + .5) / K, a); if (o.rosto && (a[2] + b[2] + d[2] + e[2]) / 4 > .3 && (a[1] + d[1]) / 2 < o.rosto) continue; if (o.duro) { this.quad(V(a), V(b), V(e), V(d), t); continue; } for (const u of [a, b, e, a, e, d]) this.vt(V(u), Nn(u), t); } return this; }
  /** Tubo que passa por pontos; cada anel: { p, r, m, o:[a,b,peso], rx } */
  tubo(A, N = 7, o = {}) {
    const E = [], n = A.length; let ref = o.ref || null; for (let i = 0; i < n; i++) { const d = V3.nor(V3.sub(A[Math.min(n - 1, i + 1)].p, A[Math.max(0, i - 1)].p)); if (!ref) ref = Math.abs(d[1]) > .8 ? [1, 0, 0] : [0, 1, 0]; const u = V3.nor(V3.cr(d, V3.cr(ref, d))), v = V3.cr(d, u); E.push([u, v]); }
    const P = (i, j) => { const a = j / N * TAU, q = A[i], [u, v] = E[i], rx = q.r * (q.ex || 1), ry = q.r * (q.ey || 1), nn = V3.nor(V3.add(V3.mul(u, Math.cos(a) / (q.ex || 1)), V3.mul(v, Math.sin(a) / (q.ey || 1)))); return [V3.add(q.p, V3.add(V3.mul(u, Math.cos(a) * rx), V3.mul(v, Math.sin(a) * ry))), nn, q]; };
    const put = ([p, nn, q], m) => { if (q.o) this.osso(q.o[0], q.o[1] ?? q.o[0], q.o[2] ?? 1); this.vt(p, nn, m, q.w ?? this.w); }; for (let i = 0; i < n - 1; i++) for (let j = 0; j < N; j++) { const a = P(i, j), b = P(i, j + 1), c = P(i + 1, j + 1), d = P(i + 1, j), m = typeof A[i].m === 'function' ? A[i].m(j, N) : A[i].m; for (const q of [a, b, c, a, c, d]) put(q, m); }
    if (o.tampa !== 0) for (const [i, s] of [[0, -1], [n - 1, 1]]) { const q = A[i], d = V3.mul(V3.nor(V3.sub(A[n > 1 ? (i ? n - 1 : 1) : 0].p, A[i ? n - 2 : 0].p)), s); for (let j = 0; j < N; j++) for (const u of [[q.p, d, q], [P(i, j)[0], d, q], [P(i, j + 1)[0], d, q]]) put(u, o.mt ?? (typeof q.m === 'function' ? q.m(0, N) : (q.m ?? A[Math.max(0, i - 1)].m))); } return this;
  }
}
/* ---------- desenhistas ---------- */
const COMUM = `precision highp float;precision highp int;precision highp sampler2D;
float h21(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*37.);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.1+7.3)*.3+vn(p*4.3+1.7)*.15;}
float bay(ivec2 p){int x=p.x&3,y=p.y&3;int a=x^y;int v=((a&1)<<3)|((y&1)<<2)|((a&2))|((y&2)>>1);return (float(v)+.5)/16.;}
`;
const VS = `#version 300 es
${COMUM}
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in float aM;layout(location=3)in float aW;layout(location=4)in vec3 aB;
uniform mat4 uV;uniform mat4 uO;uniform vec4 uB[108];uniform float uSk,uT;uniform vec4 uPe[6];out vec3 vP,vN,vO;flat out float vM;out float vW;
vec3 bo(int b,vec3 p){return vec3(dot(uB[b*3],vec4(p,1.)),dot(uB[b*3+1],vec4(p,1.)),dot(uB[b*3+2],vec4(p,1.)));}
vec3 bn(int b,vec3 p){return vec3(dot(uB[b*3].xyz,p),dot(uB[b*3+1].xyz,p),dot(uB[b*3+2].xyz,p));}
void main(){vec3 p=aP,n=aN;vO=aP;if(uSk>.5){int a=int(aB.x),b=int(aB.y);p=mix(bo(b,aP),bo(a,aP),aB.z);n=mix(bn(b,aN),bn(a,aN),aB.z);}
p=(uO*vec4(p,1.)).xyz;n=mat3(uO)*n;
float W=abs(aW);if(W>0.&&W<8.){float gu=smoothstep(.42,.8,vn(p.xz*.13-uT*vec2(.62,.14)));float g=(sin(uT*1.7+p.x*.6+p.z*.8)+.5*sin(uT*3.1+p.x*1.7-p.z)+.3*sin(uT*7.+p.y*3.+p.x*2.)*gu)*(.55+gu*1.15)+gu*.9;p.x+=g*.07*W;p.z+=g*.03*W;if(uSk<.5&&aW>0.&&aW<1.5)for(int i=0;i<6;i++){vec2 d=p.xz-uPe[i].xy;float q=length(d);if(q<uPe[i].z&&p.y<1.2){float k=(1.-q/uPe[i].z)*aW;p.xz+=d/max(q,.05)*k*.3;p.y-=k*.12;}}}
vP=p;vN=n;vM=aM;vW=aW;gl_Position=uV*vec4(p,1.);}`;
const FS = `#version 300 es
${COMUM}
in vec3 vP,vN,vO;flat in float vM;in float vW;layout(location=0)out vec4 oC;layout(location=1)out vec4 oN;
uniform sampler2D uR,uD;uniform highp sampler2D uS;uniform mat4 uSM;uniform vec3 uSol,uCS,uCA;uniform float uT,uAmb,uCl,uSome,uFl,uRoda,uRodaL,uNoite;uniform ivec2 uOff;uniform vec4 uL[16];uniform vec4 uLc[16];uniform int uNL;uniform vec4 uHe,uRet,uBr;uniform float uPiso,uBor,uNuvem;
const int M_=0;
${NT.map((k, i) => `const float ${'T_' + k}=${i}.;`).join('')}
float sombra(vec3 p,vec3 n){vec4 q=uSM*vec4(p+n*.035,1.);vec3 s=q.xyz*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)return 1.;float k=0.;vec2 e=vec2(1./2048.);k+=step(s.z-.0012,texture(uS,s.xy).r);k+=step(s.z-.0012,texture(uS,s.xy+e*vec2(1.3,.6)).r);k+=step(s.z-.0012,texture(uS,s.xy+e*vec2(-.6,1.3)).r);return k/3.;}
/* o chão: calçada em roda, ladrilho, mato e barro */
void chao(vec2 p,out float row,out float t,out float em,out float cl){
 em=0.;cl=0.;float r=length(p),a=atan(p.y,p.x)/6.2831853+.5;vec2 j=vec2(vn(p*2.3),vn(p*2.3+9.))-.5;float dj,id;vec2 cel;
 if(r<11.7){float R[8]=float[8](0.,2.55,4.0,5.35,6.45,7.75,9.2,11.7);int k=0;for(int i=0;i<7;i++)if(r>=R[i])k=i;float r0=R[k],r1=R[k+1],rm=(r0+r1)*.5;if(k==6){float q=step(10.4,r);r0=mix(9.2,10.4,q);r1=mix(10.4,11.7,q);rm=(r0+r1)*.5;k+=int(q);}
  float n=k==0?1.:floor(6.2831853*rm/(k==4?1.45:1.75));float u=a*n+h21(vec2(float(k),3.));float f=fract(u);cel=vec2(mod(floor(u),n),float(k)+20.);dj=min(min(r-r0+(k==0?9.:0.),r1-r),k==0?9.:min(f,1.-f)*6.2831853*r/n)+j.x*.06;}
 else{float z=p.y/1.15,l=floor(z);float x=(p.x+h21(vec2(l,1.))*3.)/1.75+j.y*.1;cel=vec2(floor(x),l);vec2 f=vec2(fract(x),fract(z));dj=min(min(f.x,1.-f.x)*1.75,min(f.y,1.-f.y)*1.15)+j.x*.07;}
 id=h21(cel+.5);float bl=fbm(p*1.6+cel*3.),gr=vn(p*vec2(9.,13.));row=id>.83?T_areia:id<.13?T_pedraE:T_pedra;t=2.25+(h21(cel+7.7)-.5)*1.1+(bl-.5)*1.7+(gr-.5)*.55;if(dj<.13)t+=.45;
 vec2 ck=floor(p*vec2(7.,10.));if(h21(ck+3.)>.985)t-=1.3;float junta=step(dj,.055+.03*vn(p*5.));
 float mat_=fbm(p*.42+11.)+max(0.,r-10.2)*.075-.16*step(r,8.)-smoothstep(4.,2.4,abs(p.x))*step(p.y,-8.)*.4-smoothstep(3.,1.8,abs(p.x-4.6))*step(8.,p.y)*.4;mat_-=smoothstep(11.2,12.6,p.y)*.55;float borda=(vn(p*7.)-.5)*.22+(h21(floor(p*vec2(16.,20.)))-.5)*.1;
 if(junta>.5){row=T_pedraE;t=.55+gr*.6;if(mat_>.47+borda){row=T_grama;t=1.+gr*1.5;}}
 vec2 uv=p/24.+.5;float dc=0.;if(r<11.7)dc=texture(uD,uv).r;
 if(dc>.45&&vn(p*3.1+4.)+dc*.25>.3&&junta<.5){float seg=floor(fract(a+.25)*5.);float on=r<2.6?step(4.99,uRoda):step(seg+.01,uRoda);row=on>.5?T_aceso:T_marco;t=1.05+bl*1.5+gr*.5;if(on>.5){em=1.;t=1.2+sin(uT*2.4-r*.9)*.7+bl*1.4;}else if(uRodaL>.0){t+=uRodaL*1.4;}}
 if(mat_>.64+borda){float e=mat_-.64-borda;row=T_grama;float fo=vn(p*vec2(15.,8.)+vec2(0.,vn(p*3.)*3.));t=1.25+fbm(p*.9)*1.6+(fo-.5)*2.1;if(e<.035)t-=.9;if(fbm(p*.8+40.)>.66+borda*.5){row=T_terra;t=1.9+(gr-.5)*1.3+bl;}cl=1.;}
 if(p.y>12.3&&p.y<13.3){row=T_pedra;float x=fract(p.x/1.6);t=2.9+(bl-.5)*1.5;if(min(x,1.-x)<.035||p.y<12.36)t=.6;cl=0.;}
}
/* os outros pisos: 1 mato, 2 paralelepípedo, 3 ladrilho, 4 campinho, 5 túnel, 6 tábua, 7 cristal */
void piso(vec2 p,out float row,out float t,out float em){
 em=0.;float gr=vn(p*vec2(9.,13.)),bl=fbm(p*1.3);float be=min(min(p.x-uRet.x,uRet.z-p.x),min(p.y-uRet.y,uRet.w-p.y));if(uBor>0.&&be<uBor*(.15+1.1*vn(p*1.7)+.35*(h21(floor(p*vec2(14.,18.)))-.5)))discard;
 if(uPiso<1.5){float fo=vn(p*vec2(15.,8.)+vec2(0.,vn(p*3.)*3.));row=T_grama;t=1.25+fbm(p*.9)*1.6+(fo-.5)*2.1;float d=fbm(p*.33+17.);if(d>.6+(gr-.5)*.09){row=T_terra;t=1.9+(gr-.5)*1.4+bl;}else if(d>.57)t-=.8;}
 else if(uPiso<2.5){float z=p.y/.42,l=floor(z);float x=p.x/.62+mod(l,2.)*.5+h21(vec2(l,2.))*.3;vec2 c=vec2(floor(x),l),f=vec2(fract(x),fract(z));float dj=min(min(f.x,1.-f.x)*.62,min(f.y,1.-f.y)*.42),id=h21(c+.5);row=id>.9?T_areia:id<.2?T_pedraE:T_pedra;t=2.35+(h21(c+7.)-.5)*1.2+(bl-.5)*1.5+(gr-.5)*.5;if(dj<.1)t+=.3;if(dj<.035){row=T_pedraE;t=.5+gr;if(fbm(p*.5+3.)>.52){row=T_grama;t=1.+gr*1.4;}}if(fbm(p*.6+31.)>.68+(gr-.5)*.12){row=T_grama;t=1.4+gr*1.8;}}
 else if(uPiso<3.5){vec2 q=p/.95,c=floor(q),f=fract(q)-.5;float a=abs(f.x)+abs(f.y),d=length(f);float par=mod(c.x+c.y,2.);row=par>.5?T_lona:T_azulC;t=2.1+(h21(c)-.5)*.8+(bl-.5)*1.3;if(a<.34){row=par>.5?T_anil:T_lona;}if(d<.12){row=T_ouro;t=2.2;}if(max(abs(f.x),abs(f.y))>.465){row=T_pedraE;t=.9;}float g=fbm(p*.55+9.);if(g>.6+(gr-.5)*.12){row=T_terra;t=1.7+gr*1.2;}if(g>.68){row=T_grama;t=1.2+gr*1.9;}}
 else if(uPiso<4.5){vec2 c=(uRet.xy+uRet.zw)*.5,h=(uRet.zw-uRet.xy)*.5-1.3,q=p-c;float g=fbm(p*.4+5.)+length(q/h)*.3-.12;row=T_terra;t=2.+(gr-.5)*1.1+(bl-.5)*1.6;if(g>.58+(gr-.5)*.13){row=T_grama;t=1.3+fbm(p*.9)*1.5+(gr-.5)*1.8;}float ln=min(min(abs(abs(q.x)-h.x),abs(q.x)),1.);float li=(abs(q.y)<h.y&&ln<.07)||(abs(q.x)<h.x&&abs(abs(q.y)-h.y)<.07)||abs(length(q)-2.4)<.07?1.:0.;if(li>.5&&vn(p*4.)>.32){row=T_cal;t=2.6;}}
 else if(uPiso<5.5){float g=fbm(p*.8+2.);row=g>.52?T_terra:T_pedraE;t=1.7+(bl-.5)*2.+(gr-.5)*1.1;vec2 k=floor(p*vec2(5.,7.));if(h21(k)>.96)t+=1.1;float w=fbm(p*.45+50.);if(w>.69){row=T_agua;t=1.6+sin(p.x*3.+uT)*.5+vn(p*4.+uT*.3)*1.2;}float v=abs(fbm(p*.5+80.)-.5);if(v<.012&&g<.5){row=T_marco;t=2.2;}}
 else if(uPiso<6.5){float l=floor(p.y/.34),x=p.x/2.6+h21(vec2(l,3.));float f=fract(p.y/.34);row=T_madeira;t=1.9+(h21(vec2(floor(x),l))-.5)*1.3+(vn(p*vec2(2.5,22.))-.5)*1.4;if(f<.12||fract(x)<.018)t=.3;if(fbm(p*.6+4.)>.68){row=T_terra;t=1.6+gr;}}
 else{vec2 q=p*mat2(.8,.6,-.6,.8)/1.25,c=floor(q),f=fract(q);float dj=min(min(f.x,1.-f.x),min(f.y,1.-f.y));row=h21(c)>.6?T_azulC:T_anil;t=1.5+(h21(c+3.)-.5)*1.3+(f.x-f.y)*.9+(gr-.5)*.5;if(dj<.035){row=T_marco;t=2.6+sin(uT+c.x)*.6;}}
}
void main(){
 vec3 n=normalize(vN);bool fo_=vW<0.;if(!gl_FrontFacing&&!fo_)n=-n;ivec2 px=ivec2(gl_FragCoord.xy)+uOff;float b=bay(px);float row=vM,t=0.,em=0.,cl=uCl;vec2 g=vP.xz;
 if(uSome>0.&&uSome>vn(vO.xy*9.+vO.z*5.)*.8+b*.2)discard;
 if(vW>8.){if(b>vW-9.)discard;} /* rastro: vento guarda a transparência */
 if(uHe.w>.5&&uCl>1.5&&uCl<2.5&&vP.y>.5){float zc=vP.y*${SI.toFixed(5)}+vP.z*${CI.toFixed(5)};if(zc>uHe.z+.5){float d=distance(gl_FragCoord.xy,uHe.xy+vec2(0.,16.))/30.;if(d<1.&&b>d*d*.9+.12)discard;}}
 bool mole=false;
 if(vM==T_sombra){if(uPiso<.5){if(abs(g.x)>14.6||g.y<-11.6){float k=max(abs(g.x)-14.6,-11.6-g.y);if(k>vn(g*1.7)*1.3)discard;}chao(g,row,t,em,cl);}else{piso(g,row,t,em);cl=1.;}n=normalize(vec3(n.x*.6,1.,n.z*.6));t-=2.1;}
 else if(vM==T_agua&&vW<.5){float dz=g.y-13.3,w=fbm(g*vec2(.42,1.05)+vec2(uT*.1,uT*.04));t=1.5-smoothstep(0.,9.,dz)*1.9+w*1.5-1.55;
  float l=floor(g.y*3.4),x=g.x*.62+sin(l*2.3)*4.+uT*(mod(l,2.)*2.-1.)*.22+sin(g.y*1.4+uT*.5)*.3,r=vn(vec2(x,l*3.7));if(r>.63)t+=.95;else if(r<.2)t-=.7;if(r>.82&&dz>1.2){row=T_espuma;t=-1.2+r;}
  float br=smoothstep(3.6,0.,abs(g.x*.35+g.y-19.-sin(uT*.2)*1.2)),k=h21(floor(g*vec2(6.,11.))+floor(uT*2.4)*3.);if(k>1.-.045*br-.004){row=T_risco;t=2.;em=1.;}
  float f1=.42+sin(g.x*1.7+uT*.9)*.13+vn(g*3.+uT*.3)*.34,f2=f1+.55+sin(uT*.8+g.x*.5)*.22;if(dz<f1){row=T_espuma;t=-1.1+w*1.8;}else if(abs(dz-f2)<.07+vn(g*5.)*.05){row=T_espuma;t=-1.4+w*1.6;}
  if(fbm(g*vec2(.7,1.4)+9.)>.62&&dz<4.)t-=.55;n=vec3(0.,1.,0.);cl=0.;}
 else if(vM==T_pedra||vM==T_pedraE||vM==T_areia){vec2 q=abs(n.y)>.6?g:vec2(vP.x+vP.z,vP.y*1.3);t=(fbm(q*2.2)-.5)*2.3+(vn(q*vec2(9.,12.))-.5)*.6;if(h21(floor(q*8.))>.975)t-=1.1;if(vM!=T_areia&&fbm(q*1.3+20.)>.63+(b-.5)*.1&&n.y>-.2){row=T_gramaE;t+=.2;}}
 else if(vM==T_grama||vM==T_gramaE||vM==T_folha){t=(vn(vP.xz*vec2(9.,7.)+vP.y*8.)-.5)*1.7;}
 else if(vM==T_cal||vM==T_rosaC||vM==T_amareloC||vM==T_verdeC||vM==T_azulC){vec2 q=vec2(vP.x+vP.z,vP.y);float f=fbm(q*1.4);t=(f-.5)*1.1;if(vP.y<.7+f*.7&&f>.42)t-=.7;if(fbm(q*1.1+5.)>.7){row=T_areia;t-=.2;}}
 else if(vM==T_telha){float l=fract(vP.z*2.6+vP.y*2.6);t=(h21(floor(vec2(vP.x*4.5,(vP.z+vP.y)*2.6)))-.5)*1.3-(l<.2?1.:0.)+(fract(vP.x*4.5)<.25?-.5:.25);}
 else if(vM==T_madeira){t=(vn(vec2(vP.x+vP.z,vP.y)*vec2(3.,11.)+vP.zx*vec2(1.,3.))-.5)*1.5;}
 else if(vM==T_espelho){vec3 vw=vec3(0.,.68,.73),rf=reflect(-vw,n);float h=h21(floor(vO.xy*17.)+floor(vO.z*9.));t=-1.5+2.6*max(0.,rf.y)+1.6*max(0.,dot(rf,uSol));float pis=dot(rf,normalize(vec3(sin(uT*.9+h*6.3)*.7,.9,cos(uT*.7+h*4.)*.6)));if(pis>.955){em=1.;t=3.2;}}
 else if(vM==T_veludo&&uCl>.5){/* manto bordado do boi */float bz=vO.z/.369,by=vO.y/.369;if(by<1.8){row=T_ouro;t=.6;}else if(by<1.98)row=T_rubro;else if(by<2.1||(bz>2.6&&bz<2.85))row=T_ouro;else{float rr=floor((by-2.1)/.8),u=(bz+mod(rr,2.)*.5)/1.;float c=floor(u);vec2 f=vec2(u-c-.5,(by-2.1)-(rr+.5)*.8);float q=length(f),an=atan(f.y,f.x);float k=floor(h21(vec2(c,rr)+3.)*4.);if(q<.12){row=T_ouro;t=1.4;}else if(q<.33*(.7+.3*abs(cos(an*2.5)))){row=k<1.?T_rubro:k<2.?T_rosa:k<3.?T_branco:T_mata;t=.8;}else if(abs(f.y-.12*sin(f.x*9.+c))<.06&&q>.33)row=T_mata;else if(h21(floor(vec2(bz,by)*5.))>.93){row=T_ouro;t=1.2;}}}
 vec4 tr=texelFetch(uR,ivec2(0,int(row)),0);if(tr.a>.5&&tr.a<.9)em=1.;
 float nl=max(0.,dot(n,uSol)),s=nl>0.?sombra(vP,n):0.;if(fo_){nl=max(0.,dot(n,uSol)*.72+.28);s=mix(.3,1.,sombra(vP+n*.32,uSol*4.));}if(uNuvem>0.&&nl>0.)s*=1.-uNuvem*smoothstep(.5,.62,fbm(vP.xz*.075+uT*vec2(.028,.012)));float lz=nl*s;float am=uAmb+max(0.,n.y)*.12+max(0.,n.z)*.05;float L=am+lz*(1.-uNoite)*1.02;vec3 cor=vec3(0.);
 for(int i=0;i<uNL;i++){vec3 d=uL[i].xyz-vP;float q=length(d),k=max(0.,1.-q/uL[i].w);k*=k*(.45+.55*max(0.,dot(n,d/max(q,.01))));L+=k*uLc[i].a;cor+=uLc[i].rgb*k*uLc[i].a;}{float mx=max(cor.r,max(cor.g,cor.b)),te=mix(1.,.8,uNoite),j=mx<te?1.:(te+(1.-exp(-(mx-te)*1.4))*.3)/mx;cor*=j;L*=j;}
 float tom=(cl>.9&&cl<1.1||row<1.||row==T_areia||row==T_pedraE)&&vM==T_sombra?t+L*2.35:t+L*3.55;if(vM!=T_sombra&&em<.5)tom=t*.72+L*3.35;if(em>.5)tom=max(t,0.)+1.4;
 int k=int(clamp(floor(tom+(b-.5)*.62),0.,4.));vec3 c=texelFetch(uR,ivec2(k,int(row)),0).rgb;
 if(em<.5){c*=mix(uCA,uCS,clamp(lz*(1.-uNoite)+.12,0.,1.));c+=cor*c*1.1+cor*.05;}else c*=mix(1.,.94,uNoite);
 if(uBr.a>0.&&em<.5){float f=uBr.a*smoothstep(1.5,-.1,vP.y)*smoothstep(.3,.72,fbm(vP.xz*vec2(.2,.32)-uT*vec2(.05,.015)));f=floor(f*5.+b*.9)/5.;c=mix(c,uBr.rgb,clamp(f,0.,.62));}c=mix(c,vec3(1.,.66,.32)*(.2+.95*dot(c,vec3(.34))),min(1.,uFl*1.5));oC=vec4(c,em>.5?1.:0.);oN=vec4(n*.5+.5,cl/4.);}`;
const VS2 = `#version 300 es
in vec2 aP;out vec2 u;void main(){u=aP*.5+.5;gl_Position=vec4(aP,0.,1.);}`;
/** Acabamento: contorno pela profundidade, quina clara, brilho e cortina */
const FP = `#version 300 es
${COMUM}
in vec2 u;out vec4 o;uniform sampler2D uC,uN;uniform highp sampler2D uZ;uniform vec2 uR;uniform float uFlash,uIr,uCinza,uVin,uRaio,uTp;uniform vec2 uPx;uniform ivec2 uOff;uniform vec3 uFc;
float z(ivec2 p){return texelFetch(uZ,clamp(p,ivec2(0),ivec2(uR)-1),0).r*60.;}
void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 c=texelFetch(uC,p,0),n=texelFetch(uN,p,0);float d=z(p);vec3 col=c.rgb;float cl=n.a*4.;
 float e=0.,q=0.;ivec2 D[4]=ivec2[4](ivec2(1,0),ivec2(-1,0),ivec2(0,1),ivec2(0,-1));for(int i=0;i<4;i++){float k=z(p+D[i])-d;e=max(e,k);float m=texelFetch(uN,clamp(p+D[i],ivec2(0),ivec2(uR)-1),0).a*4.;if(cl>2.5&&m<2.5&&k>-.02)q=1.;}
 if(c.a<.5){if(cl>2.5&&(e>.13||q>.5))col=col*.3+vec3(.03,.015,.05);else if(cl>1.5&&e>.3)col=col*.42+vec3(.03,.015,.04);
  if(cl>1.5&&cl<2.5&&e<.3){vec3 a=n.xyz*2.-1.,b=texelFetch(uN,clamp(p+ivec2(0,-1),ivec2(0),ivec2(uR)-1),0).xyz*2.-1.;if(a.y>.8&&b.y<.5&&abs(z(p+ivec2(0,-1))-d)<.2)col*=1.18;}}
 vec3 g=vec3(0.);for(int i=0;i<16;i++){float a=float(i)*2.4,r=1.5+float(i)*.95;ivec2 s=clamp(p+ivec2(vec2(cos(a),sin(a))*r),ivec2(0),ivec2(uR)-1);vec4 k=texelFetch(uC,s,0);g+=k.rgb*k.a*(1.-float(i)/18.);}col+=g*.075;
 if(uRaio>0.){vec2 q=vec2(p)+uPx;float a=q.x*.8-q.y*1.05,m=vn(vec2(a*.018,uTp*.05))*.6+vn(vec2(a*.047+4.,uTp*.09))*.4,f=smoothstep(.5,.78,m)*smoothstep(-.1,1.1,u.y+(1.-u.x)*.35)*uRaio;f=floor(f*7.+bay(p)*.95)/7.;col+=vec3(1.,.86,.58)*f*(.16+.2*dot(col,vec3(.33)));}
 col=mix(vec3(dot(col,vec3(.3,.55,.15))),col,1.09);col=mix(col,col*col*(3.-2.*col),.16);
 vec2 v=u-.5;col*=1.-dot(v,v)*uVin;float l=dot(col,vec3(.3,.55,.15));col=mix(col,vec3(l)*vec3(.8,.82,1.),uCinza);col=mix(col,uFc,uFlash);
 vec2 w=(u-.5)*vec2(uR.x/uR.y,1.);if(uIr<1.&&length(w)>uIr*1.05+(bay(p)-.5)*.05)col=vec3(.043,.024,.125);o=vec4(col,1.);}`;
const Cena3 = {
  ok: 0, cam: { x: 0, y: 0, z: 0 }, luzes: [], pe: [], cs: [1.06, 1.0, .9], ca: [.66, .7, .98], amb: .34, noite: 0, sol: V3.nor([-.52, .74, .42]), flash: 0, fc: [1, 1, 1], ir: 1, cinza: 0, vin: .55, tr: 0,
  liga(cv) {
    const g = this.g = cv.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' }); if (!g) return false; const W = this.W = LW + 2, H = this.H = LH + 2;
    const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o)); return o; }, pr = (a, b) => { const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, a)); g.attachShader(p, sh(g.FRAGMENT_SHADER, b)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(p)); const u = {}; const n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const k = g.getActiveUniform(p, i).name; u[k.replace('[0]', '')] = g.getUniformLocation(p, k); } return { p, u }; };
    this.P = pr(VS, FS); this.PS = pr(VS, `#version 300 es
precision highp float;in vec3 vP,vN,vO;flat in float vM;in float vW;uniform float uSome;void main(){if(vW>8.||uSome>.5)discard;}`); this.PP = pr(VS2, FP);
    this.PF = pr(VS2, `#version 300 es
precision highp float;precision highp sampler2D;in vec2 u;out vec4 o;uniform sampler2D uC;uniform vec2 uS,uJ;void main(){vec2 p=u*uS+uJ;o=texelFetch(uC,ivec2(floor(p)),0);}`);
    const tex = (w, h, i, f, t, d = null) => { const x = g.createTexture(); g.bindTexture(g.TEXTURE_2D, x); g.texImage2D(g.TEXTURE_2D, 0, i, w, h, 0, f, t, d); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.NEAREST], [g.TEXTURE_MAG_FILTER, g.NEAREST], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); return x; };
    this.tC = tex(W, H, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE); this.tN = tex(W, H, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE); this.tZ = tex(W, H, g.DEPTH_COMPONENT24, g.DEPTH_COMPONENT, g.UNSIGNED_INT); this.tF = tex(W, H, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE); this.tS = tex(2048, 2048, g.DEPTH_COMPONENT24, g.DEPTH_COMPONENT, g.UNSIGNED_INT);
    const fb = (c, z) => { const f = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, f); c.forEach((t, i) => g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0 + i, g.TEXTURE_2D, t, 0)); if (z) g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, z, 0); g.drawBuffers(c.length ? c.map((_, i) => g.COLOR_ATTACHMENT0 + i) : [g.NONE]); return f; }; this.f0 = fb([this.tC, this.tN], this.tZ); this.fF = fb([this.tF]); this.fS = fb([], this.tS);
    const d = new Uint8Array(8 * NT.length * 4); NT.forEach((k, j) => { const r = TINTA[k].split(' '); for (let i = 0; i < 8; i++) { const h = r[Math.min(4, i)], o = (j * 8 + i) * 4; for (let q = 0; q < 3; q++) d[o + q] = parseInt(h.slice(q * 2, q * 2 + 2), 16); d[o + 3] = BRILHA.has(k) ? 180 : 255; } }); g.pixelStorei(g.UNPACK_ALIGNMENT, 1); this.tR = tex(8, NT.length, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, d);
    this.q = g.createVertexArray(); g.bindVertexArray(this.q); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); this.dyn = this.malha(new Float32Array(0), 1); this.dy2 = this.malha(new Float32Array(0), 1); this.I = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); this.ok = 1; return true;
  },
  /** Desenho pintado no chão da praça */
  decalque(cv) { const g = this.g, x = this.tD = g.createTexture(); g.bindTexture(g.TEXTURE_2D, x); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, cv); for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); },
  malha(v, din) { const g = this.g, a = g.createVertexArray(), b = g.createBuffer(); g.bindVertexArray(a); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, v, din ? g.DYNAMIC_DRAW : g.STATIC_DRAW); [[0, 3, 0], [1, 3, 12], [2, 1, 24], [3, 1, 28], [4, 3, 32]].forEach(([l, n, o]) => { g.enableVertexAttribArray(l); g.vertexAttribPointer(l, n, g.FLOAT, false, 44, o); }); return { a, b, n: v.length / 11 }; },
  /** Inclinação (graus; 43 é a do jogo) e giro da câmera, para as cenas */
  angulo(f = 43, g = 0) { const a = f * Math.PI / 180; CI = Math.cos(a); SI = Math.sin(a); this.gc = Math.cos(g * Math.PI / 180); this.gs = Math.sin(g * Math.PI / 180); }, gc: 1, gs: 0,
  /** poupa: 0 sombra nova em todo quadro, 1 um sim um não, 2 a cada três e menos luzes */
  poupa: 0, nS: 0,
  /** Um quadro. itens: { m malha, o matriz, b ossos, cl classe, some, fl } */
  pinta(itens, soltos, t, heroi, panos) {
    const g = this.g, c = this.cam, W = this.W, H = this.H, U = PXU * (this.zoom || 1), GC = this.gc, GS = this.gs, rx = GC * c.x - GS * c.z, rz = GS * c.x + GC * c.z, px = Math.round(rx * U), sy = c.y * CI - rz * SI, py = Math.round(sy * U), cx = px / U, cy = py / U, zc = c.y * SI + rz * CI; this.fx = rx * U - px; this.fy = sy * U - py; const a = 2 * U / W, b = 2 * U / H, D = 1 / 30; const V = new Float32Array([a * GC, -b * SI * GS, -CI * D * GS, 0, 0, b * CI, -SI * D, 0, -a * GS, -b * SI * GC, -CI * D * GC, 0, -cx * a, -cy * b, zc * D, 1]);
    const L = this.sol, r = V3.nor(V3.cr([0, 1, 0], L)), up = V3.cr(L, r), S = 1 / 13.5, q = 2048 * S / 2, sn = v => Math.round(v * q) / q, C = [c.x, 0, c.z - 1], lx = sn(V3.dot(r, C)), ly = sn(V3.dot(up, C)), lz = V3.dot(L, C), E = 1 / 26, SM = new Float32Array([r[0] * S, up[0] * S, -L[0] * E, 0, r[1] * S, up[1] * S, -L[1] * E, 0, r[2] * S, up[2] * S, -L[2] * E, 0, -lx * S, -ly * S, lz * E, 1]);
    g.bindVertexArray(this.dyn.a); g.bindBuffer(g.ARRAY_BUFFER, this.dyn.b); g.bufferData(g.ARRAY_BUFFER, new Float32Array(soltos.v), g.DYNAMIC_DRAW); this.dyn.n = soltos.n; const T = [...itens, { m: this.dyn, cl: 0, semSombra: 1 }]; if (panos) { const y = this.dy2; g.bindVertexArray(y.a); g.bindBuffer(g.ARRAY_BUFFER, y.b); g.bufferData(g.ARRAY_BUFFER, new Float32Array(panos.v), g.DYNAMIC_DRAW); y.n = panos.n; T.push({ m: y, cl: 3 }); }
    const pe = new Float32Array(24); this.pe.slice(0, 6).forEach((p, i) => pe.set([p[0], p[1], p[2], 0], i * 4));
    const desenha = (P, sombra) => { const u = P.u; let sk = -1; for (const i of T) { if (sombra && (i.semSombra || i.some > .5)) continue; g.uniformMatrix4fv(u.uO, false, i.o || this.I); const k = i.b ? 1 : 0; if (k !== sk) g.uniform1f(u.uSk, sk = k); if (i.b) g.uniform4fv(u.uB, i.b); g.uniform1f(u.uSome, i.some || 0); if (!sombra) { g.uniform1f(u.uCl, i.cl || 0); g.uniform1f(u.uFl, i.fl || 0); g.uniform1f(u.uPiso, i.piso || 0); if (i.ret) { g.uniform4f(u.uRet, ...i.ret); g.uniform1f(u.uBor, i.bor || 0); } } g.bindVertexArray(i.m.a); g.drawArrays(g.TRIANGLES, 0, i.m.n); } };
    g.enable(g.DEPTH_TEST); g.disable(g.CULL_FACE); g.disable(g.BLEND); const refaz = !this.poupa || !this.SM || this.nS++ % (this.poupa + 1) === 0 || Math.abs(this.cS.x - c.x) + Math.abs(this.cS.z - c.z) > 1.5; if (refaz) { this.SM = SM; this.cS = { x: c.x, z: c.z }; g.bindFramebuffer(g.FRAMEBUFFER, this.fS); g.viewport(0, 0, 2048, 2048); g.clear(g.DEPTH_BUFFER_BIT); g.useProgram(this.PS.p); g.uniformMatrix4fv(this.PS.u.uV, false, SM); g.uniform1f(this.PS.u.uT, t); g.uniform4fv(this.PS.u.uPe, pe); desenha(this.PS, 1); }
    g.bindFramebuffer(g.FRAMEBUFFER, this.f0); g.viewport(0, 0, W, H); g.clearColor(...(this.fundo || [.07, .2, .3]), 0); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT); const P = this.P, u = P.u; g.useProgram(P.p); [[this.tR, 'uR'], [this.tD, 'uD'], [this.tS, 'uS']].forEach(([x, n], i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, x); g.uniform1i(u[n], i); });
    this.of = [((px % 64) + 64) % 64, ((py % 64) + 64) % 64]; g.uniformMatrix4fv(u.uV, false, V); g.uniformMatrix4fv(u.uSM, false, this.SM); g.uniform4fv(u.uPe, pe); g.uniform1f(u.uT, t); g.uniform3fv(u.uSol, L); g.uniform3fv(u.uCS, this.cs); g.uniform3fv(u.uCA, this.ca); g.uniform1f(u.uAmb, this.amb); g.uniform1f(u.uNoite, this.noite); g.uniform4fv(u.uBr, this.bruma || [0, 0, 0, 0]); g.uniform1f(u.uNuvem, this.nuvem || 0); g.uniform2i(u.uOff, ...this.of); g.uniform1f(u.uRoda, this.roda || 0); g.uniform1f(u.uRodaL, this.rodaL || 0);
    const l = this.luzes.slice(0, this.poupa > 1 ? 9 : 16), A = new Float32Array(64), B = new Float32Array(64); l.forEach((q, i) => { A.set([q.x, q.y, q.z, q.r], i * 4); B.set([...q.c, q.i], i * 4); }); g.uniform4fv(u.uL, A); g.uniform4fv(u.uLc, B); g.uniform1i(u.uNL, l.length); const h = heroi ? this.tela(heroi) : null; g.uniform4f(u.uHe, h ? h[0] + 1 : 0, h ? H - h[1] - 1 : 0, heroi ? heroi[1] * SI + heroi[2] * CI : 0, h ? 1 : 0); desenha(P, 0);
    g.disable(g.DEPTH_TEST); g.bindVertexArray(this.q); g.bindFramebuffer(g.FRAMEBUFFER, this.fF); const F = this.PP; g.useProgram(F.p); [[this.tC, 'uC'], [this.tN, 'uN'], [this.tZ, 'uZ']].forEach(([x, n], i) => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, x); g.uniform1i(F.u[n], i); }); g.uniform2f(F.u.uR, W, H); g.uniform1f(F.u.uFlash, this.flash); g.uniform3fv(F.u.uFc, this.fc); g.uniform1f(F.u.uIr, this.ir); g.uniform1f(F.u.uCinza, this.cinza); g.uniform1f(F.u.uVin, this.vin); g.uniform1f(F.u.uRaio, this.raio || 0); g.uniform1f(F.u.uTp, t); g.uniform2f(F.u.uPx, px % 60000, py % 60000); g.drawArrays(g.TRIANGLES, 0, 3);
    const cv = g.canvas; g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, cv.width, cv.height); g.useProgram(this.PF.p); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, this.tF); g.uniform1i(this.PF.u.uC, 0); g.uniform2f(this.PF.u.uS, LW, LH); g.uniform2f(this.PF.u.uJ, 1 + this.fx, 1 + this.fy); g.drawArrays(g.TRIANGLES, 0, 3);
  },
  /** Ponto do mundo para a tela (480 × 270) */
  tela(p) { const c = this.cam, U = PXU * (this.zoom || 1); const X = p[0] - c.x, Z = p[2] - c.z; return [(this.gc * X - this.gs * Z) * U + LW / 2, LH / 2 - ((p[1] - c.y) * CI - (this.gs * X + this.gc * Z) * SI) * U]; },
  /** Tela para o chão */
  chao(x, y, h = 0) { const c = this.cam, U = PXU * (this.zoom || 1); return [c.x + (x - LW / 2) / U, c.z + ((y - LH / 2) / U + (c.y - h) * CI) / SI]; }
};
