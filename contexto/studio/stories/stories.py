import asyncio, json, glob, subprocess, os, sys, pathlib
import certifi; certifi.where = lambda: '/root/.ccr/ca-bundle.crt'
import edge_tts
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.getcwd())
from data import DATA, STORIES

F = os.path.join(HERE, '..', 'fonts')
AB = os.path.abspath(F+'/archivo-black-400.woff2')
IT = {w: os.path.abspath(F+f'/inter-tight-{w}.woff2') for w in (400,600,800)}
Y, B, K, W = '#FFD60A', '#1F3FE0', '#0A0A0A', '#FFFFFF'

S = 'fill="none" stroke="#FFD60A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"'
ICONS = {
 'congresso': f'<path {S} d="M8 98 H112 M14 84 H106"/><rect {S} x="50" y="14" width="8" height="70"/><rect {S} x="62" y="14" width="8" height="70"/><path {S} d="M16 72 a16 16 0 0 1 28 0 Z M76 60 a16 16 0 0 0 28 0 Z"/>',
 'escudo': f'<path {S} d="M60 10 L100 24 V58 C100 82 82 100 60 110 C38 100 20 82 20 58 V24 Z"/><path {S} d="M42 60 L56 74 L80 46"/>',
 'balanca': f'<path {S} d="M60 14 V100 M36 100 H84 M20 34 H100"/><path {S} d="M20 34 L8 66 H32 Z M100 34 L88 66 H112 Z"/>',
 'martelo': f'<g transform="rotate(-40 60 50)"><rect {S} x="30" y="22" width="48" height="24" rx="4"/><path {S} d="M54 46 V96"/></g><path {S} d="M60 104 H110 M68 104 V94 H102 V104"/>',
 'cifrao': f'<path {S} d="M80 30 C74 20 46 18 42 34 C38 52 82 52 78 74 C74 92 44 90 38 78 M60 10 V100"/>',
 'grafico': f'<path {S} d="M12 100 H108 M24 84 L48 60 L66 72 L102 30"/><path {S} d="M84 30 H102 V48"/>',
 'ouro': f'<path {S} d="M14 92 L30 62 H90 L106 92 Z M38 62 L48 40 H72 L82 62"/>',
 'bitcoin': f'<circle {S} cx="60" cy="60" r="46"/><path {S} d="M48 36 V84 M48 36 H66 a11 11 0 0 1 0 22 H48 M48 58 H70 a13 13 0 0 1 0 26 H48 M56 28 V36 M56 84 V92"/>',
 'cadeado': f'<rect {S} x="26" y="54" width="68" height="52" rx="6"/><path {S} d="M40 54 V40 a20 20 0 0 1 40 0 V54 M60 74 V88"/>',
 'balao': f'<path {S} d="M16 22 H104 V80 H52 L30 100 V80 H16 Z"/><path {S} d="M36 46 H84 M36 60 H70"/>',
 'chip': f'<rect {S} x="30" y="30" width="60" height="60" rx="6"/><rect {S} x="46" y="46" width="28" height="28"/><path {S} d="M44 30 V14 M60 30 V14 M76 30 V14 M44 106 V90 M60 106 V90 M76 106 V90 M30 44 H14 M30 60 H14 M30 76 H14 M106 44 H90 M106 60 H90 M106 76 H90"/>',
 'cruz': f'<rect {S} x="14" y="14" width="92" height="92" rx="10"/><path {S} d="M60 34 V86 M34 60 H86"/>',
 'pessoa': f'<circle {S} cx="60" cy="38" r="20"/><path {S} d="M22 108 a38 34 0 0 1 76 0"/>',
 'banco': f'<path {S} d="M10 44 L60 14 L110 44 Z M18 104 H102 M28 52 V94 M48 52 V94 M72 52 V94 M92 52 V94 M14 94 H106"/>',
 'urna': f'<rect {S} x="18" y="50" width="84" height="56" rx="4"/><path {S} d="M42 66 H78 M46 50 V20 H74 V50"/>',
 'dado': f'<rect {S} x="18" y="18" width="84" height="84" rx="12"/><circle cx="40" cy="40" r="7" fill="#FFD60A"/><circle cx="80" cy="40" r="7" fill="#FFD60A"/><circle cx="60" cy="60" r="7" fill="#FFD60A"/><circle cx="40" cy="80" r="7" fill="#FFD60A"/><circle cx="80" cy="80" r="7" fill="#FFD60A"/>',
 'globo': f'<circle {S} cx="60" cy="60" r="46"/><path {S} d="M14 60 H106 M60 14 C40 36 40 84 60 106 C80 84 80 36 60 14"/>',
 'relogio': f'<circle {S} cx="60" cy="60" r="46"/><path {S} d="M60 32 V60 L80 72"/>',
 'maleta': f'<rect {S} x="14" y="40" width="92" height="62" rx="6"/><path {S} d="M44 40 V28 H76 V40 M14 66 H106"/>',
 'grafico_baixa': f'<path {S} d="M12 100 H108 M24 30 L48 54 L66 42 L102 84"/><path {S} d="M84 84 H102 V66"/>',
 'diamante': f'<path {S} d="M60 10 L96 60 L60 110 L24 60 Z M24 60 L60 76 L96 60"/>',
 'lupa': f'<circle {S} cx="50" cy="50" r="32"/><path {S} d="M74 74 L106 106"/>',
}

