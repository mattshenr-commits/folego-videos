"""Render de um vídeo narrado do Contexto Entrelinhas (fundo branco, azul da série ou Vila Entrelinhas).
Uso:
  python3 render.py template.html pasta_aud saida.mp4            -> vídeo final com narração + música
  python3 render.py template.html pasta_aud --preview prev.png   -> grade de quadros (fim de cada cena; cena 1 no quadro 0)
O template usa {{cena:palavra}} ou {{cena:palavra#n}} (palavra sem pontuação, maiúsculas importam) para marcar
o segundo em que cada elemento entra. pasta_aud vem do gen_tts.py."""
import re, json, asyncio, subprocess, sys, os, pathlib
HERE = os.path.dirname(os.path.abspath(__file__))
TPL, AUD = sys.argv[1], sys.argv[2]
PREV = sys.argv[sys.argv.index('--preview')+1] if '--preview' in sys.argv else None
OUT = None if PREV else sys.argv[3]
meta = json.load(open(f'{AUD}/meta.json')); durs = meta['durs']; words = meta['words']; LEAD = 0.25
def strip(w): return re.sub(r'[^\wÀ-ÿ]', '', w)
def t(si, spec):
    w, _, n = spec.partition('#'); n = int(n or 1); c = 0
    for tm, tx in words[si]:
        if strip(tx) == w:
            c += 1
            if c == n: return round(max(0, tm+LEAD-0.1), 2)
    raise SystemExit(f'ERRO: palavra não encontrada {si}:{spec} (veja a lista impressa pelo gen_tts.py)')
F = os.path.join(HERE, 'fonts')
h = open(TPL).read().replace('FONT_AB', 'file://'+F+'/archivo-black-400.woff2')
for w in (400, 600, 800): h = h.replace(f'FONT_{w}', 'file://'+F+f'/inter-tight-{w}.woff2')
h = re.sub(r'\{\{(\d+):([^}]+)\}\}', lambda m: str(t(int(m.group(1)), m.group(2))), h)
build = os.path.abspath(TPL)+'.build.html'; pathlib.Path(build).write_text(h)
PAD, TAIL, FPS = 0.6, 1.4, 30
starts = []; x = 0
for d in durs: starts.append(round(x, 3)); x += d+PAD
total = x-PAD+TAIL
async def main():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        pg = await br.new_page(viewport={'width':540,'height':960}, device_scale_factor=(1 if PREV else 2))
        await pg.goto('file://'+build); await pg.evaluate('document.fonts.ready')
        await pg.evaluate(f'setup({json.dumps(starts)},{json.dumps(durs)},{json.dumps(words,ensure_ascii=False)})')
        if PREV:
            from PIL import Image
            ims = []
            for i, s in enumerate(starts):
                await pg.evaluate(f'render({(0 if i==0 else s+durs[i]*0.97)})'); await pg.screenshot(path=f'/tmp/_p{i}.png'); ims.append(Image.open(f'/tmp/_p{i}.png'))
            cols = 5; rows = (len(ims)+cols-1)//cols
            sh = Image.new('RGB', (540*cols, 960*rows), 'white')
            for i, im in enumerate(ims): sh.paste(im, ((i%cols)*540, (i//cols)*960))
            sh.save(PREV); await br.close(); print('preview', PREV); return
        vid = OUT+'.video.mp4'
        ff = subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',vid], stdin=subprocess.PIPE)
        for f in range(int(total*FPS)):
            await pg.evaluate(f'render({f/FPS})'); ff.stdin.write(await pg.screenshot(type='jpeg', quality=93))
        ff.stdin.close(); ff.wait(); await br.close()
    ins = []; fl = []
    for i, s in enumerate(starts):
        ins += ['-i', f'{AUD}/s{i}.mp3']; ms = int((s+LEAD)*1000); fl.append(f'[{i}]adelay={ms}|{ms}[a{i}]')
    n = len(durs); ins += ['-stream_loop', '-1', '-i', os.path.join(HERE, 'music.m4a')]
    fl.append(''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0[v]')
    fl.append(f'[{n}]volume=0.075,lowpass=f=3500,atrim=0:{total},afade=t=out:st={total-1.2}:d=1.2[m]')
    fl.append(f'[v][m]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,atrim=0:{total}[o]')
    aud = OUT+'.audio.m4a'
    subprocess.run(['ffmpeg','-y','-loglevel','error',*ins,'-filter_complex',';'.join(fl),'-map','[o]','-ar','48000','-c:a','aac','-b:a','192k',aud], check=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',vid,'-i',aud,'-c:v','copy','-c:a','copy','-shortest','-movflags','+faststart',OUT], check=True)
    os.remove(vid); os.remove(aud)
    last_end = starts[-1]+durs[-1]+LEAD
    print('total', round(total,1), 's | fala termina em', round(last_end,1), 's | ok_end:', last_end < total-0.8)
asyncio.run(main())
