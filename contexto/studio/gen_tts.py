"""Narração do Contexto Entrelinhas.
Uso: python3 gen_tts.py roteiro.json pasta_saida [rate]
roteiro.json = lista de falas (uma por cena). Gera pasta_saida/s{i}.mp3 e pasta_saida/meta.json {durs, words}.
Voz padrão: pt-BR-AntonioNeural a +7% (a Thalita saiu do serviço)."""
import certifi, os, sys, json, asyncio, subprocess
if os.path.exists('/root/.ccr/ca-bundle.crt'): certifi.where = lambda: '/root/.ccr/ca-bundle.crt'
import edge_tts
LINES = json.load(open(sys.argv[1])); OUT = sys.argv[2]; RATE = sys.argv[3] if len(sys.argv) > 3 else '+7%'
VOICE = os.environ.get('VOICE', 'pt-BR-AntonioNeural')
os.makedirs(OUT, exist_ok=True)
async def one(i, t):
    f = f'{OUT}/s{i}.mp3'; words = []
    c = edge_tts.Communicate(t, VOICE, rate=RATE, boundary='WordBoundary', proxy=os.environ.get('HTTPS_PROXY'))
    with open(f, 'wb') as fh:
        async for ch in c.stream():
            if ch['type'] == 'audio': fh.write(ch['data'])
            elif ch['type'] == 'WordBoundary': words.append([ch['offset']/1e7, ch['text']])
    d = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]).decode())
    return d, words
async def main():
    out = [await one(i, t) for i, t in enumerate(LINES)]
    json.dump({'durs':[o[0] for o in out], 'words':[o[1] for o in out]}, open(f'{OUT}/meta.json','w'), ensure_ascii=False)
    print('duração das falas:', [round(o[0],1) for o in out], 'total', round(sum(o[0] for o in out),1), 's')
    for i, o in enumerate(out): print(i, ' '.join(w[1] for w in o[1]))
asyncio.run(main())
