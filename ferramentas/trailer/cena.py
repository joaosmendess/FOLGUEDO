# estúdio: tomadas reais (robô + HUD) e cinematográficas. V = em pé
T={}
def t(nome,n,ini,faz='passa()',txt='null',sem=7): T[nome]=dict(n=n,ini=ini,faz=faz,txt=txt,sem=sem)
pula=lambda k:f"for(let i=0;i<{k};i++)Praca.roda(1/60,{{held:{{}},press:{{}}}});"
fr=lambda a,b,L,o='{}':f"(h)=>{{tarja(h);frase(h,simT,{a},{b},{L},{o})}}"
so="(h)=>{tarja(h)}"
# ---- cinema
t('barco',90,"QC='dia';cena('chegada',1);"+pula(70),'passa()',fr(.25,2.6,"V?['UM ANO DEPOIS,','CAIO VOLTOU.']:['UM ANO DEPOIS, CAIO VOLTOU.']"))
t('casas',75,"QC='tarde';jogo({x:-21,z:-1.2,g:-1.57});for(let i=0;i<20;i++)passa({left:1},0,.3);","passa({left:1},0,.32);Cam(Praca.p.x-1.2,-1.9,V?1.8:1.62,29,-16+t*8,.35)",fr(.2,2.2,"V?['A VILA','ESTAVA VAZIA.']:['A VILA ESTAVA VAZIA.']"))
t('cilada',90,"QC='tarde';jogo({x:-27,z:-13.6,g:-1.57});window.L=[['papangu',-30.2,-14.6],['brincante',-29.8,-12.2],['papangu',-31.6,-13.2]].map(([k,x,z])=>{const e=new Oco3(k,x,z,[k,x,z,0,'tocaia']);Praca.ocos.push(e);return e});","if(f===20)L[0].nota();if(f===32)L[1].nota();if(f===46)L[2].nota();for(const e of L)e.esp=9;passa(t<.5?{left:1}:{guard:1});segue(V?1.75:1.55,30,12-t*7,{k:.45,v:.06})",fr(.7,2.8,"V?['AS ROUPAS','DA FESTA, NÃO.']:['AS ROUPAS DA FESTA, NÃO.']"))
t('corre',60,"QC='dia';jogo({x:-9,z:1.5,g:1.2});for(let i=0;i<30;i++)passa({right:1,down:0,dash:1});","passa({right:1,dash:1});Praca.p.fol=99;Cam(Praca.p.x+.5,Praca.p.z-.35,V?2.15:2.1,25,58-t*22,.25)",so)
t('correB',60,"QC='tarde';jogo({arma:'mestre',x:-20,z:.2,g:-1.57});for(let i=0;i<30;i++)passa({left:1,dash:1});","passa({left:1,dash:1});Praca.p.fol=99;Cam(Praca.p.x-.4,Praca.p.z-.3,V?2.1:2,26,-34+t*20,.25)",so)
t('marreta',60,"QC='dia';jogo({arma:'boi',x:1.5,z:.8,g:-1.57});rel('brincante',-2,.1,1.57,{hp:30,po:10});rel('lanceiro',-2.3,1.3,1.2,{hp:30,po:10});rel('papangu',-2.7,-1,1.5,{hp:30,po:10});for(let i=0;i<20;i++)passa()","lenta(f,{4:{sword:1}},t<.35?1:t<1.1?.3:.8);segue(V?1.95:2.05,26,34-t*16,{k:.4,v:.3,y:.2})",so)
t('boi',60,"QC='dia';jogo({arma:'boi',x:4.2,z:1.6,g:-1.57});rel('brincante',-4,0,1.57,{hp:20,po:999});rel('lanceiro',-4.8,1.4,1.2,{hp:20,po:999});rel('papangu',-5.8,-.7,1.6,{hp:20,po:999});for(let i=0;i<20;i++)passa()","lenta(f,{2:{nade:1}},t>.55&&t<1.1?.45:1);segue(V?1.5:1.6,30,20-t*14,{k:.6,v:.2})",so)
t('apara',45,"QC='dia';jogo({x:3.4,z:2.2,g:-1.57});window.e=rel('brincante',-1.7,.1,1.57,{hp:60,po:60});for(let i=0;i<20;i++)passa()","if(f===2){Dureza.tempo=()=>.5;e.ataca(['corte'])}lenta(f,{},Praca.stop>0?1:1,f>=26&&f<60?{guard:1}:{});segue(V?2.35:2.4,26,22-t*9,{k:.5})",so)
t('executa',60,"QC='dia';jogo({x:3.4,z:2.2,g:-1.57});window.e=rel('brincante',-1.5,.1,1.57,{hp:60,po:60});for(let i=0;i<20;i++)passa()","if(f===1)e.tomaPo(999);lenta(f,{12:{fire:1}},t>.5&&t<1.05?.45:1);segue(V?2.35:2.35,26,-20+t*12,{k:.5})",so)
t('capA',75,"QC='dia';cena('capitao',2);"+pula(24),'passa()',so)
t('capB',75,"QC='dia';cena('capitao',3);"+pula(6),'passa()',so)
t('duelo',75,"QC='dia';jogo({arma:'mestre',x:-78.4,z:1.6,g:-1.57});window.e=inim('capitao',-82,1.4,1.57);for(let i=0;i<20;i++)passa({guard:1})","passa({guard:1});Cam(-80.2,1.2,V?1.5:1.75,24,-40+t*26,.45)",so)
t('final',60,"QC='dia';jogo({arma:'mestre',x:-79.4,z:1.6,g:-1.57});window.e=inim('capitao',-82,1.4,1.57,{hp:20,po:20});for(let i=0;i<20;i++)passa()","lenta(f,{2:{sword:1}},t<.4?1:t<1.4?.28:1);segue(V?1.62:2,25,-30+t*18,{k:V?.62:.45,y:.3})",so)
t('nome',75,"QC=null;cena('nome',1);"+pula(4),'passa()',fr(.35,2.3,"V?['DEVOLVA','OS NOMES.']:['DEVOLVA OS NOMES.']","{cor:'#ffd45e'}"))
# ---- jogo de verdade
def g(nome,n,o,L,q='{}',sem=7,extra='',antes=0): t(nome,n,f"QC='{'dia'}';real({o});{L}RB=null;{extra}for(let i=0;i<{antes};i++)robo({q})",f"robo({q})",'null',sem)
A="{const mk=(k,x,z)=>{const e=new Oco3(k,x,z);e.some=0;e.casa=[x,z];e.vai('vai');e.acordado=1;Praca.ocos.push(e);return e};%s}"
g('g_rua',300,"{arma:'facao',x:-20,z:.4,g:-1.57}",A%"mk('brincante',-23.5,.2);mk('lanceiro',-25.5,1.4);mk('brincante',-26,-1.3)")
g('g_praca',300,"{arma:'espadas',x:2,z:2,g:-1.57}",A%"mk('papangu',-1.5,2.6);mk('brincante',-2.5,.4);mk('papangu',-3.5,3)",sem=11)
g('g_est',300,"{arma:'estandarte',x:-51,z:-1.4,g:-1.57}",A%"mk('brincante',-54,-.6);mk('lanceiro',-55.5,.6);mk('guarda',-56.5,-1.8)",sem=5)
g('g_pand',240,"{arma:'pandeiro',x:-26,z:-13,g:-1.57}",A%"mk('papangu',-31,-13.6);mk('brincante',-32,-12)",sem=9)
g('g_cap',540,"{arma:'mestre',ch:'capitao'}","",sem=21)
g('g_capF',540,"{arma:'facao',ch:'capitao'}","",sem=4)
g('g_lamp',480,"{arma:'espadas',ch:'lampada'}","",sem=8)
t('g_anda',150,"QC='dia';real({arma:'facao',x:4.4,z:17,g:3.14});for(let i=0;i<20;i++)passa({up:1})","passa(t<1.1?{up:1,dash:1}:t<2.6?{up:1,left:1,dash:1}:{left:1,dash:1},f===70?{dash:1}:{})")
t('g_mapa',60,"QC='dia';real({x:-6,z:3});Praca.mapa=1;Mapa.abre();Mapa.z=1;Mapa.k=3.7;Mapa.tx=-10;Mapa.prende(1);Varal.teclas=()=>{};","passa();Mapa.t=9;Mapa.x=Mapa.tx=lerp(-10,-60,macio(clamp(t/1.9,0,1)))")
t('g_armas',90,"QC=null;real({arma:'estandarte',x:Mundo.redes[1].x,z:Mundo.redes[1].z});Praca.descansa(Mundo.redes[1]);Praca.menu={k:'armas',i:0,g:0,r:Mundo.redes[1],t:0};Praca.abrePalco('facao');Varal.teclas=()=>{};for(let i=0;i<14;i++)passa()","passa({},f%28===20?{right:1}:{})")
t('titulo',150,"QC='dia';jogo({x:-1.2,z:1.9,g:.5});Game.state='filme';{const b=Praca.capaBoi=new Boi();b.x=.9;b.z=.5;b.g=-.7}for(const [k,x,z,g] of [['marlene',-2.7,1.1,.9],['zefinha',2.7,1.9,-.8],['tonho',3.1,-.2,-1.2],['biu',-2.6,-.7,1]]){const e=Praca.gente.find(e=>e.k===k);if(e){e.x=x;e.z=z;e.g=g;e.b.toca(k==='tonho'?'danca':'acena')}}for(let i=0;i<30;i++)passa()","passa();Praca.capaBoi.passo(1/60);Cena3.roda=5;Cam(0,V?-.6:-1.35,(V?1.2:1.42)+t*.03,36+t*2,-10+t*3)",
"""(h)=>{const t=simT,e=macio(clamp(t/.5,0,1));for(const [y0,y1] of [[0,VH*(V?.42:.62)],[VH,VH*(V?.66:.74)]]){const g=h.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'rgba(11,6,32,'+.82*e+')');g.addColorStop(1,'rgba(11,6,32,0)');h.fillStyle=g;h.fillRect(0,Math.min(y0,y1),VW,Math.abs(y1-y0))}const S=spr('logoF',()=>Font.logo('FOLGUEDO',5,R.yellow,[R.rosa[0],R.rosa[1],R.rosa[2]]));h.save();h.globalAlpha=clamp((t-.1)*5,0,1);const q=V?.8:1.12,z=q*(1+(1-macio(clamp((t-.1)*4,0,1)))*.35),y=V?62:12;h.translate(VW/2,y+22);h.scale(z,z);S.draw(h,-117,-22);h.restore();const b=clamp((t-.6)*4,0,1);escrito(h,'A PRAÇA',V?112:66,V?3:2,'#ffe6b0',b);escrito(h,V?'UM SOULSLIKE ALAGOANO':'UM SOULSLIKE NASCIDO EM ALAGOAS',V?284:184,1,'#fff3d6',clamp((t-1)*4,0,1));escrito(h,'TECLADO, CONTROLE E CELULAR',V?298:198,1,'#86eed2',clamp((t-1.5)*4,0,1));const s=clamp((t-(V?3.1:4.1))/.4,0,1);if(s){h.fillStyle='rgba(7,4,15,'+s+')';h.fillRect(0,0,VW,VH)}}""")
def dt(k,a,b):
    assert a in T[k]['txt'] or a in T[k]['faz'],k; T[k]['txt']=T[k]['txt'].replace(a,b); T[k]['faz']=T[k]['faz'].replace(a,b)
dt('cilada',"V?['AS ROUPAS','DA FESTA, NÃO.']","V?['AS ROUPAS','DA FESTA','AINDA ANDAM.']"); dt('cilada','0.7,2.8','(V?0.2:0.7),(V?1.9:2.8)'); dt('barco','0.25,2.6','0.15,(V?1.45:1.95)'); dt('casas','0.2,2.2','0.15,1.95')
T['apara']['n']=60
T['boi']['txt']="(h)=>{const t=simT;tarja(h);if(V)frase(h,t,-.3,1.95,['E SE UM SOULSLIKE','FOSSE ALAGOANO?'],{y:70,cor:'#ffe6b0'})}"
T['capA']['txt']="(h)=>{const t=simT;tarja(h);const a=clamp((t-.25)*4,0,1);if(V){escrito(h,'O CAPITÃO',250,3,'#ffd45e',a);escrito(h,'DO CAMPINHO',278,2,'#ffd45e',a)}else{escrito(h,'O CAPITÃO DO CAMPINHO',164,2,'#ffd45e',a);escrito(h,'AINDA APITA O JOGO DE ONTEM',186,1,'#fff3d6',clamp((t-.5)*4,0,1))}}"
