import sys; sys.argv=['x','nada']; exec(open('/tmp/boi_fazer.py').read().replace('perp*(1.2-.5*u[:,None])','perp*(1.9-.9*u[:,None])').replace('(np.sin(u*2.1)*.95),1.75*u**1.15,.30*u+.25*u*u','(np.sin(u*2.3)*.62),2.05*u**1.1,.10*u-.25*u*u'))
ESC_=1.62/B[:,1].max()*1.35; print('escala',ESC_)
usa=sorted({JN.index(x) for x in set(dom)}|set(np.unique(J[Wt>.04]))); rm={u:i for i,u in enumerate(usa)}; print(len(usa),'ossos')
# matrizes relativas à pose de base
W0=mundo({}); 
def mats(P):
    W=mundo(P); return np.stack([W[sk['joints'][u]]@IB[u] for u in usa])
# a pose de base (B) usa o esqueleto parado; os vértices guardam V4 (antes da pele)
def m2q(R):
    from math import sqrt
    U,_,Vt=np.linalg.svd(R); R=U@Vt; t=np.trace(R)
    if t>0: s=sqrt(t+1)*2; q=[(R[2,1]-R[1,2])/s,(R[0,2]-R[2,0])/s,(R[1,0]-R[0,1])/s,s/4]
    else:
        i=int(np.argmax(np.diag(R))); j=(i+1)%3; k=(i+2)%3; s=sqrt(max(1e-9,1+R[i,i]-R[j,j]-R[k,k]))*2; q=[0]*4; q[i]=s/4; q[j]=(R[j,i]+R[i,j])/s; q[k]=(R[k,i]+R[i,k])/s; q[3]=(R[k,j]-R[j,k])/s
    return np.array(q)
IB0=np.stack([W0[sk['joints'][u]]@IB[u] for u in usa]); IV=np.linalg.inv(IB0)
CL={}
for k,nome,fps in (('parado','Idle',10),('anda','Walk',18),('corre','Gallop',20),('baixa','Idle_Headlow',10)):
    D=dur(nome); n=round(D*fps); L=[]; ant=None
    for i in range(n):
        M=mats(pose(nome,D*i/n))@IV; r=[]
        for b in range(len(usa)):
            q=m2q(M[b,:3,:3]); 
            if ant is not None and q@ant[b]<0: q=-q
            r.append(q)
        ant=r; L.append(np.concatenate([np.concatenate([np.round(q*32767),np.round(M[b,:3,3]*ESC_*4000)]) for b,q in enumerate(r)]))
    a=np.array(L); print(k,n,np.abs(a).max()); CL[k]=dict(n=n,d=round(D,3),b=base64.b64encode(a.astype('<i2').tobytes()).decode())
    sc=[np.linalg.svd(M[b,:3,:3])[1] for b in range(len(usa))]; print(np.min(sc),np.max(sc))
# malha: material por face; 0 pele 1 branco 2 ouro 3 olho 4 focinho 5 veludo 6 gola 7 perna(tornozeleira) 8 rabo
def mt(i):
    reg,mat=fd[i],MTn[i]; by=B[F[i],1].mean()
    if mat=='Eye_Black': return 3
    if mat in('Eye_White',): return 1
    if mat in('Horns','Hooves'): return 2
    if mat=='Muzzle': return 4
    if (reg in PANO and by>1.55) or (reg[-2:] in('.L','.R') and 'UpperLeg' in reg and by>2.25): return 5
    if reg.startswith('Tail'): return 8 if mat=='Main_Light' else 1
    if reg=='Head': return 1
    if reg.startswith('Neck'): return 6
    return 7
fm=[mt(i) for i in range(len(F))]; key={}; vs=[]; fs=[]
nv=np.zeros_like(B); 
for a,b,c in F: n=np.cross(B[b]-B[a],B[c]-B[a]); nv[a]+=n; nv[b]+=n; nv[c]+=n
nv/=np.linalg.norm(nv,axis=1,keepdims=True)+1e-9
for i,f in enumerate(F):
    for v in f:
        o=np.argsort(-Wt[v])[:2]; b0,b1=rm.get(J[v][o[0]],0),rm.get(J[v][o[1]],0); w=Wt[v][o[0]]/(Wt[v][o[0]]+Wt[v][o[1]]+1e-9)
        k=(tuple(np.round(B[v],3)),fm[i])
        if k not in key: key[k]=len(vs); vs.append([*np.round(B[v]*ESC_*4000),*np.round(nv[v]*100),fm[i],b0,b1,round(w*100)])
        fs.append(key[k])
vs=np.array(vs); print('verts',len(vs),'tris',len(fs)//3,'caixa',B.min(0)*ESC_,B.max(0)*ESC_)
json.dump(0,open('/dev/null','w')); hb=[usa.index(JN.index(x)) for x in ('Head','Torso','Torso2','Torso3','Back','Neck3')]
open('/home/claude/praca/src/24_boi_dados.js','w').write("/* Boi: movimento e corpo do touro de Quaternius (Ultimate Animated Animals), CC0 1.0 */\nconst BOI3 = "+json.dumps(dict(esc=float(ESC_),v=base64.b64encode(vs.astype('<i2').tobytes()).decode(),f=base64.b64encode(np.array(fs).astype('<u2').tobytes()).decode(),ossos=len(usa),nomes=[JN[u] for u in usa],mov=CL),separators=(',',':'))+";\n")
import os; print(os.path.getsize('/home/claude/praca/src/24_boi_dados.js')//1024,'KB')
