from run import *
from z2 import B
from PIL import Image
def f(pg):
    J=pg.evaluate; J(B); I=[]
    print(J("LICOES.map(q=>[Font.width(q.s)+Comando.sinais(q.k).length*15+24,q.id]).sort((a,b)=>b[0]-a[0]).slice(0,5).join(' | ')"))
    def ft(): salva(J("ft()"),'/tmp/q/f.png'); I.append(Image.open('/tmp/q/f.png').convert('RGB'))
    J("Praca.teste=1;Input.modo='rato';Praca.nova({...novoSave(),lic:Object.fromEntries(LICOES.map(q=>[q.id,1])),flags:['marlene'],vistos:['praca','rua'],t:9});Lugar.poe(Praca.p,-15,1);for(let i=0;i<60;i++)passo({},{});Praca.licao={q:LICOES.find(q=>q.id==='mapa'),t:1,fim:0};0"); ft()
    J("Praca.licao=null;Praca.ocos=[];for(const [a,b] of [[-17,2.4],[-12,-1]]){const e=new Oco3('brincante',a,b);e.vai('cerca');e.acordado=1;Praca.ocos.push(e)}Praca.p.x=-14.5;for(let i=0;i<20;i++)passo({},{});0"); ft()
    J("Praca.S.marca=[-28,-12];passo({},{map:1});for(let i=0;i<400;i++)passo({},{});0"); ft()
    J("passo({},{map:1});Lugar.poe(Praca.p,DX+3,1);for(let i=0;i<200;i++)passo({},{});passo({},{map:1});for(let i=0;i<30;i++)passo({},{});0"); ft()
    o=Image.new('RGB',(1920,1080)); [o.paste(m,(i%2*960,i//2*540)) for i,m in enumerate(I)]; o.save('/tmp/v.png')
session(f)
