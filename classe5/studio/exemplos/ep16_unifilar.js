const CAP=["Este disjuntor tinha a corrente certa para o motor. E mesmo assim, foi destruído no primeiro curto-circuito.", "Se você trabalha com projeto, o aviso estava no diagrama unifilar. E no final, eu te conto qual número era.", "O unifilar é o mapa da energia da planta. Numa folha, ele mostra o caminho da energia: da entrada da concessionária até cada motor.", "Ele se chama unifilar porque usa uma linha só. O sistema tem três fases, mas o desenho mostra um único traço, para ficar legível.", "Leia de cima para baixo. No topo, fica a entrada em média tensão. Por exemplo, 13,8 kV.", "Logo abaixo, o transformador, desenhado com dois círculos. Ao lado dele: a potência, as tensões de entrada e de saída, e a impedância, em porcentagem.", "Depois vem o barramento, a linha grossa. É dele que saem todos os circuitos. E repare no número escrito junto dele: a corrente de curto-circuito, em quiloampères.", "Cada saída tem um disjuntor, o quadradinho. Ele protege o cabo e o equipamento, e abre o circuito quando a corrente passa do limite.", "Mais abaixo, o centro de controle de motores, o CCM. Cada gaveta alimenta um motor, com a potência escrita ao lado do círculo com a letra M.", "Com o unifilar, a elétrica monta a lista de cargas, dimensiona os cabos e calcula o curto-circuito em cada barramento.", "E faz a seletividade: se dá defeito num motor, só o disjuntor daquele motor abre. O resto da planta continua funcionando.", "Sem seletividade, um defeito pequeno desarma o disjuntor geral, e a fábrica inteira para.", "Por isso o unifilar muda junto com o projeto. Entrou um motor novo, ou o transformador cresceu? Os estudos precisam ser refeitos.", "Agora, o que eu prometi. Todo disjuntor tem dois números: a corrente nominal, e a capacidade de interrupção, em quiloampères.", "A corrente nominal estava certa. Mas a capacidade de interrupção era de 25 kA, e o curto no barramento chegava a 32. O disjuntor não conseguiu abrir.", "Resumindo: leia de cima para baixo, da fonte até a carga. Confira a tensão, a potência e o curto de cada barramento. E a capacidade de interrupção sempre acima do curto.", "Você já precisou ler um unifilar no seu projeto? Comenta aí. E salva este vídeo para consultar depois.", "No próximo vídeo: a PSV, a válvula de segurança que salva a planta."];
const RED='#FF5A3C';
function tagTop(txt,y=215,s=34,col=OR){x.save();x.translate(540,y);x.fillStyle=col;font(700,s,'JB');const tw=x.measureText(txt).width+40;x.fillRect(-tw/2,-s-4,tw,s*1.75);x.fillStyle=BG;x.textAlign='center';x.fillText(txt,0,s*.12);x.restore()}
function badge(t,i){if(i<1||i>12)return;const p=i==1?pop(pr(t-S[1][0],S[1][1]-S[1][0]-3.2,S[1][1]-S[1][0]-2.8)):1;if(p<=0)return;x.save();x.translate(790,318);x.scale(p,p);const k=.6+.4*Math.abs(Math.sin(t*2));
 x.fillStyle=BG;x.fillRect(-230,-34,460,68);x.strokeStyle=`rgba(255,106,19,${k})`;x.lineWidth=4;x.strokeRect(-230,-34,460,68);
 x.strokeStyle=OR;x.lineWidth=4;x.strokeRect(-212,-10,26,22);x.beginPath();x.arc(-199,-10,10,Math.PI,0);x.stroke();mono('QUAL NÚMERO · NO FINAL',20,10,22,OR,'center',700);x.restore()}
function xmark(cx,cy,s,col=RED){x.strokeStyle=col;x.lineWidth=10*s;x.beginPath();x.moveTo(cx-40*s,cy-40*s);x.lineTo(cx+40*s,cy+40*s);x.moveTo(cx+40*s,cy-40*s);x.lineTo(cx-40*s,cy+40*s);x.stroke()}
function vl(X,y1,y2,col,lw=5){x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(X,y1);x.lineTo(X,y2);x.stroke()}
function brk(cx,cy,s,col,open=false){const h=20*s;x.fillStyle=BG;x.fillRect(cx-h,cy-h,2*h,2*h);x.strokeStyle=col;x.lineWidth=Math.max(4,2.5*s);x.strokeRect(cx-h,cy-h,2*h,2*h);
 if(open){x.beginPath();x.moveTo(cx-h*.6,cy+h*.6);x.lineTo(cx+h*.6,cy-h*.6);x.stroke()}}
