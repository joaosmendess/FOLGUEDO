# Corta, equilibra e embute os sons gravados (Kenney CC0 e VCSL CC0)
import subprocess,glob,os,re,base64,numpy as np
K='/home/claude/ext/som/'; V='/home/claude/ext/abertos/vcsl/'; SR=44100
P={os.path.basename(f)[:-4]:f for f in glob.glob(K+'**/*.ogg',recursive=True)}
def n(b,ix): return [f'{b}_{i:03d}' for i in ix]
# id: (arquivos, brilho em dB acima de 900 Hz, duração máxima)
G={'mato':(n('footstep_grass',range(5)),7,.2),'pedra':(n('footstep_concrete',range(5)),8,.2),'terra':(['footstep00','footstep01','footstep02','footstep07','footstep08'],2,.2),'madeira':(n('footstep_wood',range(5)),12,.2),'areia':(n('footstep_snow',range(4)),6,.2),
'corte':(['chop','knifeSlice2','knifeSlice'],0,.3),'soco':(n('impactPunch_medium',range(5)),5,.25),'socoF':(n('impactPunch_heavy',range(4)),4,.32),'pau':(n('impactWood_medium',range(5)),4,.2),'pauF':(n('impactWood_heavy',[0,1,3,4]),9,.25),'pauL':(n('impactWood_light',range(4)),2,.12),'tabua':(n('impactPlank_medium',range(5)),6,.25),
'ferro':(n('impactMetal_medium',[0,1,3,4]),0,.3),'ferroL':(n('impactMetal_light',range(5)),0,.4),'lata':(n('impactTin_medium',[0,1,3]),2,.25),'sinoG':(n('impactBell_heavy',[0,1]),0,1.2),'vidro':(n('impactGlass_light',range(4)),0,.2),'vidroG':(n('impactGlass_medium',[1,3,4]),2,.3),'louca':(n('impactPlate_light',range(5)),0,.25),
'chao':(n('impactSoft_heavy',range(4)),10,.35),'chaoL':(n('impactSoft_medium',range(4)),10,.2),'entulho':(n('impactMining',range(5)),6,.55),'pano':(['cloth1','cloth2','cloth3'],5,.4),'cinto':(['clothBelt2','beltHandle1'],-3,.4),'saca':(['drawKnife3','drawKnife2'],0,.35),
'livro':(['bookFlip2','bookFlip3','bookFlip1'],0,.4),'livroP':(['bookPlace1','bookPlace2','bookPlace3'],0,.2),'moeda':(['handleCoins2','handleCoins'],-2,.5),'tranca':(['metalLatch','metalClick'],-3,.35),'porta':(['doorOpen_1','doorOpen_2'],0,1.1),'range':(['creak1','creak2','creak3'],0,.7),'couro':(['dropLeather','handleSmallLeather'],3,.3)}
def le(f,fx=None): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f]+(['-af',fx] if fx else [])+['-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
def peso(x):  # quanto o ouvido percebe (curva A) na janela mais forte de 60 ms
    y=np.pad(x,(0,4096)); S=np.fft.rfft(y); f=np.fft.rfftfreq(len(y),1/SR)+1e-9; A=12194**2*f**4/((f*f+20.6**2)*np.sqrt((f*f+107.7**2)*(f*f+737.9**2))*(f*f+12194**2))*1.2589
    z=np.fft.irfft(S*A)[:len(x)]; w=int(.06*SR); c=np.cumsum(np.r_[np.zeros(w),z**2]); return np.sqrt((c[w:]-c[:-w]).max()/w)
def poe(x,dur,alvo=None,lim=.92,pre=.03):
    pk=abs(x).max(); i=max(0,np.argmax(abs(x)>pk*pre)-40); x=x[i:i+int(dur*SR)].copy(); k=np.nonzero(abs(x)>abs(x).max()*.004)[0][-1]; x=x[:k+200]; m=min(int(.03*SR),len(x)//3); x[-m:]*=np.linspace(1,0,m)**2; x[:16]*=np.linspace(0,1,16)
    g=alvo/peso(x) if alvo else 1; g=min(g,lim/abs(x).max()*1.35); x=x*g; p=abs(x)>lim*.8; x[p]=np.sign(x[p])*lim*(.8+.2*np.tanh((abs(x[p])/lim-.8)/.2)); return x
def mp3(x,br): return base64.b64encode(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ac','1','-ar',str(SR),'-i','-','-ac','1','-b:a',br,'-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=np.r_[x,np.zeros(1300)].astype(np.float32).tobytes(),capture_output=True,check=True).stdout).decode()
def main():
    o=["/* Sons gravados: Kenney (Impact Sounds, RPG Audio), domínio público CC0 */\nconst GRAVADO = {"]; T=0
    for k,(L,br,d) in G.items():
        q=[]
        for f in L:
            x=le(P[f],f'treble=g={br}:f=900' if br else None); x=poe(x,d,.13,pre=.35 if f in('knifeSlice','drawKnife3') else .03); b=mp3(x,'64k'); q.append(b); T+=len(b)
        o.append(f"{k}:[{','.join(repr(b) for b in q)}],")
    o.append('};')
    # batidas irmãs das que a trilha já usa: mesma gravação, outra pancada
    src=open('/home/claude/praca/src/02b_amostras.js').read(); A={k:base64.b64decode(b) for k,b in re.findall(r"^'([a-z0-9]+)':\[0,'([^']+)'",src,re.M)}
    I='Idiophones/Struck Idiophones/'; M='Membranophones/Struck Membranophones/'
    IR={'bac':[M+'Frame Drum/HDrumS_HitMuted_v3_rr2_Sum.wav'],'tri':[I+'Triangles/Triangle3_Hit_v1_rr2_Mid.wav'],'trm':[I+'Triangles/Triangle3_HitFM_v1_rr1_Mid.wav'],'trf':[I+'Triangles/Triangle3_HitM_v2_rr2_Mid.wav',I+'Triangles/Triangle3_HitM_v1_rr1_Mid.wav'],'pan':[I+'Tambourine 1/Tamb1_Hit_v1_rr1_Mid.wav'],'gan':[I+'Shaker, Small/Mid_ShakerDouble_Down_rr2.wav'],'gau':[I+'Shaker, Small/Mid_ShakerDouble_Up_rr2.wav'],'ago':[I+'Agogo Bells/Agogo_High_v2_rr1_Mid.wav'],'agb':[I+'Agogo Bells/Agogo_Low_v1_rr1_Mid.wav'],'pal':[I+'Claps/Clap_rr2.wav',I+'Claps/Clap_rr4.wav'],'zabm':[M+'Bass Drum 3 - Legacy/bdrum_muted_mp_rr2.wav',M+'Bass Drum 3 - Legacy/bdrum_muted_mp_rr1.wav']}
    o.append("/* Percussão: VCSL (Versilian Studios), CC0. Outras pancadas dos mesmos instrumentos */\nconst BATIDA2 = {")
    for k,L in IR.items():
        a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','-','-ac','1','-ar',str(SR),'-f','f32le','-'],input=A[k],capture_output=True).stdout,np.float32); q=[]
        for f in L:
            if not os.path.exists(V+f): print('falta',f); continue
            x=le(V+f); y=poe(x,len(a)/SR,None,lim=9); y=y*peso(a)/peso(y); s=abs(y).max(); y=y*min(1,.98/s); b=mp3(y,'64k'); q.append(b); T+=len(b); print(k,f.split('/')[-1],round(len(y)/SR,2),'de',round(len(a)/SR,2),'pico',round(s,2))
        if q: o.append(f"{k}:[{','.join(repr(b) for b in q)}],")
    o.append('};'); open('/home/claude/praca/src/02d_gravados.js','w').write('\n'.join(o)); print(T//1024,'KB em base64',sum(len(v[0]) for v in G.values()),'sons')
main()
