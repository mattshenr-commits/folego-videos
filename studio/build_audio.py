import json,numpy as np,wave,subprocess,sys
tts,out_n,out_fx=sys.argv[1],sys.argv[2],sys.argv[3]; ev=json.loads(sys.argv[4])
tm=json.load(open('timing.json')); durs=tm['durs']; ks=tm['ks']; sr=48000; LEAD=float(__import__('os').environ.get('LEAD',0.25))
fr=[round(d*30) for d in durs]; st=np.cumsum([0]+fr[:-1])/30; D=sum(fr)/30
narr=np.zeros(int(D*sr)+sr,np.float32)
for i in range(len(durs)):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f'{tts}/n{i:02d}.wav','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.float32); o=int((st[i]+LEAD)*sr); narr[o:o+len(a)]+=a
def wr(fn,x):
    x=np.clip(x,-1,1); w=wave.open(fn,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((x*32767).astype(np.int16).tobytes()); w.close()
wr(out_n,narr[:int(D*sr)])
rng=np.random.default_rng(3); fx=np.zeros_like(narr)
def whoosh(t):
    n=int(.38*sr); x=rng.standard_normal(n).astype(np.float32); env=np.sin(np.linspace(0,np.pi,n))**2
    y=np.convolve(x,np.ones(12)/12,'same')*env*.35; o=max(int(t*sr)-n//2,0); fx[o:o+n]+=y[:len(fx)-o]
def thud(t,g=.7):
    n=int(.35*sr); tt=np.arange(n)/sr; y=np.sin(2*np.pi*(55+60*np.exp(-tt*25))*tt)*np.exp(-tt*10)*g
    y[:200]+=rng.standard_normal(200)*.2*np.linspace(1,0,200); o=int(t*sr); fx[o:o+n]+=y
def pop(t,f=880):
    n=int(.08*sr); tt=np.arange(n)/sr; y=np.sin(2*np.pi*f*tt)*np.exp(-tt*45)*.25; o=int(t*sr); fx[o:o+n]+=y
for i in range(1,len(durs)): whoosh(st[i])
def tick(t):
    n=int(.03*sr); tt=np.arange(n)/sr; y=np.sin(2*np.pi*1500*tt)*np.exp(-tt*120)*.18; o=int(t*sr); fx[o:o+n]+=y
for kind,i,t,*a in ev:
    tt=st[i]+t*ks[i]; {'thud':thud,'pop':pop,'tick':tick}[kind](tt,*a)
wr(out_fx,fx[:int(D*sr)]); print(D)
