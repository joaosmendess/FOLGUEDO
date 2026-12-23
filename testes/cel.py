# celular: toques reais (CDP) em tamanhos de tela. cel.py L A [dpr]
import sys,subprocess,time
from playwright.sync_api import sync_playwright
from run import salva,JOGO
def cel(fn,w,h,dpr=2,url=JOGO):
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=dpr,has_touch=True,is_mobile=True); pg=c.new_page(); E=[]
        pg.on('pageerror',lambda e:E.append((e.message+' '+str(e.stack))[:700])); pg.on('console',lambda m:None if 'GL Driver' in m.text or 'GPU stall' in m.text or 'vibrate' in m.text else print('LOG',m.text[:500])); pg.goto(url); pg.wait_for_function('window.ok',timeout=90000); cd=c.new_cdp_session(pg)
        class M:
            J=staticmethod(pg.evaluate); P={}
            def manda(s,t): cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':v[0],'y':v[1],'id':k} for k,v in s.P.items()]})
            def desce(s,k,x,y): s.P[k]=(x,y); s.manda('touchStart')
            def anda(s,k,x,y): s.P[k]=(x,y); s.manda('touchMove')
            def sobe(s,k): s.P.pop(k,None); s.manda('touchEnd')
            def toca(s,x,y,t=60): s.desce(9,x,y); pg.wait_for_timeout(t); s.sobe(9); pg.wait_for_timeout(120)
            def bt(s,k,t=60): x,y=pg.evaluate(f"(()=>{{const b=Toque.bts.find(b=>b.k==='{k}');return [b.x,b.y]}})()"); s.toca(x,y,t)
            def pos(s,k): return pg.evaluate(f"(()=>{{const b=Toque.bts.find(b=>b.k==='{k}');return [b.x,b.y]}})()")
            def ui(s,x,y): r=pg.evaluate("Toque.R"); s.toca(r['x']+x/384*r['w'],r['y']+y/216*r['h'])
            def hit(s,cond): 
                q=pg.evaluate(f"(()=>{{const h=Game.hits.find(h=>{cond});return h?[h.x+h.w/2,h.y+h.h/2]:0}})()")
                if not q: print('SEM HIT',cond); return
                s.ui(*q)
            def foto(s,n): pg.screenshot(path=f'/tmp/q/{n}.png')
            def w(s,t): pg.wait_for_timeout(t)
        try: fn(M(),pg)
        finally: print('ERROS',E[:3]); b.close()
