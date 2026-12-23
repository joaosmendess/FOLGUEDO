# Assa peças dos pacotes KayKit (Kay Lousberg, CC0): triângulos com a tinta do jogo mais próxima da textura
import sys,glob,os,json,base64,re; sys.path.insert(0,'/tmp')
from glb import G
import numpy as np
from PIL import Image
R='/home/claude/pac/armas/'
T=dict(re.findall(r"(\w+): '((?:[0-9a-f]{6} ?){5})'",open('/home/claude/praca/src/21_motor.js').read()))
def lab(c): c=np.asarray(c,float)/255; c=np.where(c>.04045,((c+.055)/1.055)**2.4,c/12.92); m=c@np.array([[.4124,.2126,.0193],[.3576,.7152,.1192],[.1805,.0722,.9505]])/np.array([.9505,1,1.089]); f=np.where(m>.008856,np.cbrt(m),7.787*m+16/116); return np.stack([116*f[...,1]-16,500*(f[...,0]-f[...,1]),200*(f[...,1]-f[...,2])],-1)
def acha(n): return [p for p in glob.glob(R+'**/'+n+'*.gl*',recursive=True) if '.git/' not in p and re.match(re.escape(n)+r'(\.gltf)?(\.glb|\.gltf)$',os.path.basename(p))][0]
def rot(q,v): u=q[:3]; t=2*np.cross(u,v); return v+q[3]*t+np.cross(u,t)
def peca(n,tintas):
    p=acha(n); g=G(p); j=g.j; im=None
    if j.get('images'):
        I=j['images'][0]
        if 'uri' in I: im=Image.open(os.path.join(os.path.dirname(p),I['uri']))
        else:
            import io; v=j['bufferViews'][I['bufferView']]; im=Image.open(io.BytesIO(g.bufs[0][v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]))
        im=np.asarray(im.convert('RGB'))
    P=[];N=[];C=[]
    def anda(i,M):
        nd=j['nodes'][i]; t=np.array(nd.get('translation',[0,0,0]),float); q=np.array(nd.get('rotation',[0,0,0,1]),float); s=np.array(nd.get('scale',[1,1,1]),float); f=lambda v,M=M:M(rot(q,v*s)+t); 
        if 'mesh' in nd:
            for pr in j['meshes'][nd['mesh']]['primitives']:
                a=pr['attributes']; v=np.stack([f(x) for x in g.acc(a['POSITION']).astype(float)]); uv=g.acc(a['TEXCOORD_0']).astype(float); ix=g.acc(pr['indices'])[:,0].astype(int) if 'indices' in pr else np.arange(len(v)); ct=uv[ix].reshape(-1,3,2).mean(1); H,W=im.shape[:2]; P.append(v[ix].reshape(-1,3,3)); C.append(im[np.clip((ct[:,1]%1*H).astype(int),0,H-1),np.clip((ct[:,0]%1*W).astype(int),0,W-1)])
        for c in nd.get('children',[]): anda(c,f)
    for r in j['scenes'][j.get('scene',0)]['nodes']: anda(r,lambda v:v)
    P=np.concatenate(P); C=np.concatenate(C); names=list(tintas); L=np.stack([lab([[int(h[k:k+2],16) for k in(0,2,4)] for h in T[t].split()]) for t in names]); d=np.linalg.norm(lab(C)[:,None,None,:]-L[None],axis=-1)[:,:,1:4].min(-1); m=d.argmin(1)
    b=np.round(P.reshape(-1,9)*4000).astype('<i2').tobytes(); print(n,len(P),'tri',P.reshape(-1,3).min(0).round(2),P.reshape(-1,3).max(0).round(2),{names[k]:int((m==k).sum()) for k in set(m)})
    return dict(n=len(P),t=names,m=base64.b64encode(m.astype('u1').tobytes()).decode(),p=base64.b64encode(b).decode())
if __name__=='__main__':
    B=('aco','ouro','couro','madeira','rubro','anil','ferro','branco','mata','laranja','roxo','cabelo'); A={}
    for n in sys.argv[1:] or ['sword_1handed','sword_2handed','sword_2handed_color','dagger','axe_1handed','axe_2handed','staff','wand','shield_round_color','shield_round_barbarian','shield_badge_color','Skeleton_Blade','Skeleton_Staff','banner_patternA_red','banner_triple_red','banner_thin_red','banner_shield_red','banner_patternC_yellow']:
        try: A[n]=peca(n,B)
        except Exception as e: print(n,'ERRO',repr(e)[:120])
    open('/tmp/pecas.js','w').write('const PECAS = '+json.dumps(A,separators=(',',':'))+';')
