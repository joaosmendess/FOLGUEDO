# mouse, teclado, controle, save antigo e custo
from run import *
import subprocess
def f(pg):
    J=pg.evaluate; w=pg.wait_for_timeout; m=pg.mouse; K=pg.keyboard; w(400); N=[]
    bb=J("(()=>{const c=Game.pp.getBoundingClientRect();return [c.x,c.y,c.width,c.height]})()"); P=lambda x,y:(bb[0]+x/384*bb[2],bb[1]+y/216*bb[3])
    def foto(n): fn=f'/tmp/q/mp_{n}.png'; pg.screenshot(path=fn); N.append(fn)
    J("Store.set('praca2',{...novoSave(),flags:['marlene','tonho','r_escola'],rede:'escola',vistos:['praca','rua','escola','quintal'],t:500,sombra:{x:-30,z:0,al:88}});Game.escolhe('CONTINUAR')"); w(2500); print('save antigo: células',J("Praca.S.nv.map(a=>a.length)"),J("Mapa.quanto(0)")); foto('mini')
    K.press('Tab'); w(700); m.move(*P(200,90)); w(200); print('aberto',J("[Praca.mapa,Mapa.z,Input.modo]")); a=J("[Mapa.x,Mapa.y]"); m.down(); m.move(*P(120,90),steps=6); w(200); m.up(); w(400); print('arrasta',a,J("[Mapa.x,Mapa.y]"),'marca',J("Praca.S.marca||0"))
    m.wheel(0,-120); w(500); print('roda perto',J("Mapa.z")); m.wheel(0,120); w(200); m.wheel(0,120); w(200); m.wheel(0,120); w(500); print('roda longe',J("Mapa.z")); m.wheel(0,-120); w(500)
    q=J("Mapa.aTela(-30,0)"); m.move(*P(*q)); w(300); foto('dica'); m.move(*P(230,120)); w(200); m.down(); w(60); m.up(); w(300); print('marca',J("Praca.S.marca")); foto('marca'); q=J("Mapa.aTela(...Praca.S.marca)"); m.move(*P(q[0]+3,q[1]-4)); w(200); m.down(); w(60); m.up(); w(300); print('tirou',J("Praca.S.marca"))
    K.press('KeyQ'); w(500); print('eu',J("[Mapa.x-Praca.p.x,Mapa.y-Praca.p.z].map(v=>v.toFixed(1))")); K.down('KeyA'); w(500); K.up('KeyA'); print('anda, Caio parado',J("[Mapa.tx.toFixed(1),Praca.p.x.toFixed(1)]")); K.press('KeyC'); w(300); print('C',J("Mapa.z")); m.click(*P(200,100),button='right'); w(300); print('direito fecha',J("[Praca.mapa,Game.state,Praca.p.act]"))
    K.press('Tab'); w(200); K.press('Escape'); w(200); print('esc fecha',J("[Praca.mapa,Game.state]"))
    J("Game.pause();Game.escolhe('OPÇÕES')"); w(300); foto('opc'); K.press('ArrowUp'); w(100); K.press('ArrowUp'); w(100); K.press('ArrowUp'); w(100); K.press('ArrowUp'); w(100); K.press('ArrowUp'); w(100); K.press('Enter'); w(200); print('opção mini',J("[Opcoes.i,Opc.d.mini]")); foto('opc2'); K.press('Escape'); w(200); K.press('Escape'); w(300); foto('semmini'); J("Opc.d.mini=1;Opc.grava()")
    print('custo ms: mini',J("(()=>{const h=Game.h;const t=performance.now();for(let i=0;i<200;i++)Mapa.mini(h);h.getImageData(0,0,1,1);return ((performance.now()-t)/200).toFixed(2)})()"),'olha',J("(()=>{const t=performance.now();for(let i=0;i<40;i++){Mapa.ux=1e3;Mapa.olha()}return ((performance.now()-t)/40).toFixed(2)})()"),'save bytes',J("JSON.stringify(Praca.S).length"))
    J("Mapa.F.forEach(f=>f.vi.size)"); print('painel',J("Game.jobs.length"))
    subprocess.run(['montage',*N,'-tile','2x','-geometry','900x506+3+3','/tmp/v1.png'])
session(f)
