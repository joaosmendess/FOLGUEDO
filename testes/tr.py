from run import *
from z2 import B
import subprocess
# joga a lembrança inteira com um robô, medindo cada lição
def f(pg):
    J=pg.evaluate; J(B); N=[]
    def ft(n): fn=f'/tmp/q/t_{n}.png'; salva(J("ft()"),fn); N.append(fn)
    J("Praca.teste=1;Game.iris=2;Cena3.ir=2;window.FIM=0;Treino.abre(c=>{window.FIM=c+1},0);0")
    J("""window.joga=(id,max=4000)=>{const W=Praca,p=W.p,T=Treino;let n=0,g=0;while(T.on&&n<max&&LICAO1[T.i]&&LICAO1[T.i].id===id){n++;const H={},P={},v=T.vo,b=T.b,alvo=/golpe|combo|pesado|fatal|magia/.test(id)?b:v,ir=(q,r)=>{if(!q)return 0;const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz);if(d>r){if(dx>.15)H.right=1;if(dx<-.15)H.left=1;if(dz>.15)H.down=1;if(dz<-.15)H.up=1;return 0}return 1};const falta=v&&v.A&&v.st==='prep'?v.A.prep-v.k0+(v.A.h[0]-v.A.pv)/1.05:9;
      if(!T.feito){if(id==='anda')ir(v,1.4);if(/golpe|combo/.test(id)&&ir(b,1.1)&&n%9===0)P.fire=1;if(id==='pesado'&&ir(b,1.2)&&n%30===0)P.sword=1;if(id==='fatal'&&ir(b,1.2)&&n%12===0)P.fire=1;if(id==='rola'){if(falta<.22&&p.act!=='rola'){P.dash=1;H.right=1}}
      if(id==='guarda')H.guard=1;if(id==='apara'){if(falta<.14||v.st==='ataque')H.guard=1}if(id==='caldo'&&n%40===0)P.heal=1;if(id==='magia'&&n%40===0)P.nade=1;if(id==='roda'){if(falta<.2){P.dash=1;H.left=1}else if(ir(v,1.2)&&n%22===0)P.fire=1}}
      W.roda(1/60,{held:H,press:P,rato:0});if(n===window.FO)window.F2=ft()}return [n/60|0,T.n]}""")
    for i,id in enumerate(['anda','golpe','combo','pesado','fatal','rola','guarda','apara','caldo','magia','roda']):
        J(f"window.F2=null;window.FO={dict(anda=20,golpe=70,combo=80,pesado=60,fatal=20,rola=128,guarda=140,apara=150,caldo=60,magia=70,roda=170)[id]};0")
        r=J(f"joga('{id}')"); print(id,r,J("[LICAO1[Treino.i]&&LICAO1[Treino.i].id,Praca.p.hp]"),flush=True)
        if J("!!window.F2"): fn=f'/tmp/q/t_{id}.png'; salva(J("F2"),fn); N.append(fn)
    J("for(let i=0;i<200&&Treino.on;i++)passo({},{})"); print('fim',J("[FIM,Praca.treino,Cena3.zoom,Lugar.arena]"))
    print('longas',J("LICAO1.flatMap(l=>[l.s,l.ok,l.erro]).concat(['CEDO DEMAIS. SOLTE E ERGA QUANDO O ANEL FECHAR.','FECHOU DE NOVO. BATA PESADO ATÉ ABRIR.']).filter(s=>s&&wrap(s,30).length>2)"))
    subprocess.run(['montage',*N,'-tile','4x','-geometry','640x360+3+3','/tmp/va.png'])
session(f)
