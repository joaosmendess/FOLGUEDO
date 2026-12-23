"""Assa src/28b_folha.js: ícones 34x34 (pacote CC0 do 7Soul + desenhos próprios) e teclas 16x16 (Kenney CC0)."""
from PIL import Image, ImageDraw
import math, io, base64, json
P='/home/claude/pac/icones/'; N=34; K=(0,0,0,255)
hx=lambda s:tuple(int(s[i:i+2],16) for i in (1,3,5))+(255,)
novo=lambda:Image.new('RGBA',(N,N),(0,0,0,0))
def pega(n):
    a=Image.open(P+n+'.png').convert('RGBA'); 
    q=a.load()
    for y in range(N):
        for x in range(N):
            if q[x,y][3]<128: q[x,y]=(0,0,0,0)
    return a
def contorno(a):
    b=a.copy(); p=a.load(); q=b.load()
    for y in range(N):
        for x in range(N):
            if p[x,y][3]==0 and any(0<=x+i<N and 0<=y+j<N and p[x+i,y+j][3] for i,j in((1,0),(-1,0),(0,1),(0,-1))): q[x,y]=K
    return b
def tinta(f,cx=16.5,cy=16.5,ang=True):
    a=novo(); q=a.load()
    for y in range(N):
        for x in range(N):
            if ang: u=((x-cx)-(y-cy))/2**.5; v=((x-cx)+(y-cy))/2**.5
            else: u,v=x-cx,y-cy
            c=f(u,v)
            if c: q[x,y]=hx(c)
    return a
def cola(*L):
    b=novo()
    for a in L: b.alpha_composite(a)
    return b
def tom(a,cores):
    """troca os tons do desenho por uma rampa, do escuro ao claro"""
    a=a.copy(); q=a.load(); R=[hx(c) for c in cores]; ls=[]
    for y in range(N):
        for x in range(N):
            c=q[x,y]
            if c[3] and sum(c[:3])>60: ls.append(sum(c[:3]))
    lo,hi=min(ls),max(ls)
    for y in range(N):
        for x in range(N):
            c=q[x,y]
            if c[3] and sum(c[:3])>60: q[x,y]=R[min(len(R)-1,int((sum(c[:3])-lo)/(hi-lo+1)*len(R)))]
    return a
# ---- armas do folguedo
def facao():
    def f(u,v):
        if -2.6<=u<=18:
            w=3.6+max(0,u)*.2; topo=-2.8
            if u>13: topo=-2.8+((u-13)/6)**1.5*8.6
            if u>16.5: w-= (u-16.5)*.9
            if topo<=v<=w: return '#ffffff' if v>w-1.9 else '#6b7d96' if v<topo+1.2 else '#4c5a78' if (-1.2<v<-.3 and 1<u<12) else '#c2cfdc' if v>.6 else '#a3b4c6'
        if -5<=u<-2.6 and abs(v)<=4.4: return '#ff9474' if v<-1 else '#e0584a' if v<2 else '#b53138'
        if -6.4<=u<-5 and abs(v)<=4: return '#ffe08a' if v<0 else '#d09a2c'
        if -17.5<=u<-6.4 and -2.3<=v<=2.5+(2.2 if u<-14.6 else 0): return '#ffe08a' if (abs(u+8.8)<.75 or abs(u+13)<.75) and abs(v)<.9 else '#d39a62' if v<-.7 else '#7a4a2c' if v>1.2 else '#a96f42'
    a=contorno(tinta(f)); fr=novo(); fitinha(fr,[(10,16),(7,14),(5,16),(2,14)],'#b5322f','#ff9474'); return cola(contorno(fr),a)
def fitinha(a,pts,c1,c2):
    d=ImageDraw.Draw(a); d.line(pts,fill=hx(c1),width=2); d.line([(x+1,y) for x,y in pts],fill=hx(c2),width=1)
