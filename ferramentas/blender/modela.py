# Figurino do folguedo, modelado no Blender (bpy). Medidas na pose em T do jogo: x lado, y cima, z frente.
import bpy,bmesh,math,json,base64,sys,random
import numpy as np
from mathutils import Vector
TAU=math.tau; H=np.array([0,1.526,.011]); R=.188   # centro e raio da cabeça
sin,cos=math.sin,math.cos
def lerp(a,b,t): return a+(b-a)*t
def cl(x,a=0,b=1): return max(a,min(b,x))
class P:
    """Peça: vértices, faces com tinta, vento (w) e quanto segue o osso principal (k)"""
    def __init__(s,ang=40): s.v=[];s.f=[];s.m=[];s.w=[];s.k=[];s.ang=ang;s.sub=0
    def vt(s,p,w=0,k=1): s.v.append(tuple(map(float,p)));s.w.append(w);s.k.append(k);return len(s.v)-1
    def fc(s,ix,m): s.f.append(tuple(ix));s.m.append(m)
    def grade(s,fn,U,V,m,fecha=False,w=None,k=None):
        """fn(i,j) -> ponto; malha U x V; m(i,j) -> tinta ou None (buraco)"""
        g=[[s.vt(fn(i,j),w(i,j) if w else 0,k(i,j) if k else 1) for j in range(V if fecha else V+1)] for i in range(U+1)]
        for i in range(U):
            for j in range(V):
                t=m(i,j) if callable(m) else m
                if t: j1=(j+1)%V if fecha else j+1; s.fc((g[i][j],g[i][j1],g[i+1][j1],g[i+1][j]),t)
        return g
    def torno(s,perf,N,m,c=(0,0,0),ex=1,ez=1,onda=None,tampa=False,w=None,k=None):
        """perfil [(raio,y)] girado"""
        def fn(i,j):
            r,y=perf[i]; a=j/N*TAU
            if onda: r,y=onda(r,y,a,i)
            return (c[0]+sin(a)*r*ex,c[1]+y,c[2]+cos(a)*r*ez)
        g=s.grade(fn,len(perf)-1,N,m,True,w,k)
        if tampa:
            i=len(perf)-1; q=s.vt((c[0],c[1]+perf[i][1],c[2])); t=m(i-1,0) if callable(m) else m
            for j in range(N): s.fc((g[i][j],g[i][(j+1)%N],q),t)
        return s
    def fita(s,pts,larg,lado,m,w=None,k=None,ponta=0):
        """tira que passa por pts; lado(i) = direção da largura"""
        n=len(pts); A=[]
        for i,p in enumerate(pts):
            l=larg(i/(n-1)) if callable(larg) else larg; d=np.array(lado(i) if callable(lado) else lado,float); d=d/np.linalg.norm(d); ww=w(i/(n-1)) if w else 0; kk=k(i/(n-1)) if k else 1
            A.append((s.vt(np.array(p)-d*l,ww,kk),s.vt(np.array(p)+d*l,ww,kk)))
        for i in range(n-1): s.fc((A[i][0],A[i][1],A[i+1][1],A[i+1][0]),m(i) if callable(m) else m)
        if ponta:
            q=s.vt(np.array(pts[-1])+(np.array(pts[-1])-np.array(pts[-2]))*ponta,w(1) if w else 0,k(1) if k else 1); s.fc((A[-1][0],A[-1][1],q),m(n-2) if callable(m) else m)
        return s
    def espelho(s,c,n,r,m='espelho',aro='ouro',N=6,k=1,w=0,giro=0,alto=.35):
        """espelhinho: disco com aro, um pouco saltado"""
        n=np.array(n,float);n/=np.linalg.norm(n);u=np.cross([0,1,0] if abs(n[1])<.9 else [1,0,0],n);u/=np.linalg.norm(u);v=np.cross(n,u);c=np.array(c,float)
        def an(rr,h): return [s.vt(c+n*h+(u*cos(i/N*TAU+giro)+v*sin(i/N*TAU+giro))*rr,w,k) for i in range(N)]
        a=an(r*1.38,0);b=an(r*1.05,r*alto);d=an(r,r*alto)
        for i in range(N):
            j=(i+1)%N
            if aro: s.fc((a[i],a[j],b[j],b[i]),aro)
        s.fc(tuple(d),m); return s
    def caixa(s,c,h,m,chanfro=0,giro=None,k=1,w=0):
        c=np.array(c,float); b=bmesh.new(); bmesh.ops.create_cube(b,size=2)
        for v in b.verts: v.co=Vector((v.co.x*h[0],v.co.y*h[1],v.co.z*h[2]))
        if chanfro: bmesh.ops.bevel(b,geom=b.edges[:],offset=chanfro,segments=1,affect='EDGES')
        i0=len(s.v); b.verts.ensure_lookup_table()
        for v in b.verts:
            p=np.array(v.co)
            if giro: p=np.array(giro(p))
            s.vt(c+p,w,k)
        for f in b.faces: s.fc([i0+v.index for v in f.verts],m)
        b.free(); return s
    def bola(s,c,r,m,N=8,K=5,k=1,w=0):
        r=(r,r,r) if not hasattr(r,'__len__') else r
        s.torno([(sin(max(.02,i/K*math.pi))*1,-cos(i/K*math.pi)) for i in range(K+1)],N,m,w=lambda i,j:w,k=lambda i,j:k)
        n=(K+1)*N
        for i in range(len(s.v)-n,len(s.v)): x,y,z=s.v[i]; s.v[i]=(c[0]+x*r[0],c[1]+y*r[1],c[2]+z*r[2])
        return s
    def placa(s,cont,z0,z1,m,lat,k=1,curva=None,frente=True,tras=True):
        """recorte: contorno (x,y) com espessura em z"""
        g=curva or (lambda x,y,z:(x,y,z)); a=[s.vt(g(x,y,z1),0,k) for x,y in cont]; b=[s.vt(g(x,y,z0),0,k) for x,y in cont]; n=len(cont)
        if frente: s.fc(a,m)
        if tras: s.fc(b[::-1],m)
        for i in range(n): j=(i+1)%n; s.fc((a[i],b[i],b[j],a[j]),lat)
        return s
    def move(s,f,i0=0):
        for i in range(i0,len(s.v)): s.v[i]=tuple(map(float,f(*s.v[i])))
        return s
