import os
d=os.path.dirname(os.path.abspath(__file__))
r=lambda f:open(os.path.join(d,'src',f),encoding='utf8').read()
js='\n'.join(r(f+'.js') for f in ['core','extra','quant1','quant2','cr2','cr','rc2','rc','di','di2','lessons','lessons2','app'])
assert '</script' not in js
h=r('index.tpl.html').replace('/*CSS*/',r('style.css')).replace('/*JS*/',js)

open(os.path.join(d,'index.html'),'w',encoding='utf8').write(h)
print(len(h))