def sabre(c1,c2,l1):
    def f(u,v):
        k=max(0,u-1)**2*.022; v=v+k-1.2
        if -1<=u<=17:
            w=2.4 if u<9 else 2.4*(1-((u-9)/8.1)**2)
            if abs(v)<=w: 
                if u<5.5: return [c1,c2][int((u+1)//2.2)%2] if v>-1 else l1
                return '#ffffff' if v>w-1.7 else '#8295ae' if v<-w+1.2 else '#c8d5e2'
        if -3.4<=u<-1 and abs(v)<=5: return '#fff0a8' if u>-2.2 else '#d09a2c'
        if -11<=u<-3.4:
            if abs(v)<=1.5: return c1 if int(u*1.2)%2 else '#3a2434'
            if 3.4<=v<=5: return '#f5cf56'
        if -13.4<=u<-11 and -2<=v<=5: return '#f5cf56' if v<2 else '#d09a2c'
    return contorno(tinta(f,15.5,19.5))
def espadas():
    a=sabre('#e0584a','#f5cf56','#ff9474'); b=sabre('#3a68b4','#86eed2','#a0c6ee').transpose(Image.FLIP_LEFT_RIGHT); return cola(b,a)
def cara(cx,cy,r,a=None):
    """cara do boi de folguedo, de frente"""
    a=a or novo(); q=ImageDraw.Draw(a); L=lambda c,*b:q.ellipse(b,fill=hx(c))
    for s in(-1,1):
        X=lambda k:cx+s*k*r
        q.line([(X(.75),cy-.55*r),(X(1.35),cy-.75*r),(X(1.5),cy-1.35*r)],fill=hx('#d8bd8a'),width=max(2,int(r*.42))); q.line([(X(.75),cy-.7*r),(X(1.3),cy-.9*r),(X(1.42),cy-1.4*r)],fill=hx('#fff4d6'),width=max(1,int(r*.2)))
        x0,x1=sorted((X(.7),X(1.3))); L('#8a4a2c',x0,cy-.38*r,x1,cy+.05*r)
    L('#b8a88e',cx-r,cy-r,cx+r,cy+r*1.25); L('#e6dac0',cx-r*.9,cy-r*.95,cx+r*.78,cy+r*1.05); L('#fffaf0',cx-r*.7,cy-r*.85,cx+r*.3,cy+r*.2); L('#8a4a2c',cx-r*.95,cy-r*.75,cx-r*.35,cy-r*.2); L('#8a4a2c',cx+r*.35,cy-r*.75,cx+r*.95,cy-r*.2)
    L('#cc7c78',cx-r*.72,cy+r*.45,cx+r*.72,cy+r*1.35); L('#eaa898',cx-r*.6,cy+r*.48,cx+r*.5,cy+r*1.05)
    for s in(-1,1): q.rectangle([cx+s*r*.3-.5,cy+r*.85,cx+s*r*.3+.5,cy+r*1.05],fill=hx('#5e2f20')); x=cx+s*r*.48; q.rectangle([x-1,cy-r*.05,x+1,cy+r*.25],fill=hx('#fffaf0')); q.rectangle([x,cy+.05*r,x,cy+r*.25],fill=K)
    q.polygon([(cx,cy-r*.95),(cx+r*.34,cy-r*.5),(cx,cy-r*.02),(cx-r*.34,cy-r*.5)],fill=hx('#f5b53a')); q.point([(cx,cy-r*.5)],fill=hx('#fffaf0'))
    for sx in(-1,1): q.rectangle([cx+sx*1.48*r-1,cy-1.55*r,cx+sx*1.48*r+.6,cy-1.55*r+1.4],fill=hx('#f5cf56'))
    for i,c in enumerate(['#e0584a','#3fc4a8','#5f92d2','#f774ae']): t=math.pi*(1.16+i*.227); x,y=cx+math.cos(t)*r*.8,cy+math.sin(t)*r*.8; q.rectangle([x-1,y-1,x+.4,y+.4],fill=hx(c))
    return a
def maca():
    def f(u,v):
        if -20<=u<=-4 and abs(v)<=1.9: return '#f5cf56' if u<-17 else ['#e0584a','#fff4dc','#3a68b4','#fff4dc','#f5cf56','#fff4dc'][int(u+20)//2%6]
        if -7<=u<=4:
            w=7.6-(u+7)*.45
            if abs(v)<=w: return '#f5cf56' if u<-5.4 else ['#e0584a','#f774ae','#f5cf56','#3fc4a8','#5f92d2'][int((v+w)/(2*w)*5)%5]
    return cola(contorno(tinta(f)),contorno(cara(22,12,6.9)))
def boi():
    a=novo(); d=ImageDraw.Draw(a)
    for y,x0,x1 in((8,1,4),(16,0,3),(25,1,5)): d.line([(x0,y),(x1,y)],fill=hx('#fff3b0'),width=2); d.line([(33-x1,y),(33-x0,y)],fill=hx('#fff3b0'),width=2)
    return cola(contorno(a),contorno(cara(16.5,16,8.4)))
def pandeiro():
    a=novo(); d=ImageDraw.Draw(a)
    for x,c1,c2,k in((11,'#2f8f78','#86eed2',-1),(17,'#c98a1c','#ffd45e',1),(23,'#3a68b4','#8fb8ee',1)): fitinha(a,[(x,25),(x+k,28),(x,30),(x+k,33)],c1,c2)
    a=contorno(a)
    def f(x,y):
        r=math.hypot(x,y); t=math.atan2(y,x)
        if r>13.4: return
        if r>9.4:
            s=(t/(math.pi*2)*6+.25)%1
            if .32<s<.68: return '#fff6d8' if r>11.6 else '#c9ab6c' if r>10.4 else '#7a5a30'
            return '#ff8a6a' if y<-6 and r>12 else '#8a1f2c' if y>6 else '#c43a3c'
        e=5.6*(.52+.48*math.cos(5*(t+math.pi/2)))**.8+1.3
        if r<e: return '#5f92d2' if y<0 else '#3a68b4'
        return '#d8c8a0' if r>8.3 and y>0 else '#fff8e6' if y<3 else '#f0e2bf'
    return cola(a,contorno(tinta(f,16.5,14,False)))
def estandarte():
    a=novo(); d=ImageDraw.Draw(a); R=d.rectangle
    for i,y in enumerate(range(7,33,2)): c=['#e0584a','#fff4dc','#3a68b4','#fff4dc'][i%4]; R([5,y,7,y+1],fill=hx(c)); R([7,y,7,y+1],fill=hx({'#e0584a':'#a52c33','#fff4dc':'#d8c8a0','#3a68b4':'#2a4a8e'}[c]))
    R([4,8,31,9],fill=hx('#e0a232')); R([4,8,31,8],fill=hx('#ffe08a'))
    for y in range(10,29):
        on=round(math.sin(y*.42)*.9)
        for x in range(9,30):
            fd=27-(5-abs(x-19)*.62 if abs(x-19)<8 else 0)
            if y>fd: continue
            c='#d2433f' if x<16 else '#fbf0d8' if x<23 else '#3a68b4'
            if (x+on)%7==0: c={'#d2433f':'#a52c33','#3a68b4':'#2a4a8e','#fbf0d8':'#d8c8a0'}[c]
            if y>fd-1.3 or y==10: c='#f5cf56'
            a.putpixel((x+on,y),hx(c))
    a=contorno(a); d=ImageDraw.Draw(a)
    for i in range(8):
        t=i/8*math.tau; d.line([(19,17),(19+math.sin(t)*5.4,17+math.cos(t)*5.4)],fill=hx('#f5cf56'),width=2)
    d.ellipse([16,14,22,20],fill=hx('#f5cf56')); d.ellipse([17,15,21,19],fill=hx('#e0584a')); d.rectangle([18,16,19,17],fill=hx('#fffaf0'))
    b=novo(); d=ImageDraw.Draw(b)
    for i in range(8): t=i/8*math.tau+.39; d.line([(6,5),(6+math.sin(t)*4.6,5+math.cos(t)*4.6)],fill=hx('#f5cf56'))
    d.ellipse([3,2,9,8],fill=hx('#f5cf56')); d.ellipse([5,4,7,6],fill=hx('#ecfffa')); return cola(a,contorno(b))
def mestre():
    def f(u,v):
        if 1<=u<=19.5:
            w=3.5+(u*.06) if u<14 else 4.3*(1-((u-14)/5.6))
            if abs(v)<=w:
                for c,r in((6.4,2.1),(11,1.9),(14.8,1.4)):
                    q=math.hypot(u-c,v)
                    if q<=r-.8: return '#ffffff' if v<0 else '#a4f0e4'
                    if q<=r: return '#f5cf56'
                return '#ffffff' if abs(v)>w-1.5 else '#8296ae' if v<0 else '#5a6c88'
        if 1<=u<=8 and 4.4<=abs(v)<=8.6: # torres
            if u>4.6: return ('#ffe08a' if v<0 else '#d09a2c') if abs(abs(v)-6.5)<=(8-u)*.65 else None
            return '#fff3b0' if 2<u<3.8 and abs(abs(v)-6.5)<.8 else '#e0584a' if abs(v)<6.5 else '#b53138'
        if -1.4<=u<1 and abs(v)<=9.4: return '#ffe08a' if u>-.2 else '#d09a2c'
        if -10.5<=u<-1.4 and abs(v)<=1.8: return '#f5cf56' if int(u*.8)%2 else '#b53138'
        if u<-10.5 and math.hypot(u+12.4,v)<=2.7: return '#ecfffa' if math.hypot(u+12.4,v)<1 else '#f5cf56'
    a=contorno(tinta(f,14.5,19)); fr=novo(); fitinha(fr,[(6,16),(4,19),(6,22),(3,24)],'#3a68b4','#a0c6ee'); return cola(contorno(fr),a)
def caldo():
    a=novo(); d=ImageDraw.Draw(a)
    for x,s in((11,0),(17,2),(23,0)):
        for y in range(2,13): X=x+round(math.sin((y+s*2)*.8)*1.4); a.putpixel((X,y),hx('#fffaf0' if y>5 else '#d8d0f0')); a.putpixel((X+1,y),hx('#c9bce8'))
    b=novo(); d=ImageDraw.Draw(b)
    d.pieslice([3,3,30,31],0,180,fill=hx('#a8482a')); d.pieslice([5,5,25,28],20,180,fill=hx('#cf6a3a')); d.rectangle([12,29,21,31],fill=hx('#7a2f20')); d.ellipse([3,12,30,21],fill=hx('#e8925a')); d.ellipse([5,13,28,20],fill=hx('#b8661c')); d.ellipse([6,13,27,18],fill=hx('#f0a83a'))
    for x,y,c in((11,15,'#fff3b0'),(18,14,'#56ac5e'),(21,16,'#fff3b0'),(14,17,'#56ac5e'),(24,15,'#ffd45e')): d.rectangle([x,y,x+1,y],fill=hx(c))
    for i in range(5): d.rectangle([7+i*4,24-abs(i-2)*0,8+i*4,25],fill=hx('#fbe0a0'))
    return cola(contorno(a),contorno(b))
def galho():
    a=pega('E_Wood03'); d=ImageDraw.Draw(a); p=[(18,2),(15,8),(20,13),(14,19),(19,24),(16,31)]; d.line(p,fill=K,width=4); d.line(p,fill=(0,0,0,0),width=1); d.line([(x+3,y) for x,y in p],fill=hx('#ffd45e'),width=1); return a
def fitas():
    a=novo(); 
    for i,(c1,c2,c3) in enumerate((('#8a1f2c','#d2433f','#ff9474'),('#1c5a38','#4a9c54','#98dc90'),('#9a5a14','#f0a030','#ffd98a'),('#2a4a8e','#4a7cc4','#a0c6ee'))):
        for y in range(3,31):
            X=3+i*7+round(math.sin(y*.32+i*1.1)*1.2)
            if y>28-(i&1)*2: continue
            for k in range(6): a.putpixel((X+k,y),hx(c3 if k==1 else c1 if k==5 else c2))
        for ky in(9+(i*5)%9,20+(i*3)%5):
            X=3+i*7+round(math.sin(ky*.32+i*1.1)*1.2)
            for k in range(-1,7):
                for j in range(3): 
                    if 0<=X+k<N: a.putpixel((X+k,ky+j),hx(['#fff3b0','#f5cf56','#c98a1c'][j]))
    return contorno(a)
def foto():
    a=novo(); d=ImageDraw.Draw(a); R=lambda c,*b:d.rectangle(b,fill=hx(c))
    R('#fffaf0',5,6,28,31); R('#d8ccb8',5,30,28,31); R('#d8ccb8',28,6,28,31); R('#7fb4e6',8,9,25,23); R('#b8dcf6',8,14,25,17); R('#4a9c54',8,19,25,23); R('#2f7a44',8,22,25,23); R('#ffd45e',20,10,23,13); R('#d2433f',10,14,15,15); R('#f0c060',10,16,15,20); R('#7a3a2c',12,17,13,20); R('#e0584a',19,17,20,20); R('#7a3a2c',19,15,20,16)
    R('#c98a56',15,2,18,9); R('#f0c48e',15,2,16,9); return contorno(a)
def recorta(a): return a
IC={'a_facao':facao(),'a_espadas':espadas(),'a_boi':maca(),'a_pandeiro':pandeiro(),'a_estandarte':estandarte(),'a_mestre':mestre(),
 'facao':pega('S_Magic03'),'espadas':pega('S_Magic08'),'boi':boi(),'pandeiro':tom(pega('S_Wind03'),['#8a5410','#d08a1c','#f5b53a','#ffd45e','#fff3b0']),'estandarte':pega('S_Water03'),'mestre':pega('I_Mirror'),'caldo':caldo(),
 'h03':pega('S_Fire03'),'h06':pega('S_Holy01'),'h13':pega('S_Buff11'),'h16':tom(pega('S_Water05'),['#1c5a38','#2f824a','#56ac5e','#98dc90','#e4ffd8']),'h23':pega('S_Shadow13'),'h26':galho(),'h33':pega('S_Light01'),'h36':pega('S_Magic01'),
 'sol':pega('S_Light02'),'lua':pega('S_Light03'),'fitas':fitas(),'foto':foto()}
nomes=list(IC); C=8; im=Image.new('RGBA',(C*N,-(-len(nomes)//C)*N),(0,0,0,0))
for i,n in enumerate(nomes): im.paste(IC[n],(i%C*N,i//C*N))
# ---- teclas
T=Image.open('/home/claude/pac/teclas/Tilemap/tilemap_packed.png').convert('RGBA'); esc=hx('#1b1026')
def tile(c,r,m):
    a=T.crop((c*16,r*16,c*16+16,r*16+16)); q=a.load(); M={(67,74,95):esc,**{k:hx(v) for k,v in m.items()}}
    for y in range(16):
        for x in range(16):
            if q[x,y][3]: q[x,y]=M.get(q[x,y][:3],q[x,y])
    return a
osso={(220,225,231):'#f4e6c8',(255,255,255):'#fffaf0',(149,154,177):'#a8845c'}; ouro={(220,225,231):'#ffd45e',(255,255,255):'#fff3b0',(149,154,177):'#c07a1c'}
KE={'tecla':(29,6,osso),'teclaOn':(29,6,ouro),'A':(4,0,{}),'B':(5,0,{}),'X':(6,0,{}),'Y':(7,0,{}),'cima':(1,1,{}),'dir':(2,1,{}),'baixo':(3,1,{}),'esq':(4,1,{}),'LT':(7,16,osso),'RT':(8,16,osso),'LB':(9,16,osso),'RB':(10,16,osso),'R3':(16,8,osso),'back':(4,18,osso),'start':(5,18,osso),'ratoE':(9,2,{**osso,(17,165,212):'#a52c33',(44,197,246):'#ff5a4a'}),'ratoD':(10,2,osso),'roda':(14,2,osso)}
tk=Image.new('RGBA',(len(KE)*16,16),(0,0,0,0))
for i,(n,a) in enumerate(KE.items()): tk.paste(tile(*a),(i*16,0))
def b64(a): b=io.BytesIO(); a.save(b,'PNG',optimize=True); return base64.b64encode(b.getvalue()).decode()
js='/* Folhas prontas: ícones (7Soul, CC0, e desenhos próprios) e teclas (Kenney, CC0). Gerado por assa_icones.py */\nconst FOLHAS = { ic: '+json.dumps(b64(im))+', icN: '+json.dumps(nomes)+', tk: '+json.dumps(b64(tk))+', tkN: '+json.dumps(list(KE))+' };\n'
open('/home/claude/praca/src/28b_folha.js','w').write(js); print(len(js)//1024,'KB',im.size)
v=Image.new('RGBA',(im.width*5,im.height*5+90),'#33265e'); v.alpha_composite(im.resize((im.width*5,im.height*5),0)); v.alpha_composite(tk.resize((tk.width*4,64),0),(0,im.height*5+10)); v.convert('RGB').save('/tmp/ic.png')
