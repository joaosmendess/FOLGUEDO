from run import *
import subprocess
def f(pg):
    J=pg.evaluate; w=pg.wait_for_timeout; m=pg.mouse; K=pg.keyboard; w(500); N=[]
    bb=J("(()=>{const c=Game.pp.getBoundingClientRect();return [c.x,c.y,c.width,c.height]})()"); P=lambda x,y:(bb[0]+x/384*bb[2],bb[1]+y/216*bb[3])
    def foto(n): fn=f'/tmp/q/o_{n}.png'; pg.screenshot(path=fn); N.append(fn)
    def clica(i): q=J(f"(()=>{{const h=Game.hits.find(h=>h.i==={i});return [h.x+h.w/2,h.y+h.h/2]}})()"); m.click(*P(*q)); w(250)
    L=J("Game.opcoes()"); print(L); clica(L.index('OPÇÕES')); print('estado',J("[Game.state,Opcoes.pag]")); foto('geral')
    m.move(*P(206+96*.3,43)); m.down(); w(80); m.move(*P(206+96*.5,43),steps=4); w(200); m.up(); print('música',J("Opc.d.musica"),'ganho',J("Sound.mus&&Sound.mus.gain.value.toFixed(3)"),J("!!Sound.duck"))
    K.press('ArrowDown'); w(150); K.press('ArrowLeft'); w(150); K.press('ArrowLeft'); w(150); print('efeitos',J("[Opcoes.i,Opc.d.efeitos.toFixed(2)]")); K.press('ArrowDown'); w(120); K.press('ArrowLeft'); w(100); K.press('ArrowLeft'); w(150); print('tremor',J("Opc.d.tremor")); clica(3); print('suave',J("Opc.d.suave")); foto('mexido')
    clica(8); foto('teclas'); clica(5); w(100); foto('ouvindo'); K.press('KeyE'); w(300); print('magia<-E',J("[Opc.d.teclas.nade,Opc.d.teclas.use,Input.map.KeyE,Input.map.KeyQ,Opcoes.msg]")); foto('trocou')
    clica(8); K.press('Digit7'); w(200); print('7 não',J("[Game.ouve,Opcoes.msg]")); K.press('Escape'); w(200); print('desiste',J("[Game.ouve,Game.state,Opcoes.pag]"))
    K.press('Escape'); w(150); K.press('Escape'); w(200); print('saiu',J("Game.state")); 
    J("Store.set('praca2',{...novoSave(),flags:['marlene'],rede:'praca'});Game.escolhe('CONTINUAR')"); w(700); J("Praca.p.brilho=100"); K.press('KeyE',delay=60); w(120); print('E solta magia',J("Praca.p.act")); w(900); foto('jogo')
    J("window.dispatchEvent(new Event('blur'))"); w(200); print('saiu da janela',J("Game.state")); foto('pausa'); J("Game.escolhe('OPÇÕES')"); w(150); clica(8); clica(10); print('padrão',J("[Input.map.KeyQ,Input.map.KeyE,Comando.nome('L')]")); K.press('Escape'); w(120); K.press('Escape'); w(150); print('volta p/',J("Game.state")); K.press('Escape'); w(150); print(J("Game.state"))
    # save estragado
    J("Store.set('praca2',{...Praca.S,al:77});Store.set('praca2',{...Praca.S,al:88});localStorage.setItem('guerreiro.praca2','{\"v\":1,\"re');Game.abreCapa()"); print(J("Game.opcoes()[0]")); J("Game.escolhe('CONTINUAR')"); w(300); print('recuperado',J("[Praca.S.al,Praca.av&&Praca.av.s,JSON.parse(localStorage.getItem('guerreiro.praca2')).al]")); foto('rec')
    J("Store.set('praca2',null)"); print('apagado',J("[Store.get('praca2',null),Cofre.le('praca2b')[1]]"))
    # analógico
    J("Game.state='jogo';Praca.nova({...novoSave(),flags:['marlene']});window.AX=[.5,0];navigator.getGamepads=()=>[{connected:true,id:'x',axes:window.AX,buttons:Array(17).fill({pressed:false,value:0})}];0"); w(1500); a=J("Math.hypot(Praca.p.vx,Praca.p.vz).toFixed(2)"); J("window.AX=[.9,.35];0"); w(1200); print('analógico',a,J("[Math.hypot(Praca.p.vx,Praca.p.vz).toFixed(2),(Math.atan2(Praca.p.vz,Praca.p.vx)*57.3).toFixed(0)]"))
    print('persiste',J("JSON.parse(localStorage.getItem('guerreiro.opc'))"))
    subprocess.run(['montage',*N,'-tile','3x','-geometry','760x428+3+3','/tmp/v1.png'])
session(f)
