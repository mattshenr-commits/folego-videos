"""Render final por cena. Uso: python3 render.py <anim.html> <pasta_cenas>  (rode em segundo plano com nohup)"""
import base64,subprocess,os,sys
from playwright.sync_api import sync_playwright
html,sc=sys.argv[1],sys.argv[2];FPS=30;os.makedirs(sc,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+os.path.abspath(html));pg.wait_for_function('window.READY===true')
    for i,(a,e) in enumerate(pg.evaluate('window.SCENES')):
        out=f'{sc}/s{i:02d}.mp4'
        if os.path.exists(out): continue
        f0,f1=round(a*FPS),round(e*FPS);tmp=f'{sc}/s{i:02d}.tmp.mp4'
        ff=subprocess.Popen(['ffmpeg','-nostdin','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r',str(FPS),tmp],stdin=subprocess.PIPE)
        for f in range(f0,f1):
            d=pg.evaluate(f'(()=>{{render({f/FPS});return document.getElementById("c").toDataURL("image/jpeg",0.92)}})()')
            ff.stdin.write(base64.b64decode(d.split(',')[1]))
        ff.stdin.close()
        if ff.wait()==0: os.rename(tmp,out)
        print(i,f1-f0,flush=True)
    b.close()
print('RENDER_OK')
