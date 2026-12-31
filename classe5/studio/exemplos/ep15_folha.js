const CAP=["Esta folha de dados diz: vazão, 40 m³/h. O que está faltando?",
"Se você trabalha com projeto, esse vazio já obrigou a trocar bomba, motor e válvula. No final, eu te conto o que faltava.",
"A folha de dados é o documento que diz, numa página, tudo o que um equipamento ou instrumento precisa ter. Uma folha para cada item.",
"E ela não tem um dono só. Processos começa: fluido, vazão, pressão, temperatura e densidade. São as condições de operação.",
"A mecânica completa: material, pressão e temperatura de projeto, normas e testes.",
"A tubulação lê os bocais: diâmetro, classe de pressão e posição. E a civil lê o peso e as cargas, para projetar a fundação.",
"A elétrica lê a potência e a tensão do motor. E a classificação de área define o tipo de proteção do motor.",
"Se for instrumento, a instrumentação define a faixa de medição, o sinal de 4-20 mA e o material em contato com o fluido.",
"Por isso ela fala com todas as disciplinas. Um número errado ali se espalha por vários documentos ao mesmo tempo.",
"Atenção às condições. A normal é a do dia a dia. A mínima e a máxima são os extremos da operação. E a de projeto é o limite com margem, que define a espessura e a classe.",
"Campo que ninguém sabe ainda vira pendência, marcada como \"a confirmar\". A folha pode ir para cotação assim, mas toda pendência precisa estar fechada antes da compra.",
"Cada mudança gera uma nova revisão, marcada com uma nuvem e um triângulo. E a revisão precisa circular para todas as disciplinas que usam aquele dado.",
"Depois do pedido, a folha recebe os dados reais do fornecedor e vira a versão \"como comprado\". É ela que vai para a operação.",
"Agora, o que eu prometi. Faltavam a vazão mínima e a vazão máxima. A folha trazia só a normal.",
"A bomba foi escolhida para a normal e não entregou a máxima. E a válvula de controle, sem a mínima, trabalhava quase fechada. Resultado: bomba, motor e válvula trocados.",
"Resumindo: processos começa, cada disciplina completa, as revisões circulam, e a vazão vem sempre com mínima, normal e máxima.",
"Qual campo da folha de dados mais te dá dor de cabeça? Comenta aí, e salva este vídeo.",
"No próximo vídeo: diagrama de malha, do instrumento ao SDCD."];
const RED='#FF5A3C';
function tagTop(txt,y=215,s=34,col=OR){x.save();x.translate(540,y);x.fillStyle=col;font(700,s,'JB');const tw=x.measureText(txt).width+40;x.fillRect(-tw/2,-s-4,tw,s*1.75);x.fillStyle=BG;x.textAlign='center';x.fillText(txt,0,s*.12);x.restore()}
function badge(t,i){if(i<1||i>12)return;const p=i==1?pop(pr(t-S[1][0],S[1][1]-S[1][0]-3.2,S[1][1]-S[1][0]-2.8)):1;if(p<=0)return;x.save();x.translate(790,318);x.scale(p,p);const k=.6+.4*Math.abs(Math.sin(t*2));
 x.fillStyle=BG;x.fillRect(-230,-34,460,68);x.strokeStyle=`rgba(255,106,19,${k})`;x.lineWidth=4;x.strokeRect(-230,-34,460,68);
 x.strokeStyle=OR;x.lineWidth=4;x.strokeRect(-212,-10,26,22);x.beginPath();x.arc(-199,-10,10,Math.PI,0);x.stroke();mono('O QUE FALTA · NO FINAL',20,10,22,OR,'center',700);x.restore()}
