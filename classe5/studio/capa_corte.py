"""Capa do corte (1080x1920, jpg) no padrão das capas do Classe 5.

Uso (de dentro de ~/c5, com as fontes do npm):
  python3 capa_corte.py <repo>/classe5/cortes/epNN.json capa_corte_epNN.jpg \
      --titulo "O sinal caiu|para zero.|*Vazio ou falha?" --rodape "INSTRUMENTAÇÃO · 4-20 mA" \
      [--t 1.0] [--crop 120,540,840,470]

- --titulo: linhas separadas por "|"; linha que começa com "*" sai em laranja. 2 a 3 linhas curtas.
- O desenho vem de um quadro do episódio (o gancho): --t segundos (padrão 1.0),
  --crop x,y,w,h em pixels do vídeo 1080x1920 (padrão 90,520,900,520: a área de desenho,
  sem o carimbo do topo e sem a legenda).
- Tag automática: "CORTE · EP. NN". Saída: jpg (e o png ao lado).
Olhe a imagem antes de mandar.
"""
import json, os, subprocess, sys, base64
from playwright.sync_api import sync_playwright

def arg(k, d=None):
    return sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d

cfg, out = sys.argv[1], sys.argv[2]
j = json.load(open(cfg)); repo = os.path.dirname(os.path.dirname(os.path.abspath(cfg)))
ep = j['ep']; video = os.path.join(repo, j['video'])
t = float(arg('--t', '1.0'))
cx, cy, cw, ch = [int(v) for v in arg('--crop', '90,520,900,520').split(',')]
linhas = arg('--titulo', 'Episódio|*completo').split('|')
rodape = arg('--rodape', '')

frame = os.path.abspath('_capa_frame.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', video, '-frames:v', '1',
                '-vf', f'crop={cw}:{ch}:{cx}:{cy}', frame], check=True)
img = base64.b64encode(open(frame, 'rb').read()).decode()
fonts = os.path.abspath('node_modules/@fontsource')
L = json.dumps([[l.lstrip('*'), l.startswith('*')] for l in linhas], ensure_ascii=False)
html = f"""<!doctype html><html><head><meta charset=utf-8><style>
@font-face{{font-family:SG;font-weight:700;src:url(file://{fonts}/space-grotesk/files/space-grotesk-latin-700-normal.woff2)}}
@font-face{{font-family:JB;font-weight:700;src:url(file://{fonts}/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2)}}
html,body{{margin:0}}</style></head><body><canvas id=c width=1080 height=1920></canvas><script>
const x=document.getElementById('c').getContext('2d');const BG='#0B2530',INK='#EEF2EF',COTA='#9DB7BF',OR='#FF6A13';
const L={L};const im=new Image();im.src='data:image/png;base64,{img}';
function draw(){{x.fillStyle=BG;x.fillRect(0,0,1080,1920);x.lineWidth=1;
 for(let i=0;i<=27;i++){{x.strokeStyle=i%5==0?'rgba(79,138,155,.26)':'rgba(79,138,155,.13)';x.beginPath();x.moveTo(i*40+.5,0);x.lineTo(i*40+.5,1920);x.stroke()}}
 for(let k=0;k<=48;k++){{x.strokeStyle=k%5==0?'rgba(79,138,155,.26)':'rgba(79,138,155,.13)';x.beginPath();x.moveTo(0,k*40+.5);x.lineTo(1080,k*40+.5);x.stroke()}}
 x.font='700 34px JB';const tag='CORTE · EP. {ep:02d}';const tw=x.measureText(tag).width+44;x.fillStyle=OR;x.fillRect(90,330,tw,62);x.fillStyle=BG;x.textAlign='left';x.fillText(tag,112,373);
 let fs=100;x.font='700 '+fs+'px SG';while(Math.max(...L.map(l=>x.measureText(l[0]).width))>900&&fs>60){{fs-=4;x.font='700 '+fs+'px SG'}}
 let y=520;L.forEach(l=>{{x.fillStyle=l[1]?OR:INK;x.fillText(l[0],90,y);y+=fs*1.12}});
 const top=Math.max(y-fs*0.4,780),maxH=1300-top,sc=Math.min(900/im.width,maxH/im.height),w=im.width*sc,h=im.height*sc,ix=90+(900-w)/2;
 x.drawImage(im,ix,top,w,h);x.strokeStyle=INK;x.lineWidth=3;x.strokeRect(ix,top,w,h);
 x.font='700 30px JB';x.fillStyle=COTA;x.textAlign='left';x.fillText({json.dumps(rodape, ensure_ascii=False)},90,1340);
 x.fillStyle=OR;x.fillRect(90,1380,900,10);
 const y0=1560,hh=96;x.strokeStyle=INK;x.lineWidth=3;x.strokeRect(90,y0,900,hh);x.strokeStyle=OR;x.lineWidth=4;x.strokeRect(110,y0+16,64,64);
 x.font='700 54px SG';x.fillStyle=OR;x.textAlign='center';x.fillText('5',142,y0+68);x.font='700 40px SG';x.fillStyle=INK;x.textAlign='left';x.fillText('CLASSE',190,y0+62);
 x.font='700 26px JB';x.fillStyle=COTA;x.textAlign='right';x.fillText('ENGENHARIA DE PROJETOS',970,y0+60);
 window.DONE=true}}
Promise.all([document.fonts.load('700 40px SG'),document.fonts.load('700 40px JB'),im.decode()]).then(draw);
</script></body></html>"""
open('_capa_corte.html', 'w').write(html)
png = os.path.splitext(out)[0] + '.png'
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.goto('file://' + os.path.abspath('_capa_corte.html')); pg.wait_for_function('window.DONE')
    pg.locator('canvas').screenshot(path=png); b.close()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', png, '-q:v', '3', out], check=True)
print(json.dumps({'ok': True, 'capa': out, 'png': png}))
