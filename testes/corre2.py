# corrida com cada arma: distância da lâmina ao corpo e fotos de perto. corre.py saida [url]
from run import *
from z2 import B
import sys
from PIL import Image
def f(pg):
    J=pg.evaluate; J(B); J("""Praca.teste=1;Praca.nova({...novoSave(),lic:Object.fromEntries(LICOES.map(q=>[q.id,1])),flags:['marlene','espadas','boi','pandeiro','estandarte','mestre'],vistos:['praca']});Praca.ocos=[];
window.segd=(a,b,c,d)=>{let m=1e9;for(let i=0;i<=14;i++){const p=V3.mix(a,b,i/14);const u=V3.sub(d,c),t=clamp(V3.dot(V3.sub(p,c),u)/(V3.dot(u,u)||1),0,1);m=Math.min(m,V3.len(V3.sub(p,V3.add(c,V3.mul(u,t)))))}return m};
window.folga=(b,f)=>{const m=(j,p)=>b.ponto(j,p),w=j=>b.M[j],loc=(j,p)=>{const B=j*12,r=b.b;return [0,1,2].map(l=>r[B+l*4]*p[0]+r[B+l*4+1]*p[1]+r[B+l*4+2]*p[2]+r[B+l*4+3])};const R={};for(const [H,ma,po] of [[MAR,f.mao,f.ponta],...(f.pontaE?[[MAL,f.maoE,f.pontaE]]:[])]){const A=loc(H,V3.mix(ma,po,.2)),P=loc(H,po);const L={tronco:[PEL,PES,.13],cabeca:[PES,CAB,.13],cabecaT:[CAB,CAB,.16],coxaD:[CXR,CNR,.075],canelaD:[CNR,PER_,.055],coxaE:[CXL,CNL,.075],canelaE:[CNL,PEL_,.055]};for(const k in L){const [i,j,r]=L[k];const v=segd(A,P,w(i),V3.add(w(j),k==='cabecaT'?[0,.1,0]:[0,0,0]))-r;R[k]=Math.min(R[k]??9,v)}const Y=Math.min(b.ponto(H,po)[1]);R.chao=Math.min(R.chao??9,Y)}return R};0""")

    J("window.medeP=(n,H,eixo,q)=>{const p=q||Praca.p,M={};for(let i=0;i<n;i++){Praca.roda(1/60,{held:H,press:{},rato:0,eixo});if(!p.f.ponta||/golpe|arte|leva|rola/.test(p.act||'')||/prep|ataque|recua|leva|morre/.test(p.st||''))continue;const r=folga(p.b,p.f);for(const k in r)if(r[k]<(M[k]??9))M[k]=r[k]}return Object.fromEntries(Object.entries(M).filter(([k,v])=>k!=='chao'&&v<.03||k==='chao'&&v<.02).map(([k,v])=>[k,+v.toFixed(2)]))};0")
    for ak in ('facao','espadas','boi','pandeiro','estandarte','mestre'):
        print(ak,J("""(ak)=>{const W=Praca,p=W.p;W.ocos=[];p.act=null;p.empunha(ak,1);p.fol=p.mf=9999;Lugar.poe(p,-6,3);medeP(40,{});const R={};R.parado=medeP(150,{});R.anda=medeP(90,{right:1},{x:1,y:0,l:.3});R.partida=medeP(20,{right:1});R.volta=medeP(40,{left:1,dash:1});R.sobe=medeP(40,{up:1,dash:1});R.freada=medeP(40,{});W.roda(1/60,{held:{right:1},press:{fire:1},rato:0});R.golpe=medeP(90,{right:1});W.roda(1/60,{held:{left:1},press:{dash:1},rato:0});R.rola=medeP(80,{left:1,dash:1});return R}""",ak))
    print(J("""(()=>{const W=Praca,p=W.p,R={};for(const k of Object.keys(TIPO)){try{const e=new Oco3(k,-13,3,[k,-13,3,1.5,'parado']);if(!e.f.ponta){R[k]='-';continue}W.ocos=[e];e.acordado=1;e.vai('cerca');p.hp=99;p.inv=9;let M={};for(let r=0;r<6;r++){Lugar.poe(p,r%2?-1:-13,3);const m=medeP(60,{},null,e);for(const q in m)M[q]=Math.min(M[q]??9,m[q])}R[k]=[e.st,Math.hypot(e.vx,e.vz).toFixed(1),M]}catch(x){R[k]=x.message}}return R})()"""))
session(f)