function xmark(cx,cy,s,col=RED){x.strokeStyle=col;x.lineWidth=10*s;x.beginPath();x.moveTo(cx-40*s,cy-40*s);x.lineTo(cx+40*s,cy+40*s);x.moveTo(cx+40*s,cy-40*s);x.lineTo(cx-40*s,cy+40*s);x.stroke()}
// folha de dados: cabeçalho + linhas [rótulo, valor, cor do valor]
function sheet(X,Y,w,title,rows,p=1,rh=72){box(X,Y,w,90,OR,4,'rgba(255,106,19,.15)');mono(title,X+w/2,Y+58,26,OR,'center',700);
 rows.forEach(([l,v,c],k)=>{const q=eo(pr(p,k*.12,k*.12+.3));if(q<=0)return;const ga=x.globalAlpha;x.globalAlpha=ga*q;const Yr=Y+90+k*rh;box(X,Yr,w,rh,COTA,2,BG);x.strokeStyle=COTA;x.lineWidth=2;x.beginPath();x.moveTo(X+w*.52,Yr);x.lineTo(X+w*.52,Yr+rh);x.stroke();
  mono(l,X+22,Yr+rh*.62,24,INK,'left',700);if(v)mono(v,X+w*.52+20,Yr+rh*.62,24,c||OR,'left',700);x.globalAlpha=ga})}
function pump(cx,cy,s,col,rot=0){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=col;x.lineWidth=6;x.beginPath();x.arc(0,0,70,0,7);x.stroke();x.beginPath();x.moveTo(40,-58);x.lineTo(40,-130);x.moveTo(70,-48);x.lineTo(70,-130);x.stroke();x.beginPath();x.moveTo(-200,0);x.lineTo(-70,0);x.stroke();x.beginPath();x.moveTo(-60,90);x.lineTo(60,70);x.moveTo(-90,110);x.lineTo(90,110);x.stroke();
 x.save();x.rotate(rot);x.lineWidth=5;for(let k=0;k<5;k++){x.rotate(Math.PI*2/5);x.beginPath();x.moveTo(8,0);x.quadraticCurveTo(30,10,48,-10);x.stroke()}x.restore();x.restore()}
function motor(cx,cy,s,col){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=col;x.lineWidth=6;x.strokeRect(-80,-60,160,120);for(let k=-1;k<=1;k++){x.beginPath();x.moveTo(-60,k*35);x.lineTo(60,k*35);x.stroke()}x.beginPath();x.moveTo(80,0);x.lineTo(130,0);x.stroke();x.fillStyle=BG;x.beginPath();x.arc(0,0,34,0,7);x.fill();x.stroke();font(700,40);x.fillStyle=col;x.textAlign='center';x.fillText('M',0,14);x.restore()}
function cvalve(cx,cy,s,col){x.save();x.strokeStyle=col;x.fillStyle=col;x.lineWidth=5;valve(cx,cy,'control',s);x.beginPath();x.moveTo(cx-110*s,cy);x.lineTo(cx-30*s,cy);x.moveTo(cx+30*s,cy);x.lineTo(cx+110*s,cy);x.stroke();x.restore()}
function cloud(cx,cy,w,h,p){x.strokeStyle=OR;x.lineWidth=4;const n=16;const P=[];for(let k=0;k<=n;k++){const a=k/n*Math.PI*2;P.push([cx+Math.cos(a)*w/2,cy+Math.sin(a)*h/2])}for(let k=0;k<n*p;k++){const [ax,ay]=P[k],[bx,by]=P[k+1];const mx=(ax+bx)/2,my=(ay+by)/2,r=Math.hypot(bx-ax,by-ay)/2,an=Math.atan2(by-ay,bx-ax);x.beginPath();x.arc(mx,my,r,an+Math.PI,an);x.stroke()}}
function tri(cx,cy,n,s=1){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=OR;x.lineWidth=4;x.fillStyle=BG;x.beginPath();x.moveTo(0,-34);x.lineTo(32,22);x.lineTo(-32,22);x.closePath();x.fill();x.stroke();mono(n,0,14,26,OR,'center',700);x.restore()}
function hook(lt,ga,full){const t2=full?lt:9;x.globalAlpha=ga;
 box(110,600,400,560,INK,3,BG);x.fillStyle='rgba(255,106,19,.15)';x.fillRect(112,602,396,80);mono('FOLHA DE DADOS',310,652,24,OR,'center',700);
 for(let k=0;k<6;k++){if(k==1)continue;const Y=720+k*70;x.fillStyle='rgba(157,183,191,.45)';x.fillRect(140,Y,150-(k%3)*30,16);x.fillRect(320,Y,140-(k%2)*40,16)}
 const hl=pr(t2,0,.3);if(hl>0){const pul=.5+.5*Math.abs(Math.sin(t2*3));x.globalAlpha=ga*eo(hl);x.fillStyle=BG;x.fillRect(124,768,372,60);x.strokeStyle=RED;x.lineWidth=6;x.strokeRect(124,768,372,60);x.fillStyle=`rgba(255,90,60,${.12+.15*pul})`;x.fillRect(124,768,372,60);mono('VAZÃO',142,810,24,INK,'left',700);mono('40 m³/h',290,810,24,OR,'left',700);mono('?',472,812,40,RED,'center',700);x.globalAlpha=ga}
 [['BOMBA',(cx,cy,c)=>pump(cx+20,cy,.55,c,t2*4)],['MOTOR',(cx,cy,c)=>motor(cx-10,cy,.75,c)],['VÁLVULA',(cx,cy,c)=>cvalve(cx,cy+10,1,c)]].forEach(([l,f],k)=>{const cy=680+k*200;const bad=pr(t2,3.2+k*.6,3.6+k*.6);const c=bad>0?RED:INK;
  arrowTo(515,798,640,cy,bad>0?RED:COTA,3,eo(pr(t2,2.4,2.9)));f(780,cy,c);mono(l,780,cy+95,22,c,'center',700);if(bad>0){x.globalAlpha=ga*eo(bad);xmark(930,cy,.5);x.globalAlpha=ga}});
 x.globalAlpha=1}
