from run import *
BOT="""()=>{Game.loop=()=>{};window.ft=()=>{Game.pinta();const c=document.createElement('canvas');c.width=960;c.height=540;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(Game.cv,0,0);g.drawImage(Game.pp,0,0,960,540);return c.toDataURL()};
Game.state='jogo';Game.iris=2;Cena3.ir=2;Praca.nova(0);const F=['marlene','sino','correram'];F.forEach(f=>Praca.flag.add(f));
/* robo: aproxima, bate em sequencia, rola quando ve o golpe vindo */
window.bot=(n,o={})=>{const W=Praca;let sh=[];for(let i=0;i<n;i++){const p=W.p,H={},P={};if(W.dlg||W.cartaz){P.ok=1;if(W.cartaz&&W.et>2)W.cartaz=0;W.roda(1/60,{held:H,press:i%8?{}:P});continue}const e=W.perto(p,20);if(e&&p.act!=='morto'){const dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz);const am=W.ocos.find(q=>!q.morto&&q.st==='prep'&&q.k0>q.A.prep*(o.par?.72:.62)&&Math.hypot(q.x-p.x,q.z-p.z)<q.A.r+1.4);if(am&&Math.random()<(o.sk??.7)){if(o.par){H.guard=1;}else{P.dash=1;H[Math.random()<.5?'left':'right']=1}}else{if(o.par)H.guard=0;if(d>1.5+e.r*.4){if(dx>.3)H.right=1;if(dx<-.3)H.left=1;if(dz>.3)H.down=1;if(dz<-.3)H.up=1}else if(i%7===0&&p.fol>14)P[e.T.escudo&&e.st!=='quebrado'?'sword':'fire']=1;if(p.brilho>=50&&d<4&&i%30===0)P.nade=1;if(p.hp<=2&&p.caldo&&d>2)P.heal=1}}W.roda(1/60,{held:H,press:P,rato:0})}};}"""
def f(pg):
    J=pg.evaluate; J(BOT); k=[0]
    def ft(): salva(J("ft()"),f'/tmp/s{k[0]:02d}.png'); k[0]+=1
    J("(Praca.p.x=0,Praca.p.z=3,Praca.est='chama',Praca.et=0,Praca.onda=0)"); J("bot(150)"); ft()
    J("(()=>{const W=Praca,p=W.p;W.ocos.length=1;const e=W.ocos[0];e.x=p.x+1.4;e.z=p.z;e.some=0;e.vai('cerca');e.esp=9;p.g=1.57;window.E0=e;e.hp=e.mx=400})()")
    J("Praca.roda(1/60,{held:{},press:{fire:1}})")
    for n in (9,7,8): J(f"(()=>{{for(let i=0;i<{n};i++)Praca.roda(1/60,{{held:{{}},press:{{fire:i==4?1:0}}}})}})()"); ft()
    for q in range(4): J("(()=>{for(let i=0;i<9;i++)Praca.roda(1/60,{held:{},press:{fire:i==4?1:0}})})()"); ft()
    J("(E0.hp=10)"); J("bot(1)"); 
    for tent in range(3):
        J("Praca.nova(0);Praca.flag.add('marlene');Praca.flag.add('sino');Praca.flag.add('correram');Praca.p.x=0;Praca.p.z=3;Praca.est='chama';Praca.et=0;window.M=0;0")
        log=[]
        for s in range(120):
            J(f"bot(60,{{par:{tent%2},sk:.8}})"); r=J("[Praca.onda,Praca.est,Praca.p.hp,Praca.p.act||'-',Praca.ocos.length]"); 
            if not log or log[-1][1][:2]!=r[:2]: log.append((s,r))
            if tent==0 and s in (6,14,24,34,46,60): ft()
            if r[3]=='morto': log.append((s,'MORREU',J("Praca.onda"))); J("Praca.volta();Praca.p.x=0;Praca.p.z=3;Praca.est='chama';Praca.et=0;0")
            if r[1]=='livre' and r[0]>=5: break
        print(tent,log)
        if tent==0: ft()
if __name__=="__main__": session(f)
