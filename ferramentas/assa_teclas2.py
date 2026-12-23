# estende a folha de teclas: PlayStation, analógico e sinais dos botões de toque
import re,json,io,base64
from PIL import Image,ImageDraw
F='src/28b_folha.js'; t=open(F).read(); tk=re.search(r'\btk: "([^"]+)"',t)[1]; nomes=json.loads(re.search(r'tkN: (\[[^\]]*\])',t)[1])
base=Image.open(io.BytesIO(base64.b64decode(tk))).convert('RGBA'); ANT=20; base=base.crop((0,0,ANT*16,16)); nomes=nomes[:ANT]
hx=lambda h:(int(h[1:3],16),int(h[3:5],16),int(h[5:7],16),255); E=hx('#1b1026')
T=Image.open('/home/claude/ext/kprompts/Tilemap/tilemap_packed.png').convert('RGBA')
osso={(220,225,231):'#f4e6c8',(255,255,255):'#fffaf0',(149,154,177):'#a8845c'}
def tile(c,r,m):
    a=T.crop((c*16,r*16,c*16+16,r*16+16)); q=a.load(); M={(67,74,95):E,**{k:hx(v) for k,v in m.items()}}
    for y in range(16):
        for x in range(16):
            if q[x,y][3]: q[x,y]=M.get(q[x,y][:3],q[x,y])
    return a
def desenho(L,C,sombra=1):
    a=Image.new('RGBA',(16,16)); oy=(16-len(L))//2; ox=(16-max(map(len,L)))//2
    P={(x+ox,y+oy):hx(C[c]) for y,l in enumerate(L) for x,c in enumerate(l) if c in C}
    for (x,y) in P:
        for d in((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1)):
            q=(x+d[0],y+d[1])
            if q not in P and 0<=q[0]<16 and 0<=q[1]<16: a.putpixel(q,E)
    for q,c in P.items(): a.putpixel(q,c)
    return a
def ps(L,cor):
    a=tile(5,1,{}) if 0 else tile(12,0,{}) ; q=a.load() # bolinha clara vazia
    b=Image.new('RGBA',(16,16))
    for y in range(16):
        for x in range(16):
            p=q[x,y]
            if p[3]: b.putpixel((x,y),E if p[:3]==E[:3] else hx('#2b2440') if y<11 else hx('#3f3660'))
    for y,l in enumerate(L):
        for x,c in enumerate(l):
            if c=='#': b.putpixel((x+4,y+4),hx(cor))
    return b
N={ 'anda':tile(15,12,osso),'mao':tile(0,17,{(255,255,255):'#fffaf0',(220,225,231):'#e8c89a'}),
 'L2':tile(17,18,osso),'R2':tile(18,18,osso),'L1':tile(19,18,osso),'R1':tile(20,18,osso),
 'pX':ps(['#.....#','.#...#.','..#.#..','...#...','..#.#..','.#...#.','#.....#'],'#7fb0ff'),
 'pO':ps(['..###..','.#...#.','#.....#','#.....#','#.....#','.#...#.','..###..'],'#ff6a6a'),
 'pQ':ps(['#######','#.....#','#.....#','#.....#','#.....#','#.....#','#######'],'#ff8ad0'),
 'pT':ps(['...#...','..#.#..','..#.#..','.#...#.','.#...#.','#.....#','#######'],'#58e0a8'),
 'g_rola':tile(27,19,{}),'g_troca':desenho(['...a......','..aa......','.aaaaaaaa.','..aa......','...a......','......b...','......bb..','.bbbbbbbb.','......bb..','......b...'],{'a':'#ffd45e','b':'#86eed2'}),
 'g_guarda':desenho(['aaaaabbbbb','aaaaabbbbb','aayaabbbbb','aayaabbbbb','ayyyybbbbb','aayaabbbbb','aayaabbbbb','.aaaabbbb.','..aaabbb..','...aabb...','....ab....'],{'a':'#8fbcf0','b':'#4a78c0','y':'#ffd45e'}),
 'g_pesado':desenho(['.wwww.....','wwwwww....','wwwwwwh...','.wwwwshh..','..wwss.hh.','...ss...hh','.......... ','y..y..y..y','.y.y..y.y.','..........','yyyyyyyyyy'],{'w':'#dfe8ee','s':'#8a9ab8','h':'#a8683a','y':'#ff9474'}),
 'g_mapa':desenho(['a..aaaa..a','aaaaaaaaaa','abbaacbbba','abbbacbbba','ababacbrba','abbbacrrra','abybacbrba','abybacbbba','aabbacbbaa','aaaaaaaaaa','a..aaaa..a'],{'a':'#f4e6c8','b':'#dcc08a','c':'#b8925c','r':'#e0584a','y':'#2a9a8c'}),
 'g_pausa':desenho(['aaa..aaa']*9,{'a':'#f4e6c8'}),'g_mais':desenho(['...aaa...','...aaa...','...aaa...','aaaaaaaaa','aaaaaaaaa','aaaaaaaaa','...aaa...','...aaa...','...aaa...'],{'a':'#f4e6c8'}),'g_menos':desenho(['aaaaaaaaa']*3,{'a':'#f4e6c8'}),'g_pula':desenho(['a...a...aa','aa..aa..aa','aaa.aaa.aa','aaaaaaaaaa','aaa.aaa.aa','aa..aa..aa','a...a...aa'],{'a':'#f4e6c8'}) }
o=Image.new('RGBA',((ANT+len(N))*16,16)); o.paste(base,(0,0))
for i,k in enumerate(N): o.paste(N[k],((ANT+i)*16,0))
b=io.BytesIO(); o.save(b,'PNG',optimize=True); n2=nomes+list(N)
t=t.replace(tk,base64.b64encode(b.getvalue()).decode()); t=re.sub(r'tkN: \[[^\]]*\]',lambda m:'tkN: '+json.dumps(n2),t); open(F,'w').write(t)
v=Image.new('RGBA',(len(N)*8*8+20,16*8*2+20),'#33265e')
for i,k in enumerate(N): h=(len(N)+1)//2; v.alpha_composite(N[k].resize((112,112),0),(5+i%h*122,5+i//h*128))
v.convert('RGB').save('/tmp/tk2.png'); print(n2)