def malha(n,p):
    """vira malha do Blender (z para cima) com tintas, vento e peso"""
    me=bpy.data.meshes.new(n); me.from_pydata([(x,-z,y) for x,y,z in p.v],[],p.f); nomes=sorted(set(p.m))
    for t in nomes: me.materials.append(bpy.data.materials.get(t) or bpy.data.materials.new(t))
    for f,t in zip(me.polygons,p.m): f.material_index=nomes.index(t)
    for nm,L in (('w',p.w),('k',p.k)): me.attributes.new(nm,'FLOAT','POINT').data.foreach_set('value',L)
    o=bpy.data.objects.new(n,me); bpy.context.scene.collection.objects.link(o); return o
def aplica(o,tipo,**kw):
    m=o.modifiers.new(tipo,tipo)
    for a,b in kw.items(): setattr(m,a,b)
    bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier=m.name); return o
def solta(o,ang):
    """acerta o lado das faces fechadas, suaviza por ângulo e devolve triângulos"""
    me=o.data; bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(ang)); 
    dg=bpy.context.evaluated_depsgraph_get(); ev=o.evaluated_get(dg); me=ev.to_mesh(); me.calc_loop_triangles(); cn=me.corner_normals; W=[d.value for d in me.attributes['w'].data]; Kk=[d.value for d in me.attributes['k'].data]; nomes=[m.name for m in o.data.materials]
    V={};L=[];I=[];M=[]
    for t in me.loop_triangles:
        for lp in t.loops:
            vi=me.loops[lp].vertex_index; c=me.vertices[vi].co; q=cn[lp].vector; kv=(round(c.x*5000),round(c.z*5000),round(-c.y*5000),round(q.x*120),round(q.z*120),round(-q.y*120),round(cl(W[vi],0,2)*60),round(cl(Kk[vi])*120))
            if kv not in V: V[kv]=len(L); L.append(kv)
            I.append(V[kv])
        M.append(t.material_index)
    ev.to_mesh_clear(); o.select_set(False); return L,I,M,nomes
