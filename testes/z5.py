from run import *
from z2 import B
import sys
def f(pg):
    J=pg.evaluate; J(B)
    print('caminho',J("()=>{const R={};for(const q of ACHADOS.filter(q=>q.k==='arma')){const W=Praca;for(const d of PORTAS)d.sol.off=true;for(const id in CHEFES)CHEFES[id].sol.off=true;const o=q.x>100?[202,2]:[0,3];Lugar.poe(W.p,...o);const r=rota(q.x,q.z,1.1);R[q.id]=Array.isArray(r)?r.length:r}return R}"))
    for ch,lv,ex in (('capitao',[1,1,1,0],[-71.4,.4]),('lampada',[3,2,3,1],[245.4,0])):
        for k in ('facao','espadas','boi','pandeiro','estandarte','mestre'):
            J("""([ch,lv,k])=>{const W=Praca;W.nova({...novoSave(),lv,caco:lv[0],cuia:2,arma:k,flags:['marlene','boi','mestre','a_espadas','a_pandeiro','a_estandarte','v_'+ch]});W.leva=(x,z,f)=>{Lugar.poe(W.p,x,z);f()};W.entraVeu(ch);W.p.brilho=0}""",[ch,lv,k])
            n=0
            r=J("(()=>{let n=0;const W=Praca;const m0=W.S.mort;while(W.chefe&&!W.chefe.fim&&n<9000&&W.p.act!=='morto'){bot(30,{sk:.8});n+=30}return [n/60|0,W.p.act==='morto'?'CAIU':'ok',W.p.hp+'/'+W.p.mx,W.p.caldo,W.chefe&&W.chefe.e.hp|0]})()"); print(ch,k,r,flush=True)
session(f)
