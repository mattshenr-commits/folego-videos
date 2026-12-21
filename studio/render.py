import sys, subprocess, os, json
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__))
FPS=30
def browser(p):
    try: return p.chromium.launch()
    except Exception: return p.chromium.launch(executable_path='/usr/bin/google-chrome')
def page_(b):
    pg=b.new_page(viewport={'width':1080,'height':1920}, device_scale_factor=1)
    pg.goto('file://'+HERE+'/'+os.environ.get('TPL','template.html')); pg.wait_for_timeout(500)
    return pg
mode=sys.argv[1]
with sync_playwright() as p:
    b=browser(p); pg=page_(b)
    durs=pg.evaluate('window.SCENES')
    LENS=os.environ.get('LENS','tts/lens.json')
    if os.path.exists(LENS):
        lens=json.load(open(LENS)); LEAD=float(os.environ.get('LEAD',0.3)); TAIL=float(os.environ.get('TAIL',0.6)); LT=float(os.environ.get('LASTTAIL',TAIL)); ks=[]; nd=[]
        for i,a in enumerate(lens):
            d=round(LEAD+a+(LT if i==len(lens)-1 else TAIL),2); le=pg.evaluate(f'lastEnd({i})')
            k=min(1.0,(d-0.4)/le) if le>0 else 1.0
            nd.append(d); ks.append(round(k,3))
        durs=nd; pg.evaluate(f'window.DURS={json.dumps(durs)}'); pg.evaluate(f'window.KS={json.dumps(ks)}'); pg.evaluate(f'window.LEAD={LEAD}')
        if os.environ.get('WORDS'): pg.evaluate('w=>{window.WORDS=w}', json.load(open(os.environ['WORDS'])))
        json.dump({'durs':durs,'ks':ks},open('timing.json','w'))
    if mode=='stills':
        # args: scene:time pairs
        for spec in sys.argv[2:]:
            i,t=spec.split(':'); pg.evaluate(f'seek({i},{t})')
            pg.screenshot(path=f'still_{i}_{t}.png')
    elif mode=='scenes':
        idx=[int(x) for x in sys.argv[2:]] or range(len(durs))
        os.makedirs('parts',exist_ok=True)
        for i in idx:
            n=round(durs[i]*FPS); tmp=f'parts/s{i:02d}.tmp.mp4'
            ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-',
              '-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-r',str(FPS),tmp],stdin=subprocess.PIPE)
            for f in range(n):
                pg.evaluate(f'seek({i},{f/FPS})')
                ff.stdin.write(pg.screenshot(type='jpeg',quality=92))
            ff.stdin.close(); rc=ff.wait()
            if rc==0: os.replace(tmp,f'parts/s{i:02d}.mp4')
            print('scene',i,'rc',rc,flush=True)
    print(json.dumps(durs))
    b.close()
