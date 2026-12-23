"""Monta o anim.html de um episódio.
Uso: python3 build.py <render.js> <D.json> <SERIE> <NN> <saida.html>
SERIE = texto curto do carimbo (até 12 letras, ex.: DISCIPLINAS); NN = número do episódio (vira FOLHA NN/40).
Rode de dentro da pasta de trabalho que tem node_modules/@fontsource."""
import json,re,sys,os
here=os.path.dirname(os.path.abspath(__file__))
js,dj,serie,nn,out=sys.argv[1:6]
pre,mid,post=json.load(open(f'{here}/parts.json'))
D=json.load(open(dj))
pre=re.sub(r"const D=\[[^\]]*\];",f"const D={json.dumps(D)};",pre)
a="['SÉRIE','FEL',440],['FOLHA','01/40',620]";assert a in mid
mid=mid.replace(a,f"['SÉRIE','{serie}',440],['FOLHA','{int(nn):02d}/40',620]")
mid=mid.replace("mono(b,X+20,y0+74,30,i==2?BG:INK,'left',700)","mono(b,X+20,y0+74,b.length>10?19:(b.length>8?22:30),i==2?BG:INK,'left',700)")
open(out,'w').write(pre+open(f'{here}/helpers8.js').read()+open(js).read()+mid+post)
S=[];t=0
for d in D:S.append((t,t+d));t+=d
print(json.dumps({'total':round(t,1),'stills':[round(s+0.85*(e-s),2) for s,e in S]}))