function trafo(cx,cy,r,col){x.strokeStyle=col;x.lineWidth=Math.max(4,r/12);x.beginPath();x.arc(cx,cy-r*.6,r,0,7);x.stroke();x.beginPath();x.arc(cx,cy+r*.6,r,0,7);x.stroke()}
function motC(cx,cy,r,col){x.fillStyle=BG;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.strokeStyle=col;x.lineWidth=Math.max(4,r/10);x.stroke();font(700,r*.9);x.fillStyle=col;x.textAlign='center';x.fillText('M',cx,cy+r*.32)}
function bolt(cx,cy,s,col){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle=col;x.beginPath();x.moveTo(10,-60);x.lineTo(-25,5);x.lineTo(0,5);x.lineTo(-12,60);x.lineTo(28,-12);x.lineTo(3,-12);x.lineTo(18,-60);x.closePath();x.fill();x.restore()}
function sparks(cx,cy,r,t,col=RED){x.strokeStyle=col;x.lineWidth=4;for(let k=0;k<10;k++){const a=k*.63+t*3,r1=r*(.8+.3*Math.sin(t*20+k)),r2=r1+30;x.beginPath();x.moveTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);x.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2);x.stroke()}}
// unifilar completo: o = {hl, dead, fault, fp, openF, openG}
function diag(p,o={}){const cx=540,ga=x.globalAlpha;const dead=o.dead||0;
 const C=(part)=>o.hl==part?OR:INK;const A=(a,b)=>eo(pr(p,a,b));
 const seg=(q,f)=>{if(q<=0)return;x.globalAlpha=ga*q;f();x.globalAlpha=ga};
 seg(A(0,.12),()=>{mono('CONCESSIONÁRIA',cx,530,22,o.hl=='src'?OR:COTA,'center',700);vl(cx,545,600,C('src'))});
 seg(A(.08,.22),()=>{brk(cx,620,1,C('src'));vl(cx,640,666,INK)});
 seg(A(.18,.36),()=>{trafo(cx,730,40,C('trafo'));vl(cx,794,840,INK)});
 const gOpen=o.openG||0;const dim=1-dead*.65;
 seg(A(.3,.45),()=>{brk(cx,860,1,gOpen>0?RED:INK,gOpen>0);x.globalAlpha=ga*dim;vl(cx,880,930,INK)});
 seg(A(.4,.58),()=>{x.globalAlpha=ga*dim;x.strokeStyle=C('bus');x.lineWidth=12;poly(L([240,930],[840,930]),A(.4,.58))});
 [300,540,780].forEach((X,k)=>{const q=A(.55+k*.1,.75+k*.1);if(q<=0)return;const off=(o.openF==k&&o.fp>0)||dead>0;x.globalAlpha=ga*q*(off&&dead>0?dim:1);
  vl(X,930,960,INK);brk(X,980,1,o.openF==k&&o.fp>0?RED:INK,o.openF==k&&o.fp>0);x.globalAlpha=ga*q*(off?(dead>0?dim:.4):1);vl(X,1000,1050,INK);motC(X,1092,42,INK);
  mono(['37 kW','75 kW','15 kW'][k],X,1175,22,COTA,'center',700);x.globalAlpha=ga});
 if(o.fault!=null&&o.fb>0){const X=[300,540,780][o.fault];x.globalAlpha=ga*cl(o.fb*3);bolt(X+58,1060,.7,RED);x.globalAlpha=ga}}
function hookD(lt,ga,full){const t2=full?lt:9;x.globalAlpha=ga;const f=pr(t2,3.1,3.4);
 x.strokeStyle=INK;x.lineWidth=12;poly(L([180,700],[900,700]),eo(pr(t2,0,.5)));mono('BARRA 440 V',190,670,24,COTA,'left',700);
 const a=eo(pr(t2,.3,.8));if(a>0){x.globalAlpha=ga*a;vl(540,700,766,INK);vl(540,854,960,INK);brk(540,810,2.2,f>0?RED:INK,false);motC(540,1012,52,INK);
  mono('250 A',650,805,44,f>0?RED:INK,'left',700);if(t2>1.2)check(860,790,1.2,OR,eo(pr(t2,1.2,1.6)));mono('CORRENTE CERTA',650,850,22,COTA,'left',700);x.globalAlpha=ga}
 if(f>0){bolt(540,905,.8,RED);sparks(540,810,70,t2);x.globalAlpha=ga*eo(pr(t2,3.5,3.9));xmark(540,810,1.1);mono('CURTO-CIRCUITO',540,1160,40,RED,'center',700);x.globalAlpha=ga;
  const fl=1-pr(t2,3.1,3.8);if(fl>0){x.fillStyle=`rgba(255,90,60,${.35*fl})`;x.fillRect(0,0,1080,1920)}}
 x.globalAlpha=1}
