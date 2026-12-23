# monta.py h|v  (corta no compasso: 1 tempo = 15 quadros)
import sys,base64,subprocess,wave,os,json
sys.path.insert(0,'/home/claude/praca')
import numpy as np
from run import session
from scipy.signal import lfilter
OR=sys.argv[1]; D='/tmp/t2/'+OR; SR=44100; L=json.load(open('/tmp/t2/ordem_'+OR+'.json')); MU=json.load(open('/tmp/t2/musica_'+OR+'.json'))
dur=[(b-a)/30 for n,a,b,*_ in L]; ini=np.r_[0,np.cumsum(dur)]; TOT=float(ini[-1]); print('total',TOT)
M=[[n,a*.5,b*.5,f] for n,a,b,f,_ in MU]; ALVO=[q[4] for q in MU]
if '--musica' in sys.argv or not os.path.exists(f'{D}/musica.npy'):
    def f(pg):
        J=pg.evaluate; pg.mouse.click(400,300); J("Sound.unlock()"); pg.wait_for_function("Grava.B&&Grava.T",timeout=60000); J("Banda.carrega(Sound.ctx).then(()=>1)"); J("Music.tick=()=>{};window.simT=0;0")
        b=J("""async([M,tot])=>{const c=new OfflineAudioContext(2,Math.ceil((tot+3)*44100),44100),S=Sound,q=S.ctx;S.ctx=c;const IR=Sala(c);for(const [n,a,b,f] of M){const g=c.createGain();g.gain.setValueAtTime(1,0);g.gain.setValueAtTime(1,Math.max(0,b));g.gain.linearRampToValueAtTime(0,b+f);g.connect(c.destination);const C=new Conjunto(c,n,g,a+.001,Banda.B,IR);C.ate(b+f)}S.ctx=q;const B=await c.startRendering(),L=B.getChannelData(0),R=B.getChannelData(1),o=new Float32Array(L.length*2);for(let i=0;i<L.length;i++){o[i*2]=L[i];o[i*2+1]=R[i]}const u=new Uint8Array(o.buffer);let s='';for(let i=0;i<u.length;i+=8190)s+=btoa(String.fromCharCode(...u.subarray(i,i+8190)));return s}""",[M,TOT]); np.save(f'{D}/musica.npy',np.frombuffer(base64.b64decode(b),np.float32).reshape(-1,2))
    session(f,960,540,'file:///tmp/t2/h.html')
m=np.load(f'{D}/musica.npy').astype(np.float64); N=int(TOT*SR)+SR; m=np.pad(m,((0,max(0,N-len(m))),(0,0)))[:N]; db=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
mm=np.zeros_like(m)
for (n,a,b,f),al in zip(M,ALVO): i,j=int(a*SR),min(N,int((b+f)*SR)); mm[i:j]+=m[i:j]*10**((al-db(m[i:int(min(b,TOT)*SR)]))/20)
fx=np.zeros((N,2)); os.makedirs(D+'/c',exist_ok=True); lst=open(D+'/lista.txt','w'); vf=[]
for q,(n,a,b,*g) in enumerate(L):
    g=g[0] if g else 1; k=int(ini[q]*SR)
    if n=='preto': subprocess.run(['ffmpeg','-y','-loglevel','error','-f','lavfi','-i','color=c=0x07040f:s='+('1080x1920' if OR=='v' else '1920x1080')+':r=30','-frames:v',str(b-a),'-c:v','libx264','-crf','14','-preset','veryfast','-pix_fmt','yuv420p',f'{D}/c/{q:02d}.mp4'],check=True)
    else:
        subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',f'{a/30:.4f}','-i',f'{D}/{n}.mp4','-frames:v',str(b-a),'-vf','eq=brightness=0.015:saturation=1.06:gamma=1.06','-c:v','libx264','-crf','14','-preset','veryfast','-pix_fmt','yuv420p','-r','30',f'{D}/c/{q:02d}.mp4'],check=True)
        w=wave.open(f'{D}/{n}.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2)/32768; x=x[int(a/30*SR):int((b/30+.4)*SR)].copy(); r=min(int(.4*SR),len(x)); x[-r:]*=np.linspace(1,0,r)[:,None]**2; s=int(.006*SR); x[:s]*=np.linspace(0,1,s)[:,None]; e=min(N,k+len(x)); fx[k:e]+=x[:e-k]*g*.95
    lst.write(f"file '{D}/c/{q:02d}.mp4'\n")
lst.close()
env=np.convolve(np.abs(fx).max(1),np.ones(int(.03*SR))/int(.03*SR),'same'); a=np.exp(-1/(.16*SR)); env=np.maximum(env,lfilter([1-a],[1,-a],env)); y=mm/(1+1.4*env)[:,None]+fx; y=y[:int(TOT*SR)]; y[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]; y=np.tanh(y*1.2)/1.05
w=wave.open(f'{D}/mix.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); w.close()
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{D}/lista.txt','-c','copy',f'{D}/video.mp4'],check=True)
g=subprocess.run(['ffmpeg','-i',f'{D}/mix.wav','-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr; I=float([l for l in g.split('\n') if ' I: ' in l][-1].split()[1]); G=-14-I; print('volume',I,'ganho',G)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{D}/video.mp4','-i',f'{D}/mix.wav','-map','0:v','-map','1:a','-c:v','libx264','-preset','slow','-profile:v','high','-crf','17','-maxrate',('18M' if OR=='v' else '19M'),'-bufsize','19M','-pix_fmt','yuv420p','-af',f'volume={G}dB,alimiter=limit=.72:level=0:attack=3:release=60','-ar','48000','-c:a','aac','-b:a','224k','-shortest','-movflags','+faststart',f'{D}/SAIDA.mp4'],check=True)
