# controle simulado em todas as telas: pad1.py
from run import *
import subprocess
def f(pg):
    J=pg.evaluate; w=pg.wait_for_timeout; N=[]
    J("""window.PD={connected:true,index:0,mapping:'standard',id:'Xbox Wireless Controller',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0})),vibrationActuator:{playEffect:(...a)=>{window.VB=(window.VB||0)+1;return Promise.resolve()}}};navigator.getGamepads=()=>[PD];0""")
    def ap(i,t=90): J(f"PD.buttons[{i}]={{pressed:true,value:1}};0"); w(t); J(f"PD.buttons[{i}]={{pressed:false,value:0}};0"); w(130)
    def ax(x,y): J(f"PD.axes[0]={x};PD.axes[1]={y};0")
    def foto(n): fn=f'/tmp/q/pd_{n}.png'; pg.screenshot(path=fn); N.append(fn)
    A,Bt,X,Y,LB,RB,LT,RT,BK,ST=range(10)
    w(300); ax(0,1); w(80); ax(0,0); w(200); print('capa',J("[Input.modo,Game.menu,Game.opcoes()]")); foto('capa'); ax(0,1); w(900); ax(0,0); w(100); print('repete',J("Game.menu")); 
    while J("Game.opcoes()[Game.menu]")!='OPÇÕES': ap(13)
    ap(A); print(J("Game.state")); 
    for _ in range(7): ap(13)
    print('item',J("Opcoes.itens()[Opcoes.i][0]")); foto('opc'); ap(A); print('jeito',J("[Opc.d.ctl,Comando.nomes.pad.J]")); ap(A); print('jeito',J("[Opc.d.ctl,Comando.nomes.pad.J]")); ap(Bt); print('B volta',J("Game.state"))
    while J("Game.opcoes()[Game.menu]")!='COMO SE LUTA': ap(12)
    ap(A); w(200); foto('ajuda'); ap(Bt); print('ajuda fechou',J("Game.state"))
    J("Store.set('praca2',{...novoSave(),flags:['marlene','tonho','r_escola','a_espadas','a_boi'],rede:'escola',vistos:['praca','rua','escola','quintal'],t:500,al:400,lic:Object.fromEntries(LICOES.map(q=>[q.id,1]))});Game.menu=0;0"); w(100); ap(A); w(2300); print('jogo',J("[Game.state,Pad.onde(),Praca.p.act,Praca.pode&&Praca.pode[2]]"))
    ax(1,0); w(700); ax(0,0); w(500); J("Praca.p.brilho=100;0"); foto('jogo')
    for i,n in ((RB,'RB'),(RT,'RT'),(LT,'LT'),(X,'X'),(Y,'Y'),(Bt,'B')):
        J("Praca.p.hp=2;0") if n=='X' else 0; J(f"PD.buttons[{i}]={{pressed:true,value:1}};0"); w(130); r=J("[Praca.p.act,Praca.p.n,Praca.p.ak]"); J(f"PD.buttons[{i}]={{pressed:false,value:0}};0"); print(n,r); w(1500)
    J(f"PD.buttons[{LB}]={{pressed:true,value:1}};0"); w(200); print('LB',J("Praca.p.act")); J(f"PD.buttons[{LB}]={{pressed:false,value:0}};0"); w(300); ax(1,0); J("PD.buttons[1]={pressed:true,value:1};0"); w(1300); print('corre',J("Praca.p.corridaT")); J("PD.buttons[1]={pressed:false,value:0};0"); ax(0,0); w(400)
    ap(BK); w(500); print('mapa',J("Praca.mapa")); a=J("[Mapa.tx,Mapa.z]"); ax(1,0); w(400); ax(0,0); ap(RB); print('mapa anda/zoom',a,J("[Mapa.tx,Mapa.z]")); ap(A); print('marca',J("Praca.S.marca")); foto('mapa'); ap(X); ap(LB); J("PD.axes[3]=-1;0"); w(200); J("PD.axes[3]=0;0"); w(100); print('zoom',J("Mapa.z")); ap(Bt); print('fechou',J("[Praca.mapa,Praca.p.act]"))
    J("Praca.ocos=[];Lugar.poe(Praca.p,Mundo.redes[1].x,Mundo.redes[1].z);0"); w(400); foto('pode'); print('antes',J('[Praca.pode,Pad.onde(),JSON.stringify(Pad.mudo),Pad.jeito(),Input.modo,Praca.p.act,Praca.lutando]')); J("PD.buttons[0]={pressed:true,value:1};0"); w(60); print(J('[JSON.stringify(Input.held),Praca.p.act,Praca.menu&&Praca.menu.k,JSON.stringify(Pad.mudo)]')); w(60); J("PD.buttons[0]={pressed:false,value:0};0"); w(1500); print('rede',J("Praca.menu&&Praca.menu.k")); foto('rede')
    for k in ('forte','armas','viajar','lemb'):
        for _ in range(6):
            if J("['','forte','armas','viajar','lemb'][Praca.menu.i]")==k: break
            ap(15)
        ap(A); w(500); print(k,J("Praca.menu&&Praca.menu.k")); foto(k)
        if k=='forte': ap(RB); print('  RB fita',J("Praca.menu.i")); ap(A); print('  nó',J("Praca.S.lv"))
        ap(Bt); w(300); print('  B',J("Praca.menu&&Praca.menu.k"))
    ap(Bt); w(1500); print('levantou',J("[Praca.menu,Praca.p.act,Game.state]")); ap(ST); print('start',J("Game.state")); ap(ST); print('start',J("Game.state")); ap(ST); ap(Bt); w(100); print('B sai da pausa',J("[Game.state,Praca.p.act]"))
    J("Praca.fala([['tonho','OLÁ, CAIO. ESSA É UMA FALA.'],['caio','CERTO.']]);0"); w(1500); foto('fala'); ap(A); w(700); ap(A); ap(A); w(100); print('fala fim, sem rolar',J("[Praca.dlg,Praca.p.act]")); J("Cine.toca('festa',()=>{});0"); w(2500); foto('cena'); J("PD.buttons[0]={pressed:true,value:1};0"); w(1500); print('segurar A pula',J("!!Cine.on")); J("PD.buttons[0]={pressed:false,value:0};0")
    J("Praca.treme(.4);0"); print('vibra',J("window.VB")); J("Treino.abre(()=>{});0"); w(3500); foto('treino'); J("PD.id='DualSense Wireless Controller (054c)';0"); w(300); ap(ST); print('ps',J("[Pad.tipo,Comando.nomes.pad]")); J("Game.escolhe('COMO SE LUTA')"); w(300); foto('ps')
    subprocess.run(['montage',*N,'-tile','3x','-geometry','720x405+3+3','/tmp/pd.jpg'])
session(f)
