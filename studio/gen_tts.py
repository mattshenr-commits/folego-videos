import json,subprocess,sys,numpy as np,wave
lines=json.load(open(sys.argv[1])); od=sys.argv[2]; rate=sys.argv[3] if len(sys.argv)>3 else '+10%'
import os; V=os.environ.get('VOICE','pt-BR-AntonioNeural'); lens=[]; words=[]
for i,t in enumerate(lines):
    b=f'{od}/n{i:02d}'
    for k in range(3):
        if subprocess.run(['python3','edge_words.py',V,t,b+'.mp3',rate,b+'.json']).returncode==0: break
    subprocess.run(['ffmpeg','-y','-v','error','-i',b+'.mp3','-ar','24000','-ac','1',b+'_raw.wav'],check=True)
    w=wave.open(b+'_raw.wav'); sr=w.getframerate(); a=np.frombuffer(w.readframes(w.getnframes()),np.int16); w.close()
    idx=np.where(np.abs(a)>500)[0]; s0=max(0,idx[0]-240); e0=min(len(a),idx[-1]+1200)
    a=a[s0:e0]
    o=wave.open(b+'.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(a.tobytes()); o.close()
    ws=json.load(open(b+'.json'))
    for x in ws: x['s']=round(x['s']-s0/sr,3); x['e']=round(x['e']-s0/sr,3)
    words.append(ws); lens.append(round(len(a)/sr,2)); print(i,lens[-1],flush=True)
json.dump(lens,open(f'{od}/lens.json','w')); json.dump(words,open(f'{od}/words.json','w'),ensure_ascii=False)