CSS = f"""@font-face{{font-family:AB;src:url('file://{AB}')}}""" + ''.join(f"@font-face{{font-family:IT;font-weight:{w};src:url('file://{p}')}}" for w,p in IT.items()) + f"""
html,body{{margin:0;width:540px;height:960px;overflow:hidden;background:{K}}}
body{{font-family:IT;color:{W}}}
.top{{position:absolute;left:30px;right:30px;top:62px;display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #333;padding-bottom:10px}}
.logo{{font-family:AB;font-size:18px}} .logo span{{color:{Y}}}
.date{{font-weight:600;font-size:11px;letter-spacing:1.5px;color:#BBB}}
.scene{{position:absolute;left:30px;right:30px;top:130px;bottom:150px;display:none;flex-direction:column;justify-content:center;gap:22px}}
.lab{{font-weight:600;font-size:13px;letter-spacing:2px;color:{Y}}}
.tag{{background:{B};color:{W};font-weight:800;font-size:13px;letter-spacing:1.5px;padding:5px 10px;align-self:flex-start}}
.a{{opacity:0}}
.dots{{position:absolute;left:30px;right:30px;bottom:110px;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:4px}}
.dots div{{height:4px;background:#333}}
.hl{{background:{Y};color:{K};padding:0 8px;display:inline-block;transform:rotate(-1.5deg)}}
"""

def item_html(i, it):
    return f'''<div class="scene" id="s{i}">
  <div class="a" data-d="0" style="display:flex;justify-content:space-between;align-items:flex-end">
    <div style="display:flex;flex-direction:column;gap:12px"><div class="tag">{it["cat"]}</div><div style="font-family:AB;font-size:120px;line-height:.8;color:{Y};letter-spacing:-6px">{it["n"]}</div></div>
    <div style="width:132px;height:132px;border:3px solid #333;display:flex;align-items:center;justify-content:center"><svg width="104" height="104" viewBox="0 0 120 120" aria-hidden="true">{ICONS[it["icon"]]}</svg></div>
  </div>
  <div class="a" data-d="0.3" style="font-weight:800;font-size:38px;line-height:1.05;letter-spacing:-1px">{it["head"]}</div>
  <div class="a" data-d="1.2" style="border-left:0;background:#161616;padding:16px 18px;display:flex;flex-direction:column;gap:8px"><div class="lab">POR QUE IMPORTA</div><div style="font-size:18px;line-height:1.4;color:#E6E6E6">{it["why"]}</div></div>
  <div class="a" data-d="1.4" style="font-weight:600;font-size:12px;color:#999">Fonte: {it["src"]}</div>
</div>'''

def capa_html(i):
    return f'''<div class="scene" id="s{i}">
  <div class="a lab" data-d="0">{DATA}</div>
  <div class="a" data-d="0.2" style="font-family:AB;font-size:64px;line-height:.92;letter-spacing:-2px">Contexto<br><span style="color:{Y}">do Dia</span></div>
  <div class="a" data-d="1.0" style="font-weight:800;font-size:34px;line-height:1.1;letter-spacing:-.8px">As <span class="hl">10 notícias</span> que você precisa saber</div>
  <div class="a" data-d="2.2" style="display:flex;gap:8px"><div class="tag">BRASIL</div><div class="tag" style="background:#222">MUNDO</div><div class="tag" style="background:#222">CRIPTO</div></div>
</div>'''

def entre_html(i, it):
    return f'''<div class="scene" id="s{i}">
  <div class="a" data-d="0" style="background:{Y};color:{K};padding:24px;display:flex;flex-direction:column;gap:12px"><div style="font-weight:800;font-size:13px;letter-spacing:2px">NAS ENTRELINHAS DO DIA</div><div style="font-weight:800;font-size:30px;line-height:1.12;letter-spacing:-.6px">{it["text"]}</div></div>
  <div class="a" data-d="8.5" style="border-top:2px solid #333;padding-top:16px;display:flex;flex-direction:column;gap:6px"><div class="logo" style="font-size:28px">contexto<span>//</span>entrelinhas</div><div class="lab">SEGUE PRA RECEBER O RESUMO TODO DIA</div></div>
</div>'''

