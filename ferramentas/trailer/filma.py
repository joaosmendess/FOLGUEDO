# filma.py h|v nome... [olha]   (h deitado 1920x1080, v em pé 1080x1920)
import sys,os,base64,subprocess,wave,io
sys.path.insert(0,'/home/claude/praca')
import numpy as np
from PIL import Image
from run import session
from z2 import B
from trailer2.cena import T
OR=sys.argv[1]; V=OR=='v'; LG,AL=(1080,1920) if V else (1920,1080); D='/tmp/t2/'+OR; os.makedirs(D,exist_ok=True); FPS=30
BASE=r"""
window.TM=[];const _st=window.setTimeout.bind(window);window.simT=0;
window.somNovo=(dur)=>{const off=new OfflineAudioContext(2,Math.ceil((dur+2)*44100),44100);window.OFF=off;simT=0;TM.length=0;const px=new Proxy(off,{get(o,k){if(k==='currentTime')return simT;if(k==='state')return 'running';const v=o[k];return typeof v==='function'?v.bind(o):v}});
 const S=Sound;S.ctx=px;S.muted=false;const comp=off.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=5;S.master=off.createGain();S.master.gain.value=.9;S.master.connect(comp);comp.connect(off.destination);S.sfx=off.createGain();S.sfx.gain.value=.75;S.sfx.connect(S.master);S.mus=off.createGain();S.mus.gain.value=0;S.mus.connect(S.master);const n=88200;S.nb=off.createBuffer(1,n,44100);const d=S.nb.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;Grava.ecoG=null;Grava.ecoQ=0;Music.C=null;Music.cur=null;Music.toca=()=>{};Music.play=()=>{};Music.stop=()=>{};Music.tick=()=>{};S.last={};window.setTimeout=(f,ms,...a)=>{if(ms<3000)TM.push([simT+ms/1000,f]);else _st(f,ms,...a);return 0}};
window.passa=(H={},P={})=>{const e=simT+1/60;for(let i=TM.length-1;i>=0;i--)if(TM[i][0]<=e){const f=TM.splice(i,1)[0][1];try{f()}catch(_){}}Game.t++;if(Cena3.flash>0&&!Cine.on)Cena3.flash=Math.max(0,Cena3.flash-.05);Praca.roda(1/60,{held:H,press:P,rato:0});try{Som2.passo&&0}catch(_){}simT=e};
window.fimSom=async()=>{const b=await OFF.startRendering(),L=b.getChannelData(0),R=b.getChannelData(1),o=new Int16Array(L.length*2);for(let i=0;i<L.length;i++){o[i*2]=Math.max(-1,Math.min(1,L[i]))*32767;o[i*2+1]=Math.max(-1,Math.min(1,R[i]))*32767}const u=new Uint8Array(o.buffer);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
window.CV=document.createElement('canvas');CV.width=1920;CV.height=1080;window.quadro=(q)=>{Game.pinta();if(window.TXT){const h=Game.h;TXT(h)}const g=CV.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(Game.cv,0,0,1920,1080);g.drawImage(Game.pp,0,0,1920,1080);return CV.toDataURL('image/jpeg',q||.93)};
window.Cam=(x,z,zoom=1,pit=43,yaw=0,y=0)=>{Cena3.angulo(pit,yaw);Cena3.zoom=zoom;const s=Math.sin(pit*Math.PI/180),d=17/(31*zoom)/Math.max(.34,s)*0,g=yaw*Math.PI/180;Praca.cam={x:x+Math.sin(g)*d,z:z+Math.cos(g)*d,y}};
window.semente=n=>{const r=RNG(n);Math.random=()=>r()};
window.jogo=(o={})=>{const W=Praca;W.teste=1;window.LGX=9;Cine.on=null;W.nova({...novoSave(),lv:[3,3,3,3],caco:2,cuia:2,arma:o.arma||'facao',lic:Object.fromEntries(LICOES.map(q=>[q.id,1])),flags:['marlene','tonho','boi','mestre','a_espadas','a_pandeiro','a_estandarte',...(o.fl||[])],vistos:Object.keys(ZONA),nv:o.nv});W.ocos=[];W.espera={};W.torcida=null;W.objT=99;W.lugarT=0;W.obj='';W.alvoFase=()=>null;W.miraObj=()=>{};W.pistas=()=>[1,1,1];W.passoCam=()=>{};W.licao=null;Lugar.poe(W.p,o.x??0,o.z??0);W.p.g=o.g??0;W.p.brilho=100;W.zona=null;W.passoZona(1/60);W.lugarT=0;W.saltaClima=1;if(!o.hud)Papel.hud=()=>{};else delete Papel.hud};
window.inim=(k,x,z,g=0,o={})=>{const e=new Oco3(k,x,z);e.some=0;e.casa=[x,z];e.g=g;e.vai('cerca');e.esp=o.esp??99;Object.assign(e,o);Praca.ocos.push(e);return e};
window.rel=(k,dx,dz,g=1.57,o={})=>inim(k,Praca.p.x+dx,Praca.p.z+dz,g,o);
window.cena=(n,i)=>{const W=Praca;W.teste=1;W.nova(null);W.flag.add('marlene');Papel.hud=()=>{};Cine.toca(n,()=>{});let k=0;while(Cine.on&&Cine.on.i<i&&k++<9000)Praca.roda(1/60,{held:{},press:{}});if(Cine.on)Cine.on.dica=0;Cine.pinta=()=>{}};
window.escrito=(h,s,y,k=2,cor='#fff3d6',a=1)=>{h.save();h.globalAlpha=a;Font.draw(h,s,VW/2,y,cor,{align:'c',scale:k,shadow:'#0b0620',outline:1});h.restore()};
window.tarja=(h,k=13)=>{h.fillStyle='#07040f';h.fillRect(0,0,VW,k);h.fillRect(0,VH-k,VW,k)};
window.frase=(h,t,a,b,L,o={})=>{const e=entra(t,a,b);if(e<=0)return;const k=o.k||2,y0=o.y??(VH-24-L.length*9*k),s=(1-Math.min(1,(t-a)*5))*5;if(o.som!==0){const w=Math.max(...L.map(s=>Font.width(s,k)))+40,g=h.createLinearGradient(VW/2-w/2,0,VW/2+w/2,0);g.addColorStop(0,'rgba(7,4,15,0)');g.addColorStop(.18,'rgba(7,4,15,'+.62*e+')');g.addColorStop(.82,'rgba(7,4,15,'+.62*e+')');g.addColorStop(1,'rgba(7,4,15,0)');h.fillStyle=g;h.fillRect(VW/2-w/2,y0-8,w,L.length*9*k+10)}L.forEach((q,i)=>escrito(h,q,y0+i*9*k+s,k,o.cor||'#fff3d6',e))};
window.segue=(zoom=1.35,pit=38,yaw=0,o={})=>{const p=Praca.p,e=Praca.ocos.find(e=>!e.morto),k=e&&o.k!==0?(o.k??.35):0,x=lerp(p.x,e?e.x:0,k)+(o.x||0),z=lerp(p.z,e?e.z:0,k)+(o.z||0);if(!window.SG||F0===1){SG=[x,z];F0=0}SG[0]=lerp(SG[0],x,o.v||.09);SG[1]=lerp(SG[1],z,o.v||.09);const tr=Praca.tr>0?Praca.tr*.25:0;Cam(SG[0]+rnd(-tr,tr),SG[1]+rnd(-tr,tr),zoom,pit,yaw,o.y||0)};window.F0=1;window.SG=null;
window.teclas=(f,K,H={})=>passa(H,K[f]||{});
window.entra=(t,a,b)=>clamp(Math.min((t-a)*4,(b-t)*4),0,1);

window.V=%d;window.QC=null;CV.width=%d;CV.height=%d;window.quadro=(q)=>{Math.random=RP;Game.pinta();if(window.TXT)TXT(Game.h);const g=CV.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(Game.cv,0,0,CV.width,CV.height);g.drawImage(Game.pp,0,0,CV.width,CV.height);return CV.toDataURL('image/jpeg',q||.94)};
window.semente=n=>{const r=RNG(n),p=RNG(n+99);window.RS=()=>r();window.RP=()=>p();Math.random=RS};
{const pc=Praca.passoClima;Praca.passoClima=function(dt){if(QC)this.quer=QC;pc.call(this,dt);if(QC){Cena3.amb+=.05;Cena3.vin*=.45;Cena3.noite=0}}}
window.passa=(H={},P={},l=0,dt=1/60)=>{Math.random=RS;const e=simT+1/60;for(let i=TM.length-1;i>=0;i--)if(TM[i][0]<=e){const f=TM.splice(i,1)[0][1];try{f()}catch(_){}}Game.t++;if(Cena3.flash>0&&!Cine.on)Cena3.flash=Math.max(0,Cena3.flash-.05);const X={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};let ex=0,ey=0;for(const k in H)if(X[k]){ex+=X[k][0];ey+=X[k][1]}Praca.roda(dt,{held:H,press:P||{},rato:0,eixo:l?{x:ex,y:ey,l}:null});simT=e};
window.lenta=(f,K,v=1,H={})=>{passa(H,K[f]||{},0,v/60)};
const _j=window.jogo,PCAM=Praca.passoCam,HUDO=Papel.hud;window.jogo=o=>{Game.state='jogo';_j(o)};
window.real=o=>{jogo({...o,fl:o.ch?['v_'+o.ch]:[],x:o.x??0,z:o.z??0});const W=Praca;delete W.passoCam;W.passoCam=function(dt){Cena3.zoom=1;PCAM.call(this,dt);Cena3.zoom=V?1.3:1.26};Papel.hud=HUDO;Cena3.angulo();Cena3.zoom=1;W.S.nv=null;delete W.S.nv;Mapa.S0=null;W.S.t=500;Mapa.carrega();if(o.ch){const l=W.leva;W.semCena=1;W.leva=(x,z,f)=>{Lugar.poe(W.p,x,z);f()};W.entraVeu(o.ch);W.leva=l;W.lugarT=0;let k=0;while((W.dlg||!W.ocos.length)&&k++<400)passa({},{ok:k%%6===0});W.lugarT=0}W.p.mx=W.p.hp=9;W.p.caldo=5;W.cam={x:W.p.x,z:W.p.z};W.S.al=1240;Input.modo='pad';Pad.aplica();if(W.lugarT)W.lugarT=0;W.av=null};
if(V){window.tarja=()=>{};const fr=window.frase;window.frase=(h,t,a,b,L,o={})=>fr(h,t,a,b,L,{y:252,...o});const m=Papel.medalhao,n=Mapa.mini;Papel.medalhao=function(h){h.save();h.translate(-16,-58);m.call(this,h);h.restore()};Mapa.mini=function(h){h.save();h.translate(0,-58);n.call(this,h);h.restore()}}
window.RB=null;window.LOG=[];window.robo=(o={})=>{const q={ve:.97,r:.19,s:.04,cura:2.5,gula:.5,fol:20,...o},W=Praca,p=W.p,H={},P={};Math.random=RS;if(!RB||!RB.L)RB={n:0,plan:[],dec:0,visto:new Map(),L:1};const B=RB,n=++B.n;const L=W.ocos.filter(e=>!e.morto&&e.some<.6);if(p.act==='morto'||!L.length)return passa();let e=L[0],bd=1e9;for(const k of L){const d=Math.hypot(k.x-p.x,k.z-p.z);if(d<bd){bd=d;e=k}}const dx=e.x-p.x,dz=e.z-p.z,d=bd;
for(const k of L){const pe=k.st==='prep'||k.st==='ataque';if(!pe){B.visto.delete(k);continue}const id=k.nA+k.av+(k.ext||0)+(k.fila||[]).length;if(k.av&&B.visto.get(k)!==id){B.visto.set(k,id);if(Math.hypot(k.x-p.x,k.z-p.z)<(k.A.r||0)+2.2&&Math.random()<q.ve)B.plan.push(n+Math.max(4,Math.round((q.r+(Math.random()+Math.random()-1)*q.s)*60)))}}
for(const o of W.ondas){const D=Math.hypot(o.x-p.x,o.z-p.z)-o.r;if(D>0&&D<1.15&&!o.vis9){o.vis9=1;B.plan.push(n+2)}}for(const o of W.proj)if(!o.volta&&Math.hypot(o.x-p.x,o.z-p.z)<1.5&&!o.vis9){o.vis9=1;B.plan.push(n+3)}
B.plan.sort((a,b)=>a-b);if(B.plan.length&&n>=B.plan[0]){B.plan.shift();const s=B.lado=(B.lado||1)*(Math.random()<.35?-1:1),a=Math.atan2(dx,dz)+s*(1+Math.random()*.4),vx=Math.sin(a),vz=Math.cos(a);if(Math.abs(vx)>.38)H[vx>0?'right':'left']=1;if(Math.abs(vz)>.38)H[vz>0?'down':'up']=1;P.dash=1;B.dec=n+10;LOG.push([n,'rola']);return passa(H,P)}
const livre=d>3.6||e.st==='pausa'||e.st==='quebrado';if(p.hp<=q.cura&&p.caldo>0&&livre&&n>B.dec){P.heal=1;B.dec=n+60;LOG.push([n,'cura'])}else if(d>(q.dist||1.45)+e.r*.5){if(dx>.25)H.right=1;if(dx<-.25)H.left=1;if(dz>.25)H.down=1;if(dz<-.25)H.up=1;if(d>4)H.dash=1}else if(n>B.dec){const abre=e.st==='pausa'||e.st==='leva'||e.st==='quebrado'||Math.random()<q.gula;if(abre&&p.fol>q.fol&&!B.plan.length){if(p.brilho>=W.custo()&&!p.pand&&Math.random()<.4){P.nade=1;LOG.push([n,'magia']);B.dec=n+20}else{P[(e.T.escudo&&e.st!=='quebrado')||Math.random()<.18?'sword':'fire']=1;B.dec=n+8;LOG.push([n,e.st==='quebrado'?'FATAL':'golpe'])}}else B.dec=n+3}const h0=e.hp,v0=p.hp;passa(H,P);if(e.hp<h0&&h0-e.hp>1)LOG.push([n,'-'+Math.round(h0-e.hp)]);if(p.hp<v0)LOG.push([n,'APANHOU']);if(e.morto)LOG.push([n,'MATOU'])};
0"""%(V,LG,AL)
def roda(pg,nome,olha,de,ate):
    J=pg.evaluate; t=T[nome]; J("window.DUR=window.DUR||{t:Dureza.tempo,e:Dureza.emenda};Dureza.tempo=DUR.t;Dureza.emenda=DUR.e;Praca.capaBoi=null;Praca.semCena=0;window.TXT=null;window.F0=1;window.LGX=9;window.RB=null;window.LOG=[];Cena3.angulo();Cena3.zoom=1;Cena3.flash=0;Cena3.cinza=0;Game.state='jogo';Game.iris=2;0"); J(f"semente({t['sem']});somNovo({t['n']/FPS});0"); J("()=>{"+t['ini']+"}"); J("simT=0;window.F=0;window.passo1=(f,t)=>{"+t['faz']+"};window.TXT="+t['txt']+";0")
    if olha:
        L=[]; ps=max(1,(ate-de)//(24 if t['n']>200 else 12))
        for f in range(ate):
            u=J("([f,v])=>{for(let i=0;i<2;i++)passo1(f*2+i,(f*2+i)/60);return v?quadro(.8):''}",[f,f>=de and (f-de)%ps==ps//2])
            if u: L.append((f,u))
        w,h=(216,384) if V else (400,225); C=12 if V else 6; o=Image.new('RGB',(w*C,h*((len(L)+C-1)//C)))
        from PIL import ImageDraw
        for i,(f,u) in enumerate(L): m=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).resize((w,h)); ImageDraw.Draw(m).text((3,h-14),str(f),fill='yellow'); o.paste(m,(i%C*w,i//C*h))
        o.save(f'{D}/o_{nome}.png'); print(nome,J("[Praca.p.act,Praca.p.hp,Praca.ocos.filter(e=>!e.morto).length].join()"),J("LOG.map(l=>(l[0]/2|0)+l[1]).join(' ')")[:1500],flush=True); return
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-crf','15','-preset','veryfast','-pix_fmt','yuv420p','-r',str(FPS),f'{D}/{nome}.tmp.mp4'],stdin=subprocess.PIPE)
    for f in range(ate):
        u=J("([f,v])=>{for(let i=0;i<2;i++)passo1(f*2+i,(f*2+i)/60);return v?quadro():''}",[f,f>=de])
        if u: ff.stdin.write(base64.b64decode(u.split(',')[1]))
    ff.stdin.close(); assert ff.wait()==0; os.replace(f'{D}/{nome}.tmp.mp4',f'{D}/{nome}.mp4')
    b=np.frombuffer(base64.b64decode(J("fimSom()")),np.int16).reshape(-1,2)[int(de/FPS*44100):int((ate/FPS+.8)*44100)]; w=wave.open(f'{D}/{nome}.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(44100); w.writeframes(b.tobytes()); w.close(); print(nome,ate-de,'pico %.2f'%(abs(b.astype(float)).max()/32767),J("LOG.map(l=>(l[0]/2|0)+l[1]).join(' ')")[:900],flush=True)
def f(pg):
    J=pg.evaluate; pg.mouse.click(300,300); J("Sound.unlock()"); pg.wait_for_function("Grava.B&&Grava.T",timeout=60000); J("Banda.carrega(Sound.ctx).then(()=>1)"); J(B); J(BASE)
    for a in sys.argv[2:]:
        if a=='olha': continue
        n,*c=a.split(':'); de,ate=(int(c[0]),int(c[1])) if c else (0,T[n]['n'])
        try: roda(pg,n,'olha' in sys.argv,de,ate)
        except Exception as e: print('FALHOU',a,str(e)[:500],flush=True)
if __name__=='__main__': session(f,LG,AL,f'file:///tmp/t2/{OR}.html')
