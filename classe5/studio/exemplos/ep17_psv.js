const CAP=["Esta PSV estava calibrada certinha, em 10 bar. E mesmo assim, o vaso passou do limite.", "Se você trabalha com projeto, o erro estava numa conta que pouca gente confere. E no final, eu te conto qual foi.", "A PSV é a válvula de segurança de pressão. Ela fica fechada, presa por uma mola, e só abre quando a pressão passa do ponto de ajuste.", "Quando abre, ela alivia o excesso para a atmosfera ou para a tocha. A pressão cai, a mola fecha a válvula de novo, e o equipamento fica inteiro.", "Primeira regra: a pressão de ajuste fica igual ou abaixo da PMTA, a pressão máxima de trabalho admissível do equipamento protegido.", "Exemplo: vaso com PMTA de 10 bar, válvula ajustada em 10 bar. Com uma válvula só, o código aceita que a pressão suba até 10% acima, durante o alívio.", "Esse excesso se chama acúmulo. Com várias válvulas, ele pode chegar a 16%. E no caso de fogo, o limite é um pouco maior.", "Mas a pergunta central é outra: quanto ela precisa aliviar? Para isso, o processo lista os cenários de sobrepressão.", "Saída bloqueada: alguém fecha a válvula da descarga, e a bomba continua empurrando.", "Fogo externo: um incêndio embaixo do vaso, e o líquido vira vapor. Falha de controle: uma válvula trava aberta. E tubo rompido num trocador de calor.", "Cada cenário dá uma vazão de alívio. O maior deles é o cenário que manda, e é com ele que se escolhe o orifício da válvula.", "Depois vem a tubulação. Na entrada, a perda de carga até a válvula fica abaixo de 3% da pressão de ajuste. Se passar disso, ela abre e fecha sem parar.", "E na saída, a contrapressão. A válvula convencional aceita até uns 10%. Acima disso, usa-se a válvula balanceada, com fole.", "Agora, o que eu prometi. A PSV foi dimensionada para a saída bloqueada. E ninguém calculou o cenário de fogo.", "No fogo, a vazão de alívio era quase três vezes maior. O orifício era pequeno demais, e a pressão subiu além do acúmulo permitido. Calibração certa, válvula errada.", "Resumindo: ajuste na PMTA, todos os cenários calculados, o maior manda, entrada abaixo de 3%, e contrapressão conferida.", "Você já revisou a folha de dados de uma PSV? Comenta aí. E salva este vídeo para consultar depois.", "No próximo vídeo: FEL 3, o pacote da decisão de investimento."];
const RED='#FF5A3C';
function tagTop(txt,y=215,s=34,col=OR){x.save();x.translate(540,y);x.fillStyle=col;font(700,s,'JB');const tw=x.measureText(txt).width+40;x.fillRect(-tw/2,-s-4,tw,s*1.75);x.fillStyle=BG;x.textAlign='center';x.fillText(txt,0,s*.12);x.restore()}
function badge(t,i){if(i<1||i>12)return;const p=i==1?pop(pr(t-S[1][0],S[1][1]-S[1][0]-3.2,S[1][1]-S[1][0]-2.8)):1;if(p<=0)return;x.save();x.translate(790,318);x.scale(p,p);const k=.6+.4*Math.abs(Math.sin(t*2));
 x.fillStyle=BG;x.fillRect(-230,-34,460,68);x.strokeStyle=`rgba(255,106,19,${k})`;x.lineWidth=4;x.strokeRect(-230,-34,460,68);
 x.strokeStyle=OR;x.lineWidth=4;x.strokeRect(-212,-10,26,22);x.beginPath();x.arc(-199,-10,10,Math.PI,0);x.stroke();mono('QUAL ERRO · NO FINAL',20,10,22,OR,'center',700);x.restore()}