function cloud(cx,cy,w,h,p){x.strokeStyle=OR;x.lineWidth=4;const n=16;const P=[];for(let k=0;k<=n;k++){const a=k/n*Math.PI*2;P.push([cx+Math.cos(a)*w/2,cy+Math.sin(a)*h/2])}for(let k=0;k<n*p;k++){const [ax,ay]=P[k],[bx,by]=P[k+1];const mx=(ax+bx)/2,my=(ay+by)/2,r=Math.hypot(bx-ax,by-ay)/2,an=Math.atan2(by-ay,bx-ax);x.beginPath();x.arc(mx,my,r,an+Math.PI,an);x.stroke()}}
function tri(cx,cy,n,s=1){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=OR;x.lineWidth=4;x.fillStyle=BG;x.beginPath();x.moveTo(0,-34);x.lineTo(32,22);x.lineTo(-32,22);x.closePath();x.fill();x.stroke();mono(n,0,14,26,OR,'center',700);x.restore()}
function ilu(y=1240){mono('VALORES ILUSTRATIVOS',540,y,20,COTA,'center',700)}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.lineCap='round';x.lineJoin='round';x.globalAlpha=1;grid(t);
 let i=S.findIndex(s=>t>=s[0]&&t<s[1]);if(i<0)i=S.length-1;const lt=t-S[i][0],dur=S[i][1]-S[i][0];
 let sh=[0,0];if(i==0)sh=shk(lt,3.1,1,8);if(i==14)sh=shk(lt,dur*.7,.8,6);if(i==11)sh=shk(lt,1.8,.7,5);
 x.save();x.translate(sh[0],sh[1]);
 const loopP=i==17?pr(lt,dur-1.2,dur-.8):0;
 if(i==0||loopP>0){const ga=i==17?eo(loopP):1;x.globalAlpha=ga;if(i==0)tagTop('PARA QUEM TRABALHA COM PROJETOS');x.globalAlpha=ga;head([['Corrente certa.',INK],['Disjuntor destruído.',OR]],420,76,i==0?pr(lt,0,.4):1);hookD(lt,ga,i==0)}
 if(i==1){head([['Qual número',INK],['avisava?',OR]],440,90,pr(lt,0,.4));hookD(9,.3,false)}
 if(i==2){mono('DIAGRAMA UNIFILAR',540,470,50,OR,'center',700);diag(pr(lt,.2,dur*.75));
  const q=eo(pr(lt,dur*.55,dur*.55+.5));if(q>0){x.globalAlpha=q;arrowTo(150,560,150,1180,OR,6,q);mono('FONTE',190,575,24,OR,'left',700);mono('CARGAS',110,1215,24,OR,'left',700);x.globalAlpha=1}}
 if(i==3){tagTop('UMA LINHA SÓ',450,36);const p3=eo(pr(lt,.3,1.6));['A','B','C'].forEach((l,k)=>{const Y=620+k*80;x.strokeStyle=INK;x.lineWidth=5;poly(L([150,Y],[450,Y]),p3);mono('FASE '+l,150,Y-18,22,COTA,'left',700)});
  mono('SISTEMA REAL',300,560,26,INK,'center',700);const q=pr(lt,dur*.35,dur*.35+.6);if(q>0){arrowTo(480,700,580,700,OR,6,eo(q));x.globalAlpha=eo(q);mono('UNIFILAR',800,560,26,OR,'center',700);x.strokeStyle=OR;x.lineWidth=8;poly(L([620,700],[980,700]),eo(q));
   x.lineWidth=5;[770,800,830].forEach(X=>{x.beginPath();x.moveTo(X-14,724);x.lineTo(X+14,676);x.stroke()});mono('3 FASES',800,780,24,COTA,'center',700);x.globalAlpha=1}
  const c=pr(lt,dur*.62,dur*.62+.4);if(c>0)chip(540,1000,'3 FASES = 1 TRAÇO',OR,pop(c),620)}
 if(i==4){tagTop('LEIA DE CIMA PARA BAIXO',450,34);diag(1,{hl:'src'});const q=eo(pr(lt,.3,1.6));arrowTo(150,540,150,540+600*q,OR,6,q>=1?1:q);
  const m=pr(lt,dur*.55,dur*.55+.5);if(m>0){x.globalAlpha=eo(m);box(640,560,330,120,OR,4,'rgba(255,106,19,.12)');mono('MÉDIA TENSÃO',805,605,22,COTA,'center',700);mono('13,8 kV',805,655,40,OR,'center',700);x.globalAlpha=1}ilu()}
 if(i==5){tagTop('TRANSFORMADOR',450,36);vl(300,560,620,INK);trafo(300,800,90,INK);vl(300,980,1060,INK);mono('13,8 kV',300,545,22,COTA,'center',700);mono('440 V',300,1095,22,COTA,'center',700);
  [['POTÊNCIA','1.500 kVA',dur*.28],['TENSÕES','13,8 kV / 440 V',dur*.42],['IMPEDÂNCIA','Z = 6 %',dur*.7]].forEach(([a,b,st],k)=>{const q=eo(pr(lt,st,st+.4));if(q<=0)return;x.globalAlpha=q;const Y=610+k*170;box(480,Y,500,140,k==2?OR:COTA,k==2?4:2,BG);mono(a,505,Y+45,24,COTA,'left',700);mono(b,505,Y+105,k==1?34:42,k==2?OR:INK,'left',700);x.globalAlpha=1});ilu()}
 if(i==6){tagTop('BARRAMENTO',450,36);vl(540,540,640,INK);x.strokeStyle=INK;x.lineWidth=16;poly(L([140,640],[940,640]),eo(pr(lt,0,.8)));mono('BARRA 440 V',150,610,24,COTA,'left',700);
  [220,380,540,700,860].forEach((X,k)=>{const q=eo(pr(lt,1+k*.4,1.4+k*.4));if(q<=0)return;x.globalAlpha=q;vl(X,640,700,INK);brk(X,720,1,INK);vl(X,740,700+120*q+40,INK);x.globalAlpha=1});
  const c=pr(lt,dur*.62,dur*.62+.4);if(c>0){const pul=.5+.5*Math.abs(Math.sin(lt*3));x.globalAlpha=eo(c);arrowTo(540,1000,540,900,OR,5,1);box(190,1010,700,170,OR,5,`rgba(255,106,19,${.08+.1*pul})`);mono('CORRENTE DE CURTO-CIRCUITO',540,1060,24,COTA,'center',700);mono('Icc = 32 kA',540,1140,56,OR,'center',700);x.globalAlpha=1}ilu(1240)}
 if(i==7){tagTop('DISJUNTOR',450,36);const ex=pr(lt,dur*.7,dur*.7+.3)>0;vl(280,540,740,INK);brk(280,800,3,ex?RED:INK,ex);vl(280,860,1060,ex?'rgba(238,242,239,.3)':INK);
  [['PROTEGE O CABO',dur*.3],['PROTEGE O EQUIPAMENTO',dur*.42]].forEach(([l,st],k)=>{const q=eo(pr(lt,st,st+.4));if(q<=0)return;x.globalAlpha=q;check(470,640+k*90,1,OR,1);mono(l,510,652+k*90,28,INK,'left',700);x.globalAlpha=1});
  const b=pr(lt,dur*.55,dur*.8);if(b>0){const X0=440,Wd=520,v=1.25*eo(b);box(X0,900,Wd,60,COTA,2,BG);x.fillStyle=v>1?RED:OR;x.fillRect(X0+2,902,Math.min(Wd-4,(Wd-4)*v/1.4),56);const lx=X0+Wd/1.4;x.setLineDash([8,8]);vl(lx,880,980,INK,3);x.setLineDash([]);mono('LIMITE',lx,1010,22,INK,'center',700);mono('CORRENTE',X0,870,22,COTA,'left',700)}
  if(ex)stamp(700,1120,'ABRE',pop(pr(lt,dur*.7,dur*.7+.4)),-.1,56)}
 if(i==8){tagTop('CCM · CENTRO DE CONTROLE DE MOTORES',450,26);box(110,540,440,680,INK,4,BG);mono('CCM-01',330,585,26,OR,'center',700);
  [['37 kW'],['75 kW'],['15 kW'],['22 kW']].forEach(([kw],k)=>{const q=eo(pr(lt,.4+k*dur*.14,.8+k*dur*.14));if(q<=0)return;x.globalAlpha=q;const Y=620+k*145;box(130,Y,400,125,COTA,2,'rgba(157,183,191,.06)');mono('GAVETA '+(k+1),150,Y+40,20,COTA,'left',700);brk(460,Y+62,.9,INK);
   x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.moveTo(478,Y+62);x.lineTo(700,Y+62);x.stroke();motC(752,Y+62,48,k==1?OR:INK);mono(kw,820,Y+72,30,k==1?OR:INK,'left',700);x.globalAlpha=1});ilu(1270)}
 if(i==9){x.globalAlpha=eo(pr(lt,0,.4));box(340,520,400,200,OR,5,'rgba(255,106,19,.12)');mono('UNIFILAR',540,605,40,OR,'center',700);mono('ELÉTRICA',540,660,24,COTA,'center',700);x.globalAlpha=1;
  [['LISTA DE','CARGAS',225],['CABOS','',540],['CURTO-','CIRCUITO',855]].forEach(([a,b,X],k)=>{const st=.8+k*dur*.22;const q=eo(pr(lt,st,st+.5));if(q<=0)return;x.globalAlpha=q;arrowTo(540,725,X,905,COTA,4,1);box(X-145,920,290,170,INK,4,BG);mono(a,X,b?995:1020,28,INK,'center',700);if(b)mono(b,X,1040,28,INK,'center',700);check(X,1130,1,OR,eo(pr(lt,st+.3,st+.7)));x.globalAlpha=1})}
 if(i==10){tagTop('COM SELETIVIDADE',450,36);const fb=pr(lt,1.4,1.8),fo=pr(lt,dur*.4,dur*.4+.2);diag(1,{fault:1,fb:fb,openF:1,fp:fo});
  if(fo>0){x.globalAlpha=eo(pr(lt,dur*.55,dur*.55+.4));mono('PAROU',540,1230,26,RED,'center',700);mono('CONTINUA',300,1230,26,OR,'center',700);mono('CONTINUA',780,1230,26,OR,'center',700);x.globalAlpha=1}}
 if(i==11){tagTop('SEM SELETIVIDADE',450,36,RED);const fb=pr(lt,.6,1),g=pr(lt,1.8,2);diag(1,{fault:1,fb:fb,openG:g,dead:g});if(g>0)stamp(540,1240,'FÁBRICA PARADA',pop(pr(lt,2.2,2.6)),-.06,54)}
 if(i==12){tagTop('O UNIFILAR MUDA',450,36);box(90,540,470,560,INK,3,BG);mono('UNIFILAR · REV. 1',325,585,24,OR,'center',700);x.strokeStyle=INK;x.lineWidth=8;x.beginPath();x.moveTo(130,700);x.lineTo(520,700);x.stroke();
  [150,240,330].forEach(X=>{vl(X,700,840,INK,4);motC(X,880,36,INK)});const nq=eo(pr(lt,.6,1.2));if(nq>0){x.globalAlpha=nq;vl(460,700,840,OR,4);motC(460,880,36,OR);mono('NOVO',460,950,20,OR,'center',700);x.globalAlpha=1}
  const cp=pr(lt,1.4,2.4);if(cp>0)cloud(460,870,130,190,eo(cp));if(lt>2.4)tri(530,1020,'1',pop(pr(lt,2.4,2.8)));
  ['CURTO-CIRCUITO','SELETIVIDADE','CABOS'].forEach((l,k)=>{const st=dur*.55+k*.5;const q=eo(pr(lt,st,st+.4));if(q<=0)return;x.globalAlpha=q;const Y=600+k*190;arrowTo(565,820,620,Y+60,COTA,3,1);box(630,Y,360,120,OR,4,'rgba(255,106,19,.10)');mono(l,810,Y+52,24,INK,'center',700);mono('REFAZER',810,Y+92,20,OR,'center',700);x.globalAlpha=1})}
 if(i==13){const op=pop(pr(lt,0,.4));x.save();x.translate(540,440);x.scale(op,op);x.fillStyle=OR;font(700,40,'JB');const tw=x.measureText('O NÚMERO').width+44;x.fillRect(-tw/2,-46,tw,66);x.fillStyle=BG;x.textAlign='center';x.fillText('O NÚMERO',0,2);x.restore();
  vl(230,560,740,INK);brk(230,800,3,INK);vl(230,860,1100,INK);
  [['CORRENTE NOMINAL','250 A',dur*.3,INK],['CAPACIDADE DE INTERRUPÇÃO','? kA',dur*.6,OR]].forEach(([a,b,st,c],k)=>{const q=eo(pr(lt,st,st+.4));if(q<=0)return;x.globalAlpha=q;const Y=600+k*260;box(400,Y,590,210,c,c==OR?5:3,c==OR?'rgba(255,106,19,.12)':BG);mono(a,425,Y+55,24,COTA,'left',700);mono(b,425,Y+150,64,c,'left',700);if(k==0)check(900,Y+125,1.3,OR,1);x.globalAlpha=1});ilu()}
 if(i==14){const q0=eo(pr(lt,0,.4));x.globalAlpha=q0;box(140,500,800,90,COTA,2,BG);mono('CORRENTE NOMINAL · 250 A',180,557,28,INK,'left',700);check(890,545,1,OR,1);x.globalAlpha=1;
  const X0=140,sc=800/40;[['CURTO NO BARRAMENTO',32,INK,dur*.2],['CAPACIDADE DO DISJUNTOR',25,RED,dur*.38]].forEach(([l,v,c,st],k)=>{const q=eo(pr(lt,st,st+.8));if(q<=0)return;const Y=700+k*190;x.globalAlpha=Math.min(1,q*2);mono(l,X0,Y-20,24,COTA,'left',700);x.fillStyle=c;x.fillRect(X0,Y,v*sc*q,80);mono(Math.round(v*q)+' kA',X0+v*sc*q+16,Y+55,36,c,'left',700);x.globalAlpha=1});
  const r=pr(lt,dur*.62,dur*.62+.4);if(r>0){x.globalAlpha=eo(r);x.setLineDash([10,10]);vl(X0+32*sc,660,990,OR,3);x.setLineDash([]);mono('25 kA < 32 kA',540,1100,60,RED,'center',700);mono('O DISJUNTOR NÃO CONSEGUIU ABRIR',540,1170,28,RED,'center',700);x.globalAlpha=1}ilu(1250)}
 if(i==15){head([['Resumindo:',INK]],420,84,pr(lt,0,.4));['De cima para baixo','Tensão e potência','Curto de cada barra','Interrupção > curto'].forEach((l,k)=>{const st=.3+k*dur*.2;const q=eo(pr(lt,st,st+.4));if(q<=0)return;const Y=530+k*150;x.globalAlpha=q;
   box(90+(1-q)*-200,Y,900,120,OR,5,'rgba(255,106,19,.12)');check(170+(1-q)*-200,Y+60,1.1,OR,1);font(700,46);x.fillStyle=INK;x.textAlign='left';x.fillText(l,250+(1-q)*-200,Y+76)});x.globalAlpha=1}
 if(i==16){const a1=dur*.55;if(lt<a1){head([['Já precisou ler',INK],['um unifilar?',OR]],440,76,pr(lt,0,.5));bubble(540,880,pop(pr(lt,.6,1))*(1+.04*Math.sin(lt*5)),lt)}
  else{const l2=lt-a1;head([['Salva para',INK],['consultar depois.',OR]],420,84,pr(l2,0,.4));bookmark(540,830,eio(pr(l2,.3,1.1)))}}
 if(i==17&&loopP<=0){const out=1-pr(lt,dur-1.6,dur-1.2);x.globalAlpha=out;tagTop('PRÓXIMO EPISÓDIO',440);x.globalAlpha=out;head([['PSV:',INK],['a válvula que',OR],['salva a planta.',OR]],560,70,pr(lt,0,.6));x.globalAlpha=out;
  const q=eo(pr(lt,.6,1.6));x.globalAlpha=out*q;x.strokeStyle=INK;x.lineWidth=5;vessel(540,1080,220,300);vl(540,930,880,INK);x.strokeStyle=OR;valve(540,860,'psv',1.4);
  x.strokeStyle=OR;x.lineWidth=4;for(let k=0;k<3;k++){const ph=(lt*1.2+k/3)%1;x.globalAlpha=out*q*(1-ph);x.beginPath();x.arc(600+ph*120,860,10+ph*20,0,7);x.stroke()}x.globalAlpha=1}
 badge(t,i);
 x.restore();carimbo(t);caption(t)};