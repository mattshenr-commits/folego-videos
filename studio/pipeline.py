#!/usr/bin/env python3
"""Fôlego · pipeline completo: narração -> render -> efeitos -> mix.
uso: python3 pipeline.py <slug> <template.html> <lines.json> [saida.mp4]
Roda dentro da pasta studio/. Voz padrão: pt-BR-AntonioNeural a +10%."""
import sys,os,json,subprocess
slug,tpl,lines=sys.argv[1:4]; out=sys.argv[4] if len(sys.argv)>4 else f'entrega/folego_{slug}.mp4'
os.makedirs('entrega',exist_ok=True); os.makedirs('parts',exist_ok=True)
tts=f'tts_{slug}'; os.makedirs(tts,exist_ok=True)
env=dict(os.environ,VOICE=os.environ.get('VOICE','pt-BR-AntonioNeural'))
subprocess.run(['python3','gen_tts.py',lines,tts,os.environ.get('RATE','+10%')],check=True,env=env)
for f in os.listdir('parts'): os.remove(os.path.join('parts',f))
env.update(TPL=tpl,LENS=f'{tts}/lens.json',WORDS=f'{tts}/words.json',LEAD='.3',TAIL='.8',LASTTAIL='1.6')
subprocess.run(['python3','render.py','scenes'],check=True,env=env)
tm=json.load(open('timing.json'))
from playwright.sync_api import sync_playwright
W=json.load(open(f'{tts}/words.json'))
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.goto('file://'+os.path.abspath(tpl)); pg.wait_for_timeout(300)
    pg.evaluate('w=>{window.WORDS=w}',W); pg.evaluate('window.LEAD=.3'); pg.evaluate(f"window.DURS={json.dumps(tm['durs'])}")
    ev=[[k,i,round(max(t,.02),3)] for i in range(len(tm['durs'])) for k,t in pg.evaluate(f'events({i})')]
    b.close()
ev.append(['thud',0,0.02])
n=len(tm['durs'])
open('list.txt','w').write(''.join(f"file 'parts/s{i:02d}.mp4'\n" for i in range(n)))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-i','list.txt','-c','copy','video_only.mp4'],check=True)
subprocess.run(['python3','build_audio.py',tts,'narr.wav','fx.wav',json.dumps(ev)],check=True,env=dict(os.environ,LEAD='.3'))
if not os.path.exists('music.wav'): subprocess.run(['ffmpeg','-v','error','-y','-i','music.m4a','music.wav'],check=True)
D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','video_only.mp4'],capture_output=True,text=True).stdout); F=round(D-1.1,2)
fc=(f"[0:v]fade=t=out:st={F}:d=1.0[vv];[1:a]aresample=48000,highpass=f=70,acompressor=threshold=-18dB:ratio=2:attack=10:release=150,loudnorm=I=-14:TP=-1.5:LRA=9,aformat=channel_layouts=stereo,apad,asplit=2[v][sc];"
    f"[2:a]volume=0.3,lowpass=f=6000[m];[m][sc]sidechaincompress=threshold=0.03:ratio=5:attack=40:release=300[md];[3:a]aformat=channel_layouts=stereo,apad[f];"
    f"[v][md][f]amix=inputs=3:duration=shortest:normalize=0,afade=t=out:st={F}:d=1.0,alimiter=limit=0.89[a]")
subprocess.run(['ffmpeg','-v','error','-y','-i','video_only.mp4','-i','narr.wav','-stream_loop','-1','-i','music.wav','-i','fx.wav','-filter_complex',fc,
  '-map','[vv]','-map','[a]','-t',str(D),'-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',out],check=True)
lens=json.load(open(f'{tts}/lens.json')); end=sum(tm['durs'][:-1])+.3+lens[-1]
print(json.dumps({'out':out,'dur':round(D,2),'narr_end':round(end,2),'fade':F,'ok_end':end<F}))
