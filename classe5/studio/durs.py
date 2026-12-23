"""Gera D.json a partir dos áudios: cada cena = duração da fala + 0,1 s (a última + 1,1 s).
Uso: python3 durs.py <pasta_audio> <n_falas> <saida D.json>"""
import json,subprocess,sys
a,n,o=sys.argv[1],int(sys.argv[2]),sys.argv[3]
D=[round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{a}/l{i}.wav']))+0.1,2) for i in range(1,n+1)]
D[-1]=round(D[-1]+1.0,2);json.dump(D,open(o,'w'));print(round(sum(D),1),D)