function hub(lt,p,err){const cx=540,cy=830;const D6=[['PROCESSOS',-1],['MECÂNICA',-1],['TUBULAÇÃO',-1],['CIVIL',1],['ELÉTRICA',1],['INSTRUM.',1]];
 D6.forEach(([l,s],k)=>{const r=k%3;const bx=s<0?230:850,by=560+r*270;const q=eo(pr(p,.1+k*.08,.4+k*.08));if(q<=0)return;x.globalAlpha=q;x.strokeStyle=COTA;x.lineWidth=3;x.beginPath();x.moveTo(cx+s*120,cy);x.lineTo(bx-s*130,by);x.stroke();
  if(err>0){const e=cl(err*1.2-k*.04);const px=cx+s*120+(bx-s*130-cx-s*120)*e,py=cy+(by-cy)*e;x.fillStyle=RED;x.beginPath();x.arc(px,py,12,0,7);x.fill()}
  const hit=err>0&&cl(err*1.2-k*.04)>=1;box(bx-130,by-45,260,90,hit?RED:INK,hit?5:3,BG);mono(l,bx,by+10,24,hit?RED:INK,'center',700);x.globalAlpha=1});
 box(cx-120,cy-150,240,300,OR,5,'rgba(255,106,19,.12)');mono('FOLHA',cx,cy-90,28,OR,'center',700);mono('DE DADOS',cx,cy-55,28,OR,'center',700);for(let k=0;k<4;k++){x.fillStyle='rgba(238,242,239,.5)';x.fillRect(cx-90,cy-10+k*40,180-(k%2)*50,14)}
 if(err>0){x.fillStyle=RED;x.beginPath();x.arc(cx+70,cy+30,12,0,7);x.fill()}}
function unif(p){x.strokeStyle=INK;x.lineWidth=5;const a=eo(pr(p,0,.3));x.globalAlpha=a;x.beginPath();x.arc(540,800,45,0,7);x.stroke();x.beginPath();x.arc(540,860,45,0,7);x.stroke();mono('TRAFO',640,840,22,COTA,'left',700);
 poly(L([540,700],[540,755]),a);poly(L([540,905],[540,960]),a);x.lineWidth=10;poly(L([300,960],[780,960]),eo(pr(p,.25,.5)));x.lineWidth=5;
 [380,540,700].forEach((X,k)=>{const q=eo(pr(p,.45+k*.1,.7+k*.1));if(q<=0)return;x.globalAlpha=q;x.strokeStyle=INK;poly(L([X,960],[X,1000]),1);x.strokeRect(X-18,1000,36,36);poly(L([X,1036],[X,1080]),1);x.beginPath();x.arc(X,1120,40,0,7);x.stroke();mono('M',X,1134,34,OR,'center',700)});x.globalAlpha=1}
