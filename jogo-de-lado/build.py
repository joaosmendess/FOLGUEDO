import glob, os
D = os.path.dirname(os.path.abspath(__file__)); le = lambda f: open(os.path.join(D, f), encoding='utf-8').read()
js = '\n'.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(D, 'src', '*.js')), key=os.path.basename))
t = le('template.html').replace('/*CSS*/', le('style.css')).replace('<!--EDITOR-->', le('editor.html')).replace('/*JS*/', js)
open(os.path.join(D, 'folguedo.html'), 'w', encoding='utf-8', newline='\n').write(t); print('folguedo.html', len(t) // 1024, 'KB')
