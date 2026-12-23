from run import *
from z2 import B
def f(pg):
    J=pg.evaluate; J(B)
    J("""window.bad=o=>{const r=[];for(const k in o){const v=o[k];if(typeof v==='number'&&v!==v)r.push(k);else if(v&&v.length!==undefined&&typeof v!=='string'&&Array.prototype.some.call(v,x=>typeof x==='number'&&x!==x))r.push(k+'[]');else if(v&&v.constructor&&v.constructor.name==='Mola'&&(v.x!==v.x||v.v!==v.v))r.push('mola '+k)}return r};
    window.cena=(k,modo,acao,n=400)=>{const W=Praca;W.nova({...novoSave(),flags:['marlene']});W.teste=1;Lugar.poe(W.p,-2,3);W.p.inv=1e9;const e=new Oco3(k,1,3,[k,1,3,0,modo]);W.ocos=[e];for(let i=0;i<5;i++)passo({},{});acao(e,W);for(let i=0;i<n;i++){W.p.inv=9;W.p.hp=6;passo({},{});const b=bad(e.b).concat(bad(e));if(b.length)return [i,e.st,e.b.nome,b.join(),'antes '+window.ant];window.ant=JSON.stringify([e.st,e.b.nome,e.b.t.toFixed(2),e.b.troca,e.b.ate,e.some.toFixed(2)])}return ['sem NaN',e.st,'some '+e.some.toFixed(2),'vivo '+!e.morto]};0""")
    for k in ('papangu','brincante','guarda','lanceiro','fiscal','carregador','porteiro'):
        for modo in ('tocaia','parado'):
            for nome,ac in (('tomaPo',"e.tomaPo(60)"),('boi',"{e.leva({quebra:60,forte:1,fatal:1,el:'boi'},{x:0,z:3,g:1.5,vx:0,vz:0},5);if(!e.morto)e.tomaPo(60)}"),('golpe',"e.leva({quebra:9},{x:0,z:3,g:1.5,vx:0,vz:0},5)")):
                r=J(f"cena('{k}','{modo}',(e,W)=>{{{ac}}})"); 
                if r[0]!='sem NaN' or 'some 0.00' not in r[2]: print(k,modo,nome,r)
session(f)
