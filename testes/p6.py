from run import *
from z2 import B
def f(pg):
    J=pg.evaluate; J(B); est=lambda:J("[Praca.p.hp+'/'+Praca.p.mx,Praca.S.al,Praca.zona,Praca.obj,Cine.on&&Cine.on.n]")
    J("Praca.teste=1;window.toca=(max=9000)=>{let n=0,s=[];while(Cine.on&&n<max){const f=Cine.fala;if(f&&s[s.length-1]!==f.s)s.push(f.s);Praca.roda(1/60,{held:{},press:{}});n++}return [n/60|0,s.length]}")
    for sem in (0,1):
        fl="['marlene','tonho','l2','l3']" if not sem else "['marlene']"
        J(f"Praca.nova({{...novoSave(),flags:{fl},vistos:['praca','rua','escola']}});Lugar.poe(Praca.p,-68,.4);for(let i=0;i<20;i++)passo({{}},{{}});window.PULA=0;0"); print('usa',J("usa()")); J("for(let i=0;i<40;i++)passo({},{})"); print('cena',est(),J("toca()"),est())
        r=J("(()=>{let n=0;const W=Praca;while(W.chefe&&!W.joelho&&!Cine.on&&n<20000){if(W.p.hp<3)W.p.hp=W.p.mx;bot(10,{sk:.85});n+=10}return [n/60|0,W.p.act,!!W.joelho,Cine.on&&Cine.on.n]})()"); print('luta',r)
        if not sem: J("(()=>{const W=Praca,e=W.joelho;Lugar.poe(W.p,e.x-1.4,e.z+.9);W.p.act=null;for(let i=0;i<50;i++)passo({},{})})()"); print(J("usa()"))
        J("for(let i=0;i<5;i++)passo({},{})"); print('fim',est(),J("toca()"),est()); J("for(let i=0;i<900&&!Praca.fecho;i++)passo({},{ok:i%8==0})"); print('fecho',J("[!!Praca.fecho,Praca.S.chamou,Praca.flag.has('b_capitao'),Praca.flag.has('boi'),Praca.p.ak,!!Praca.bola,!!Praca.torcida,Lugar.arena,Praca.S.flags.includes('b_capitao')]")); J("for(let i=0;i<120;i++)passo({},{});passo({},{ok:1});for(let i=0;i<200;i++)passo({},{})"); print(est(),J("[Cena3.roda.toFixed(2),Cena3.zoom]"))
    # segunda vez no mesmo chefe: sem cena
    J("Praca.nova({...novoSave(),flags:['marlene','v_capitao'],vistos:['praca']});Lugar.poe(Praca.p,-68,.4);for(let i=0;i<20;i++)passo({},{});usa();for(let i=0;i<60;i++)passo({},{})"); print('revanche',est(),J("[!!Praca.chefe,Praca.ocos.some(e=>e.k==='capitao')]"))
    # lâmpada
    J("Praca.nova({...novoSave(),flags:['marlene','b_capitao','boi','p_lampada','chave'],vistos:['praca']});Lugar.poe(Praca.p,DX+42,0);for(let i=0;i<30;i++)passo({},{})"); print(J("usa()")); J("for(let i=0;i<40;i++)passo({},{})"); print('lampada',est(),J("toca()"),J("[!!Praca.chefe,Praca.ocos.filter(e=>e.k==='lampada').length,Praca.apagao]")); print(J("(()=>{let n=0;const W=Praca;while(W.chefe&&!W.dlg&&n<20000){if(W.p.hp<3)W.p.hp=W.p.mx;bot(10,{sk:.85});n+=10}return [n/60|0,W.p.act]})()"),J("fala()"),est(),J("Praca.flag.has('b_lampada')"))
session(f)
