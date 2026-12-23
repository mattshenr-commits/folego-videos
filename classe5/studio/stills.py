"""Quadros de conferência. Uso: python3 stills.py <anim.html> <saida_prefixo> t1 t2 ...  (gera também <prefixo>_grade.png)"""
import sys,base64
from playwright.sync_api import sync_playwright
from PIL import Image
html,pref=sys.argv[1],sys.argv[2];ts=[float(a) for a in sys.argv[3:]]
fs=[]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    import os;pg.goto('file://'+os.path.abspath(html));pg.wait_for_function('window.READY===true')
    for t in ts:
        d=pg.evaluate(f'(()=>{{render({t});return document.getElementById("c").toDataURL("image/png")}})()')
        f=f'{pref}_{t}.png';open(f,'wb').write(base64.b64decode(d.split(',')[1]));fs.append(f)
    b.close()
cols=5;rows=(len(fs)+cols-1)//cols;im=Image.new('RGB',(cols*432,rows*768))
for i,f in enumerate(fs): im.paste(Image.open(f).resize((432,768)),((i%cols)*432,(i//cols)*768))
im.save(f'{pref}_grade.png');print(f'{pref}_grade.png')
