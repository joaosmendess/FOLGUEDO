# Junta src/*.js com template.html e gera folguedo-praca.html (só precisa de Python 3)
import glob, os
D = os.path.dirname(os.path.abspath(__file__))
le = lambda *p: open(os.path.join(D, *p), encoding='utf-8').read()
js = '\n'.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(D, 'src', '*.js')), key=os.path.basename))
assert '</script' not in js
o = le('template.html').replace('/*JS*/', js)
open(os.path.join(D, 'folguedo-praca.html'), 'w', encoding='utf-8', newline='\n').write(o); print('folguedo-praca.html', len(o) // 1024, 'KB')
