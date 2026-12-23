from run import *
from g2 import BOT
import sys,time
B=BOT[:BOT.index("Game.state='jogo'")]+r"""Game.state='jogo';Game.iris=2;Cena3.ir=2;Praca.teste=1;Praca.nova(null);
"""+BOT[BOT.index("window.bot="):].rstrip()[:-1]+r"""
const G=.35;window.livre=(x,z)=>{for(const s of Lugar.sol){if(s.off)continue;const r=.42;if(s.length===3){if(Math.hypot(x-s[0],z-s[1])<s[2]+r)return 0}else if(x>s[0]-r&&x<s[2]+r&&z>s[1]-r&&z<s[3]+r)return 0}return Lugar.cabe(x,z,.36,Lugar.alt(x,z)??99)};
window.rota=(tx,tz,perto=.9)=>{const p=Praca.p,k=(i,j)=>i*100003+j,si=Math.round(p.x/G),sj=Math.round(p.z/G),Q=[[si,sj]],V=new Map([[k(si,sj),null]]);let h=0,m=1e9,mb;while(h<Q.length){const [i,j]=Q[h++],d=Math.hypot(i*G-tx,j*G-tz);if(d<m){m=d;mb=[i,j]}if(d<perto){let c=[i,j],R=[];while(c){R.push([c[0]*G,c[1]*G]);c=V.get(k(...c))}return R.reverse()}for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const n=k(i+a,j+b);if(!V.has(n)&&livre((i+a)*G,(j+b)*G)){V.set(n,[i,j]);Q.push([i+a,j+b])}}}return {m,mb:mb.map(v=>v*G),n:h}};
window.passo=(H,P)=>{if(Cine.on&&window.PULA!==0){window.CENA=(window.CENA||'')+Cine.on.n+' ';Cine.pula()}return Praca.roda(1/60,{held:H,press:P,rato:0})};
window.vai=(tx,tz,perto=.9,max=9000,o={})=>{const W=Praca,p=W.p;let R=null,i=0,n=0,seg=0,ul=1e9;for(;n<max;n++){const H={},P={};if(W.dlg||W.menu||W.passa){if(W.menu){if(W.palco)W.fechaPalco();W.levanta();}P.ok=n%8===0;passo(H,P);continue}if(p.act==='morto')return ['MORREU',p.x|0,p.z|0,n];if(Math.hypot(p.x-tx,p.z-tz)<perto+.15)return ['ok',n];const e=W.perto(p,o.foge?0:5.5);if(e&&!e.morto){const dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz),am=W.ocos.find(q=>!q.morto&&q.st==='prep'&&q.k0>q.A.prep*.62&&Math.hypot(q.x-p.x,q.z-p.z)<q.A.r+1.4);if(am&&Math.random()<.8){P.dash=1;H[Math.random()<.5?'left':'right']=1}else if(d>1.5+e.r*.4){if(dx>.3)H.right=1;if(dx<-.3)H.left=1;if(dz>.3)H.down=1;if(dz<-.3)H.up=1}else if(n%7===0&&p.fol>14)P[e.T.escudo&&e.st!=='quebrado'?'sword':'fire']=1;if(p.hp<=2&&p.caldo&&d>2)P.heal=1;R=null;if(p.hp<3&&!p.caldo&&o.trapaca)p.hp=p.mx;passo(H,P);if(++seg>1500){e.x=p.x+1.5;e.z=p.z;seg=0}continue}seg=0;if(!R||n%90===0){R=rota(tx,tz,perto);i=1;if(!Array.isArray(R))return ['SEM CAMINHO',R]}while(i<R.length-1&&Math.hypot(R[i][0]-p.x,R[i][1]-p.z)<.3)i++;const q=R[Math.min(i,R.length-1)],dx=q[0]-p.x,dz=q[1]-p.z;if(dx>.09)H.right=1;if(dx<-.09)H.left=1;if(dz>.09)H.down=1;if(dz<-.09)H.up=1;passo(H,P)}return ['TEMPO',p.x.toFixed(1),p.z.toFixed(1)]};
window.usa=()=>{const W=Praca;for(let i=0;i<40&&W.p.act;i++)passo({},{});const u=W.usa();if(!u)return 'NADA';passo({},{use:1});return u[2]};window.fala=()=>{let n=0;const W=Praca;while((W.dlg||W.passa)&&n<4000)passo({},{ok:n++%8===0});for(let i=0;i<30;i++)passo({},{});return n};
window.luta=(max)=>{const W=Praca,h0=W.S.mort;let n=0;while(W.chefe&&!W.chefe.dito&&n<max&&W.p.act!=='morto'){bot(30,{sk:.85});n+=30}return [n,W.p.act,W.p.hp,W.p.caldo,W.chefe&&W.chefe.e.hp]};}"""
def f(pg):
    J=pg.evaluate; J(B); k=[0]
    def ft(n): salva(J("ft()"),f'/tmp/j_{n}.png')
    def ir(n,x,z,p=.9,use=True,foge=0):
        r=J(f"vai({x},{z},{p},14000,{{trapaca:1,foge:{foge}}})"); u=J("usa()") if use else ''; print(n,r,u,J("[Praca.p.hp,Praca.p.caldo,Praca.S.al,Praca.zona]"),flush=True)
        return r[0]=='ok'
    J("fala()"); J("bot(200)")
    ir('marlene',1.9,-8.7,1.5); ft('fala'); J("fala()")
    ir('l1',-21.4,3.0,1.2); J("for(let i=0;i<70;i++)passo({},{})"); ft('lembra'); J("fala()")
    ir('l2',-31.4,-10.9); J("fala()"); ir('c1',-18.4,-13); ir('rede escola',-45.4,4.9,1.2); J("passo({},{})"); ft('rede'); J("Praca.S.al+=300,0"); J("for(let i=0;i<60;i++)passo({},{})"); J("passo({},{right:1})"); J("passo({},{ok:1})"); J("for(let i=0;i<9;i++)passo({},{})"); J("passo({},{right:1})"); J("passo({},{right:1})"); J("passo({},{ok:1})"); print('lv',J("[Praca.S.lv,Praca.S.al]")); J("passo({},{pause:1})"); J("passo({},{pause:1})"); J("for(let i=0;i<60;i++)passo({},{})"); print(J("[Praca.menu,Praca.p.act,Praca.p.ak]"))
    ir('tonho',-61.4,-13.2,1.4); J("fala()"); ir('e1',-61.6,-12.9); ir('l3',-53.6,-13.3); J("fala()");
    ir('veu1',-68,.4,.4,False); ft('veu'); print(J("usa()"))
    J("for(let i=0;i<60;i++)passo({},{})"); ft('chefe1a'); J("fala()"); print('capitao',J("luta(900)")); ft('chefe1b'); print(J("Praca.p.act")); 
    for t in range(6):
        r=J("luta(9000)"); print('  luta',r)
        if r[1]!='morto': break
        J("bot(260)"); print('  volta',J("[Praca.p.act,Praca.p.x|0,Praca.S.rede,Praca.S.sombra&&Praca.S.sombra.al,Praca.chefe]")); ir('  veu',-70 if 0 else -68,.4,.4); J("fala()")
    J("bot(240)"); J("fala()"); J("bot(30)"); ft('dom')
    ir('l4',-66.8,10.6); J("fala()"); ir('e2',-29.6,12)
    ir('grade',-15.6,10.6,.8); ir('praca',0,3,.9,False); J("Praca.mapa=1,0"); ft('mapa'); J("Praca.mapa=0,0")
    ir('biu',7,10.9,1.5); ft('biu'); J("fala()"); ir('rede',11.5,7.6,1.2); J("Praca.levanta();for(let i=0;i<50;i++)passo({},{})")
    print(J("[Praca.S.flags,[...Praca.flag].join(' '),Praca.chefe,Praca.S.al]"))
if __name__=="__main__": session(f)
