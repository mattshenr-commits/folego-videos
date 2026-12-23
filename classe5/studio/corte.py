"""Corte curto (Reel de ~45-58 s) a partir de um episódio do Classe 5.

Uso: python3 corte.py <repo>/classe5/cortes/epNN.json <saida.mp4> [--max 55]

Corta o episódio no limite de uma cena (nunca no meio de uma fala), o mais perto possível de --max
segundos, e acrescenta um cartão final de 3,5 s: "CONTINUA NO EPISÓDIO COMPLETO".
Precisa de playwright (chromium) e ffmpeg. As fontes vêm do npm (@fontsource/space-grotesk e jetbrains-mono)
na pasta de trabalho atual (rode `npm i @fontsource/space-grotesk @fontsource/jetbrains-mono` antes).
"""
import json, os, subprocess, sys, base64
from playwright.sync_api import sync_playwright

cfg = sys.argv[1]; out = sys.argv[2]
MAX = float(sys.argv[sys.argv.index('--max') + 1]) if '--max' in sys.argv else 55.0
j = json.load(open(cfg)); repo = os.path.dirname(os.path.dirname(os.path.abspath(cfg)))
video = os.path.join(repo, j['video']); ep = j['ep']
acc = 0; T = 0; n = 0
for d in j['cenas']:
    if acc + d > MAX: break
    acc += d; T = acc; n += 1
if n < 4: sys.exit('cenas iniciais longas demais para um corte')
T = T - 0.05
fonts = os.path.abspath('node_modules/@fontsource')
html = f"""<!doctype html><html><head><meta charset=utf-8><style>
@font-face{{font-family:SG;font-weight:700;src:url(file://{fonts}/space-grotesk/files/space-grotesk-latin-700-normal.woff2)}}
@font-face{{font-family:JB;font-weight:700;src:url(file://{fonts}/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2)}}
html,body{{margin:0}}#c{{width:1080px;height:1920px;background:#0B2530;position:relative;overflow:hidden;
background-image:linear-gradient(rgba(79,138,155,.13) 1px,transparent 1px),linear-gradient(90deg,rgba(79,138,155,.13) 1px,transparent 1px),linear-gradient(rgba(79,138,155,.26) 1px,transparent 1px),linear-gradient(90deg,rgba(79,138,155,.26) 1px,transparent 1px);
background-size:40px 40px,40px 40px,200px 200px,200px 200px;font-family:SG;color:#EEF2EF}}
.t{{position:absolute;left:90px;top:560px;background:#FF6A13;color:#0B2530;font:700 38px JB;padding:14px 26px;letter-spacing:2px}}
.h{{position:absolute;left:90px;right:90px;top:680px;font:700 104px/1.05 SG}}.h em{{font-style:normal;color:#FF6A13}}
.s{{position:absolute;left:90px;top:1060px;font:700 40px JB;color:#9DB7BF;letter-spacing:2px}}
.b{{position:absolute;left:90px;right:90px;top:1290px;height:130px;border:3px solid #EEF2EF;display:flex;align-items:center;gap:24px;padding:0 26px}}
.l{{width:76px;height:76px;border:5px solid #FF6A13;color:#FF6A13;font:700 60px/1 SG;display:flex;align-items:center;justify-content:center}}
</style></head><body><div id=c><div class=t>CONTINUA</div><div class=h>Episódio completo<br><em>no perfil.</em></div>
<div class=s>EP. {ep:02d} · @CLASSE5.ENG</div><div class=b><div class=l>5</div><div style="font:700 54px SG">CLASSE</div>
<div style="margin-left:auto;font:700 28px JB;color:#9DB7BF">ENGENHARIA DE PROJETOS</div></div></div></body></html>"""
open('_endcard.html', 'w').write(html)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto('file://' + os.path.abspath('_endcard.html')); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(400)
    pg.locator('#c').screenshot(path='_endcard.png'); b.close()
tmp = out + '.tmp.mp4'
fc = (f"[0:v]trim=0:{T:.3f},setpts=PTS-STARTPTS,fps=30,format=yuv420p[v0];"
      f"[0:a]atrim=0:{T:.3f},asetpts=PTS-STARTPTS,afade=t=out:st={T-0.4:.3f}:d=0.4[a0];"
      "[1:v]fps=30,format=yuv420p,trim=0:3.5,setpts=PTS-STARTPTS[v1];"
      "anullsrc=r=48000:cl=stereo,atrim=0:3.5[a1];"
      "[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]")
r = subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', video, '-loop', '1', '-framerate', '30', '-t', '3.5', '-i', '_endcard.png',
                    '-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20',
                    '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', tmp])
if r.returncode == 0:
    os.replace(tmp, out)
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]))
    print(json.dumps({'ok': True, 'cenas_usadas': n, 'corte_s': round(T, 1), 'duracao_total': round(d, 1),
                      'ultima_fala': j['falas'][n - 1]}, ensure_ascii=False))
else:
    sys.exit('ffmpeg falhou')