function xmark(cx,cy,s,col=RED){x.strokeStyle=col;x.lineWidth=10*s;x.beginPath();x.moveTo(cx-40*s,cy-40*s);x.lineTo(cx+40*s,cy+40*s);x.moveTo(cx+40*s,cy-40*s);x.lineTo(cx-40*s,cy+40*s);x.stroke()}
function vl(X,y1,y2,col,lw=5){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(X,y1);x.lineTo(X,y2);x.stroke()}
function hl(y,x1,x2,col,lw=5){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(x1,y);x.lineTo(x2,y);x.stroke()}
function ilu(y=1250){mono('VALORES ILUSTRATIVOS',540,y,20,COTA,'center',700)}
// PSV no vaso: vaso em (cx,cy), válvula no topo; open 0..1
function psvOn(cx,cy,w,h,col,open=0,t=0){x.strokeStyle=INK;x.lineWidth=5;vessel(cx,cy,w,h);const top=cy-h/2;vl(cx,top,top-60,INK);
 x.strokeStyle=col;valve(cx,top-90,'psv',1.3);
 if(open>0){x.strokeStyle=col;x.lineWidth=4;for(let k=0;k<3;k++){const ph=(t*1.4+k/3)%1;x.globalAlpha=open*(1-ph);x.beginPath();x.arc(cx+60+ph*140,top-90-ph*30,10+ph*22,0,7);x.stroke()}x.globalAlpha=1}}
function bar(X,Y,w,h,v,col){box(X,Y,w,h,COTA,2,BG);x.fillStyle=col;x.fillRect(X+3,Y+h-3-(h-6)*cl(v),w-6,(h-6)*cl(v))}
// corte da PSV: mola, disco, bocal; lift 0..1
function cut(cx,cy,lift,col=INK){x.strokeStyle=col;x.lineWidth=5;
 x.strokeRect(cx-90,cy-330,180,260);// castelo
 const dy=-40*lift;const sb=cy-80+dy, st=cy-320;x.strokeStyle=OR;x.lineWidth=6;x.beginPath();x.moveTo(cx,st);const n=8;for(let k=1;k<=n;k++){x.lineTo(cx+(k%2?-60:60),st+(sb-st)*k/n)}x.lineTo(cx,sb);x.stroke();
 x.fillStyle=INK;x.fillRect(cx-80,cy-70+dy,160,22);// disco
 x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(cx-90,cy-70);x.lineTo(cx-90,cy+40);x.lineTo(cx-60,cy+40);x.lineTo(cx-60,cy+220);x.moveTo(cx+90,cy-70);x.lineTo(cx+90,cy+40);x.lineTo(cx+60,cy+40);x.lineTo(cx+60,cy+220);x.stroke();// bocal
 x.beginPath();x.moveTo(cx+90,cy-40);x.lineTo(cx+260,cy-40);x.moveTo(cx+90,cy+20);x.lineTo(cx+260,cy+20);x.stroke()}
