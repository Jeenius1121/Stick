import glob
js='\n'.join(open(f).read() for f in sorted(glob.glob('src/*.js')))
html=open('shell.html').read().replace('/*JS*/',js)
open('index.html','w').write(html)
print(len(html.splitlines()),'lines',len(html),'bytes')
