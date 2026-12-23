from modela import *
bpy.ops.wm.read_factory_settings(use_empty=True)
D={}   # nome -> (vértices, índices, tintas, nomes)
def pronto(n,p,ang=None,mod=None):
    o=malha(n,p)
    for t,kw in (mod or []): aplica(o,t,**kw)
    D[n]=solta(o,ang or p.ang); print(f"{n:11s} {len(D[n][1])//3:5d} tri {len(D[n][0]):5d} vért")
def na_cabeca(p,i0=0): return p.move(lambda x,y,z:(x,y+H[1],z+H[2]),i0)
CF=['rubro','ouro','mata','anil','rosa','branco']
def fitas_chapeu(p,ang,y0,r0,comp,larg=.034,cores=CF,abre=.05,passo=6,barra=None):
    """fitas que caem da aba: firmes em cima, soltas no fim"""
    rnd=random.Random(len(ang)*7)
    for n,a in enumerate(ang):
        a=math.radians(a); L=comp(a)*(1+rnd.uniform(-.08,.08)); s,c=sin(a),cos(a); fa=rnd.uniform(0,6); pts=[]
        for i in range(passo+1):
            t=i/passo; r=r0+abre*sin(min(1,t*1.25)*math.pi)**.8+.012*t*sin(fa+t*7); q=.02*sin(fa+t*6)*t; pts.append((s*r+c*q,y0+.012*(1-t)-L*t,c*r-s*q))
        cr=cores[n%len(cores)]; p.fita(pts,lambda t,l=larg:l*(1+.25*t),(c,0,-s),(lambda i,cr=cr:barra if barra and i==passo-1 else cr),w=lambda t:1.3*t,k=lambda t:1-t**.8,ponta=.35)
def estrela(n,r0,r1,g=0): return [(sin(i*math.pi/n+g)*(r0 if i%2==0 else r1),cos(i*math.pi/n+g)*(r0 if i%2==0 else r1)) for i in range(n*2)]
# ---------------------------------------------------------------- chapéus
def igreja():
    p=P(35); N=18
    p.torno([(.2,.04),(.232,.06),(.242,.095),(.225,.1),(.232,.19),(.246,.195),(.246,.225),(.215,.232),(.0,.24)],N,lambda i,j:['rubro','ouro','ouro','veludo','ouro','ouro','rubro','rubro'][i])
    for a in (-100,-66,-33,0,33,66,100): a=math.radians(a); p.espelho((sin(a)*.231,.145,cos(a)*.231),(sin(a),0,cos(a)),.031)
    meia=[(.15,.2),(.155,.37),(.18,.385),(.165,.425),(.118,.43),(.112,.475),(.085,.505),(.05,.51),(.045,.55),(0,.585)]; ct=meia+[(-x,y) for x,y in meia[-2::-1]]
    p.placa([(x*1.16,(y-.2)*1.09+.2) for x,y in ct],.035,.075,'ouro','ouro'); p.placa(ct,.06,.105,'branco','lona')
    porta=[(.042,.215),(.042,.29),(.028,.318),(0,.33),(-.028,.318),(-.042,.29),(-.042,.215)]; p.placa([(x*1.45,(y-.215)*1.16+.215) for x,y in porta],.1,.112,'ouro','ouro'); p.placa(porta,.1,.12,'anil','anil')
    p.espelho((0,.425,.106),(0,0,1),.043,N=8,alto=.3)
    for s in (-1,1): p.caixa((s*.098,.33,.106),(.018,.032,.008),'anil')
    p.caixa((0,.3,-.04),(.115,.09,.1),'branco'); p.placa([(.14,.385),(0,.5),(-.14,.385)],-.15,.05,'rubro','rubro')
    for s in (-1,1):
        X=s*.212; p.caixa((X,.32,.02),(.05,.12,.055),'branco',.008); p.caixa((X,.44,.02),(.064,.016,.068),'ouro',.006); p.caixa((X,.485,.02),(.042,.035,.046),'branco'); p.caixa((X,.487,.062),(.02,.026,.01),'breu'); p.caixa((X,.525,.02),(.056,.012,.06),'ouro')
        p.torno([(.05,.535),(.062,.56),(.052,.6),(.022,.635),(.008,.665)],8,'rubro',(X,0,.02),tampa=True); p.bola((X,.68,.02),.021,'ouro',6,4); p.espelho((X,.335,.077),(0,0,1),.026)
    p.bola((0,.625,.07),.034,'ouro',8,5); 
    fitas_chapeu(p,[62,82,102,122,140,158,176,194,212,230,250,268,288,306],.07,.238,lambda a:.3+.62*cl(.5-cos(a)*.75),.036,CF,.06,7)
    return na_cabeca(p)
