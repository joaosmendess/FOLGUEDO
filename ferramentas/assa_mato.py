import sys; sys.argv=['x']; sys.path.insert(0,'/home/claude/praca')
import assa_armas as A, json, os
A.R='/home/claude/pac/nat/'
A.acha=lambda n:[p for p in A.glob.glob(A.R+'**/'+n+'_Color1.gltf',recursive=True)][0]
def assa(L,out,esc=1):
    O={}
    for n in L: O[n]=A.peca(n,('folha','madeira','pedra','grama','gramaE','couro'))
    return O
if __name__=='__main__':
    L=['Tree_1_A','Tree_1_B','Tree_1_C','Tree_2_A','Tree_2_B','Tree_2_C','Tree_2_D','Tree_2_E','Tree_3_A','Tree_3_B','Tree_3_C','Tree_4_A','Tree_4_B','Tree_4_C','Tree_Bare_1_A','Tree_Bare_2_A','Tree_Bare_2_C','Bush_1_A','Bush_1_D','Bush_1_G','Bush_2_A','Bush_2_D','Bush_3_A','Bush_3_C','Bush_4_A','Bush_4_D','Rock_1_A','Rock_1_F','Rock_1_K','Rock_1_P','Rock_2_A','Rock_2_E','Rock_3_A','Rock_3_F','Rock_3_K','Rock_3_P','Grass_1_A','Grass_1_C','Grass_2_A','Grass_2_C']
    O=assa(L,None); open('/tmp/mato.js','w').write('const MATO='+json.dumps(O,separators=(',',':'))+';')
