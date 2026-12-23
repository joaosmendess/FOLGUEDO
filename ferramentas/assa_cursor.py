"""Cursores a partir do pacote CC0 do 7Soul: facão (W_Dagger003) de ponteiro e estrela de lâminas (W_Throw003) de mira. Gera src/28c_cursor.js"""
from PIL import Image, ImageDraw
import io,base64,json
P='/home/claude/pac/icones/'; N=41; C=20
hx=lambda s:tuple(int(s[i:i+2],16) for i in (1,3,5))+(255,); K=hx('#1b1026')
novo=lambda:Image.new('RGBA',(N,N),(0,0,0,0))
def abre(n): a=Image.open(P+n+'.png').convert('RGBA'); return a.crop(a.getbbox())
EST=abre('W_Throw003'); FAC=abre('W_Dagger003')
def rampa(c,R):
    if sum(c[:3])<90: return K
    v=(sum(c[:3])-90)/(765-90); return hx(R[min(len(R)-1,int(v*len(R)))])
PRATA=['#5a5a78','#8a8aa6','#b8bccc','#e2e6ee','#ffffff']; MAR=['#0c5a60','#1f8f8c','#3fc4a8','#86eed2','#eafff8']; FOGO=['#6e1526','#8e2230','#b53138','#e23b3a','#ff8a70']
def mira(d,R,centro):
    a=novo(); s=EST.width; m=(s-1)/2
    for y in range(s):
        for x in range(s):
            c=EST.getpixel((x,y))
            if c[3]<128: continue
            u,v=x-m,y-m; r=max(abs(u),abs(v))
            if r<4.6 or abs(abs(u)-abs(v))<.6: continue
            du,dv=((1 if u>0 else -1),0) if abs(u)>abs(v) else (0,(1 if v>0 else -1)); h=s//2
            rr=19-int(r+.5)+d; pu=x-h+(1 if x>=h else 0); pv=y-h+(1 if y>=h else 0)
            X=C+(du*rr if du else pu); Y=C+(dv*rr if dv else pv); k=rampa(c,R); a.putpixel((X,Y),k)
            # a ponta tem largura par: um ponto a mais no eixo para ficar centrada
            if du and abs(v)==.5: a.putpixel((X,C),k)
            if dv and abs(u)==.5: a.putpixel((C,Y),k)
    # fecha a base de cada ponta com o contorno
    b=a.copy()
    for y in range(1,N-1):
        for x in range(1,N-1):
            if not a.getpixel((x,y))[3] and any(a.getpixel((x+i,y+j))[3] and a.getpixel((x+i,y+j))!=K for i,j in((1,0),(-1,0),(0,1),(0,-1))): b.putpixel((x,y),K)
    for x,y in centro: 
        for i,j in((1,0),(-1,0),(0,1),(0,-1)):
            if (x+i,y+j) not in centro: b.putpixel((C+x+i,C+y+j),K)
    for x,y in centro: b.putpixel((C+x,C+y),hx(R[4]))
    return b
def faca(toca):
    a=novo(); a.alpha_composite(FAC,(1,1))
    if not toca: return a
    b=novo(); q=a.load()
    for y in range(1,N-1):
        for x in range(1,N-1):
            if not q[x,y][3] and any(q[x+i,y+j][3] for i,j in((1,0),(-1,0),(0,1),(0,-1))): b.putpixel((x,y),hx('#ffd45e'))
    b.alpha_composite(a); 
    for cx,cy,g in((21,6,3),(27,12,1)):
        for k in range(-g,g+1):
            for x,y in((cx+k,cy),(cx,cy+k)):
                for i,j in((1,0),(-1,0),(0,1),(0,-1)):
                    if not b.getpixel((x+i,y+j))[3]: b.putpixel((x+i,y+j),K)
        for k in range(-g,g+1):
            for x,y in((cx+k,cy),(cx,cy+k)): b.putpixel((x,y),hx('#ffffff' if abs(k)<g else '#ffd45e'))
    return b
PT=[(0,0)]; CZ=[(0,0),(1,0),(-1,0),(0,1),(0,-1)]
CU={'mira':mira(0,PRATA,PT),'mira1':mira(-3,PRATA,PT),'magia':mira(1,MAR,CZ),'magia1':mira(-1,MAR,CZ),'alvo':mira(-1,FOGO,PT),'alvo1':mira(-3,FOGO,PT),'ponta':faca(0),'toca':faca(1)}
im=Image.new('RGBA',(N*len(CU),N),(0,0,0,0))
for i,a in enumerate(CU.values()): im.paste(a,(i*N,0))
b=io.BytesIO(); im.save(b,'PNG',optimize=True)
open('/home/claude/praca/src/28c_cursor.js','w').write('/* Cursores: arte CC0 do 7Soul, montada por assa_cursor.py */\nconst CURSOR_IM = { n: '+json.dumps(list(CU))+', l: '+str(N)+', c: '+str(C)+', im: '+json.dumps(base64.b64encode(b.getvalue()).decode())+' };\n')
v=Image.new('RGBA',(im.width*5,N*5+N*2+20),'#8a7a60'); ImageDraw.Draw(v).rectangle([0,0,v.width,N*5],fill='#4f9641'); g=im.resize((im.width*5,N*5),0); v.alpha_composite(g); v.alpha_composite(im.resize((im.width*2,N*2),0),(0,N*5+10)); v.convert('RGB').save('/tmp/cu.png')
