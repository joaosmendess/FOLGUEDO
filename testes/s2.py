from run import *
import subprocess
def f(pg):
    J=pg.evaluate; w=pg.wait_for_timeout; m=pg.mouse; K=pg.keyboard; w(500)
    bb=J("(()=>{const c=Game.pp.getBoundingClientRect();return [c.x,c.y,c.width,c.height]})()"); P=lambda x,y:(bb[0]+x/384*bb[2],bb[1]+y/216*bb[3]); N=[]
    def foto(n): fn=f'/tmp/q/s_{n}.png'; pg.screenshot(path=fn); N.append(fn)
    print(J("Game.opcoes()"),J("LICAO1.flatMap(l=>[l.s,l.ok,l.erro]).filter(s=>s&&wrap(s,31).length>2)")); foto('menu')
    J("window.IR=s=>{Game.escolhe(s)};0"); 
    # menu com o mouse: acha o item pela posição
    m.click(*P(80,116)); w(1500); print('1',J("[Game.state,Cine.on&&Cine.on.n,Cine.on&&Cine.on.i]"))
    c=0
    while J("!!Cine.on") and c<80: m.click(*P(200,90)); w(160); c+=1
    print('cliques na festa',c,J("[!!Praca.treino,Treino.i]")); w(900); foto('treino')
    K.press('Escape'); w(300); print('pausa',J("[Game.state,Game.opcoes()]")); foto('pausa'); K.press('Escape'); w(300)
    # lição 1 e 2 de verdade
    K.down('w'); w(900); K.up('w'); w(3200); print('lição',J("[Treino.i,Treino.n,LICAO1[Treino.i].id]"))
    m.move(*P(192,70)); K.down('w'); w(450); K.up('w')
    for _ in range(7):
        m.down(); w(50); m.up(); w(520)
    w(1500); print('lição',J("[Treino.i,Treino.n,LICAO1[Treino.i].id]")); foto('licao')
    K.press('Escape'); w(300); J("Game.escolhe('PULAR A LEMBRANÇA')"); w(700); print('2',J("[Cine.on&&Cine.on.n,!!Praca.treino]")); foto('tremor')
    K.down('Space'); w(1300); K.up('Space'); w(700); print('3',J("[Cine.on&&Cine.on.n,Cine.on&&Cine.on.i]"))
    w(3200); foto('barco'); K.press('Escape'); w(900); print('4',J("[Cine.on,Praca.p.x.toFixed(1),Praca.p.z.toFixed(1),Praca.obj,Cena3.zoom,Praca.lic&&1]")); foto('cais'); w(1200); print('licao',J("Praca.licao&&Praca.licao.q.id"))
    K.down('w'); w(700); K.up('w'); print('z',J("Praca.p.z.toFixed(2)"),J("Store.get('praca2',null)&&1"),J("Store.get('viu',0)"))
    J("Praca.flag.add('marlene');Praca.guarda()"); K.press('Escape'); w(300); J("Game.escolhe('GUARDAR E SAIR')"); w(600); print(J("Game.opcoes()")); foto('capa')
    J("Game.escolhe('NOVA JORNADA')"); print(J("Game.opcoes()")); J("Game.escolhe('SIM, COMEÇAR DE NOVO')"); print(J("Game.opcoes()")); w(200); foto('porOnde'); J("Game.escolhe('DIRETO PARA A VILA')"); w(300); print('5',J("Cine.on&&Cine.on.n")); K.press('Escape'); w(500); print(J("[Game.state,Praca.p.z.toFixed(1),JSON.stringify(Praca.S.lic)]"))
    K.press('Escape'); w(200); J("Game.escolhe('GUARDAR E SAIR')"); w(300); J("Game.escolhe('TREINAR COM VÔ')"); w(900); K.press('Escape'); w(200); print(J("Game.opcoes()")); J("Game.escolhe('TERMINAR O TREINO')"); w(500); print('6',J("[Game.state,Praca.treino,Racha.k,Store.get('praca2',null)&&1]")); foto('volta')
    subprocess.run(['montage',*N,'-tile','4x','-geometry','640x360+3+3','/tmp/v1.png'])
session(f)
