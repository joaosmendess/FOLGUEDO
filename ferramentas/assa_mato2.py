# Troncos, pedras e volumes de copa do KayKit Forest Nature Pack (Kay Lousberg, CC0)
exec(open('/home/claude/praca/assa_mato.py').read().split("if __name__")[0]); import numpy as np, base64
def copa(n,mat=('folha','madeira','pedra','grama','gramaE','couro')):
    q=A.peca(n,mat); P=np.frombuffer(base64.b64decode(q['p']),'<i2').reshape(-1,3,3)/4000; m=np.frombuffer(base64.b64decode(q['m']),'u1'); folha=np.isin(m,[mat.index(x) for x in('folha','grama','gramaE')]); F=P[folha]
    par=list(range(len(F))); 
    def f(i):
        while par[i]!=i: par[i]=par[par[i]]; i=par[i]
        return i
    V={}
    for i,t in enumerate(F):
        for v in t:
            k=tuple(np.round(v,2)); 
            if k in V: par[f(i)]=f(V[k])
            else: V[k]=i
    G={}
    for i in range(len(F)): G.setdefault(f(i),[]).append(i)
    E=[]
    for g in G.values():
        v=F[g].reshape(-1,3); a,b=v.min(0),v.max(0); r=(b-a)/2
        if min(r)>.12: E.append([round(float(x),2) for x in [*((a+b)/2),*r]])
    T=P[~folha]; b=np.round(T.reshape(-1,9)*4000).astype('<i2').tobytes(); print(n,'tronco',len(T),'copas',len(E),E[:3]); return dict(n=len(T),t=['madeira'],m=base64.b64encode(bytes(len(T))).decode(),p=base64.b64encode(b).decode(),c=E)
O={}
for n in ('Tree_3_A','Tree_3_B','Tree_3_C','Tree_1_B','Tree_2_C'): O[n]=copa(n)
for n in ('Tree_Bare_1_A','Tree_Bare_2_A','Tree_Bare_2_C'): O[n]=A.peca(n,('madeira','couro'))
for n in ('Rock_1_A','Rock_1_F','Rock_1_K','Rock_1_P','Rock_2_E','Rock_3_A','Rock_3_F','Rock_3_K','Rock_3_P'): O[n]=A.peca(n,('pedra','grama'))
open('/home/claude/praca/src/18_mato.js','w').write("/* Troncos, galhos e pedras: KayKit Forest Nature Pack, de Kay Lousberg (kaylousberg.com), CC0 1.0 */\nconst MATO = "+json.dumps(O,separators=(',',':'))+";\n")
