from cel import *
import sys
W,H=int(sys.argv[1]),int(sys.argv[2]); T=f'{W}x{H}'
def f(m,pg):
    J=m.J; print('modo',J("[Input.modo,Game.state,Toque.R,Toque.dx,Game.k]")); m.foto('c_capa'); i=J("Game.opcoes().indexOf('OPÇÕES')"); m.hit(f"h.i==={i}"); m.w(300); print(J("Game.state")); m.foto('c_opc'); n=J("Opcoes.itens().length-1"); m.hit(f"h.i==={n}"); m.w(200); print('voltou',J("Game.state"))
    i=J("Game.opcoes().indexOf('COMO SE LUTA')"); m.hit(f"h.i==={i}"); m.w(300); m.foto('c_ajuda'); m.ui(100,100); m.w(200)
    J("Store.set('praca2',{...novoSave(),flags:['marlene','tonho','r_escola','a_espadas','a_boi'],armas:['facao','espadas','boi'],rede:'escola',vistos:['praca','rua','escola','quintal'],t:500,al:400});0"); m.w(100); i=J("Game.opcoes().indexOf('CONTINUAR')"); m.hit(f"h.i==={i}"); m.w(2500); print('jogo',J("[Game.state,Pad.onde(),Praca.p.act,Praca.minhas()]")); m.foto('c_jogo')
    p0=J("[Praca.p.x,Praca.p.z]"); jx,jy=J("[Toque.jx,Toque.jy]"); m.desce(1,jx,jy); m.w(60); m.anda(1,jx+35,jy); m.w(900); print('anda',p0,J("[Praca.p.x,Praca.p.z,Toque.corre]")); m.anda(1,jx+90,jy); m.w(500); print('corre',J("[Toque.corre,Praca.p.corridaT]")); m.bt('J'); print('golpe andando',J("[Praca.p.act,Praca.p.n]")); m.foto('c_luta'); m.sobe(1); m.w(900)
    for k in 'IUHLFQ': J("Praca.p.brilho=100;Praca.p.hp=2;0") if k in 'LF' else 0; x,y=m.pos(k); m.desce(2,x,y); m.w(150); r=J("[Praca.p.act,Praca.p.n,Praca.p.ak,Praca.p.g_]"); m.w(100); print(k,r,J("Praca.p.act")); m.sobe(2); m.w(1500)
    m.bt('TAB'); m.w(600); print('mapa',J("Praca.mapa")); m.foto('c_mapa'); a=J("[Mapa.tx,Mapa.ty,Mapa.z]"); r=J("Toque.R"); X,Y=r['x']+r['w']/2,r['y']+r['h']/2; m.desce(1,X,Y); m.anda(1,X-60,Y); m.anda(1,X-80,Y); m.w(200); m.sobe(1); m.w(100); print('arrasta',a,J("[Mapa.tx,Mapa.ty,Mapa.z]"),J("Praca.S.marca||0")); m.desce(1,X-40,Y); m.desce(2,X+40,Y); m.w(60)
    for q in range(5): m.anda(1,X-40-q*12,Y); m.anda(2,X+40+q*12,Y); m.w(40)
    m.sobe(1); m.sobe(2); m.w(200); print('pinça',J("Mapa.z"),J("Praca.S.marca||0")); m.toca(X+30,Y+20); m.w(200); print('marca',J("Praca.S.marca")); m.foto('c_mapa2'); q=J("(()=>{const b=Mapa.bts.find(b=>b.y>180);return [b.x+b.w/2,b.y+b.h/2]})()"); m.ui(*q); m.w(300); print('fechou',J("Praca.mapa"))
    print('pode',J("Praca.pode&&Praca.pode[2]")); J("Lugar.poe(Praca.p,Mundo.redes[1].x,Mundo.redes[1].z);0"); m.w(500); print(J("Praca.pode&&Praca.pode[2]")); m.foto('c_pode'); m.bt('E'); m.w(1800); print('rede',J("Praca.menu&&Praca.menu.k")); m.foto('c_rede')
    for i,k in ((1,'forte'),(2,'armas'),(3,'viajar'),(4,'lemb')):
        m.hit(f"h.i==={i}"); m.w(700); print(k,J("Praca.menu&&Praca.menu.k"))
        if k=='forte': m.hit("h.i===2"); m.w(150); print('  fita',J("[Praca.menu.i,Praca.S.lv]")); m.hit("h.l==='ok'"); m.w(200); print('  nó',J("Praca.S.lv"))
        if k=='armas': m.hit("h.i===1&&!h.g"); m.w(300); m.hit("h.g&&h.i===3"); m.w(500)
        m.foto('c_'+k); m.hit("h.l==='pause'"); m.w(500); print('  voltou',J("Praca.menu&&Praca.menu.k"))
    m.hit("h.i===0"); m.w(1500); print('levantou',J("[Praca.menu,Praca.p.act]")); m.bt('ESC'); m.w(300); print(J("Game.state")); m.foto('c_pausa'); m.hit("h.i===0"); m.w(200); print(J("Game.state"))
    J("Praca.fala([['tonho','OLÁ, CAIO. ESSA É UMA FALA DE TESTE NO CELULAR.'],['caio','CERTO.']]);0"); m.w(2200); m.foto('c_fala'); m.ui(190,60); m.w(400); print('fala i',J("Praca.dlg&&Praca.dlg.i")); m.ui(190,60); m.w(300); m.ui(190,60); m.w(300); print('acabou',J("Praca.dlg")); J("Cine.toca('festa',()=>{});0"); m.w(900); m.foto('c_cena'); m.bt('PULA'); m.w(500); print('pulou',J("Cine.on")); J("Treino.abre(()=>{});0"); m.w(3500); m.foto('c_treino')
    L=[f'/tmp/q/c_{n}.png' for n in 'capa opc ajuda jogo luta mapa mapa2 pode rede forte armas viajar lemb pausa fala cena treino'.split()]; subprocess.run(['montage',*L,'-tile','3x' if W>H else '6x','-geometry',('800x+4+4' if W>H else '330x+4+4'),f'/tmp/v_{T}.jpg'])
cel(f,W,H)
