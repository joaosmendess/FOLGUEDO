# robôs com reflexo de gente: novato, médio e bom. duro.py [url] [lutas]
from run import *
from z2 import B
import sys,json
N=int(sys.argv[2]) if len(sys.argv)>2 else 12
def f(pg):
    J=pg.evaluate; J(B)
    J(r"""window.gente=(max,q)=>{const W=Praca;let n=0,plan=[],dec=0,guloso=0,ang=0;const visto=new Map();
      for(;n<max;n++){const p=W.p,H={},P={};if(p.act==='morto')return n;if(W.chefe&&W.chefe.fim)return n;const L=W.ocos.filter(e=>!e.morto&&e.some<.6);if(!L.length)return n;let e=L[0],bd=1e9;for(const k of L){const d=Math.hypot(k.x-p.x,k.z-p.z);if(d<bd){bd=d;e=k}}if(W.chefe&&W.chefe.e&&!W.chefe.e.morto&&bd>2.2){e=W.chefe.e;bd=Math.hypot(e.x-p.x,e.z-p.z)}
      const dx=e.x-p.x,dz=e.z-p.z,d=bd;
      // vê o aviso do golpe e rola com o atraso de um reflexo humano; às vezes erra o tempo ou nem vê
      for(const k of L){const perigo=k.st==='prep'||k.st==='ataque';if(!perigo){visto.delete(k);continue}const id=k.nA+k.av+(k.ext||0)+(k.fila||[]).length;if(k.av&&visto.get(k)!==id){visto.set(k,id);if(Math.hypot(k.x-p.x,k.z-p.z)<(k.A.r||0)+2.2&&Math.random()<q.ve)plan.push(n+Math.max(4,Math.round((q.r+(Math.random()+Math.random()-1)*q.s)*60)))}}
      for(const o of W.ondas){const D=Math.hypot(o.x-p.x,o.z-p.z)-o.r;if(D>0&&D<1.15&&!o.vis9){o.vis9=1;if(Math.random()<q.ve)plan.push(n+Math.round(Math.random()*q.s*50))}}
      for(const o of W.proj)if(!o.volta&&Math.hypot(o.x-p.x,o.z-p.z)<1.5&&!o.vis9){o.vis9=1;if(Math.random()<q.ve)plan.push(n+3)}
      plan.sort((a,b)=>a-b);if(plan.length&&n>=plan[0]){plan.shift();const s=Math.random()<.5?1:-1,a=Math.atan2(dx,dz)+s*(1.2+Math.random()*.5);const vx=Math.sin(a),vz=Math.cos(a);if(Math.abs(vx)>.38)H[vx>0?'right':'left']=1;if(Math.abs(vz)>.38)H[vz>0?'down':'up']=1;P.dash=1;dec=n+14;W.roda(1/60,{held:H,press:P,rato:0});continue}
      const cura=p.hp<=q.cura&&p.caldo>0,livre=d>3.6||e.st==='pausa'||e.st==='quebrado';
      const andar=(s)=>{if(dx*s>.25)H.right=1;if(dx*s<-.25)H.left=1;if(dz*s>.25)H.down=1;if(dz*s<-.25)H.up=1};
      if(cura&&livre&&Math.random()<.2)P.heal=1;else if(cura&&d<4.5)andar(-1);
      else if(d>1.45+e.r*.5)andar(1);else if(n>dec){const abre=e.st==='pausa'||e.st==='leva'||e.st==='quebrado'||Math.random()<q.gula;if(abre&&p.fol>q.fol&&!plan.length){P[e.T.escudo&&e.st!=='quebrado'?'sword':'fire']=1;dec=n+9}else dec=n+4}
      W.roda(1/60,{held:H,press:P,rato:0})}return n};0""")
    Q={'novato':dict(ve=.45,r=.27,s=.16,cura=2,gula=.5,fol=8),'medio':dict(ve=.72,r=.22,s=.1,cura=2.6,gula=.22,fol=22),'bom':dict(ve=.93,r=.19,s=.05,cura=3.1,gula=.08,fol=34)}
    G=[('rua: 1 brincante',"[['brincante',-24,.4]]",[0,0,0,0],3),('rua: 3 do cortejo',"[['lanceiro',-24,.4],['brincante',-26,1],['brincante',-26,-1]]",[0,0,0,0],3),('guarda + fiscal',"[['guarda',-24,.4],['fiscal',-28,1]]",[1,0,0,0],3),('porteiro',"[['porteiro',-24,.4]]",[1,0,0,0],3)]
    for nome,L,lv,c in G:
        o=[]
        for k,q in Q.items():
            r=J("""([L,lv,c,q,N])=>{const W=Praca;let v=0,hp=0,t=0;window.TO=0;for(let i=0;i<N;i++){W.teste=1;W.nova({...novoSave(),lv,lic:Object.fromEntries(LICOES.map(q=>[q.id,1])),flags:['marlene'],vistos:['praca','rua']});W.ocos=[];Lugar.poe(W.p,-20,.4);W.p.caldo=c;passo({},{});W.ocos=eval(L).map(([k,x,z])=>{const e=new Oco3(k,x,z);e.vai('cerca');e.some=0;e.casa=[x,z];return e});const n=gente(9000,q);if(W.p.act!=='morto'&&W.ocos.some(e=>!e.morto))window.TO=(window.TO||0)+1;if(W.p.act!=='morto'&&!W.ocos.some(e=>!e.morto)){v++;hp+=W.p.hp/W.p.mx;t+=n/60}}return [Math.round(v/N*100)+'%',v?Math.round(hp/v*100)+'% vida':'-',v?(t/v|0)+'s':'',window.TO?'tempo:'+TO:'']}""",[L,lv,c,q,N]); o.append(k+' '+' '.join(r))
        print(f"{nome:20s}",' | '.join(o),flush=True)
    for ch,lv,cu in (('capitao',[2,1,2,0],1),('lampada',[4,3,4,2],2)):
        o=[]
        for k,q in Q.items():
            r=J("""([ch,lv,cu,q,N])=>{const W=Praca;let v=0,hp=0,t=0,fal=0;for(let i=0;i<N;i++){W.teste=1;W.nova({...novoSave(),lv,caco:lv[2]>2?2:1,cuia:cu,flags:['marlene','tonho','boi','v_'+ch],lic:Object.fromEntries(LICOES.map(q=>[q.id,1]))});const l0=W.leva;W.leva=(x,z,f)=>{Lugar.poe(W.p,x,z);f()};W.entraVeu(ch);W.leva=l0;const n=gente(18000,q);const e=W.chefe&&W.chefe.e;if(W.p.act!=='morto'&&W.chefe&&W.chefe.fim){v++;hp+=W.p.hp/W.p.mx;t+=n/60}else fal+=e?e.hp/e.mx:0}return [Math.round(v/N*100)+'%',v?Math.round(hp/v*100)+'% vida':'-',v?(t/v|0)+'s':'',N-v?'cai com o chefe em '+Math.round(fal/(N-v)*100)+'%':'']}""",[ch,lv,cu,q,N]); o.append(k+' '+' '.join(r))
        print(f"{ch:20s}",' | '.join(o),flush=True)
session(f,**({'url':sys.argv[1]} if len(sys.argv)>1 and sys.argv[1]!='-' else {}))
