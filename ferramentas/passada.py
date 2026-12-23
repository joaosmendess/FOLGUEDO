from run import *
def f(pg):
    print(pg.evaluate(r"""(()=>{const b=new Boneco(Figura.get('caio')),o=[];for(const n of ['anda','corre','dispara','zumbi','re','ladoE','ladoD']){const m=Mov.get(n),N=60,A=[];for(let i=0;i<=N;i++){b.amostra(n,i/N*m.d*.9999,b.q,b.pel);b.resolve();A.push([PEL_,PER_,DEL,DER].map(j=>[...b.M[j]]))}
     let r=[];const eixo=/lado/.test(n)?0:2;for(let s=0;s<2;s++){const T=A.map(a=>a[2+s][1]),mn=Math.min(...T);const H=A.map(a=>a[s][1]),mh=Math.min(...H);for(let i=0;i<N;i++){const baixo=Math.min(T[i]-mn,H[i]-mh);if(T[i]-mn<.018){const v=(A[i+1][2+s][eixo]-A[i][2+s][eixo])*N;r.push(v)}}}
     r.sort((x,y)=>x-y);const md=r[r.length>>1];let mt=[...A.map(a=>Math.min(a[0][1],a[1][1]))];o.push(n+' d='+m.d.toFixed(2)+' hoje='+PASSADA[n]+' medido='+Math.abs(md).toFixed(2)+' (de '+Math.abs(r[r.length*.2|0]).toFixed(2)+' a '+Math.abs(r[r.length*.8|0]).toFixed(2)+') apoio '+(r.length/2/N*100|0)+'% tornozelo min '+Math.min(...mt).toFixed(3))}return o.join('\n')})()"""))
session(f)
