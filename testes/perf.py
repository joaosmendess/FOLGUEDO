from run import *
def f(pg):
    J=pg.evaluate
    J("window.medX=()=>{const g=Cena3.g,da=g.drawArrays.bind(g);let n=0;g.drawArrays=()=>{n++};let a=performance.now();for(let i=0;i<120;i++)Praca.roda(1/60,{held:{},press:{},rato:0});let b=performance.now();for(let i=0;i<60;i++)Praca.pinta();let c=performance.now();g.drawArrays=da;return ['passo ms',((b-a)/120).toFixed(2),'desenho ms',((c-b)/60).toFixed(2),'pecas',n/60]}")
    J("Praca.teste=1;Praca.nova(null);for(let i=0;i<60;i++)Praca.roda(1/60,{held:{},press:{}})"); print('praça',J("medX()")); J("Cine.toca('festa',()=>{});Cine.prox();Cine.prox()"); print('festa',J("medX()")); J("Cine.on=null;Treino.abre(()=>{});0"); print('treino',J("medX()")); J("Praca.nova(null);Lugar.poe(Praca.p,-30,.6);for(let i=0;i<60;i++)Praca.roda(1/60,{held:{},press:{}})"); print('rua',J("medX()"))
session(f)
