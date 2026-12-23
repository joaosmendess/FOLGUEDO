# Movimentos novos: UAL 1/2 (Quaternius) e KayKit Character Animations (Kay Lousberg), ambos CC0
import re,sys,json; sys.argv=['x']
src=open('/home/claude/praca/assa_gente.py').read(); corte=src.index("out={}; tot=0"); exec(src[:corte])
import glob
OSU=list(OS); KM=['hips','spine','spine','chest','head','head','chest','upperarm.l','lowerarm.l','hand.l','chest','upperarm.r','lowerarm.r','hand.r','upperleg.l','lowerleg.l','foot.l','toes.l','upperleg.r','lowerleg.r','foot.r','toes.r']
KD='/home/claude/pac/kay/KayKit_Character_Animations_1.1/Animations/gltf/Rig_Medium/Rig_Medium_'
class K(F):
    def mundo(s,n,ts):
        global OS; OS=KM
        try: return F.mundo(s,n,ts)
        finally: OS=OSU
Ks={x:K(KD+x+'.glb') for x in('CombatMelee','General','MovementAdvanced','MovementBasic','Special','Simulation','CombatRanged')}
kT=Ks['General'].mundo('T-Pose',np.array([0.])); KQ=np.array([q[0] for p,q in kT]); KP=np.array([p[0] for p,q in kT]); ESC=.62*BP[0][1]/KP[0][1]
def nlerp(a,b,k): b=np.where((a*b).sum(-1,keepdims=True)<0,-b,b); r=a+(b-a)*k; return r/np.linalg.norm(r,axis=-1,keepdims=True)
def assa(f,n,lp,fps=30,t0=0,t1=None):
    d=f.dur(n); a=t0; b=t1 or d; N=max(2,round((b-a)*fps)+(0 if lp else 1)); ts=a+np.arange(N)*((b-a)/N if lp else (b-a)/(N-1)); W=f.mundo(n,ts); kk=isinstance(f,K); Q0=KQ if kk else BQ
    q=np.stack([qm(w[1],np.tile(conj(Q0[i]),(N,1))) for i,w in enumerate(W)],1); pel=(W[0][0]-(KP if kk else BP)[0])*(ESC if kk else 1)
    if kk: # espinha com três ossos no lugar de dois; pescoço entre o peito e a cabeça
        q[:,2]=nlerp(q[:,1],q[:,3],.5); q[:,4]=nlerp(q[:,3],q[:,5],.5)
    for i in range(1,N): q[i]*=np.where((q[i]*q[i-1]).sum(-1,keepdims=True)<0,-1,1)
    return dict(q=q,p=pel,d=b-a,l=lp,n=N)
def grava(M,arq,var='MOV',cab=''):
    out={}; tot=0
    for k,m in M.items():
        N=m['n']; b=np.concatenate([np.round(m['q'].reshape(N,-1)*32767),np.round(np.clip(m['p'],-3.9,3.9)*8000)],1).astype('<i2').tobytes(); out[k]=dict(n=N,d=round(float(m['d']),3),l=m['l'],b=base64.b64encode(b).decode()); tot+=len(b)
    open(arq,'w').write(cab+f"const {var} = "+json.dumps(out,separators=(',',':'))+";\n"); print(len(M),'clipes',tot//1024*4//3,'KB')
if __name__=='__main__':
    M={}
    for a,f in Ks.items():
        for n in f.A:
            if 'T-Pose' in n or f.dur(n)<=.05 or a=='CombatRanged': continue
            M['k_'+n]=assa(f,n,0,20)
    for n in ('Sword_Attack','Sword_Heavy_Combo','Sword_Dash','Sword_Regular_Combo','Slide_Start','Shield_Dash','PickUp_Table','Roll','Jump_Land'): M['u_'+n]=assa(U1 if n in U1.A else U2,n,0,20)
    grava(M,'/tmp/todos.js','MOVX')