def chapeu():
    p=P(50); N=20
    def onda(r,y,a,i):
        f=cl((r-.19)/.17); fr=cl(cos(a)*1.9-.75)**1.1; lad=abs(sin(a))**3
        return (r-.115*fr*f, y+f*(.205*fr+.03*lad-.045*cl(-cos(a))+.012*sin(a*5+1)))
    p.torno([(.185,.075),(.25,.07),(.31,.068),(.362,.07),(.362,.09),(.31,.092),(.25,.094),(.188,.098)],N,lambda i,j:['palha','palha','palha','laranja','palha','ouro','palha'][i],onda=onda)
    p.torno([(.19,.09),(.192,.135),(.184,.137),(.176,.2),(.146,.25),(.08,.268)],N//2*2,lambda i,j:['rubro','rubro','palha','ouro','palha'][i],tampa=True,onda=lambda r,y,a,i:(r*(1-.12*cl(cos(a*1))*(i>3)),y))
    for x,y,z,r in ((0,.235,.27,.052),(-.098,.2,.255,.032),(.098,.2,.255,.032)): p.espelho((x,y,z),(x*1.2,-.32,1),r,N=7)
    fitas_chapeu(p,[108,128,148,168,190,212,232,252],.085,.3,lambda a:.42+.16*cl(-cos(a)),.033,CF,.03,6)
    return na_cabeca(p)
def funil():
    p=P(50); T=[(.235,.05,'f0'),(.198,.155,'f1'),(.16,.262,'f2'),(.122,.37,'f3'),(.085,.478,'f0')]
    for n,(r,y,m) in enumerate(T):
        p.torno([(r*1.13,y-.03),(r*.98,y+.05),(r*.72,y+.135)],14,m,(0,0,-n*n*.0045),onda=lambda rr,yy,a,i,n=n:(rr*(1+(.05 if i==0 and round(a/TAU*14)%2 else 0)),yy-(.042 if i==0 and round(a/TAU*14)%2 else 0)),w=lambda i,j:.25 if i==0 else 0)
    p.torno([(.214,.02),(.224,.045),(.214,.07)],14,'ouro')
    for a in (-52,0,52): a=math.radians(a); p.espelho((sin(a)*.232,.085,cos(a)*.232),(sin(a),.25,cos(a)),.04,N=7)
    p.espelho((0,.2,.2),(0,.3,1),.03)
    p.torno([(.03,.56),(.045,.6),(.03,.635)],7,'ouro',(0,0,-.085),tampa=True)
    for i in range(9):
        a=i/9*TAU+.2; s,c=sin(a),cos(a); pts=[(s*.02+s*.115*t,.625+.12*t-.24*t*t*1.25,-.085+c*.02+c*.115*t) for t in (0,.33,.66,1,1.25)]; p.fita(pts,.02,(c,0,-s),['f0','f1','f2','f3'][i%4],w=lambda t:1.2*t)
    fitas_chapeu(p,[125,148,170,192,215,238],.06,.225,lambda a:.5,.032,['f0','f1','f2','f3'],.04,6)
    return na_cabeca(p)
def barretina():
    p=P(35); N=16
    p.torno([(.204,.03),(.212,.055),(.212,.09),(.2,.092),(.216,.3),(.232,.303),(.232,.34),(.21,.345),(0,.33)],N,lambda i,j:['f1','f1','f1','f0','f1','f1','f1','f0'][i])
    # pala
    p.grade(lambda i,j:(sin(lerp(-1.05,1.05,j/8))*lerp(.205,.252,i/2),.06-.018*i-.008*i*cos(lerp(-1.05,1.05,j/8)*1.4),cos(lerp(-1.05,1.05,j/8))*lerp(.205,.252,i/2)),2,8,lambda i,j:'f2' if i==0 else 'f1')
    arco=[(.125,.075),(.13,.24),(.1,.31),(.055,.345),(0,.385),(-.055,.345),(-.1,.31),(-.13,.24),(-.125,.075)]; cv=lambda x,y,z:(x,y,z-x*x*1.9)
    p.placa(arco,.2,.236,'f1','f1',curva=cv); p.placa([(x*.76,(y-.2)*.76+.205) for x,y in arco],.232,.245,'f3','f3',curva=cv); p.placa([(x,y+.215) for x,y in estrela(5,.085,.036)],.243,.262,'espelho','f1',curva=cv)
    # penacho
    p.torno([(.018,.33),(.05,.4),(.062,.47),(.045,.55),(.012,.61)],8,lambda i,j:'f3' if i<3 else 'branco',(0,0,.17),onda=lambda r,y,a,i:(r*(1.18 if round(a/TAU*8)%2 else .86),y),tampa=True,w=lambda i,j:.18*i)
    # pano da nuca
    p.grade(lambda i,j:(sin(lerp(1.9,4.38,j/8))*(.205+.028*i),.06-.085*i,cos(lerp(1.9,4.38,j/8))*(.205+.02*i)),3,8,lambda i,j:'f1' if i==2 else 'f0',w=lambda i,j:.2*i,k=lambda i,j:1-.12*i)
    return na_cabeca(p)
def coroa():
    p=P(35); N=16
    p.torno([(.2,.0),(.222,.02),(.222,.05),(.21,.052),(.214,.12),(.228,.125),(.228,.15),(.2,.155),(.17,.235),(.09,.3),(0,.315)],N,lambda i,j:['ouro','ouro','ouro','veludo','ouro','ouro','ouro','rubro','rubro','rubro'][i])
    for i in range(8):
        a=(i+.0)/8*TAU; s,c=sin(a),cos(a); alt=.2 if i%2==0 else .13; cont=[(.062,.0),(.05,alt*.55),(.018,alt*.62),(0,alt),(-.018,alt*.62),(-.05,alt*.55),(-.062,0)]
        g=lambda x,y,z,s=s,c=c:(s*(z+y*.18)+c*x,y+.14,c*(z+y*.18)-s*x); p.placa(cont,.215,.235,'ouro','ouro',curva=g); p.espelho((s*(.238+.013),.21,c*(.238+.013)),(s,-.15,c),.028 if i%2 else .036); p.bola((s*(.222+alt*.18),.14+alt+.015,c*(.222+alt*.18)),.021,'ouro' if i%2 else 'rubro',6,4)
    for a in (0,math.pi/2):   # arcos que se cruzam
        pts=[(sin(a)*cos(b)*.2,.15+sin(b)*.25,cos(a)*cos(b)*.2) for b in np.linspace(0,math.pi,9)]
        for d in (0,): p.fita(pts,.026,(cos(a),0,-sin(a)),'ouro')
    p.torno([(.02,.39),(.05,.42),(.05,.45),(.02,.48)],8,'ouro',tampa=True); p.espelho((0,.436,.05),(0,.2,1),.03); p.bola((0,.5,0),.026,'rubro',6,4)
    fitas_chapeu(p,[112,135,158,180,202,225,248],.04,.222,lambda a:.62,.036,['rubro','ouro','veludo'],.05,7)
    return na_cabeca(p)
def couro():
    p=P(40); N=14
    p.torno([(.2,.02),(.21,.04),(.208,.1),(.19,.18),(.13,.245),(.0,.262)],N,lambda i,j:'couro' if i!=1 else 'ouro')
    for sg,L,al in ((1,.31,.33),(-1,.27,.24)):   # aba virada para cima, na frente e atrás
        cv=lambda x,y,z,sg=sg:(x,y,sg*(z+(y-.03)*.16-x*x*1.3)); alt=lambda x,L=L,al=al:al*max(0,1-(x/L)**2)**.42
        for zz,e,cr in ((.232,1,'couro'),(.212,1.0,'couro')): p.grade(lambda i,j:cv((lerp(-L,L,j/12)),.03+alt(lerp(-L,L,j/12))*i/4,zz),4,12,lambda i,j:'f0' if i==3 or j in(0,11) else cr)
        if sg>0:
            for x,y,r in ((0,.215,.085),(-.165,.135,.058),(.165,.135,.058)): p.placa([(x+a,y+b) for a,b in estrela(4 if x else 8,r,r*.45)],.234,.252,'ouro','ouro',curva=cv); p.espelho((x,y,.254+(y-.03)*.16-x*x*1.3),(x*2.2,-.15,1),r*.4,aro=None,N=6)
    for s in (-1,1): p.fita([(s*.195,.03,.02),(s*.19,-.1,.05),(s*.12,-.21,.09)],.022,(0,.2,1),'couro')
    return na_cabeca(p)
def cartola():
    p=P(35); N=18
    p.torno([(.15,.2),(.215,.196),(.262,.206),(.268,.226),(.215,.222),(.152,.226)],N,lambda i,j:'f0' if i!=2 else 'f1',onda=lambda r,y,a,i:(r*(1-.1*cos(a)**2*(r>.2)),y+.05*cl((r-.15)/.11)*sin(a)**2))
    p.torno([(.15,.215),(.152,.29),(.147,.293),(.15,.4),(.172,.5),(.172,.52),(.15,.515),(0,.505)],N,lambda i,j:['f2','f2','f0','f0','f1','f0','f0'][i])
    p.placa([(-.045,.225),(.045,.225),(.045,.285),(-.045,.285)],.14,.166,'ouro','ouro')
    return na_cabeca(p)
def gaiola():
    p=P(35)
    p.torno([(.085,-.17),(.115,-.15),(.115,-.115),(.09,-.1)],10,'f1'); p.torno([(.11,.215),(.125,.235),(.11,.255)],10,'f1')
    for i in range(6):
        a=(i+.5)/6*TAU; s,c=sin(a),cos(a); pts=[(s*(.095+.115*sin(b)),.05-cos(b)*.185,c*(.095+.115*sin(b))) for b in np.linspace(.12,math.pi-.12,6)]; p.fita(pts,.0135,(c,0,-s),'f1')
    p.torno([(.207,.02),(.217,.035),(.207,.05)],12,'f1')
    return na_cabeca(p)
# ---------------------------------------------------------------- máscara e capuz do papangu
def mascara():
    p=P(60); U,V=16,16; gs=lambda x,s:math.exp(-(x/s)**2)
    def fn(i,j):
        a=lerp(-1.42,1.42,j/V); b=lerp(.42,2.62,i/U); X=sin(a); y=cos(b); s=sin(b); r=1.17
        n=gs(a,.17)*gs(y+.1,.24); r+=.62*n; r+=.12*(gs(a-.55,.27)+gs(a+.55,.27))*gs(y+.28,.24); r+=.13*gs(y-.42,.11)*gs(abs(a)-.36,.32); r+=.16*gs(a,.4)*gs(y+.86,.15); r-=.13*gs(y+.52-.22*a*a,.075)*gs(a,.62); r-=.09*(gs(a-.36,.15)+gs(a+.36,.15))*gs(y-.17,.12)
        return (sin(a)*s*R*r*1.0,y*R*1.12,cos(a)*s*R*r)
    def m(i,j):
        a=lerp(-1.42,1.42,(j+.5)/V); y=cos(lerp(.42,2.62,(i+.5)/U))
        if abs(abs(a)-.36)<.16 and abs(y-.17)<.13: return 'brasa'
        if abs(y-.42+.25*(abs(abs(a)-.4)))<.09 and .1<abs(a)<.8: return 'breu'
        if abs(y+.52-.3*a*a)<.085 and abs(a)<.68: return 'rubro'
        if (abs(a)-.66)**2+(y+.24)**2<.05: return 'laranja'
        if abs(a)<.27 and -.3<y<.06: return 'rubro'
        if i<2 or i>U-2 or j<1 or j>V-2: return 'ouro'
        return 'lona'
    p.grade(fn,U,V,m)
    for s in (-1,1):   # bigode de palha
        for q in range(3): p.fita([(s*.02,-.075,.235),(s*(.09+q*.012),-.08-q*.02,.235),(s*(.16-q*.01),-.045-q*.045,.19)],.014,(0,1,.1),'palha')
    return na_cabeca(p)
def capuz():
    p=P(55); N=14
    def fn(i,j):
        a=lerp(1.12,TAU-1.12,j/N); b=lerp(.08,2.25,i/7); r=1.27+.05*sin(a*4+i); return (sin(a)*sin(b)*R*r,cos(b)*R*1.24+.01,cos(a)*sin(b)*R*r-.01)
    p.grade(fn,7,N,lambda i,j:'f1' if j in(0,N-1) else 'f0')
    p.torno([(.205,-.15),(.235,-.2),(.27,-.27)],N,'f0',ez=.85,onda=lambda r,y,a,i:(r*(1+.05*sin(a*5+i)),y-(.03 if i==2 and round(a/TAU*N)%2 else 0)),k=lambda i,j:.6-.3*i,w=lambda i,j:.15*i)
    for s,cr in ((-1,'f2'),(1,'f3')):   # duas pontas moles, com tufo de palha
        C=[(s*.09,.2,-.03),(s*.17,.31,-.05),(s*.27,.34,-.05),(s*.35,.26,-.03),(s*.37,.16,-.0)]; RR=[.095,.072,.05,.034,.02]
        rings=[]
        for i,(c,r) in enumerate(zip(C,RR)):
            t=np.array(C[min(4,i+1)])-np.array(C[max(0,i-1)]); t=t/np.linalg.norm(t); u=np.cross(t,[0,0,1]); u/=np.linalg.norm(u); v=np.cross(t,u); rings.append([p.vt(np.array(c)+(u*cos(q/8*TAU)+v*sin(q/8*TAU))*r,.22*i) for q in range(8)])
        for i in range(4):
            for q in range(8): p.fc((rings[i][q],rings[i][(q+1)%8],rings[i+1][(q+1)%8],rings[i+1][q]),cr if i%2 else 'f0')
        for q in range(6): a=q/6*TAU; p.fita([C[4],(C[4][0]+sin(a)*.03,C[4][1]-.06,C[4][2]+cos(a)*.03),(C[4][0]+sin(a)*.05,C[4][1]-.13,C[4][2]+cos(a)*.05)],.016,(cos(a),0,-sin(a)),'palha' if q%2 else 'ouro',w=lambda t:1+.5*t)
    return na_cabeca(p)
# ---------------------------------------------------------------- corpo
def gola(comp=1.,franja=True,esp=7):
    p=P(50); N=22; pf=[(.082,1.352,'f1'),(.135,1.338,'f0'),(.2,1.292,'f0'),(.25,1.232,'f1'),(.268,1.2,'f2')]
    def fn(i,j):
        r,y,_=pf[i]; a=j/N*TAU; lat=abs(sin(a))**1.6; u=i/4; r=lerp(r,.082,1-comp) if comp<1 else r; return (sin(a)*r*(1+.16*u),y+lat*(.0+.085*u*(1-.35*u)),cos(a)*r*.78-.012)
    p.grade(fn,4,N,lambda i,j:pf[i][2],True)
    if franja:
        for j in range(N):
            a=(j+.5)/N*TAU; x,y,z=fn(4,j+.5); s,c=sin(a),cos(a); p.fita([(x,y+.006,z),(x+s*.016,y-.04,z+c*.012),(x+s*.02,y-.08-.018*(j%2),z+c*.014)],.026,(c,0,-s),'f2' if j%2 else 'f3',w=lambda t:.7*t)
    for q in range(esp): a=(q-(esp-1)/2)*.56; x,y,z=fn(2.45 if 0 else 2,a/TAU*N); x2,y2,z2=fn(3,a/TAU*N); c=((x+x2)/2+sin(a)*.012,(y+y2)/2+.012,(z+z2)/2+cos(a)*.012); p.espelho(c,(sin(a),.75,cos(a)),.031 if q%2 else .04)
    return p
def saia_fitas(comp=.36,abre=.15,n=13,cores=('f0','f1','f2','f3','f4','f5'),barra='f1',fundo='f6',ponta=.75,larg=1.):
    p=P(50); y0=.845; rnd=random.Random(5)
    p.torno([(.155,y0),(.165+abre*.45,y0-comp*.45),(.16+abre*.72,y0-comp*.8)],14,fundo,ez=.84,w=lambda i,j:0)
    for cam,(d,q,off) in enumerate(((.93,1.0,.5),(1.05,.84,0))):
        for i in range(n):
            a=(i+off)/n*TAU; s,c=sin(a),cos(a); L=comp*q*(1+rnd.uniform(-.16,.12)); pts=[]
            for t in np.linspace(0,1,6): r=(.158+abre*t**.75)*d+.006+.012*sin(a*3+t*4)*t; pts.append((s*r,y0-L*t,c*r*.84-.012))
            w=TAU*(.158+abre)/n*.44*larg; cr=cores[(i*(5 if cam else 1)+cam*3)%len(cores)]; bb=barra if (i+cam)%3==0 else 'f5' if (i+cam)%3==1 else cr; p.fita(pts,lambda t,w=w:lerp(.036,w,t**.8),(c,0,-s*.84),lambda k,cr=cr,bb=bb:bb if k==3 else cr,w=lambda t:.55*t,ponta=ponta)
    p.torno([(.158,y0-.02),(.17,y0),(.166,y0+.045),(.156,y0+.05)],14,'f7',ez=.8,c=(0,0,-.012))
    return p
def pano(o,quadros=36,presos=None,massa=.3,tensao=12):
    """caimento de verdade: simula o tecido e congela a dobra"""
    g=o.vertex_groups.new(name='preso'); g.add(presos,1,'REPLACE'); m=o.modifiers.new('pano','CLOTH'); s=m.settings; s.vertex_group_mass='preso'; s.mass=massa; s.quality=6; s.tension_stiffness=tensao; s.compression_stiffness=tensao; s.bending_stiffness=.6; s.shrink_min=-.12; m.point_cache.frame_end=quadros
    for f in range(1,quadros+1): bpy.context.scene.frame_set(f)
    bpy.context.view_layer.objects.active=o; bpy.ops.object.modifier_apply(modifier='pano'); bpy.context.scene.frame_set(1); return o
def saia_capitao():
    p=P(60); N=44; U=9; y0=.86; y1=.27
    def fn(i,j): u=i/U; a=j/N*TAU; r=.16+.265*u**.82; r*=1+.075*u*cos(a*11); return (sin(a)*r,lerp(y0,y1,u),cos(a)*r*.88-.012)
    pn=lambda j:['rubro','rubro','ouro','branco'][int(j/N*44)%4]
    p.grade(fn,U,N,lambda i,j:'ouro' if i==U-1 or i==U-3 else 'veludo' if i==U-2 else pn(j),True,w=lambda i,j:.3*i/U); o=malha('saiaC0',p); pano(o,30,list(range(N*2)))
    q=P(60); q.v=[(v.co.x,v.co.z,-v.co.y) for v in o.data.vertices]; q.f=p.f; q.m=p.m; q.w=p.w; q.k=p.k; lo=min(y for _,y,_ in q.v); print('   saia solta até',round(lo,2)); bpy.data.objects.remove(o)
    for j in range(0,N,4):   # espelhos na barra, na crista da dobra
        A=[np.array(q.v[(U-2)*N+j]),np.array(q.v[(U-1)*N+j])]; c=(A[0]+A[1])/2; d=np.array([c[0],0,c[2]]); d/=np.linalg.norm(d); q.espelho(c+d*.008,d+np.array([0,.3,0]),.03,w=.25)
    # avental bordado e cinto largo
    ys=np.linspace(.84,.44,6); q.fita([(0,y,.13+(.84-y)*.52) for y in ys],lambda t:.075+.035*t,(1,0,0),lambda i:'anil' if i<4 else 'ouro',w=lambda t:.3*t,ponta=.35)
    q.placa([(x,y+.66) for x,y in estrela(6,.062,.028)],.232,.25,'ouro','ouro'); q.espelho((0,.66,.252),(0,.3,1),.03,aro=None); q.espelho((0,.77,.186),(0,.4,1),.026); q.espelho((0,.55,.302),(0,.4,1),.026)
    q.torno([(.168,.82),(.182,.835),(.182,.9),(.166,.915)],16,'ouro',ez=.8,c=(0,0,-.012)); q.torno([(.186,.848),(.186,.888)],16,'rubro',ez=.8,c=(0,0,-.012)); q.espelho((0,.868,.142),(0,0,1),.042,N=8)
    return q
def saiote():
    p=P(50); N=20; y0=.86
    def fn(i,j): u=i/4; a=lerp(.2,TAU-.2,j/N); r=(.16+.16*u**.8)*(1+.05*u*cos(a*8)); return (sin(a)*r,y0-.32*u,cos(a)*r*.86-.012)
    p.grade(fn,4,N,lambda i,j:'f1' if i==3 or j in(0,N-1) else 'f0',w=lambda i,j:.1*i)
    for k,(a,cr) in enumerate(((-.62,'f3'),(-.3,'f2'),(0,'f3'),(.3,'f2'),(.62,'f3'))):   # tiras da frente, com ponta de metal
        s,c=sin(a),cos(a); p.fita([(s*(.165+.1*t),.84-.27*t,c*(.165+.1*t)*.86) for t in np.linspace(0,1,4)],.034,(c,0,-s),lambda i,cr=cr:'f1' if i==2 else cr,w=lambda t:.25*t,ponta=.3)
    p.torno([(.16,.825),(.176,.835),(.176,.885),(.16,.9)],14,'f4',ez=.8,c=(0,0,-.012)); p.caixa((0,.86,.132),(.038,.036,.012),'f1',.008)
    return p
def saia_palha():
    p=P(50); rnd=random.Random(9)
    for cam,(y,L,r0,r1) in enumerate(((.86,.5,.16,.33),(.86,.33,.17,.3),(.87,.17,.175,.255))):
        n=17-cam
        for i in range(n):
            a=(i+cam*.5)/n*TAU+rnd.uniform(-.06,.06); s,c=sin(a),cos(a); l=L*(1+rnd.uniform(-.13,.13)); pts=[]
            for t in (0,.35,.7,1): r=lerp(r0,r1,t**.8)+rnd.uniform(-.006,.006); pts.append((s*r,y-l*t,c*r*.86-.012))
            p.fita(pts,lambda t:.034*(1-.35*t),(c,0,-s),['palha','f1','palha','f2','ouro'][(i*3+cam)%5],w=lambda t:.6*t,ponta=.6)
    p.torno([(.17,.845),(.186,.86),(.178,.89)],12,'madeira',ez=.82,c=(0,0,-.012))
    return p
def xale_palha():
    p=P(50); rnd=random.Random(3)
    for cam,(r0,y0,r1,y1) in enumerate(((.16,1.33,.31,1.08),(.09,1.36,.265,1.2))):
        n=20-cam*3
        for i in range(n):
            a=(i+cam*.5)/n*TAU+rnd.uniform(-.05,.05); s,c=sin(a),cos(a); lat=abs(s)**1.6; pts=[]
            for t in (0,.4,.75,1): r=lerp(r0,r1,t**.7)*(1+rnd.uniform(-.02,.02)); pts.append((s*r*1.12,lerp(y0,y1,t**1.35)+lat*.075*sin(min(1,t*1.2)*2.2),c*r*.8-.012))
            p.fita(pts,lambda t:.038*(1-.3*t),(c,0,-s),['palha','f1','ouro','f2'][(i*2+cam)%4],w=lambda t:.5*t,ponta=.5)
    return p
def dragona():
    p=P(50); c=(.205,1.338,-.068)
    p.torno([(.105,-.012),(.112,.012),(.085,.045),(.03,.062)],10,lambda i,j:'f1' if i!=1 else 'f0',c,ex=1.,ez=.95,tampa=True)
    for j in range(11):
        a=lerp(-.35,math.pi+.35,j/10); s,q=sin(a),cos(a); p.fita([(c[0]+s*.1,c[1]-.004,c[2]+q*.1),(c[0]+s*.128,c[1]-.035,c[2]+q*.12),(c[0]+s*.134,c[1]-.09,c[2]+q*.126)],.0195,(q,0,-s),'f1' if j%2 else 'f2',w=lambda t:.5*t)
    p.espelho((c[0]+.01,c[1]+.052,c[2]+.03),(0.1,1,.45),.03,aro=None); return p
def capa():
    p=P(60); N=22; U=12
    def fn(i,j): u=i/U; a=lerp(-1,1,j/N); r=lerp(.17,.36,u**.8); th=a*lerp(1.25,1.02,u); return (sin(th)*r*1.18,lerp(1.335,.3,u)+(.03*abs(a)*(1-u)),-cos(th)*r*lerp(.8,1.05,u)-.02-.035*u*cos(a*17))
    p.grade(fn,U,N,lambda i,j:'f1' if i==U-1 or j in(0,N-1) else 'f0',w=lambda i,j:.75*i/U); o=malha('capa0',p); pano(o,26,list(range((N+1)*2)),.25,10)
    q=P(60); q.v=[(v.co.x,v.co.z,min(-v.co.y,-.12 if v.co.z<1.2 else 9)) for v in o.data.vertices]; q.f,q.m,q.w,q.k=p.f,p.m,p.w,p.k; bpy.data.objects.remove(o)
    q.torno([(.115,1.318),(.135,1.345),(.1,1.372)],12,'f1',ez=.8,c=(0,0,-.012)); q.espelho((0,1.33,.1),(0,.2,1),.036); return q
def faixa():
    p=P(50); T=lambda x,y:math.sqrt(max(.02,1-(x/(.15+.04*cl((y-.95)/.25)))**2))*(.112+.016*cl((y-.95)/.25))
    def lado(sg):
        pts=[]
        for t in np.linspace(0,1,8): x=lerp(-.118,.128,t); y=lerp(1.325,.905,t); pts.append((x,y,sg*(T(x,y)+.013)-.012))
        return pts
    for sg in (1,-1): L=lado(sg); p.fita(L,.036,(.86,.5,0),'f0'); p.fita([(x,y,z+sg*.004) for x,y,z in L],.012,(.86,.5,0),'f1')
    p.espelho((.0,1.118,.137),(0,.1,1),.044,N=8); return p
def peitoral():
    p=P(45); T=lambda x,y:math.sqrt(max(.05,1-(x/.2)**2))*.13
    ct=[(.13,1.3),(.15,1.2),(.12,1.06),(.05,.985),(0,.955),(-.05,.985),(-.12,1.06),(-.15,1.2),(-.13,1.3)]; 
    g=lambda x,y,z:(x,y,T(x,y)*z); U,V=6,8
    def fn(e,off): 
        def h(i,j):
            t=i/U; y=lerp(1.3,.955,t); larg=np.interp(y,[.955,.985,1.06,1.2,1.3],[.004,.05,.12,.15,.13])*e; x=lerp(-larg,larg,j/V); y=(y-1.14)*e+1.14; return (x,y,T(x,y)+off)
        return h
    p.grade(fn(1.0,.012),U,V,'ouro'); p.grade(fn(.84,.02),U,V,'veludo')
    p.placa([(x,y+1.15) for x,y in estrela(8,.082,.038)],.148,.166,'ouro','ouro'); p.espelho((0,1.15,.167),(0,.1,1),.043,aro=None,N=8)
    for x,y in ((-.09,1.235),(.09,1.235),(0,1.035)): p.espelho((x,y,T(x,y)+.022),(x*2,.1,1),.024)
    return p
def bota():
    p=P(50); c=(.089,0,-.012); p.torno([(.068,.13),(.082,.3),(.112,.415),(.105,.425)],9,lambda i,j:['f0','f1','f1'][i],c); p.torno([(.094,.345),(.1,.375)],9,'f0',c); return p
def punho():
    p=P(50); N=9; g=lambda x,r,a:(x,1.276+sin(a)*r,-.07+cos(a)*r)
    for (x0,r0,x1,r1,m,z) in ((.565,.052,.6,.064,'f1',0),(.6,.056,.668,.088,'f0',1)):
        p.grade(lambda i,j:g(lerp(x0,x1,i)+(.018 if z and i and j%2 else 0),lerp(r0,r1,i),j/N*TAU),1,N,m,True,w=lambda i,j:.2*i*z)
    return p
def escudo():
    p=P(35); N=16; q=P(35)
    q.torno([(.3,-.004),(.31,.012),(.285,.03),(.27,.024),(.12,.052),(0,.06)],N,lambda i,j:['f1','f1','f1','f0' if j%4<2 else 'f2','f0' if j%4<2 else 'f2'][i])
    q.torno([(.29,-.006),(0,-.002)],N,'madeira')
    q.placa(estrela(8,.185,.085),.0,.0,'f1','f1',frente=False,tras=False); i0=len(q.v)
    cont=estrela(8,.19,.09); a=[q.vt((x,.045+.0,y)) for x,y in cont]; cc=q.vt((0,.085,0))
    for i in range(16): q.fc((a[i],a[(i+1)%16],cc),'f1' if i%2 else 'f3')
    q.espelho((0,.082,0),(0,1,0),.058,N=8)
    for i in range(8): b=(i+.5)/8*TAU; q.espelho((sin(b)*.232,.035,cos(b)*.232),(sin(b)*.1,1,cos(b)*.1),.027)
    # deita o escudo: o eixo y vira +z; fica no antebraço esquerdo
    return q.move(lambda x,y,z:(x,-z,y))
def casaca():
    p=P(50)
    for s in (-1,1):   # abas compridas atrás, lapela na frente
        p.grade(lambda i,j:(s*lerp(.012,.17+.05*i/6,j/3),lerp(.93,.3,i/6)+(.05*j/3 if i==6 else 0),-(.12+.16*(i/6)**.8)*math.sqrt(max(.1,1-(j/3*.72)**2))-.012),6,3,lambda i,j:'f1' if i==5 or j==(2 if 1 else 0) else 'f0',w=lambda i,j:.5*i/6)
        p.grade(lambda i,j:(s*lerp(.018+.045*(1-abs(i/3-.45)),.09,j),lerp(1.325,.985,i/3),.135-.05*(i==0)+.006*j),3,1,'f1')
        p.grade(lambda i,j:(s*lerp(.02,.075,j),lerp(1.33,1.4,i)+.0*j,.095-.03*j),1,1,'branco')
        p.placa([(s*.006,1.3),(s*.062,1.328),(s*.062,1.265)],.118,.14,'f2','f2')
    for y in (1.18,1.09,1.0): p.bola((0,y,.137),.0155,'ouro',6,4)
    p.fita([(-.03,1.14,.14),(-.06,1.05,.155),(-.1,1.03,.14),(-.13,1.1,.115)],.009,(0,1,.2),'ouro'); return p
def carga():
    p=P(35); y=1.24; z=-.3
    p.caixa((0,y,z),(.17,.19,.105),'madeira',.012)
    for i in (-1,0,1): p.caixa((0,y+i*.125,z),(.185,.045,.118),'telha' if i else 'madeira',.01)
    for s in (-1,1): p.caixa((s*.1,y,z),(.02,.205,.126),'palha'); p.fita([(s*.1,1.36,-.19),(s*.115,1.385,-.05),(s*.12,1.3,.13),(s*.125,1.1,.165),(s*.12,.98,.1)],.024,(1,0,0),'couro')
    p.caixa((0,y+.225,z),(.065,.02,.065),'ferro',.006); p.torno([(.05,.24),(.066,.27),(.066,.33),(.045,.36)],8,'lampada',(0,y,z)); p.torno([(.06,.355),(.05,.385),(.015,.41)],8,'ferro',(0,y,z),tampa=True)
    for i in range(4): a=(i+.5)/4*TAU; p.caixa((sin(a)*.068,y+.3,z+cos(a)*.068),(.009,.062,.009),'ferro')
    return p
def avental():
    p=P(50); f=lambda u:(.14+.13*u)
    p.grade(lambda i,j:(lerp(-1,1,j/6)*lerp(.13,.19,i/5),lerp(.9,.42,i/5)-.03*(i==5)*cos(lerp(-1,1,j/6)*1.5),(f(i/5))*math.sqrt(1-.35*lerp(-1,1,j/6)**2)+.008*sin(j*2.+i)),5,6,lambda i,j:'f1' if i==4 or j in(0,5) else 'f0',w=lambda i,j:.18*i/5)
    p.torno([(.17,.86),(.185,.875),(.178,.915)],12,'f1',ez=.92,c=(0,0,0)); 
    for s in (-1,1): p.caixa((s*.085,.74,.185),(.045,.05,.012),'f1',.006)
    return p
def lenco():
    p=P(50); p.torno([(.12,1.29),(.142,1.322),(.12,1.36),(.092,1.37)],11,'f0',ez=.86,c=(0,0,-.005),onda=lambda r,y,a,i:(r*(1+.05*sin(a*4+i)),y)); p.fita([(0,1.3,.115),(.0,1.24,.155),(.0,1.17,.165)],lambda t:.085*(1-t*.8),(1,0,0),lambda i:'f0' if i else 'f1',ponta=.2); return p
# ---------------------------------------------------------------- Caio e a gente da vila
TR=[(.895,.166,.127),(1.0,.166,.124),(1.1,.19,.139),(1.2,.2,.142),(1.262,.158,.118),(1.312,.1,.09)]
def _tr(y,folga=0): ys=[q[0] for q in TR]; return np.interp(y,ys,[q[1] for q in TR])+folga,np.interp(y,ys,[q[2] for q in TR])+folga
def flor(p,c,n,r,m,miolo='ouro',k=1,w=0,pet=5):
    n=np.array(n,float);n/=np.linalg.norm(n);u=np.cross([0,1,0] if abs(n[1])<.9 else [1,0,0],n);u/=np.linalg.norm(u);v=np.cross(n,u);c=np.array(c,float)
    for i in range(pet):
        a=i/pet*TAU; d=u*cos(a)+v*sin(a); e=-u*sin(a)+v*cos(a); p.fc((p.vt(c+n*.006,w,k),p.vt(c+d*r*.6+e*r*.42+n*.012,w,k),p.vt(c+d*r+n*.004,w,k),p.vt(c+d*r*.6-e*r*.42+n*.012,w,k)),m)
    p.espelho(c+n*.008,n,r*.3,miolo,None,5,k,w)
def colete(aberto=.5,barra=.0,gola_=True):
    p=P(50); N=20; Y=[.87-barra,.9,1.0,1.1,1.2,1.262,1.315]
    def fn(i,j):
        a=lerp(aberto+(.16 if i<2 else 0)-(.12 if i>4 else 0),TAU-aberto-(.16 if i<2 else 0)+(.12 if i>4 else 0),j/N); rx,rz=_tr(Y[i]); fl=.022*(i==0)+.01*(i==1); return (sin(a)*(rx+fl),Y[i]-.05*cl(cos(a))*(i==0),cos(a)*(rz+fl)-.012)
    p.grade(fn,6,N,lambda i,j:'f1' if j in(0,N-1) or i==0 else 'f0',w=lambda i,j:.22*(i==0)+.1*(i==1))
    # bordado: rosetas nas costas e no peito
    flor(p,(0,1.13,-.163),(0,.1,-1),.066,'f2','espelho',pet=6)
    for s in (-1,1): flor(p,(s*.098,1.0,-.128),(s*.55,0,-1),.036,'f1','f2'); flor(p,(s*.125,.965,.09),(s*.8,0,1),.032,'f1','f2')
    p.espelho((.112,1.175,.117),(.45,.2,1),.029,N=7)
    for q,cr in enumerate(('f2','f1')): p.fita([(.112+.012*q,1.15,.128),(.122+.02*q,1.09,.142),(.12+.034*q,1.04,.138)],.013,(1,0,-.3),cr,w=lambda t:.8*t,ponta=.3)
    return p
def cabaca():
    p=P(50); L=[]
    for t in np.linspace(0,1,9): x=lerp(-.105,.15,t); y=lerp(1.33,.9,t); rx,rz=_tr(y,.022); L.append((x,y,math.sqrt(max(.03,1-(x/rx)**2))*rz-.012))
    p.fita(L,.0185,(.86,.5,0),'couro'); p.fita([(x,y,-z-.024) for x,y,z in L],.0185,(.86,.5,0),'couro'); p.caixa((-.0,1.128,.158),(.03,.028,.008),'ouro',.006,lambda q:(q[0]*.86-q[1]*.5,q[0]*.5+q[1]*.86,q[2]))
    c=(.205,.0,-.035); p.torno([(.01,.69),(.05,.7),(.078,.735),(.082,.775),(.062,.815),(.036,.84)],10,lambda i,j:'rubro' if i==2 else 'laranja',c); p.torno([(.036,.84),(.05,.865),(.048,.895),(.026,.915)],10,lambda i,j:'laranja' if i!=0 else 'couro',c); p.torno([(.022,.91),(.026,.945)],7,'madeira',c,tampa=True)
    p.espelho((.29,.775,-.03),(1,0,.1),.02,N=6); return p
def cinto():
    p=P(50); p.torno([(.156,.845),(.172,.855),(.172,.895),(.158,.905)],16,'f0',ez=.79,c=(0,0,-.012)); p.caixa((0,.875,.128),(.034,.032,.01),'f1',.008); p.caixa((0,.875,.137),(.017,.015,.006),'f0')
    for q,(a,cr,L) in enumerate(((-1.05,'f2',.27),(-1.28,'f3',.21),(-.86,'f1',.17))):
        s,c=sin(a),cos(a); p.fita([(s*(.176+.05*t),.865-L*t,c*(.14+.05*t)-.012) for t in np.linspace(0,1,5)],.021,(c,0,-s),cr,w=lambda t:1.0*t,ponta=.4)
    return p
def ombreira():
    """duas chapas de couro no ombro esquerdo, abertas como telha"""
    p=P(40); C=np.array([.186,1.272,-.069])
    for r,b0,b1,cr in ((.112,.55,1.62,'f1'),(.128,-.5,1.02,'f0')):
        def fn(i,j,r=r,b0=b0,b1=b1):
            b=lerp(b0,b1,i/5); a=lerp(-1.25,1.25,j/8); return tuple(C+np.array([sin(b)*cos(a)*r,cos(b)*cos(a)*r*1.0,sin(a)*r*.98]))
        p.grade(fn,5,8,lambda i,j,cr=cr:'f2' if i==4 else cr)
    b=.42; n=np.array([sin(b),cos(b),0]); u=np.array([cos(b),-sin(b),0]); e=estrela(4,.062,.024); c=C+n*.132; o=p.vt(c+n*.014); q=[p.vt(c+u*x+np.array([0,0,y])) for x,y in e]
    for i in range(8): p.fc((q[i],q[(i+1)%8],o),'f2')
    p.espelho(c+n*.016,n,.021,aro=None); p.fita([(.13,1.37,.03),(.07,1.35,.09),(-.02,1.27,.142),(-.1,1.17,.14)],.014,(.5,.86,0),'f1',k=lambda t:0); return p
def fitinhas():
    p=P(50); N=8; g=lambda x,r,a:(x,1.276+sin(a)*r,-.07+cos(a)*r)
    for q,(x,cr) in enumerate(((.5,'ouro'),(.535,'mata'),(.57,'rosa'))): p.grade(lambda i,j,x=x:g(x+.026*i,.05,j/N*TAU),1,N,cr,True)
    for q,cr in enumerate(('ouro','mata','rosa')): p.fita([g(.52+q*.03,.05,-1.4),(.52+q*.03,1.19,-.07+q*.01),(.525+q*.03,1.14,-.07-q*.015)],.0105,(1,0,0),cr,w=lambda t:.8*t)
    return p
def barra():
    p=P(50); c=(.089,0,-.025); p.torno([(.062,.135),(.076,.14),(.079,.2),(.068,.212)],9,lambda i,j:'f0' if i<2 else 'f1',c); return p
def alpercata():
    p=P(45); X=.089
    cont=[(.0,-.085),(.036,-.07),(.045,-.02),(.047,.04),(.053,.1),(.045,.165),(.015,.198),(-.015,.19),(-.042,.15),(-.046,.09),(-.04,.03),(-.042,-.03),(-.034,-.072)]
    p.placa(cont,-.004,.014,'f0','f0',curva=lambda x,y,z:(X+x,z,y))
    for z0,z1,r,cr in ((.05,.095,.061,'f1'),(.105,.14,.056,'f0')):
        for sg in (-1,1): p.fita([(X+cos(b)*r*sg*.98,.02+sin(b)*(.078-(z0>.1)*.022),lerp(z0,z1,(1-cos(b))/2)) for b in np.linspace(0,math.pi,6)],.0125,(0,0,1),cr)
    p.torno([(.054,.098),(.058,.122)],8,'f0',(X,0,-.03)); p.fita([(X-.045,.04,-.07),(X,.085,-.088),(X+.045,.04,-.07)],.014,(0,1,0),'f0'); p.bola((X+.05,.105,-.01),.0125,'ouro',5,3); return p
def cachecol():
    p=P(60); N=14
    def ond(r,y,a,i): return (r*(1+.05*sin(a*3+i*1.3)),y+.013*sin(a*2+i)+.02*cl(-cos(a))-.012*cl(cos(a)))
    p.torno([(.098,1.268),(.138,1.262),(.152,1.292),(.128,1.316),(.137,1.334),(.12,1.36),(.088,1.362)],N,lambda i,j:'f1' if i==2 else 'f0',ez=.9,c=(0,0,-.006),onda=ond); p.bola((.05,1.275,.118),(.034,.03,.026),'f0',7,4)
    p.fita([(.05,1.262,.132),(.066,1.2,.152),(.07,1.135,.156)],lambda t:.024+.012*t,(1,0,0),lambda i:'f0' if i==0 else 'f1',w=lambda t:.5*t); return p
def babado():
    p=P(60); N=26
    for q,(r0,r1,y0,y1,cr) in enumerate(((.15,.27,1.315,1.17,'f0'),(.13,.225,1.335,1.235,'f1'))):
        def fn(i,j,r0=r0,r1=r1,y0=y0,y1=y1):
            a=j/N*TAU; t=i/3; lat=abs(sin(a))**1.6; r=lerp(r0,r1,t)*(1+.055*t*(1 if j%2 else -1)); return (sin(a)*r*(1+.12*t),lerp(y0,y1,t**1.2)+lat*.06*sin(min(1,t*1.1)*2.4)-.016*t*(j%2),cos(a)*r*.79-.012)
        p.grade(fn,3,N,lambda i,j,cr=cr:'f2' if i==2 else cr,True,w=lambda i,j:.12*i)
    return p
def saia_longa(flores=True):
    p=P(60); N=28; T=[(.86,.62,.16,.262),(.64,.4,.235,.345),(.42,.17,.31,.43)]
    for q,(y0,y1,r0,r1) in enumerate(T):
        def fn(i,j,y0=y0,y1=y1,r0=r0,r1=r1):
            a=j/N*TAU; t=i/3; r=lerp(r0,r1,t**.85)*(1+.045*t*(1 if j%2 else -1)); return (sin(a)*r,lerp(y0,y1,t)-.014*t*(j%2),cos(a)*r*.87-.012)
        p.grade(fn,3,N,lambda i,j,q=q:'f3' if i==2 else f'f{q}',True,w=lambda i,j,q=q:.1*i+.12*q)
        if flores and q:
            for k in range(7+q*2): a=(k+.5*q)/(7+q*2)*TAU; r=lerp(r0,r1,.45)*1.03; flor(p,(sin(a)*r,lerp(y0,y1,.42),cos(a)*r*.87-.012),(sin(a),.35,cos(a)),.042,'f4' if k%2 else 'f5','ouro',w=.12*q+.1)
    p.torno([(.158,.83),(.172,.842),(.17,.895),(.155,.905)],16,'f3',ez=.8,c=(0,0,-.012)); return p
def canga():
    p=P(60); N=18
    def fn(i,j): a=lerp(-.55,TAU-.75,j/N); t=i/5; L=.26+.2*(.5-.5*cos(a+2.4)); r=.165+.115*t**.8+.008*sin(a*6)*t; return (-sin(a)*r,.87-L*t,cos(a)*r*.86-.012+.01*(1-j/N))
    p.grade(fn,5,N,lambda i,j:'f1' if i==4 or j in(0,N-1) else 'f0',w=lambda i,j:.12*i)
    for k in range(8): a=k/8*TAU+.3; r=.262; flor(p,(-sin(a)*r,.66-.03*(k%2),cos(a)*r*.86-.012),(-sin(a),.35,cos(a)),.043,'f2' if k%2 else 'f3','ouro',w=.35)
    p.bola((.115,.865,.1),(.03,.028,.026),'f0',7,4)
    for q in (-1,1): p.fita([(.115,.855,.115),(.13+q*.025,.8,.145),(.135+q*.045,.72,.15)],.02,(1,0,-.4),'f0' if q<0 else 'f1',w=lambda t:.8*t,ponta=.4)
    return p
def turbante():
    p=P(60); N=18
    def ond(r,y,a,i): return (r*(1+.045*sin(a*2+i*1.15)),y+.022*cos(a)*(1-i/6)+.012*sin(a*3+i))
    p.torno([(.19,.02),(.214,.05),(.222,.1),(.21,.105),(.218,.155),(.2,.16),(.186,.215),(.13,.25),(0,.262)],N,lambda i,j:'f1' if i in(2,4) else 'f0',c=(0,0,-.015),onda=ond)
    p.bola((.0,.2,.15),(.052,.046,.04),'f1',8,5)
    for s in (-1,1): p.fita([(s*.02,.21,.16),(s*.085,.285,.135),(s*.135,.255,.13),(s*.1,.2,.155)],lambda t:.036*(1-.5*abs(t-.4)),(0,.3,1),'f0')
    p.fita([(.03,.03,-.205),(.05,-.09,-.235),(.055,-.2,-.225)],.034,(1,0,0),lambda i:'f0' if i==0 else 'f1',w=lambda t:.6*t,k=lambda t:1-.5*t,ponta=.25); p.fita([(-.02,.03,-.205),(-.04,-.06,-.23),(-.06,-.14,-.225)],.03,(1,0,0),'f0',w=lambda t:.6*t,k=lambda t:1-.4*t,ponta=.25); return na_cabeca(p)
def bone():
    p=P(40); N=14; p.torno([(.214,.055),(.218,.09),(.21,.15),(.165,.225),(.09,.262),(0,.272)],N,lambda i,j:'f1' if i==0 else 'f0' if (j//2)%2 or i>3 else 'f2'); p.bola((0,.275,0),.02,'f1',6,4)
    p.grade(lambda i,j:(sin(lerp(-.95,.95,j/8))*lerp(.205,.315,i/2)*.98,.068-.02*i-.01*i*cos(lerp(-.95,.95,j/8)*1.5),-cos(lerp(-.95,.95,j/8))*lerp(.205,.33,i/2)),2,8,'f1'); return na_cabeca(p)
def chapeuS():
    p=P(50); N=20; onda=lambda r,y,a,i:(r*(1+.02*sin(a*7)),y+cl((r-.19)/.17)*(.05*abs(sin(a))**2-.028*cos(a)-.0+.013*sin(a*4+2)))
    p.torno([(.185,.09),(.25,.082),(.315,.076),(.355,.072),(.357,.09),(.312,.096),(.25,.104),(.188,.114)],N,lambda i,j:['palha','palha','palha','ouro','palha','palha','ouro'][i],onda=onda)
    p.torno([(.19,.1),(.194,.15),(.184,.153),(.172,.215),(.15,.262),(.075,.25),(0,.243)],N,lambda i,j:['f0','f0','palha','palha','ouro','palha'][i],onda=lambda r,y,a,i:(r*(1-.13*abs(cos(a))*(i>3)),y+.012*(i==4)*cos(a*2)))
    for k in range(9): a=k*2.4; r=.36; q=onda(.355,.08,a,0)[1]; p.fita([(sin(a)*.34,q,cos(a)*.34),(sin(a)*.385,q-.012,cos(a)*.385)],.012,(cos(a),0,-sin(a)),'palha' if k%2 else 'ouro')
    return na_cabeca(p)
def enfeite():
    """espelho e fitas na copa: chapéu de quem já dançou"""
    p=P(50); p.espelho((.0,.135,.2),(0,.1,1),.034,N=7)
    for s in (-1,1): p.espelho((s*.115,.135,.163),(s*.7,.1,1),.024)
    fitas_chapeu(p,[150,172,196,218],.1,.3,lambda a:.4,.03,['f0','f1','f2','f3'],.03,6); return na_cabeca(p)
def florC():
    p=P(50); flor(p,(.172,.1,.085),(.85,.35,.5),.075,'f0','ouro'); flor(p,(.185,.02,.05),(1,.1,.3),.05,'f1','ouro'); p.fita([(.17,.13,.03),(.215,.16,-.02)],.028,(0,.6,.6),'folha',ponta=.4); return na_cabeca(p)
def argolas():
    p=P(50)
    for s in (-1,1):
        for q in range(8): a,b=q/8*TAU,(q+1)/8*TAU; R0=.034; c=(s*.186,-.1,0.0); p.fita([(c[0],c[1]+cos(a)*R0,c[2]+sin(a)*R0),(c[0],c[1]+cos(b)*R0,c[2]+sin(b)*R0)],.0085,(1,0,0),'ouro')
    return na_cabeca(p)
def contas():
    p=P(60)
    for L,(r,y0,dy,n,rr) in enumerate(((.102,1.3,.05,11,.0165),(.125,1.275,.1,13,.018))):
        for i in range(n): a=lerp(-1.75,1.75,i/(n-1)); y=y0-dy*cos(a)**2*(1 if abs(a)<1.57 else 0); rx,rz=_tr(min(1.3,y),.012); f=min(1,r/rx) if abs(a)>.9 else 1; p.bola((sin(a)*min(rx,r*1.05),y+.02,cos(a)*rz*.97-.004),rr,'f0' if (i+L)%2 else 'f1',5,3)
    return p
def avental2():
    p=P(60)
    p.grade(lambda i,j:(lerp(-1,1,j/6)*lerp(.115,.21,(i/5)**.8),lerp(.88,.3,i/5)+.0,lerp(.15,.345,(i/5)**.85)*math.sqrt(1-.3*lerp(-1,1,j/6)**2)+.006*sin(j*2.+i)),5,6,'f0',w=lambda i,j:.1*i/5)
    g=lambda j:(lerp(-1,1,j/10)*.215,.3,.345*math.sqrt(1-.3*lerp(-1,1,j/10)**2)); p.grade(lambda i,j:(g(j)[0]*(1+.06*i),.3-.06*i-.014*i*(j%2),g(j)[2]+.012*i*(1 if j%2 else -.3)),1,10,'f1',w=lambda i,j:.2)
    p.grade(lambda i,j:(lerp(-1,1,j/4)*lerp(.075,.1,i/3),lerp(1.2,.88,i/3),_tr(lerp(1.2,.88,i/3),.014)[1]*math.sqrt(1-.18*lerp(-1,1,j/4)**2)-.012),3,4,lambda i,j:'f1' if i==0 else 'f0')
    for s in (-1,1):
        p.fita([(s*.07,1.2,.13),(s*.09,1.28,.09),(s*.085,1.32,-.0),(s*.06,1.26,-.1),(s*.0,1.1,-.145)],.017,(1,0,0),'f1'); p.caixa((s*.09,.63,.262),(.045,.045,.01),'f2',.006,lambda q:(q[0],q[1]*.95,q[2]-q[1]*.33))
    p.torno([(.158,.845),(.174,.855),(.172,.89),(.158,.9)],16,'f1',ez=.82,c=(0,0,-.01))
    for s in (-1,1): p.fita([(0,.87,-.15),(s*.06,.91,-.19),(s*.1,.87,-.185),(s*.03,.86,-.155)],.024,(0,.4,1),'f0'); p.fita([(0,.86,-.155),(s*.03,.75,-.2),(s*.05,.62,-.235)],.024,(1,0,0),'f0',w=lambda t:.6*t,ponta=.3)
    return p
def corda():
    p=P(50)
    for q,(d,of) in enumerate(((0,0),(.022,.03),(.012,-.032))):
        for sg in (1,-1):
            pts=[]
            for t in np.linspace(0,1,10): x=lerp(-.135,.165,t)+of*.55; y=lerp(1.34,.86,t)+of*.6; rx,rz=_tr(y,.022+d); pts.append((x,y-.03*sin(t*math.pi)*(q==1),sg*math.sqrt(max(.04,1-(x/(rx+.02))**2))*rz-.012))
            p.fita(pts,.0155,(.86,.5,0),lambda i,q=q:'palha' if (i+q)%2 else 'ouro')
    return p
def tranca():
    p=P(60)
    for s in (-1,1):
        for i in range(8): t=i/7; p.bola((s*(.12+.05*sin(t*2.6)),-.02-.36*t,-.13-.05*sin(t*3)+.03*(i%2)*s*0),(.042-.014*t,.034,.04-.013*t),'f0' if i<7 else 'f1',6,4,k=1-.75*t,w=.25*t)
        p.fita([(s*.15,-.37,-.14),(s*.16,-.44,-.14)],.022,(1,0,0),'f1',w=lambda t:.5,k=lambda t:.25,ponta=.4)
    return na_cabeca(p)
def tiara():
    p=P(40); p.torno([(.198,.09),(.207,.1),(.207,.135),(.2,.14)],16,'ouro',c=(0,0,-.005))
    for i,(a,h) in enumerate(((-66,.07),(-33,.1),(0,.145),(33,.1),(66,.07))): a=math.radians(a); s,c=sin(a),cos(a); p.placa([(.036,0),(.022,h*.55),(0,h),(-.022,h*.55),(-.036,0)],.2,.215,'ouro','ouro',curva=lambda x,y,z,s=s,c=c:(s*(z+y*.15)+c*x,y+.13,c*(z+y*.15)-s*x)); p.espelho((s*.222,.16,c*.222),(s,-.1,c),.019 if i!=2 else .03,aro=None)
    return na_cabeca(p)
def penca():
    p=P(40)   # chaves da capela
    for q in range(8): a,b=q/8*TAU,(q+1)/8*TAU; p.fita([(-.17,.82+cos(a)*.036,.055+sin(a)*.036),(-.17,.82+cos(b)*.036,.055+sin(b)*.036)],.008,(1,0,0),'ouro')
    for q,(dz,L) in enumerate(((-.018,.12),(.012,.15),(.035,.1))): p.caixa((-.178-.006*q,.785-L/2,.055+dz),(.007,L/2,.009),'ferro' if q%2 else 'ouro',w=.3); p.caixa((-.178-.006*q,.785-L,.055+dz+.014),(.006,.018,.014),'ferro' if q%2 else 'ouro',w=.3)
    return p
def estilingue():
    p=P(40); c=(-.085,.86,-.14); p.caixa(c,(.012,.075,.012),'madeira')
    for s in (-1,1): p.caixa((c[0]+s*.026,c[1]+.105,c[2]),(.0115,.045,.0115),'madeira',0,lambda q,s=s:(q[0]+q[1]*.45*s,q[1],q[2])); 
    p.fita([(c[0]-.046,c[1]+.14,c[2]),(c[0]-.02,c[1]+.02,c[2]-.05),(c[0]+.02,c[1]+.02,c[2]-.05),(c[0]+.046,c[1]+.14,c[2])],.01,(0,0,1),'rubro',w=lambda t:.3); return p
def camisa10():
    p=P(50); N=18
    for y0,y1,cr in ((1.03,1.075,'f0'),(1.115,1.15,'f1')): p.grade(lambda i,j,y0=y0,y1=y1:(sin(j/N*TAU)*(_tr(lerp(y0,y1,i),-.002)[0]),lerp(y0,y1,i),cos(j/N*TAU)*(_tr(lerp(y0,y1,i),-.002)[1])-.012),1,N,cr,True)
    p.torno([(.085,1.305),(.092,1.33),(.075,1.335)],10,'f1',ez=.9,c=(0,0,-.008)); p.torno([(.172,.87),(.166,.9)],14,'f1',ez=.78,c=(0,0,-.012)); return p
for n,f in list(dict(igreja=igreja,chapeu=chapeu,funil=funil,barretina=barretina,coroa=coroa,couro=couro,cartola=cartola,gaiola=gaiola,mascara=mascara,capuz=capuz,gola=gola,saiaF=saia_fitas,saiaC=saia_capitao,saiote=saiote,saiaP=saia_palha,xaleP=xale_palha,dragona=dragona,capa=capa,faixa=faixa,peitoral=peitoral,bota=bota,punho=punho,escudo=escudo,casaca=casaca,carga=carga,avental=avental,lenco=lenco,colete=colete,cabaca=cabaca,cinto=cinto,ombreira=ombreira,fitinhas=fitinhas,barra=barra,alpercata=alpercata,cachecol=cachecol,babado=babado,saiaL=saia_longa,canga=canga,turbante=turbante,bone=bone,chapeuS=chapeuS,enfeite=enfeite,florC=florC,argolas=argolas,contas=contas,avental2=avental2,corda=corda,tranca=tranca,tiara=tiara,penca=penca,estilingue=estilingue,camisa10=camisa10).items()): pronto(n,f())
o=['/* Figurino do folguedo: peças próprias, modeladas no Blender por blender/pecas.py */','const VESTES = {']; tot=0
for n,(L,I,M,nm) in D.items():
    v=np.array(L); a=np.zeros(len(L),dtype=[('p','<i2',3),('n','i1',3),('w','u1'),('k','u1'),('z','u1')]); a['p']=v[:,:3]; a['n']=v[:,3:6]; a['w']=v[:,6]; a['k']=v[:,7]
    e=lambda b:base64.b64encode(b).decode(); s=json.dumps(dict(t=nm,v=e(a.tobytes()),i=e(np.array(I,'<u2').tobytes()),m=e(np.array(M,'u1').tobytes())),separators=(',',':')); tot+=len(s); o.append(f'{n}:{s},')
o.append('};'); open('/home/claude/praca/src/19b_vestes.js','w').write('\n'.join(o)); print(tot//1024,'KB')
