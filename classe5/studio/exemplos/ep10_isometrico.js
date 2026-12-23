const CAP=["Esse desenho está fora de escala. E é de propósito.",
"É um isométrico de tubulação, o desenho que vai para a fábrica e para a montagem. E no final, eu te conto por que existe a solda de campo e como ela decide o tamanho de cada peça.",
"O isométrico mostra uma linha inteira, do início ao fim, em três dimensões, numa única folha. Hoje, ele sai direto do modelo 3D.",
"Primeiro, os eixos. Norte e leste são desenhados a 30 graus da horizontal, e a vertical continua vertical. A seta do norte, no canto, orienta tudo.",
"Por isso ele não precisa de escala: o que vale são as cotas. Um trecho de 10 metros e um de meio metro podem ter quase o mesmo tamanho no papel.",
"As cotas mostram os comprimentos entre os pontos, e as elevações dizem a altura de cada trecho. As coordenadas amarram a linha à planta.",
"Quando a linha sai dos três eixos principais, aparece uma hachura em triângulo: ela mostra em que plano está aquele desvio.",
"Depois, os componentes: curvas, tês, reduções, flanges e válvulas, cada um com o seu símbolo, e a seta indicando o sentido do fluxo.",
"As soldas também aparecem. E a linha é dividida em spools: as peças que a fábrica monta e numera, para depois levar ao campo.",
"No canto, a lista de material: cada tubo, conexão e válvula, com a quantidade e o código da classe de tubulação. É dali que sai o levantamento de compra.",
"E no carimbo: o número da linha, a classe, a pressão e a temperatura de projeto, a pressão de teste, o isolamento e a pintura.",
"Se a linha não cabe numa folha, uma indicação de continuação aponta o próximo isométrico.",
"Agora, o que eu prometi. Na fábrica, os spools são feitos com precisão. Mas no campo, nada fica exatamente na cota do desenho.",
"Por isso, o projeto prevê soldas de campo: pontos onde o tubo vai com um comprimento extra, que é cortado e ajustado na montagem.",
"E o tamanho do spool também depende do transporte: ele precisa caber no caminhão e passar pelos acessos da obra.",
"Resumindo: eixos e norte, cotas e elevações, componentes, soldas e spools, lista de material e carimbo.",
"Você já montou um spool que não encaixou no campo? Comenta aí. E salva este vídeo para consultar depois.",
"No próximo vídeo: por que processos vem antes de todas as outras disciplinas."];
const IC=Math.cos(Math.PI/6);function iso(e,n,h,ox=540,oy=900,s=70){return[ox+(e-n)*IC*s,oy-(e+n)*.5*s-h*s]}
// main line nodes (e,n,h)
const N=[[-4,0,0],[0,0,0],[0,0,3],[0,2.5,3],[2,4.5,3],[4.5,4.5,3]];
function linePts(ox,oy,s){return N.map(([e,n,h])=>iso(e,n,h,ox,oy,s))}
function drawLine(p,ox=540,oy=900,s=70,cols){const P=linePts(ox,oy,s);for(let k=1;k<P.length;k++){x.strokeStyle=cols?cols[k-1]:INK;x.lineWidth=8;poly(L(P[k-1],P[k]),eo(pr(p,(k-1)/5,k/5)))}return P}
function badge(t,i){if(i<1||i>12)return;const p=i==1?pop(pr(t-S[1][0],S[1][1]-S[1][0]-3.6,S[1][1]-S[1][0]-3.2)):1;if(p<=0)return;x.save();x.translate(790,318);x.scale(p,p);const k=.6+.4*Math.abs(Math.sin(t*2));
 x.fillStyle=BG;x.fillRect(-240,-34,480,68);x.strokeStyle=`rgba(255,106,19,${k})`;x.lineWidth=4;x.strokeRect(-240,-34,480,68);
 x.strokeStyle=OR;x.lineWidth=4;x.strokeRect(-222,-10,26,22);x.beginPath();x.arc(-209,-10,10,Math.PI,0);x.stroke();mono('SOLDA DE CAMPO · NO FINAL',20,10,22,OR,'center',700);x.restore()}
function cotaL(a,b,lab,off=26,col=OR){const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);const nx=-Math.sin(ang)*off,ny=Math.cos(ang)*off;x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(a[0]+nx,a[1]+ny);x.lineTo(b[0]+nx,b[1]+ny);x.stroke();
 x.save();x.translate((a[0]+b[0])/2+nx*1.9,(a[1]+b[1])/2+ny*1.9);let r=ang;if(r>Math.PI/2)r-=Math.PI;if(r<-Math.PI/2)r+=Math.PI;x.rotate(r);mono(lab,0,8,24,col,'center',700);x.restore()}
