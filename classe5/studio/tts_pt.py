import asyncio,os,sys,subprocess,edge_tts,edge_tts.communicate as c
def mk(tc,escaped_text):
    if isinstance(escaped_text,bytes): escaped_text=escaped_text.decode('utf-8')
    return ("<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='pt-BR'>"
            f"<voice name='{tc.voice}'>"
            f"<prosody pitch='{tc.pitch}' rate='{tc.rate}' volume='{tc.volume}'>{escaped_text}</prosody>"
            "</voice></speak>")
c.mkssml=mk
async def one(text,out):
    com=edge_tts.Communicate(text,os.environ.get('VOICE','en-US-AvaMultilingualNeural'),rate=os.environ.get('RATE','-5%'),pitch=os.environ.get('PITCH','+0Hz'),proxy=os.environ['HTTPS_PROXY'])
    await com.save(out)
src,outdir=sys.argv[1],sys.argv[2];idx=[int(a) for a in sys.argv[3:]]
L=open(src).read().strip().split('\n')
async def main():
    for i in idx:
        for k in range(3):
            try:
                await one(L[i-1],f'{outdir}/l{i}.mp3')
                subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error','-i',f'{outdir}/l{i}.mp3','-af','aresample=48000','-ac','1',f'{outdir}/l{i}.wav'])
                d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{outdir}/l{i}.wav']))
                if d>1.5: print(i,d,flush=True);break
            except Exception as e: print('err',i,e,flush=True)
asyncio.run(main())