JS = """<script>
let ST=[],NUMS=[];const ease=x=>1-Math.pow(1-Math.min(Math.max(x,0),1),3);
function render(t){let si=0;for(let i=0;i<ST.length;i++)if(t>=ST[i])si=i;const lt=t-ST[si];
document.querySelectorAll('.scene').forEach((s,i)=>s.style.display=i===si?'flex':'none');
const cur=NUMS[si];document.querySelectorAll('.dots div').forEach((d,i)=>d.style.background=(cur&&i<cur-1)?'#FFFFFF':(cur&&i===cur-1?'#FFD60A':'#333'));
const sc=document.getElementById('s'+si);sc.querySelectorAll('.a').forEach(e=>{const p=ease((lt-parseFloat(e.dataset.d))/0.45);e.style.opacity=p;e.style.transform=`translateY(${(1-p)*22}px)`;});}
window.setup=(s,n)=>{ST=s;NUMS=n;render(0);};window.render=render;</script>"""

def page(story):
    parts = []
    for i, it in enumerate(story):
        k = it.get('kind', 'item')
        parts.append(capa_html(i) if k == 'capa' else entre_html(i, it) if k == 'entrelinhas' else item_html(i, it))
    return f"""<!doctype html><html lang=pt-BR><head><meta charset=utf-8><style>{CSS}</style></head><body>
<div class="top"><div class="logo">contexto<span>//</span>entrelinhas</div><div class="date">{DATA.split(' · ')[1]}</div></div>
{''.join(parts)}<div class="dots">{'<div></div>'*10}</div>{JS}</body></html>"""

async def tts(text, path):
    await edge_tts.Communicate(text, 'pt-BR-AntonioNeural', rate='+8%', proxy=os.environ.get('HTTPS_PROXY')).save(path)
    return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',path]).decode())

async def main():
    os.makedirs('out', exist_ok=True); [os.remove(f) for f in glob.glob('out/prev_*.png')]; os.makedirs('aud', exist_ok=True)
    FPS, PAD, LEAD, TAIL = 30, 0.6, 0.25, 1.2
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        for si, story in enumerate(STORIES):
            durs = [await tts(it['say'], f'aud/st{si}_{i}.mp3') for i, it in enumerate(story)]
            starts, t = [], 0.0
            for d in durs: starts.append(round(t, 3)); t += d + PAD
            total = t - PAD + TAIL
            nums = [int(it['n']) if 'n' in it else None for it in story]
            pathlib.Path(f'st{si}.html').write_text(page(story))
            pg = await br.new_page(viewport={'width':540,'height':960}, device_scale_factor=2)
            await pg.goto(f'file://{os.getcwd()}/st{si}.html'); await pg.evaluate('document.fonts.ready')
            await pg.evaluate(f'setup({json.dumps(starts)},{json.dumps(nums)})')
            if '--preview' in sys.argv:
                for i, s in enumerate(starts):
                    await pg.evaluate(f'render({s+durs[i]})'); await pg.screenshot(path=f'out/prev_{si}_{i}.png')
                await pg.close(); continue
            ff = subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-',
                                   '-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',f'out/v{si}.mp4'], stdin=subprocess.PIPE)
            for f in range(int(total*FPS)):
                await pg.evaluate(f'render({f/FPS})'); ff.stdin.write(await pg.screenshot(type='jpeg', quality=92))
            ff.stdin.close(); ff.wait(); await pg.close()
            ins = ' '.join(f'-i aud/st{si}_{i}.mp3' for i in range(len(story)))
            flt = ';'.join(f'[{i+1}:a]adelay={int((s+LEAD)*1000)}|{int((s+LEAD)*1000)}[a{i}]' for i, s in enumerate(starts))
            mix = ''.join(f'[a{i}]' for i in range(len(story)))
            subprocess.run(f"ffmpeg -y -loglevel error -stream_loop 1 -i {os.path.join(HERE,'..','music.m4a')} -af 'atrim=0:{total:.2f},afade=t=in:d=0.5,afade=t=out:st={total-1.5:.2f}:d=1.5' out/m{si}.wav && "
                           f"ffmpeg -y -loglevel error -i out/m{si}.wav {ins} -filter_complex \"[0:a]volume=0.06,lowpass=f=3000[m];{flt};{mix}amix=inputs={len(story)}:normalize=0[v];[m][v]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[o]\" -map [o] -ac 2 -ar 44100 -c:a aac -b:a 192k out/a{si}.m4a && "
                           f"ffmpeg -y -loglevel error -i out/v{si}.mp4 -i out/a{si}.m4a -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 192k -ar 44100 -shortest -movflags +faststart out/story_{si+1}.mp4", shell=True, check=True)
            print('story', si+1, round(total,1), 's')
        await br.close()
asyncio.run(main())
