# corrida com cada arma: distância da lâmina ao corpo e fotos de perto. corre.py saida [url]
from run import *
from z2 import B
import sys
from PIL import Image
def f(pg):
    J=pg.evaluate; J(B); J("""Praca.teste=1;Praca.nova({...novoSave(),lic:Object.fromEntries(LICOES.map(q=>[q.id,1])),flags:['marlene','espadas','boi','pandeiro','estandarte','mestre'],vistos:['praca']});Praca.ocos=[];
window.segd=(a,b,c,d)=>{let m=1e9;for(let i=0;i<=14;i++){const p=V3.mix(a,b,i/14);const u=V3.sub(d,c),t=clamp(V3.dot(V3.sub(p,c),u)/(V3.dot(u,u)||1),0,1);m=Math.min(m,V3.len(V3.sub(p,V3.add(c,V3.mul(u,t)))))}return m};
window.folga=(b,f)=>{const m=(j,p)=>b.ponto(j,p),w=j=>b.M[j],loc=(j,p)=>{const B=j*12,r=b.b;return [0,1,2].map(l=>r[B+l*4]*p[0]+r[B+l*4+1]*p[1]+r[B+l*4+2]*p[2]+r[B+l*4+3])};const R={};for(const [H,ma,po] of [[MAR,f.mao,f.ponta],...(f.pontaE?[[MAL,f.maoE,f.pontaE]]:[])]){const A=loc(H,V3.mix(ma,po,.2)),P=loc(H,po);const L={tronco:[PEL,PES,.13],cabeca:[PES,CAB,.13],cabecaT:[CAB,CAB,.16],coxaD:[CXR,CNR,.075],canelaD:[CNR,PER_,.055],coxaE:[CXL,CNL,.075],canelaE:[CNL,PEL_,.055]};for(const k in L){const [i,j,r]=L[k];const v=segd(A,P,w(i),V3.add(w(j),k==='cabecaT'?[0,.1,0]:[0,0,0]))-r;R[k]=Math.min(R[k]??9,v)}const Y=Math.min(b.ponto(H,po)[1]);R.chao=Math.min(R.chao??9,Y)}return R};0""")
    I=[]; N=0
    for ak in ('facao','espadas','boi','pandeiro','estandarte','mestre'):
        for modo,H in (('trote',{'right':1}),('dispara',{'right':1,'dash':1}),('desce',{'down':1,'dash':1})):
            r=J("""([ak,H])=>{const W=Praca,p=W.p;W.ocos=[];p.act=null;p.empunha(ak,1);p.fol=p.mf=9999;Papel.hud=()=>{};W.passoCam=function(){this.cam={x:p.x,z:p.z-.25,y:0};Cena3.zoom=1.75};Lugar.poe(p,H.down?-1:-8,H.down?-6:3);W.soltos=[];for(let i=0;i<34;i++)passo(H,{});const M={};window.QF=[];for(let i=0;i<32;i++){passo(H,{});const r=folga(p.b,p.f);for(const k in r)M[k]=Math.min(M[k]??9,r[k]);if(i%4===0){Game.pinta();QF.push(Game.cv.toDataURL())}}return Object.fromEntries(Object.entries(M).map(([k,v])=>[k,+v.toFixed(2)]))}""",[ak,H]); print(ak,modo,'FURA' if min(v for k,v in r.items() if k!='chao')<0 else 'ok   ',r)
            for i in range(8): salva(J(f"QF[{i}]"),'/tmp/q/f.png'); im=Image.open('/tmp/q/f.png').convert('RGB'); s=im.width/960; I.append(im.crop((int(360*s),int(150*s),int(600*s),int(390*s))).resize((200,200),0))
    o=Image.new('RGB',(1600,200*18)); [o.paste(m,(i%8*200,i//8*200)) for i,m in enumerate(I)]; o.save(sys.argv[1])
if __name__=='__main__': session(f,**({'url':sys.argv[2]} if len(sys.argv)>2 else {}))