function flame(cx,cy,s,t){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle=OR;for(let k=-1;k<=1;k++){const h=60+12*Math.sin(t*9+k*2);x.beginPath();x.moveTo(k*40-22,0);x.quadraticCurveTo(k*40-20,-h*.6,k*40,-h);x.quadraticCurveTo(k*40+20,-h*.6,k*40+22,0);x.closePath();x.fill()}x.restore()}
function hookD(lt,ga,full){const t2=full?lt:9;x.globalAlpha=ga;const g=pr(t2,.6,3.4);const over=t2>3;
 psvOn(420,960,240,400,OR,0,t2);mono('AJUSTE 10 bar',420,1250,26,COTA,'center',700);
 x.globalAlpha=ga;gauge(800,860,110,.55+.4*eo(g),over?RED:INK);mono('PRESSÃO',800,1010,24,COTA,'center',700);
 const v=(10+2.4*eo(g)).toFixed(1).replace('.',',');mono(v+' bar',800,1070,46,over?RED:INK,'center',700);
 if(over){x.globalAlpha=ga*eo(pr(t2,3,3.4));mono('LIMITE: 11 bar',800,1125,24,RED,'center',700);const fl=1-pr(t2,3,3.7);if(fl>0&&full){x.fillStyle=`rgba(255,90,60,${.3*fl})`;x.fillRect(0,0,1080,1920)}}
 x.globalAlpha=1}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.lineCap='round';x.lineJoin='round';x.globalAlpha=1;grid(t);
 let i=S.findIndex(s=>t>=s[0]&&t<s[1]);if(i<0)i=S.length-1;const lt=t-S[i][0],dur=S[i][1]-S[i][0];
 let sh=[0,0];if(i==0)sh=shk(lt,3,1,8);if(i==14)sh=shk(lt,dur*.45,.8,6);
 x.save();x.translate(sh[0],sh[1]);
 const loopP=i==17?pr(lt,dur-1.2,dur-.8):0;
 if(i==0||loopP>0){const ga=i==17?eo(loopP):1;x.globalAlpha=ga;if(i==0)tagTop('PARA QUEM TRABALHA COM PROJETOS');x.globalAlpha=ga;head([['Calibrada certinha.',INK],['E o vaso passou do limite.',OR]],420,66,i==0?pr(lt,0,.4):1);hookD(lt,ga,i==0)}
 if(i==1){head([['Qual foi',INK],['o erro?',OR]],440,96,pr(lt,0,.4));hookD(9,.3,false)}
 if(i==2){tagTop('VÁLVULA DE SEGURANÇA DE PRESSÃO',450,30);const lift=eo(pr(lt,dur*.72,dur*.72+.5));cut(440,1000,lift);
  const lb=[['MOLA',700,dur*.3],['DISCO',940,dur*.42]];lb.forEach(([l,Y,st])=>{const q=eo(pr(lt,st,st+.4));if(q<=0)return;x.globalAlpha=q;arrowTo(760,Y-10,560,Y-10,COTA,3,1);mono(l,780,Y,28,INK,'left',700);x.globalAlpha=1});
  const pp=pr(lt,dur*.5,dur*.75);if(pp>0){bar(780,1000,90,220,pp,pp>.95?OR:COTA);mono('PRESSÃO',825,1260,22,COTA,'center',700);for(let k=0;k<3;k++){const ph=(lt*1.5+k/3)%1;arrowTo(440,1230-ph*60,440,1170-ph*60,OR,4,1)}}
  if(lift>0)chip(540,560,'PASSOU DO AJUSTE: ABRE',OR,pop(pr(lt,dur*.72,dur*.72+.4)),620)}
 if(i==3){tagTop('ALIVIA E FECHA',450,36);const op=lt<dur*.6?1:1-eo(pr(lt,dur*.6,dur*.6+.6));psvOn(360,960,220,380,OR,op,lt);
  x.globalAlpha=eo(pr(lt,.3,.8));arrowTo(470,670,760,600,OR,5,1);mono('TOCHA',800,610,30,OR,'left',700);x.globalAlpha=1;
  gauge(800,900,95,.95-.45*eo(pr(lt,1,dur*.6)),INK);mono('PRESSÃO CAI',800,1040,24,COTA,'center',700);
  const q=eo(pr(lt,dur*.62,dur*.62+.4));if(q>0){x.globalAlpha=q;check(720,1130,1.2,OR,1);mono('FECHA',760,1145,34,INK,'left',700);x.globalAlpha=1}}
 if(i==4){tagTop('REGRA 1',450,36);x.globalAlpha=eo(pr(lt,.2,.7));box(140,560,800,180,COTA,3,BG);mono('PMTA',540,630,56,INK,'center',700);mono('PRESSÃO MÁXIMA DE TRABALHO ADMISSÍVEL',540,690,22,COTA,'center',700);x.globalAlpha=1;
  const q=pop(pr(lt,dur*.3,dur*.3+.5));if(q>0){x.save();x.translate(540,930);x.scale(q,q);box(-400,-110,800,220,OR,6,'rgba(255,106,19,.12)');font(700,80);x.fillStyle=OR;x.textAlign='center';x.fillText('AJUSTE ≤ PMTA',0,28);x.restore()}
  const r=eo(pr(lt,dur*.65,dur*.65+.4));if(r>0){x.globalAlpha=r;mono('DO EQUIPAMENTO PROTEGIDO',540,1130,30,INK,'center',700);x.globalAlpha=1}}
 if(i==5){tagTop('EXEMPLO',450,36);const X0=180,X1=960,Yb=1180,sc=55;const yv=v=>Yb-v*sc;
  x.strokeStyle=COTA;x.lineWidth=3;x.beginPath();x.moveTo(X0,yv(0));x.lineTo(X0,yv(12.4));x.stroke();
  [[10,'PMTA = AJUSTE · 10 bar',INK,.2,42],[11,'+10% · ACÚMULO · 11 bar',OR,dur*.45,-16]].forEach(([v,l,c,st,dy])=>{const q=eo(pr(lt,st,st+.5));if(q<=0)return;x.globalAlpha=q;x.setLineDash([12,10]);hl(yv(v),X0,X1,c,3);x.setLineDash([]);mono(l,X1,yv(v)+dy,26,c,'right',700);x.globalAlpha=1});
  const cp=pr(lt,dur*.3,dur*.85);if(cp>0){x.strokeStyle=OR;x.lineWidth=7;const P=[];for(let k=0;k<=40;k++){const u=k/40;const v=u<.5?u*2*10:10+1*(1-Math.exp(-(u-.5)*8));P.push([X0+u*(X1-X0-40),yv(v*.98)])}poly(P,eo(cp))}
  mono('PRESSÃO NO ALÍVIO',X0,yv(0)+40,22,COTA,'left',700);ilu(1290)}
 if(i==6){tagTop('ACÚMULO',450,36);[['UMA VÁLVULA','10%',INK],['VÁRIAS VÁLVULAS','16%',INK],['FOGO','MAIOR',OR]].forEach(([a,b,c],k)=>{const st=.4+k*dur*.25;const q=eo(pr(lt,st,st+.5));if(q<=0)return;const Y=560+k*230;x.globalAlpha=q;
   box(140+(1-q)*-150,Y,800,190,c,c==OR?6:3,c==OR?'rgba(255,106,19,.12)':BG);mono(a,180,Y+80,28,COTA,'left',700);font(700,84);x.fillStyle=c;x.textAlign='right';x.fillText(b,900,Y+130);if(k==2)flame(300,Y+170,.6,lt);x.globalAlpha=1});mono('ACIMA DA PMTA, DURANTE O ALÍVIO',540,1290,22,COTA,'center',700)}
 if(i==7){head([['Quanto ela',INK],['precisa aliviar?',OR]],460,86,pr(lt,0,.4));const q=eo(pr(lt,dur*.45,dur*.45+.5));if(q>0){x.globalAlpha=q;doc(330,720,420,480,'',INK);mono('CENÁRIOS DE',540,800,26,OR,'center',700);mono('SOBREPRESSÃO',540,840,26,OR,'center',700);
  for(let k=0;k<4;k++){const Y=910+k*70;check(390,Y,.8,OR,eo(pr(lt,dur*.55+k*.3,dur*.55+k*.3+.3)));x.fillStyle=COTA;x.fillRect(430,Y-8,260,14)}x.globalAlpha=1}}
 if(i==8){tagTop('SAÍDA BLOQUEADA',450,36);x.strokeStyle=INK;pumpSym(200,900,1.6);hl(900,255,840,INK,7);mono('BOMBA',200,1010,24,COTA,'center',700);
  const c=pr(lt,dur*.25,dur*.35);x.strokeStyle=c>0?RED:INK;valve(560,900,'globe',1.6);if(c>0){x.globalAlpha=eo(c);mono('FECHADA',560,990,28,RED,'center',700);x.globalAlpha=1}
  x.strokeStyle=INK;x.lineWidth=5;vessel(880,780,140,260);mono('VASO',880,950,22,COTA,'center',700);
  const pp=pr(lt,dur*.4,dur);if(pp>0){for(let k=0;k<3;k++){const ph=(lt*1.6+k/3)%1;arrowTo(280+ph*160,860,330+ph*160,860,OR,4,1)}gauge(540,1140,80,.4+.55*eo(pp),pp>.6?RED:INK);mono('PRESSÃO SOBE',700,1150,26,pp>.6?RED:COTA,'left',700)}}
 if(i==9){tagTop('CENÁRIOS',450,36);const cards=[['SAÍDA','BLOQUEADA',0],['FOGO','EXTERNO',.05],['FALHA DE','CONTROLE',.55],['TUBO','ROMPIDO',.8]];
  cards.forEach(([a,b,f],k)=>{const st=k==0?0:dur*f;const q=eo(pr(lt,st,st+.5));if(q<=0)return;const X=110+(k%2)*450,Y=540+Math.floor(k/2)*370;x.globalAlpha=q;box(X,Y,410,330,k==1?OR:INK,k==1?5:3,BG);
   mono(a,X+205,Y+235,28,INK,'center',700);mono(b,X+205,Y+280,28,k==1?OR:INK,'center',700);
   x.strokeStyle=INK;x.lineWidth=4;const cx=X+205,cy=Y+110;
   if(k==0){hl(cy,cx-120,cx+120,INK,6);x.strokeStyle=RED;valve(cx,cy,'globe',1.2);xmark(cx,cy-70,.4)}
   if(k==1){vessel(cx,cy-10,90,150);flame(cx,cy+100,.7,lt)}
   if(k==2){hl(cy,cx-120,cx+120,INK,6);x.strokeStyle=OR;valve(cx,cy,'control',1.2);mono('100%',cx+60,cy-50,22,OR,'left',700)}
   if(k==3){x.strokeStyle=INK;hxIcon(cx,cy,1);bolt2(cx+60,cy-40)}
   x.globalAlpha=1})}
 if(i==10){tagTop('O CENÁRIO QUE MANDA',450,34);const V=[['SAÍDA BLOQUEADA',8],['FOGO EXTERNO',23],['FALHA DE CONTROLE',6],['TUBO ROMPIDO',5]];const X0=120,sc=26;
  V.forEach(([l,v],k)=>{const st=.3+k*.5;const q=eo(pr(lt,st,st+.8));if(q<=0)return;const Y=600+k*150,big=k==1&&lt>dur*.45;x.globalAlpha=Math.min(1,q*2);mono(l,X0,Y-14,22,COTA,'left',700);x.fillStyle=big?OR:INK;x.fillRect(X0,Y,v*sc*q,70);mono(Math.round(v*q)+' t/h',X0+v*sc*q+16,Y+50,32,big?OR:INK,'left',700);x.globalAlpha=1});
  if(lt>dur*.45)stamp(860,670,'MANDA',pop(pr(lt,dur*.45,dur*.45+.4)),-.12,52);const c=pr(lt,dur*.72,dur*.72+.4);if(c>0)chip(540,1230,'DEFINE O ORIFÍCIO',OR,pop(c),560);ilu(1310)}
 if(i==11){tagTop('ENTRADA',450,36);x.strokeStyle=INK;x.lineWidth=5;vessel(260,1000,240,360);vl(260,820,620,INK,6);hl(620,260,640,INK,6);x.strokeStyle=OR;
  const ch=lt>dur*.72;const fl=ch&&Math.sin(lt*30)>0;x.save();x.translate(700,620);x.rotate(-Math.PI/2);x.restore();x.strokeStyle=ch?RED:OR;valve(700,620,'psv',1.3);
  const q=pop(pr(lt,dur*.3,dur*.3+.4));if(q>0){x.save();x.translate(560,820);x.scale(q,q);box(-60,-60,520,150,OR,5,'rgba(255,106,19,.12)');mono('PERDA DE CARGA',200,-10,22,COTA,'center',700);mono('< 3% DO AJUSTE',200,60,40,OR,'center',700);x.restore()}
  if(ch){stamp(720,1100,fl?'ABRE':'FECHA',1,-.1,56);mono('VIBRAÇÃO · DESGASTE',720,1220,24,RED,'center',700)}}
 if(i==12){tagTop('SAÍDA · CONTRAPRESSÃO',450,32);x.strokeStyle=INK;valve(200,600,'psv',1.2);hl(600,240,940,INK,6);mono('PARA A TOCHA',940,570,22,COTA,'right',700);arrowTo(860,600,950,600,INK,6,1);
  [['CONVENCIONAL','ATÉ ~10%',INK,.25],['BALANCEADA · FOLE','ACIMA DE 10%',OR,.6]].forEach(([a,b,c,f],k)=>{const q=eo(pr(lt,dur*f,dur*f+.5));if(q<=0)return;const Y=720+k*270;x.globalAlpha=q;box(140,Y,800,220,c,c==OR?6:3,c==OR?'rgba(255,106,19,.12)':BG);mono(a,180,Y+70,28,COTA,'left',700);mono(b,180,Y+160,60,c,'left',700);x.globalAlpha=1})}
 if(i==13){const op=pop(pr(lt,0,.4));x.save();x.translate(540,440);x.scale(op,op);x.fillStyle=OR;font(700,40,'JB');const tw=x.measureText('O ERRO').width+44;x.fillRect(-tw/2,-46,tw,66);x.fillStyle=BG;x.textAlign='center';x.fillText('O ERRO',0,2);x.restore();
  doc(170,540,740,640,'',INK);x.fillStyle=BG;x.fillRect(190,575,700,55);mono('MEMÓRIA DE CÁLCULO · PSV-101',540,612,26,OR,'center',700);
  [['SAÍDA BLOQUEADA','8 t/h',INK,.25],['FOGO EXTERNO','NÃO CALCULADO',RED,.55]].forEach(([a,b,c,f],k)=>{const q=eo(pr(lt,dur*f,dur*f+.4));if(q<=0)return;const Y=720+k*200;x.globalAlpha=q;mono(a,220,Y,28,COTA,'left',700);mono(b,220,Y+70,46,c,'left',700);if(k==0)check(840,Y+40,1.2,OR,1);else xmark(840,Y+40,.6);x.globalAlpha=1});ilu(1250)}
 if(i==14){const X0=140,sc=30;[['DIMENSIONADA PARA',8,INK,.1],['NECESSÁRIO NO FOGO',23,RED,.25]].forEach(([l,v,c,f],k)=>{const q=eo(pr(lt,dur*f,dur*f+.8));if(q<=0)return;const Y=560+k*190;x.globalAlpha=Math.min(1,q*2);mono(l,X0,Y-20,24,COTA,'left',700);x.fillStyle=c;x.fillRect(X0,Y,v*sc*q,80);mono(Math.round(v*q)+' t/h',X0+v*sc*q+16,Y+55,36,c,'left',700);x.globalAlpha=1});
  const r=eo(pr(lt,dur*.4,dur*.4+.4));if(r>0){x.globalAlpha=r;mono('≈ 3×',540,1000,90,RED,'center',700);mono('ORIFÍCIO PEQUENO DEMAIS',540,1070,30,RED,'center',700);x.globalAlpha=1}
  if(lt>dur*.7)stamp(540,1190,'CALIBRAÇÃO CERTA, VÁLVULA ERRADA',pop(pr(lt,dur*.7,dur*.7+.4)),-.05,40);ilu(1300)}
 if(i==15){head([['Resumindo:',INK]],420,84,pr(lt,0,.4));['Ajuste ≤ PMTA','Todos os cenários','O maior manda','Entrada < 3%','Contrapressão'].forEach((l,k)=>{const st=.3+k*dur*.16;const q=eo(pr(lt,st,st+.4));if(q<=0)return;const Y=510+k*150;x.globalAlpha=q;
   box(90+(1-q)*-200,Y,900,120,OR,5,'rgba(255,106,19,.12)');check(170+(1-q)*-200,Y+60,1.1,OR,1);font(700,46);x.fillStyle=INK;x.textAlign='left';x.fillText(l,250+(1-q)*-200,Y+76)});x.globalAlpha=1}
 if(i==16){const a1=dur*.5;if(lt<a1){head([['Já revisou a folha',INK],['de uma PSV?',OR]],440,74,pr(lt,0,.5));bubble(540,880,pop(pr(lt,.6,1))*(1+.04*Math.sin(lt*5)),lt)}
  else{const l2=lt-a1;head([['Salva para',INK],['consultar depois.',OR]],420,84,pr(l2,0,.4));bookmark(540,830,eio(pr(l2,.3,1.1)))}}
 if(i==17&&loopP<=0){const out=1-pr(lt,dur-1.6,dur-1.2);x.globalAlpha=out;tagTop('PRÓXIMO EPISÓDIO',440);x.globalAlpha=out;head([['FEL 3:',INK],['o pacote da decisão',OR],['de investimento.',OR]],560,66,pr(lt,0,.6));
  ['FEL 1','FEL 2','FEL 3'].forEach((l,k)=>{const q=eo(pr(lt,.5+k*.3,.9+k*.3));if(q<=0)return;x.globalAlpha=out*q;box(110+k*300,900,260,140,k==2?OR:COTA,k==2?6:3,k==2?'rgba(255,106,19,.15)':BG);mono(l,240+k*300,985,40,k==2?OR:INK,'center',700)});
  const d=eo(pr(lt,1.6,2.2));if(d>0){x.globalAlpha=out*d;arrowTo(670,1060,670,1130,OR,5,1);mono('DECISÃO: INVESTIR?',670,1180,28,OR,'center',700)}x.globalAlpha=1}
 badge(t,i);
 x.restore();carimbo(t);caption(t)};
function bolt2(cx,cy){x.save();x.translate(cx,cy);x.scale(.5,.5);x.fillStyle=RED;x.beginPath();x.moveTo(10,-60);x.lineTo(-25,5);x.lineTo(0,5);x.lineTo(-12,60);x.lineTo(28,-12);x.lineTo(3,-12);x.lineTo(18,-60);x.closePath();x.fill();x.restore()}
