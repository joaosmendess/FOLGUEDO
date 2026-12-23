# Assa os movimentos (Universal Animation Library 1 e 2, Quaternius, CC0): giro de cada osso em relação à pose em T
import sys; sys.path.insert(0,'/tmp')
from glb import G
import numpy as np, base64, json
OS=['pelvis','spine_01','spine_02','spine_03','neck_01','Head']+[b+s for s in('_l','_r') for b in('clavicle','upperarm','lowerarm','hand')]+[b+s for s in('_l','_r') for b in('thigh','calf','foot','ball')]
def qm(a,b): ax,ay,az,aw=np.moveaxis(a,-1,0); bx,by,bz,bw=np.moveaxis(b,-1,0); return np.stack([aw*bx+ax*bw+ay*bz-az*by,aw*by-ax*bz+ay*bw+az*bx,aw*bz+ax*by-ay*bx+az*bw,aw*bw-ax*bx-ay*by-az*bz],-1)
def rot(q,v): u=q[...,:3]; w=q[...,3:]; t=2*np.cross(u,v); return v+w*t+np.cross(u,t)
conj=lambda q:q*np.array([-1,-1,-1,1.])
class F:
    def __init__(s,p):
        s.g=G(p); s.N=s.g.j['nodes']; s.pa={c:i for i,n in enumerate(s.N) for c in n.get('children',[])}; s.ix={n.get('name'):i for i,n in enumerate(s.N)}; s.A={a['name']:a for a in s.g.j['animations']}
    def mundo(s,nome,ts):
        a=s.A[nome]; ch={(c['target']['node'],c['target']['path']):(s.g.acc(a['samplers'][c['sampler']]['input'])[:,0],s.g.acc(a['samplers'][c['sampler']]['output']).astype(float)) for c in a['channels']}
        def val(i,p,d):
            if (i,p) not in ch: return np.tile(np.array(s.N[i].get(p,d),float),(len(ts),1))
            T,V=ch[(i,p)]; k=np.clip(np.searchsorted(T,ts,'right')-1,0,len(T)-2) if len(T)>1 else np.zeros(len(ts),int)
            if len(T)==1: return np.tile(V[0],(len(ts),1))
            u=np.clip((ts-T[k])/(T[k+1]-T[k]),0,1)[:,None]; A,B=V[k],V[k+1].copy()
            if p=='rotation': sg=np.sign((A*B).sum(1,keepdims=True)); sg[sg==0]=1; r=A+(B*sg-A)*u; return r/np.linalg.norm(r,axis=1,keepdims=True)
            return A+(B-A)*u
        M={}
        def w(i):
            if i in M: return M[i]
            t=val(i,'translation',[0,0,0]); q=val(i,'rotation',[0,0,0,1])
            if i in s.pa: P,Q=w(s.pa[i]); t=P+rot(Q,t); q=qm(Q,q)
            M[i]=(t,q); return M[i]
        return [w(s.ix[o]) for o in OS]
    def dur(s,n): return max(s.g.j['accessors'][x['input']]['max'][0] for x in s.A[n]['samplers'])
U1,U2=F('/tmp/ual/ual1d.glb'),F('/tmp/ual/ual2d.glb')
T=U1.mundo('A_TPose',np.array([0.])); BP=np.array([p[0] for p,q in T]); BQ=np.array([q[0] for p,q in T]); print(dict(zip(OS,np.round(BP,3).tolist())))
FPS=20
# nome no jogo: (arquivo, clipe, inicio, fim, repete)
C={'parado':(U1,'Idle_Loop',1),'fala':(U1,'Idle_Talking_Loop',1),'anda':(U1,'Walk_Loop',1),'corre':(U1,'Jog_Fwd_Loop',1),'dispara':(U1,'Sprint_Loop',1),'rola':(U1,'Roll',0),'guarda0':(U1,'Sword_Idle',1),'golpeG':(U1,'Sword_Attack',0),'leva':(U1,'Hit_Chest',0),'levaC':(U1,'Hit_Head',0),'morre':(U1,'Death01',0),'danca':(U1,'Dance_Loop',1),'mexe':(U1,'Interact',0),'magia':(U1,'Spell_Simple_Shoot',0),'magia0':(U1,'Spell_Simple_Idle_Loop',1),'tocha':(U1,'Idle_Torch_Loop',1),'senta':(U1,'Sitting_Idle_Loop',1),'agacha':(U1,'Crouch_Fwd_Loop',1),
'gA':(U2,'Sword_Regular_A',0),'gAr':(U2,'Sword_Regular_A_Rec',0),'gB':(U2,'Sword_Regular_B',0),'gBr':(U2,'Sword_Regular_B_Rec',0),'gC':(U2,'Sword_Regular_C',0),'pesado':(U2,'Sword_Heavy_Combo',0),'corta':(U2,'Sword_Dash',0),'bloq':(U2,'Sword_Block',0),'escudo':(U2,'Idle_Shield_Loop',1),'quebra':(U2,'Idle_Shield_Break',0),'empurra':(U2,'Shield_OneShot',0),'voa':(U2,'Hit_Knockback',0),'levanta':(U2,'LayToIdle',0),'bebe':(U2,'Consume',0),'chama':(U2,'Idle_Rail_Call',1),'lanterna':(U2,'Idle_Lantern_Loop',1),'bracos':(U2,'Idle_FoldArms_Loop',1),'zumbi':(U2,'Zombie_Walk_Fwd_Loop',1),'zumbi0':(U2,'Zombie_Idle_Loop',1),'arranha':(U2,'Zombie_Scratch',0),'racha':(U2,'TreeChopping_Loop',1),'lanca':(U2,'OverhandThrow',0)}
out={}; tot=0
for k,(f,n,lp) in C.items():
    d=f.dur(n); N=max(2,round(d*FPS)+(0 if lp else 1)); ts=np.arange(N)*(d/N if lp else d/(N-1)); W=f.mundo(n,ts); q=np.stack([qm(w[1],np.tile(conj(BQ[i]),(N,1))) for i,w in enumerate(W)],1)
    for i in range(1,N): q[i]*=np.where((q[i]*q[i-1]).sum(-1,keepdims=True)<0,-1,1)
    pel=W[0][0]-BP[0]; b=np.concatenate([np.round(q.reshape(N,-1)*32767),np.round(np.clip(pel,-3.9,3.9)*8000)],1).astype('<i2').tobytes(); out[k]=dict(n=N,d=round(float(d),3),l=lp,b=base64.b64encode(b).decode()); tot+=len(b)
    print(k,n,N,'pelvis',np.round(pel.min(0),2),np.round(pel.max(0),2))
print(tot/1024,'KB')
open('/home/claude/praca/src/20_movimentos.js','w').write("/* Movimentos: Universal Animation Library 1 e 2, de Quaternius (quaternius.com), CC0 1.0 */\nconst OSSOS = "+json.dumps([o.replace('_01','') for o in OS])+";\nconst POSE_T = "+json.dumps(np.round(BP,4).tolist())+";\nconst MOV = "+json.dumps(out,separators=(',',':'))+";\n")
