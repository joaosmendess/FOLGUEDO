from run import *
from z2 import B
from PIL import Image
import sys
def f(pg):
    J=pg.evaluate; J(B)
    J("Praca.teste=1;Praca.nova({...novoSave(),lic:Object.fromEntries(LICOES.map(q=>[q.id,1])),flags:['marlene'],vistos:['praca']});for(let i=0;i<60;i++)passo({},{});0")
    print(J("""(()=>{window.assa=(X0,Z0,X1,Z1,PX,ang,b)=>{const C=Cena3,g=C.g,ant={zoom:C.zoom,cam:C.cam,cs:C.cs,ca:C.ca,amb:C.amb,noite:C.noite,br:C.bruma,nu:C.nuvem,vin:C.vin,ra:C.raio,lu:C.luzes,pe:C.pe,ir:C.ir,ci:C.cinza,gc:C.gc,gs:C.gs,f:C.fundo,fl:C.flash};C.angulo(ang,0);const s=Math.sin(ang*Math.PI/180);C.zoom=PX/PXU;C.cs=[1.1,1.02,.92];C.ca=[.8,.84,1];C.amb=.5;C.noite=0;C.bruma=[0,0,0,0];C.nuvem=0;C.vin=0;C.raio=0;C.luzes=[];C.pe=[];C.ir=2;C.cinza=0;C.flash=0;if(b)C.fundo=[.03,.02,.06];
      const lw=Math.round((X1-X0)*PX),lh=Math.round((Z1-Z0)*PX*s),o=document.createElement('canvas');o.width=lw;o.height=lh;const c=o.getContext('2d'),tw=Math.min(24*PX,480),th=Math.min(18*PX*s,270)|0,W=C.W,H=C.H,buf=new Uint8Array(W*H*4);let n=0,t0=performance.now();
      for(let y=0;y<lh;y+=th)for(let x=0;x<lw;x+=tw){const cx=X0+(x+tw/2)/PX,cz=Z0+(y+th/2)/PX/s;C.cam={x:cx,y:0,z:cz};const I=Lugar.itens.filter(i=>{const l=i.lim;return !l||(l[0]<cx+20&&l[2]>cx-20&&l[1]<cz+20&&l[3]>cz-16)});C.pinta(I,new Molde(),0,null,new Molde());g.bindFramebuffer(g.FRAMEBUFFER,C.fF);g.readPixels(0,0,W,H,g.RGBA,g.UNSIGNED_BYTE,buf);const m=c.createImageData(tw,th),ox=(W-tw)>>1,oy=(H-th)>>1;for(let j=0;j<th;j++){const q=(H-1-oy-j)*W+ox;m.data.set(buf.subarray(q*4,(q+tw)*4),j*tw*4)}for(let i=3;i<m.data.length;i+=4)m.data[i]=255;c.putImageData(m,x,y);n++}
      Object.assign(C,{zoom:ant.zoom,cam:ant.cam,cs:ant.cs,ca:ant.ca,amb:ant.amb,noite:ant.noite,bruma:ant.br,nuvem:ant.nu,vin:ant.vin,raio:ant.ra,luzes:ant.lu,pe:ant.pe,ir:ant.ir,cinza:ant.ci,fundo:ant.f,flash:ant.fl});C.angulo();return [o,n,performance.now()-t0]};0})()"""))
    for nm,a in (('cima','-100,-21,46,24,16,62,0'),('baixo','DX-4,-34,DX+67,34,16,62,1')):
        r=J(f"(()=>{{const r=assa({a});return [r[0].toDataURL(),r[1],r[2]]}})()"); print(nm,r[1],round(r[2])); salva(r[0],f'/tmp/as_{nm}.png')
session(f)
