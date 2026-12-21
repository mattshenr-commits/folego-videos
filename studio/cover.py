#!/usr/bin/env python3
"""Capa do Fôlego (1080x1920 JPEG). Todo o conteúdo fica na faixa central 3:4 (y 240-1680),
que é o recorte do grid do Instagram e do TikTok; o resto é só fundo (Reels/Shorts em tela cheia).
uso: python3 cover.py video.mp4 t_seg "LINHA 1|LINHA 2|*DESTAQUE*" "SÉRIE" saida.jpg
*palavra* = linha com caixa coral."""
import sys,subprocess,os,base64
from playwright.sync_api import sync_playwright
vid,t,title,serie,out=sys.argv[1:6]
tmp=out+'.frame.png'
subprocess.run(['ffmpeg','-v','error','-y','-ss',t,'-i',vid,'-frames:v','1','-vf','scale=1080:1920',tmp],check=True)
from PIL import Image
im=Image.open(tmp).convert('RGB'); r,g,b=im.getpixel((30,1000)); dark=(.299*r+.587*g+.114*b)<140
bg='#%02x%02x%02x'%(r,g,b)
art=im.crop((0,370,1080,1236)); art.save(tmp); b64=base64.b64encode(open(tmp,'rb').read()).decode()
fg='#FBF6EE' if dark else '#2B2118'
parts=title.split('|'); ml=max(len(x.strip('*')) for x in parts); fs=min(96,int(940/(ml*0.70))); hs=min(92,int(860/(ml*0.72)))
lines=''
for l in title.split('|'):
    if l.startswith('*'): lines+=f'<div class="hl">{l.strip("*")}</div>'
    else: lines+=f'<div class="ln">{l}</div>'
fd=os.path.abspath('fonts/fraunces-latin-wght-normal.woff2')
html=f"""<html><head><meta charset="utf-8"><style>@font-face{{font-family:F;src:url('file://{fd}')}}
body{{margin:0;width:1080px;height:1920px;background:{bg};overflow:hidden;font-family:'DM Sans',sans-serif}}
#top{{position:absolute;top:278px;left:0;right:0;display:flex;justify-content:center;gap:16px;align-items:center}}
.lg{{font-family:F;font-weight:800;font-size:44px;color:{fg}}}
.bd{{background:{'#E0A93B' if dark else '#2B2118'};color:{'#2B2118' if dark else '#FBF6EE'};font-weight:800;font-size:28px;padding:10px 24px;border-radius:999px;letter-spacing:1px}}
#t{{position:absolute;top:370px;left:60px;right:60px;text-align:center}}
.ln{{font-family:F;font-weight:800;font-size:{fs}px;line-height:1.02;white-space:nowrap;color:{fg};letter-spacing:-1px}}
.hl{{display:inline-block;margin-top:18px;background:#C8553D;color:#FBF6EE;font-family:F;font-weight:800;font-size:{hs}px;line-height:1.05;white-space:nowrap;padding:6px 40px 14px;border-radius:30px;box-shadow:0 10px 0 #2B211833;transform:rotate(-2deg)}}
#art{{position:absolute;left:0;top:830px;width:1080px}}
#fade{{position:absolute;left:0;right:0;top:830px;height:120px;background:linear-gradient({bg},{bg}00)}}
</style></head><body><img id="art" src="data:image/png;base64,{b64}"><div id="fade"></div>
<div id="top"><div class="lg">fôlego</div><div class="bd">{serie}</div></div><div id="t">{lines}</div></body></html>"""
open(out+'.html','w').write(html)
with sync_playwright() as p:
    br=p.chromium.launch(); pg=br.new_page(viewport={'width':1080,'height':1920}); pg.goto('file://'+os.path.abspath(out+'.html')); pg.wait_for_timeout(400)
    pg.screenshot(path=out,type='jpeg',quality=90); br.close()
os.remove(tmp); os.remove(out+'.html'); print(out)
