"""Junta cenas + narração. Uso: python3 mix.py <pasta_cenas> <pasta_audio> <D.json> <saida.mp4>"""
import json,subprocess,sys,os,glob
sc,au,dj,out=sys.argv[1:5];D=json.load(open(dj));t=0;ins=[];fl=[]
for i,d in enumerate(D):
    ins+=['-i',f'{au}/l{i+1}.wav'];ms=int(t*1000);fl.append(f'[{i}]adelay={ms}|{ms}[a{i}]');t+=d
fl.append(''.join(f'[a{i}]' for i in range(len(D)))+f'amix=inputs={len(D)}:normalize=0,loudnorm=I=-15:TP=-1.5,apad,atrim=0:{t}[out]')
subprocess.check_call(['ffmpeg','-nostdin','-y','-loglevel','error',*ins,'-filter_complex',';'.join(fl),'-map','[out]','-ar','48000','-ac','2','_narr.wav'])
fs=sorted(f for f in glob.glob(f'{sc}/s*.mp4') if 'tmp' not in f)
assert len(fs)==len(D),(len(fs),len(D))
open('_list.txt','w').write(''.join(f"file '{os.path.abspath(f)}'\n" for f in fs))
subprocess.check_call(['ffmpeg','-nostdin','-y','-loglevel','error','-f','concat','-safe','0','-i','_list.txt','-c','copy','_v.mp4'])
subprocess.check_call(['ffmpeg','-nostdin','-y','-loglevel','error','-i','_v.mp4','-i','_narr.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',out])
d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out]))
print(json.dumps({'ok_end':abs(d-t)<0.3,'duracao':round(d,1),'esperado':round(t,1)}))
