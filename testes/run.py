import base64,os,pathlib
os.makedirs('/tmp/q',exist_ok=True)
JOGO=(pathlib.Path(__file__).resolve().parent.parent/'folguedo-praca.html').as_uri()
from playwright.sync_api import sync_playwright
def session(fn,w=960,h=540,url=JOGO,esp="window.ok"):
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':w,'height':h}); E=[]
        pg.on('pageerror',lambda e:E.append((e.message+' '+str(e.stack))[:900])); pg.on('console',lambda m:None if 'GL Driver' in m.text or 'GPU stall' in m.text else print('LOG',m.text[:900]))
        pg.goto(url)
        try:
            pg.wait_for_function(esp,timeout=60000); fn(pg)
        finally: print('ERROS:',E[:3]); b.close()
def salva(u,n): open(n,'wb').write(base64.b64decode(u.split(',')[1]))