function sheetFrame(){x.strokeStyle=COTA;x.lineWidth=3;x.strokeRect(90,480,900,760);x.beginPath();x.moveTo(640,1140);x.lineTo(990,1140);x.moveTo(640,1140);x.lineTo(640,1240);x.stroke();mono('ISO-1001-01',815,1200,26,INK,'center',700)}
function northArrow(cx,cy,rot=0){x.save();x.translate(cx,cy);x.rotate(rot);x.strokeStyle=OR;x.lineWidth=4;const d=iso(0,1,0,0,0,50);x.beginPath();x.moveTo(0,0);x.lineTo(d[0],d[1]);x.stroke();x.fillStyle=OR;x.beginPath();x.arc(d[0],d[1],7,0,7);x.fill();mono('N',d[0]-16,d[1]-8,26,OR,'center',700);x.restore()}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.lineCap='round';x.lineJoin='round';x.globalAlpha=1;grid(t);
 let i=S.findIndex(s=>t>=s[0]&&t<s[1]);if(i<0)i=S.length-1;const lt=t-S[i][0],dur=S[i][1]-S[i][0];
 let sh=[0,0];if(i==12)sh=shk(lt,dur*.5,.45,16);
 x.save();x.translate(sh[0],sh[1]);
 const loopP=i==17?pr(lt,dur-1.2,dur-.8):0;
 if(i==0||loopP>0){const ga=i==17?eo(loopP):1;x.globalAlpha=ga;
  x.save();x.translate(540,215);x.fillStyle=OR;font(700,34,'JB');const tw=x.measureText('PARA QUEM TRABALHA COM PROJETOS').width+40;x.fillRect(-tw/2,-38,tw,60);x.fillStyle=BG;x.textAlign='center';x.fillText('PARA QUEM TRABALHA COM PROJETOS',0,4);x.restore();x.globalAlpha=ga;
  const P=drawLine(i==0?pr(lt,0,1.6):1,520,1050,80);if(i==0&&lt>1.4||i==17){cotaL(P[0],P[1],'10 000',30);cotaL(P[2],P[3],'500',-30)}
  const sp=i==0?pr(lt,2.4,2.7):1;stamp(540,520,'FORA DE ESCALA',sp,-.08,70);x.globalAlpha=1}
 if(i==1){head([['Isométrico:',INK],['da fábrica à obra.',OR]],440,84,pr(lt,0,.4));[['FÁBRICA',300],['OBRA',780]].forEach(([l,X],k)=>{const q=pop(pr(lt,.6+k*.5,1+k*.5));if(q<=0)return;x.save();x.translate(X,840);x.scale(q,q);x.strokeStyle=k?OR:INK;x.lineWidth=6;
   if(!k){x.beginPath();x.moveTo(-120,100);x.lineTo(-120,-20);x.lineTo(-60,10);x.lineTo(-60,-20);x.lineTo(0,10);x.lineTo(0,-20);x.lineTo(60,10);x.lineTo(60,-80);x.lineTo(100,-80);x.lineTo(100,100);x.closePath();x.stroke()}
   else{x.beginPath();x.moveTo(-100,100);x.lineTo(-100,-100);x.lineTo(100,-100);x.moveTo(-100,-60);x.lineTo(60,-100);x.moveTo(60,-100);x.lineTo(60,-20);x.stroke();x.strokeRect(30,-20,60,40)}x.restore();mono(l,X,1000,30,k?OR:INK,'center',700)});arrowTo(420,840,640,840,COTA,5,eo(pr(lt,1.4,2)))}
 if(i==2){const f=eio(pr(lt,.6,2.4));x.save();x.translate(540,860);x.scale(1,1-.0*f);x.restore();sheetFrame();x.globalAlpha=1-f*.0;
  if(f<1){x.globalAlpha=1-f;x.strokeStyle=COTA;x.lineWidth=5;shapes([L(iso(-2,-1,0,540,960),iso(-2,-1,4,540,960)),L(iso(3,-1,0,540,960),iso(3,-1,4,540,960)),L(iso(-2,-1,3,540,960),iso(3,-1,3,540,960))],1);x.globalAlpha=1}
  drawLine(pr(lt,1.4,3),500,1000,70);mono('UMA LINHA · DO INÍCIO AO FIM',540,440,32,OR,'center',700);x.globalAlpha=eo(pr(lt,dur*.7,dur));mono('GERADO DO MODELO 3D',540,1290,26,COTA,'center',700);x.globalAlpha=1}
 if(i==3){mono('OS EIXOS',540,440,40,OR,'center',700);const o=[540,960];const ax=[['L',iso(4,0,0,540,960,90)],['N',iso(0,4,0,540,960,90)],['↑',iso(0,0,4,540,960,90)]];
  ax.forEach(([l,p],k)=>{const q=eo(pr(lt,.4+k*.6,1+k*.6));x.strokeStyle=k==2?INK:OR;x.lineWidth=6;poly(L(o,p),q);if(q>=1){mono(l,p[0]+(k==1?-30:30),p[1]-14,40,k==2?INK:OR,'center',700)}});
  if(lt>dur*.35){x.strokeStyle=COTA;x.lineWidth=2;x.setLineDash([8,8]);x.beginPath();x.moveTo(300,960);x.lineTo(800,960);x.stroke();x.setLineDash([]);x.beginPath();x.arc(540,960,120,-Math.PI/6,0);x.stroke();mono('30°',690,935,28,INK,'left',700);x.beginPath();x.arc(540,960,120,Math.PI,Math.PI*7/6);x.stroke();mono('30°',370,935,28,INK,'right',700)}
  const na=pr(lt,dur*.7,dur*.7+.6);if(na>0)northArrow(860,600,(1-eo(na))*3)}
 if(i==4){mono('O QUE VALE SÃO AS COTAS',540,440,36,OR,'center',700);[['10 000 mm',INK],['500 mm',OR]].forEach(([l,c],k)=>{const Y=640+k*300;const q=eo(pr(lt,.3+k*.6,1+k*.6));x.strokeStyle=INK;x.lineWidth=10;poly(L([200,Y],[880,Y]),q);if(q>=1)cotaL([200,Y],[880,Y],l,-40,c)});
  x.globalAlpha=eo(pr(lt,dur*.6,dur*.6+.5));mono('MESMO TAMANHO NO PAPEL',540,1180,32,COTA,'center',700);x.globalAlpha=1}
 if(i==5){sheetFrame();const P=drawLine(1,500,1000,70);const labs=['4 000','3 000','2 500','2 830','2 500'];for(let k=1;k<P.length;k++){if(lt>.4+k*.6)cotaL(P[k-1],P[k],labs[k-1],k==2?-30:28)}
  if(lt>dur*.55){[[P[1],'EL +100,500'],[P[3],'EL +103,500']].forEach(([p,l],k)=>{x.fillStyle=INK;x.beginPath();x.arc(p[0],p[1],7,0,7);x.fill();mono(l,p[0]+(k?40:-30),p[1]+(k?-20:50),22,INK,k?'left':'right',700)})}
  if(lt>dur*.75){mono('N 1 250 / L 830',P[0][0],P[0][1]+40,22,COTA,'center',700)}mono('COTAS · ELEVAÇÕES · COORDENADAS',540,440,30,OR,'center',700);mono('VALORES ILUSTRATIVOS',540,1290,20,COTA,'center',700)}
 if(i==6){mono('DESVIO FORA DOS EIXOS',540,440,36,OR,'center',700);const a=iso(0,0,0,440,1020,110),b=iso(2,2,0,440,1020,110),c=iso(0,2,0,440,1020,110);
  x.strokeStyle=INK;x.lineWidth=10;poly(L(iso(-2,0,0,440,1020,110),a),1);poly(L(a,b),eo(pr(lt,.3,1)));poly(L(b,iso(2,4,0,440,1020,110)),eo(pr(lt,.9,1.4)));
  const h=pr(lt,1.4,2.4);if(h>0){x.save();x.beginPath();x.moveTo(...a);x.lineTo(...b);x.lineTo(...c);x.closePath();x.clip();x.strokeStyle=OR;x.lineWidth=3;x.globalAlpha=eo(h);for(let k=-40;k<40;k++){x.beginPath();x.moveTo(a[0]+k*16,a[1]-300);x.lineTo(a[0]+k*16+300,a[1]+300);x.stroke()}x.restore();x.globalAlpha=1;
   x.strokeStyle=OR;x.lineWidth=3;x.beginPath();x.moveTo(...a);x.lineTo(...c);x.lineTo(...b);x.stroke()}mono('HACHURA = PLANO DO DESVIO',540,1220,30,OR,'center',700)}
 if(i==7){const P=drawLine(1,500,1000,70);mono('COMPONENTES',540,440,40,OR,'center',700);const items=[['CURVA',P[1]],['TÊ',[(P[2][0]+P[3][0])/2,(P[2][1]+P[3][1])/2]],['REDUÇÃO',[(P[4][0]+P[5][0])/2,(P[4][1]+P[5][1])/2]],['FLANGE',P[5]],['VÁLVULA',[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2]]];
  items.forEach(([l,p],k)=>{const st=.3+k*dur*.14;const q=pop(pr(lt,st,st+.35));if(q<=0)return;x.save();x.translate(p[0],p[1]);x.scale(q,q);x.strokeStyle=OR;x.lineWidth=4;
   if(l=='VÁLVULA'){valve(0,0,'gate',.9)}else if(l=='TÊ'){x.beginPath();x.moveTo(0,0);x.lineTo(-40,-24);x.stroke();x.beginPath();x.arc(0,0,8,0,7);x.fillStyle=OR;x.fill()}else if(l=='FLANGE'){x.beginPath();x.moveTo(-10,-22);x.lineTo(10,22);x.moveTo(-18,-14);x.lineTo(2,30);x.stroke()}else if(l=='REDUÇÃO'){x.beginPath();x.moveTo(-20,-18);x.lineTo(20,-8);x.lineTo(20,8);x.lineTo(-20,18);x.closePath();x.stroke()}else{x.beginPath();x.arc(0,0,18,0,7);x.stroke()}
   x.restore();mono(l,p[0]+30,p[1]-30,24,INK,'left',700)});
  if(lt>dur*.8){const u=((lt*.5)%1);const k=Math.floor(u*5),f=u*5-k;const P2=linePts(500,1000,70);const px=P2[k][0]+(P2[k+1][0]-P2[k][0])*f,py=P2[k][1]+(P2[k+1][1]-P2[k][1])*f;x.fillStyle=OR;x.beginPath();x.arc(px,py,12,0,7);x.fill();mono('→ FLUXO',540,1230,30,OR,'center',700)}}
 if(i==8){mono('SOLDAS E SPOOLS',540,440,40,OR,'center',700);const cols=[INK,INK,OR,OR,'#7FB3C2'];const sep=eio(pr(lt,dur*.55,dur*.85));
  const P=linePts(500,1000,70);const grp=[[0,1],[1,2,3],[3,4,5]];const off=[[-30,20],[0,-30],[30,10]];const gc=[INK,OR,'#7FB3C2'];
  grp.forEach((g,gi)=>{x.save();x.translate(off[gi][0]*sep,off[gi][1]*sep);x.strokeStyle=lt>dur*.35?gc[gi]:INK;x.lineWidth=8;x.beginPath();g.forEach((n,j)=>j?x.lineTo(...P[n]):x.moveTo(...P[n]));x.stroke();
   if(lt>dur*.35){const m=P[g[Math.floor(g.length/2)]];mono('S'+(gi+1),m[0]+30,m[1]-20,30,gc[gi],'left',700)}x.restore()});
  if(lt>dur*.15){[P[1],P[3],P[2],P[4]].forEach(p=>{x.fillStyle=INK;x.beginPath();x.arc(p[0],p[1],9,0,7);x.fill()})}mono('● SOLDA DE FÁBRICA',540,1230,26,COTA,'center',700)}
 if(i==9){mono('LISTA DE MATERIAL',540,440,40,OR,'center',700);box(110,490,860,90,OR,3,'rgba(255,106,19,.15)');[['ITEM',170],['DESCRIÇÃO',470],['QTD',850]].forEach(([h,X])=>mono(h,X,548,26,INK,'center',700));
  const rows=[['1','Tubo 6" Sch 40 · A1A','12,4 m'],['2','Curva 90° 6" · A1A','3'],['3','Tê 6" · A1A','1'],['4','Redução 6"×4" · A1A','1'],['5','Válvula gaveta 6" · A1A','1'],['6','Flange 6" 150# · A1A','2']];
  rows.forEach((r,k)=>{const q=eo(pr(lt,.4+k*.45,.8+k*.45));if(q<=0)return;x.globalAlpha=q;const Y=580+k*90;box(110,Y,860,90,COTA,2,BG);mono(r[0],170,Y+56,26,OR,'center',700);font(700,30);x.fillStyle=INK;x.textAlign='left';x.fillText(r[1],250,Y+56);mono(r[2],850,Y+56,26,INK,'center',700);x.globalAlpha=1});
  const c=pr(lt,dur*.8,dur*.8+.4);if(c>0)chip(540,1200,'→ COMPRAS (MTO)',OR,pop(c),460)}
 if(i==10){mono('CARIMBO',540,440,40,OR,'center',700);box(110,490,860,700,INK,4,BG);const f=[['LINHA','6"-P-1001-A1A'],['CLASSE','A1A'],['P / T DE PROJETO','10 bar / 150 °C'],['PRESSÃO DE TESTE','15 bar'],['ISOLAMENTO','térmico, 50 mm'],['PINTURA','sistema P-02']];
  f.forEach(([a,b],k)=>{const q=eo(pr(lt,.3+k*dur*.13,.7+k*dur*.13));if(q<=0)return;x.globalAlpha=q;const Y=560+k*105;mono(a,150,Y+20,24,COTA,'left',700);font(700,40);x.fillStyle=k==0?OR:INK;x.textAlign='right';x.fillText(b,930,Y+24);x.strokeStyle='rgba(157,183,191,.3)';x.lineWidth=1;x.beginPath();x.moveTo(140,Y+56);x.lineTo(940,Y+56);x.stroke();x.globalAlpha=1});mono('VALORES ILUSTRATIVOS',540,1240,20,COTA,'center',700)}
 if(i==11){const f=eio(pr(lt,dur*.45,dur*.45+1));x.save();x.translate(-1000*f,0);sheetFrame();drawLine(1,500,1000,70);const p=iso(4.5,4.5,3,500,1000,70);x.strokeStyle=OR;x.lineWidth=4;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p[0]+80,p[1]-40);x.stroke();mono('CONT. ISO-1001-02',p[0]+90,p[1]-50,24,OR,'left',700);x.restore();
  if(f>0){x.save();x.translate(1000*(1-f),0);sheetFrame();mono('ISO-1001-02',540,560,40,OR,'center',700);x.strokeStyle=INK;x.lineWidth=8;poly(L(iso(-3,0,0,500,1000,70),iso(2,0,0,500,1000,70),iso(2,3,0,500,1000,70)),1);x.restore()}mono('CONTINUAÇÃO',540,440,40,OR,'center',700)}
 if(i==12){const op=pop(pr(lt,0,.4));x.save();x.translate(540,440);x.scale(op,op);x.fillStyle=OR;font(700,40,'JB');const tw=x.measureText('SOLDA DE CAMPO').width+40;x.fillRect(-tw/2,-44,tw,64);x.fillStyle=BG;x.textAlign='center';x.fillText('SOLDA DE CAMPO',0,2);x.restore();
  head([['Fábrica: precisão.',INK],['Campo: nada encaixa.',OR]],600,64,pr(lt,.3,.9));const g=60;x.strokeStyle=INK;x.lineWidth=10;x.beginPath();x.moveTo(100,1000);x.lineTo(500,1000);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(500,960);x.lineTo(500,1040);x.stroke();
  const sl=eio(pr(lt,1,2));x.save();x.translate(-g*sl*0,0);x.strokeStyle=OR;x.lineWidth=10;x.beginPath();x.moveTo(500+g,1000);x.lineTo(980,1000);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(500+g,960);x.lineTo(500+g,1040);x.stroke();x.restore();
  if(lt>dur*.5){cotaL([500,1000],[560,1000],'VÃO',-50,'#FF5A3C');mono('✕ NÃO ENCAIXA',540,1150,36,'#FF5A3C','center',700)}}
 if(i==13){mono('COMPRIMENTO EXTRA',540,440,40,OR,'center',700);const cut=pr(lt,dur*.5,dur*.7);x.strokeStyle=INK;x.lineWidth=10;x.beginPath();x.moveTo(100,900);x.lineTo(500,900);x.stroke();
  const ext=80*(1-eo(cut));x.strokeStyle=OR;x.beginPath();x.moveTo(500-ext,880);x.lineTo(980,880+0);x.stroke();if(cut<1){x.fillStyle='rgba(255,106,19,.3)';x.fillRect(500-ext,860,ext,40);mono('+ SOBRA',500-ext/2,840,24,OR,'center',700)}
  if(cut>0&&cut<1){x.strokeStyle=INK;x.lineWidth=4;const sx=500;for(let k=0;k<6;k++){x.beginPath();x.moveTo(sx-10+k*4,820+Math.sin(t*30+k)*6);x.lineTo(sx-10+k*4,960);x.stroke()}}
  if(cut>=1){x.fillStyle=OR;x.beginPath();x.moveTo(500,870);x.lineTo(516,900);x.lineTo(484,900);x.closePath();x.fill();mono('SOLDA DE CAMPO ✓',500,1010,30,OR,'center',700)}mono('CORTADO E AJUSTADO NA MONTAGEM',540,1200,28,COTA,'center',700)}
 if(i==14){mono('SPOOL × TRANSPORTE',540,440,40,OR,'center',700);const q=eio(pr(lt,.3,1.5));x.save();x.translate(-400*(1-q),0);x.strokeStyle=INK;x.lineWidth=5;x.strokeRect(160,860,620,60);x.strokeRect(780,800,180,120);x.beginPath();x.arc(260,950,34,0,7);x.stroke();x.beginPath();x.arc(660,950,34,0,7);x.stroke();x.beginPath();x.arc(890,950,34,0,7);x.stroke();
  x.strokeStyle=OR;x.lineWidth=12;x.beginPath();x.moveTo(180,840);x.lineTo(740,840);x.lineTo(740,760);x.stroke();x.restore();if(q>=1){cotaL([180,840],[740,840],'COMPR. MÁX.',-70,OR)}
  if(lt>dur*.6){x.strokeStyle=COTA;x.lineWidth=6;x.beginPath();x.moveTo(140,1180);x.lineTo(140,1060);x.lineTo(500,1060);x.lineTo(500,1180);x.stroke();mono('ACESSO DA OBRA',320,1220,24,COTA,'center',700)}}
 if(i==15){head([['Resumindo:',INK]],420,84,pr(lt,0,.4));['Eixos e norte','Cotas e elevações','Componentes','Soldas e spools','Lista de material e carimbo'].forEach((l,k)=>{const st=.3+k*dur*.14;const q=eo(pr(lt,st,st+.4));if(q<=0)return;const Y=520+k*135;x.globalAlpha=q;
   box(90+(1-q)*-200,Y,900,110,OR,5,'rgba(255,106,19,.12)');check(170+(1-q)*-200,Y+55,1.1,OR,1);font(700,48);x.fillStyle=INK;x.textAlign='left';x.fillText(l,250+(1-q)*-200,Y+72)});x.globalAlpha=1}
 if(i==16){const spl=dur*.55;if(lt<spl){head([['Já montou um spool',INK],['que não encaixou?',OR]],440,76,pr(lt,0,.5));bubble(540,900,pop(pr(lt,.8,1.2))*(1+.04*Math.sin(lt*5)),lt)}
  else{const l2=lt-spl;head([['Salva para',INK],['consultar depois.',OR]],420,84,pr(l2,0,.4));bookmark(540,830,eio(pr(l2,.3,1.1)))}}
 if(i==17&&loopP<=0){const out=1-pr(lt,dur-1.6,dur-1.2);x.globalAlpha=out;x.save();x.translate(540,400);x.fillStyle=OR;font(700,34,'JB');const tw=x.measureText('PRÓXIMO EPISÓDIO').width+40;x.fillRect(-tw/2,-40,tw,60);x.fillStyle=BG;x.textAlign='center';x.fillText('PRÓXIMO EPISÓDIO',0,2);x.restore();
  x.globalAlpha=out;head([['Por que processos',INK],['vem primeiro.',OR]],540,76,pr(lt,.2,.8));x.globalAlpha=out;box(390,740,300,90,OR,5,'rgba(255,106,19,.18)');mono('PROCESSOS',540,798,32,INK,'center',700);
  ['MECÂNICA','TUBULAÇÃO','ELÉTRICA'].forEach((l,k)=>{const q=eo(pr(lt,.8+k*.3,1.2+k*.3));x.globalAlpha=out*q;box(130+k*290,940,240,80,INK,3,BG);mono(l,250+k*290,990,22,INK,'center',700);x.strokeStyle=COTA;x.lineWidth=3;x.beginPath();x.moveTo(540,830);x.lineTo(250+k*290,940);x.stroke()});x.globalAlpha=1}
 badge(t,i);
 x.restore();carimbo(t);caption(t)};