function malha(p){const a=eo(pr(p,0,.3));x.globalAlpha*=1;bal(200,860,62,'field','FT','101',OR);
 x.strokeStyle=COTA;x.lineWidth=3;sigLine(262,860,420,860,'elec',eo(pr(p,.2,.45)));
 const q1=eo(pr(p,.4,.6));if(q1>0){box(420,800,160,120,INK,3,BG);mono('CX',500,872,30,INK,'center',700);mono('CAIXA',500,965,20,COTA,'center',700)}
 x.strokeStyle=COTA;x.lineWidth=3;sigLine(580,860,720,860,'elec',eo(pr(p,.55,.8)));
 const q2=eo(pr(p,.75,1));if(q2>0){box(720,780,240,160,OR,5,'rgba(255,106,19,.12)');mono('SDCD',840,875,34,OR,'center',700);mono('SALA DE CONTROLE',840,985,20,COTA,'center',700)}
 mono('CAMPO',200,985,20,COTA,'center',700)}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.lineCap='round';x.lineJoin='round';x.globalAlpha=1;grid(t);
 let i=S.findIndex(s=>t>=s[0]&&t<s[1]);if(i<0)i=S.length-1;const lt=t-S[i][0],dur=S[i][1]-S[i][0];
 let sh=[0,0];if(i==0)sh=shk(lt,3.6,1,6);if(i==14)sh=shk(lt,dur*.75,.8,6);
 x.save();x.translate(sh[0],sh[1]);
 const loopP=i==17?pr(lt,dur-1.2,dur-.8):0;
 if(i==0||loopP>0){const ga=i==17?eo(loopP):1;x.globalAlpha=ga;if(i==0)tagTop('PARA QUEM TRABALHA COM PROJETOS');x.globalAlpha=ga;head([['Vazão: 40 m³/h.',INK],['O que está faltando?',OR]],420,68,i==0?pr(lt,0,.3):1);hook(lt,ga,i==0)}
 if(i==1){head([['Esse vazio trocou',INK],['3 equipamentos.',OR]],440,72,pr(lt,0,.4));hook(9,.3,false)}
 if(i==2){mono('FOLHA DE DADOS',540,470,54,OR,'center',700);['E-201','P-102'].forEach((l,k)=>{const q=eo(pr(lt,dur*.6+k*.3,dur*.6+k*.3+.4));x.globalAlpha=q;box(330-(k+1)*40,560-(k+1)*30,420,560,COTA,3,BG);mono(l,330-(k+1)*40+20,560-(k+1)*30+40,24,COTA,'left',700)});x.globalAlpha=1;
  sheet(330,560,420,'P-101 · BOMBA',[['SERVIÇO','ÁGUA'],['VAZÃO',''],['PRESSÃO',''],['MATERIAL',''],['MOTOR',''],['TESTES','']],pr(lt,.2,1.6),78);
  const c=pr(lt,dur*.7,dur*.7+.4);if(c>0)chip(540,1230,'UMA FOLHA PARA CADA ITEM',OR,pop(c),620)}
 if(i==3){tagTop('1 · PROCESSOS',450,36);sheet(170,530,740,'CONDIÇÕES DE OPERAÇÃO',[['FLUIDO','ÁGUA DE RESFRIAMENTO'],['VAZÃO','40 m³/h'],['PRESSÃO','8 bar'],['TEMPERATURA','35 °C'],['DENSIDADE','995 kg/m³']],pr(lt,1.2,dur*.75),88);
  x.globalAlpha=eo(pr(lt,dur*.7,dur*.7+.4));mono('VALORES ILUSTRATIVOS',540,1150,20,COTA,'center',700);x.globalAlpha=1}
 if(i==4){[['PROCESSOS',['Fluido','Vazão','Pressão','Temperatura'],INK,90,0],['MECÂNICA',['Material','P. de projeto','T. de projeto','Normas','Testes'],OR,560,1]].forEach(([h,it,c,X,k])=>{const st=k?.3:0;x.globalAlpha=k?1:.4;box(X,480,430,80,c,4,k?'rgba(255,106,19,.15)':BG);mono(h,X+215,532,28,c,'center',700);
   it.forEach((l,j)=>{const q=k?eo(pr(lt,st+j*.7,st+j*.7+.35)):1;if(q<=0)return;x.globalAlpha=(k?1:.4)*q;box(X,560+j*112,430,112,COTA,2,BG);font(700,36);x.fillStyle=INK;x.textAlign='left';x.fillText(l,X+30,630+j*112);if(k)check(X+390,615+j*112,.8,OR,eo(pr(lt,st+j*.7+.2,st+j*.7+.6)))});x.globalAlpha=1})}
 if(i==5){tagTop('2 · TUBULAÇÃO E CIVIL',450,34);x.strokeStyle=INK;x.lineWidth=6;const vx=360;x.beginPath();x.moveTo(vx-110,640);x.lineTo(vx-110,980);x.moveTo(vx+110,640);x.lineTo(vx+110,980);x.stroke();x.beginPath();x.ellipse(vx,640,110,50,0,Math.PI,0);x.stroke();x.beginPath();x.ellipse(vx,980,110,50,0,0,Math.PI);x.stroke();
  x.beginPath();x.moveTo(vx-70,1020);x.lineTo(vx-80,1080);x.moveTo(vx+70,1020);x.lineTo(vx+80,1080);x.stroke();
  const n=pr(lt,.4,.9);x.strokeStyle=n>0?OR:INK;x.lineWidth=8;[[vx+110,720,vx+180,720],[vx,590,vx,530],[vx-110,900,vx-180,900]].forEach(([a,b,c2,d])=>{x.beginPath();x.moveTo(a,b);x.lineTo(c2,d);x.stroke();x.beginPath();x.moveTo(c2+(a==c2?-24:0),d+(a==c2?0:-24));x.lineTo(c2+(a==c2?24:0),d+(a==c2?0:24));x.stroke()});
  [['BOCAIS',''],['DIÂMETRO','6"'],['CLASSE','150#'],['POSIÇÃO','N1 · N2 · N3']].forEach(([a,b],k)=>{const q=eo(pr(lt,.6+k*.5,1+k*.5));if(q<=0)return;x.globalAlpha=q;mono(a,600,620+k*70,k?26:30,k?COTA:OR,'left',700);if(b)mono(b,830,620+k*70,26,INK,'left',700);x.globalAlpha=1});
  const cv=pr(lt,dur*.5,dur*.5+.5);if(cv>0){x.globalAlpha=eo(cv);x.fillStyle='rgba(157,183,191,.25)';x.fillRect(170,1080,380,70);x.strokeStyle=COTA;x.lineWidth=3;x.strokeRect(170,1080,380,70);[260,360,460].forEach(X=>arrowTo(X,1000,X,1070,OR,5,1));mono('PESO E CARGAS',600,1000,30,OR,'left',700);mono('→ FUNDAÇÃO (CIVIL)',600,1050,26,INK,'left',700);x.globalAlpha=1}
  mono('VALORES ILUSTRATIVOS',540,1230,20,COTA,'center',700)}
 if(i==6){tagTop('3 · ELÉTRICA',450,36);motor(330,720,1.3,INK);[['POTÊNCIA','37 kW'],['TENSÃO','440 V']].forEach(([a,b],k)=>{const q=eo(pr(lt,.4+k*.7,.8+k*.7));if(q<=0)return;x.globalAlpha=q;mono(a,600,680+k*90,26,COTA,'left',700);mono(b,600,718+k*90,34,OR,'left',700);x.globalAlpha=1});
  const z=pr(lt,dur*.45,dur*.45+.6);if(z>0){x.globalAlpha=eo(z);x.setLineDash([14,10]);x.strokeStyle=RED;x.lineWidth=4;x.strokeRect(150,560,400,330);x.setLineDash([]);mono('ÁREA CLASSIFICADA',350,940,26,RED,'center',700);
   arrowTo(350,970,350,1040,COTA,4,1);box(150,1050,780,100,OR,5,'rgba(255,106,19,.12)');mono('DEFINE O TIPO DE PROTEÇÃO DO MOTOR',540,1112,26,INK,'center',700);x.globalAlpha=1}
  mono('VALORES ILUSTRATIVOS',540,1230,20,COTA,'center',700)}
 if(i==7){tagTop('4 · INSTRUMENTAÇÃO',450,36);x.strokeStyle=INK;x.lineWidth=8;x.beginPath();x.moveTo(110,760);x.lineTo(500,760);x.stroke();x.lineWidth=4;x.beginPath();x.moveTo(300,760);x.lineTo(300,680);x.stroke();bal(300,620,62,'field','FT','101',OR);
  [['FAIXA','0 a 60 m³/h'],['SINAL','4-20 mA'],['MATERIAL','AÇO INOX']].forEach(([a,b],k)=>{const st=dur*.18+k*dur*.2;const q=eo(pr(lt,st,st+.4));if(q<=0)return;x.globalAlpha=q;const Y=880+k*100;box(110,Y-60,860,88,k==1?OR:COTA,k==1?4:2,BG);mono(a,140,Y,26,COTA,'left',700);mono(b,520,Y,32,k==1?OR:INK,'left',700);x.globalAlpha=1});
  mono('VALORES ILUSTRATIVOS',540,1230,20,COTA,'center',700);x.strokeStyle=COTA;x.lineWidth=3;sigLine(362,620,560,620,'elec',eo(pr(lt,1,2)));if(lt>2)mono('→ S D C D',580,630,24,COTA,'left',700)}
 if(i==8){mono('FALA COM TODAS',540,450,44,OR,'center',700);hub(lt,pr(lt,0,1.6),pr(lt,dur*.45,dur*.9))}
 if(i==9){tagTop('PRESSÃO · AS CONDIÇÕES',450,34);const X=300,Wd=600,mx=14;[['MÍNIMA',6,COTA,.6],['NORMAL',8,INK,1.6],['MÁXIMA',10,COTA,3.2],['PROJETO',12,OR,dur*.6]].forEach(([l,v,c,st],k)=>{const q=eo(pr(lt,st,st+.6));if(q<=0)return;const Y=560+k*140;x.globalAlpha=Math.min(1,q*2);mono(l,X-30,Y+50,28,c==OR?OR:INK,'right',700);x.fillStyle=c;x.fillRect(X,Y,Wd*v/mx*q,72);mono(v+' bar',X+Wd*v/mx*q+16,Y+50,28,c==OR?OR:INK,'left',700);x.globalAlpha=1});
  const m=pr(lt,dur*.75,dur*.75+.4);if(m>0){x.globalAlpha=eo(m);mono('LIMITE COM MARGEM → ESPESSURA E CLASSE',540,1180,24,OR,'center',700);x.globalAlpha=1}mono('VALORES ILUSTRATIVOS',540,1240,20,COTA,'center',700)}
 if(i==10){tagTop('PENDÊNCIAS',450,36);sheet(110,520,520,'FOLHA · REV. A',[['VAZÃO','40 m³/h',INK],['VISCOSIDADE','A CONFIRMAR',RED],['PRESSÃO','8 bar',INK],['RUÍDO MÁX.','A CONFIRMAR',RED]],1,80);
  const g=[['COTAÇÃO','PODE IR',pr(lt,dur*.35,dur*.35+.4),false],['COMPRA','TUDO FECHADO',pr(lt,dur*.62,dur*.62+.4),true]];g.forEach(([a,b,q,lock],k)=>{if(q<=0)return;x.globalAlpha=eo(q);const Y=560+k*230;box(680,Y,300,180,lock?OR:INK,lock?5:3,lock?'rgba(255,106,19,.12)':BG);mono(a,830,Y+70,30,lock?OR:INK,'center',700);mono(b,830,Y+130,22,COTA,'center',700);x.globalAlpha=1});
  if(lt>dur*.75){x.globalAlpha=eo(pr(lt,dur*.75,dur*.85));[[1],[3]].forEach(([r])=>{x.fillStyle=BG;x.fillRect(110+270+2,610+r*80+2,520-272,76);mono('FECHADO',400,610+r*80+50,24,OR,'left',700)});x.globalAlpha=1}mono('VALORES ILUSTRATIVOS',540,1240,20,COTA,'center',700)}
 if(i==11){tagTop('REVISÕES',450,36);sheet(110,520,560,'FOLHA · REV. 1',[['VAZÃO','40 m³/h',INK],['PRESSÃO','9 bar',OR],['TEMPERATURA','35 °C',INK]],1,90);const cp=pr(lt,.6,1.6);if(cp>0)cloud(535,745,300,120,eo(cp));if(lt>1.6)tri(715,690,'1',pop(pr(lt,1.6,2)));
  ['MECÂNICA','TUBULAÇÃO','ELÉTRICA','CIVIL'].forEach((l,k)=>{const q=eo(pr(lt,dur*.45+k*.3,dur*.45+k*.3+.4));if(q<=0)return;x.globalAlpha=q;const cx=215+k*217,Y=1060;arrowTo(390,900,cx,Y-45,COTA,3,1);box(cx-100,Y-35,200,80,INK,3,BG);mono(l,cx,Y+15,22,INK,'center',700);x.globalAlpha=1})}
 if(i==12){tagTop('DEPOIS DO PEDIDO',450,36);box(110,580,260,200,INK,3,BG);mono('FORNECEDOR',240,690,26,INK,'center',700);arrowTo(380,680,450,680,OR,6,eo(pr(lt,.4,1)));
  sheet(460,540,460,'FOLHA · DADOS REAIS',[['PESO','1.850 kg',OR],['POTÊNCIA','37 kW',OR],['MODELO','80-250',OR]],pr(lt,.6,2),80);stamp(250,880,'COMO COMPRADO',pop(pr(lt,dur*.4,dur*.4+.4)),-.12,30);
  const o=pr(lt,dur*.62,dur*.62+.5);if(o>0){arrowTo(690,900,690,990,OR,6,eo(o));x.globalAlpha=eo(o);box(460,1000,460,100,OR,5,'rgba(255,106,19,.12)');mono('OPERAÇÃO',690,1062,32,OR,'center',700);x.globalAlpha=1}mono('VALORES ILUSTRATIVOS',540,1240,20,COTA,'center',700)}
 if(i==13){const op=pop(pr(lt,0,.4));x.save();x.translate(540,440);x.scale(op,op);x.fillStyle=OR;font(700,40,'JB');const tw=x.measureText('O QUE FALTAVA').width+44;x.fillRect(-tw/2,-46,tw,66);x.fillStyle=BG;x.textAlign='center';x.fillText('O QUE FALTAVA',0,2);x.restore();
  const v=pop(pr(lt,1.2,1.7));if(v>0){x.save();x.translate(540,600);x.scale(v,v);font(700,130);x.fillStyle=INK;x.textAlign='center';x.fillText('VAZÃO',0,40);x.restore()}
  [['MÍNIMA','—',RED,dur*.38],['NORMAL','40 m³/h',INK,dur*.72],['MÁXIMA','—',RED,dur*.5]].forEach(([a,b,c,st],k)=>{const q=eo(pr(lt,st,st+.4));if(q<=0)return;x.globalAlpha=q;const Y=740+k*130;box(150,Y,780,110,c==RED?RED:COTA,c==RED?5:3,c==RED?'rgba(255,90,60,.12)':BG);mono(a,190,Y+70,34,INK,'left',700);mono(b,700,Y+70,38,c,'center',700);x.globalAlpha=1});
  mono('VALORES ILUSTRATIVOS',540,1200,20,COTA,'center',700)}
 if(i==14){const a1=dur*.62;if(lt<a1){const X0=170,Y0=1000,Wd=560,Hh=400;mono('BOMBA',X0,560,26,COTA,'left',700);x.strokeStyle=COTA;x.lineWidth=3;x.beginPath();x.moveTo(X0,Y0-Hh);x.lineTo(X0,Y0);x.lineTo(X0+Wd,Y0);x.stroke();mono('VAZÃO',X0+Wd,Y0+36,20,COTA,'right',700);
   const p=eo(pr(lt,.2,1.2));x.strokeStyle=INK;x.lineWidth=6;x.beginPath();for(let k=0;k<=50*p;k++){const q=k/50*.72;const px=X0+q*Wd,py=Y0-Hh*(.9-.9*q*q);k?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
   const n=pop(pr(lt,1.2,1.6));if(n>0){const q=.5,px=X0+q*Wd,py=Y0-Hh*(.9-.9*q*q);x.fillStyle=INK;x.beginPath();x.arc(px,py,12*n,0,7);x.fill();mono('NORMAL',px,py-26,20,INK,'center',700)}
   const m=pop(pr(lt,2,2.4));if(m>0){const px=X0+.88*Wd,py=Y0-Hh*.6;x.strokeStyle=RED;x.lineWidth=5;x.beginPath();x.arc(px,py,16*m,0,7);x.stroke();mono('MÁXIMA',px,py-30,20,RED,'center',700);mono('FORA DA CURVA',px,py+50,18,RED,'center',700)}
   const vq=pr(lt,dur*.3,dur*.3+.5);if(vq>0){x.globalAlpha=eo(vq);mono('VÁLVULA NA MÍNIMA',830,600,20,COTA,'center',700);cvalve(830,720,1,INK);x.fillStyle=RED;x.fillRect(760,800,140*.08,40);x.strokeStyle=COTA;x.lineWidth=3;x.strokeRect(760,800,140,40);mono('8% ABERTA',830,880,22,RED,'center',700);x.globalAlpha=1}
   mono('VALORES ILUSTRATIVOS',540,1200,20,COTA,'center',700)}
  else{const l2=lt-a1;mono('RESULTADO',540,460,44,RED,'center',700);[['BOMBA',(cx,cy,c)=>pump(cx+20,cy,.55,c,t*3)],['MOTOR',(cx,cy,c)=>motor(cx,cy,.75,c)],['VÁLVULA',(cx,cy,c)=>cvalve(cx,cy+10,1,c)]].forEach(([l,f],k)=>{const cy=620+k*210;const q=pr(l2,k*.4,k*.4+.3);f(400,cy,q>0?RED:INK);mono(l,600,cy+12,36,q>0?RED:INK,'left',700);if(q>0)stamp(860,cy,'TROCAR',pop(q),-.15,34)})}}
 if(i==15){head([['Resumindo:',INK]],420,84,pr(lt,0,.4));['Processos começa','Cada disciplina completa','Revisões circulam','Vazão: mín · normal · máx'].forEach((l,k)=>{const st=.3+k*dur*.2;const q=eo(pr(lt,st,st+.4));if(q<=0)return;const Y=530+k*150;x.globalAlpha=q;
   box(90+(1-q)*-200,Y,900,120,OR,5,'rgba(255,106,19,.12)');check(170+(1-q)*-200,Y+60,1.1,OR,1);font(700,46);x.fillStyle=INK;x.textAlign='left';x.fillText(l,250+(1-q)*-200,Y+76)});x.globalAlpha=1}
 if(i==16){const a1=dur*.62;if(lt<a1){head([['Qual campo te dá',INK],['dor de cabeça?',OR]],440,76,pr(lt,0,.5));bubble(540,880,pop(pr(lt,.6,1))*(1+.04*Math.sin(lt*5)),lt)}
  else{const l2=lt-a1;head([['Salva para',INK],['consultar depois.',OR]],420,84,pr(l2,0,.4));bookmark(540,830,eio(pr(l2,.3,1.1)))}}
 if(i==17&&loopP<=0){const out=1-pr(lt,dur-1.6,dur-1.2);x.globalAlpha=out;tagTop('PRÓXIMO EPISÓDIO',440);x.globalAlpha=out;head([['Diagrama de malha:',INK],['do instrumento ao SDCD.',OR]],560,64,pr(lt,0,.6));x.globalAlpha=out;malha(pr(lt,.6,3));x.globalAlpha=1}
 badge(t,i);
 x.restore();carimbo(t);caption(t)};
