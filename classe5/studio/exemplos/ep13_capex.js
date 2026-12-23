const CAP=["A bomba mais barata da cotação pode custar 1 milhão de reais a mais.",
"Parece exagero, mas é conta simples. E no final, eu te mostro quando o mais barato é, sim, a escolha certa.",
"Todo projeto tem dois custos. O primeiro é o CAPEX: o investimento para construir a planta.",
"Entram aí a engenharia, os equipamentos, os materiais, a construção, o gerenciamento, e a contingência.",
"O segundo é o OPEX: o custo para operar a planta, todos os anos. Energia, matérias-primas, pessoal, manutenção e insumos.",
"O CAPEX é pago uma vez. O OPEX é pago todos os anos, por 20, 30 anos.",
"Vamos ao exemplo. Duas bombas para o mesmo serviço. A bomba A custa 80 mil reais, e tem rendimento de 65%.",
"A bomba B custa 110 mil, e tem rendimento de 78%. 30 mil a mais na compra.",
"Para entregar a mesma energia ao fluido, a bomba A puxa quase 13 kW a mais da rede.",
"Operando 8 mil horas por ano, com energia a 60 centavos o kWh, são mais de 60 mil reais por ano na conta de luz.",
"Ou seja: a diferença de preço se paga em 6 meses. Em 20 anos, são mais de 1 milhão de reais.",
"Por isso, no FEL 2, as alternativas não são comparadas só pelo preço de compra. São comparadas pelo custo do ciclo de vida: o CAPEX, mais o OPEX ao longo de toda a vida da planta, trazido a valor presente.",
"E isso vale para muito mais do que bombas. Um diâmetro de linha maior perde menos carga. Um isolamento melhor perde menos calor. Um material mais nobre dura mais, sem trocar.",
"Mas o mais caro também não vence sempre. Cada real a mais no CAPEX precisa se pagar no OPEX.",
"Agora, o que eu prometi. O mais barato vence quando o equipamento opera pouco, quando a planta tem vida curta, ou quando o capital disponível é o limite do projeto.",
"Resumindo: CAPEX é construir, OPEX é operar. Compare as alternativas pelo ciclo de vida, faça a conta da energia, e só escolha o barato quando a conta mostrar que ele vence.",
"Na sua empresa, a decisão de compra olha o ciclo de vida, ou só o menor preço? Comenta aí. E salva este vídeo para consultar depois.",
"No próximo vídeo: a disciplina de mecânica, que transforma folhas de dados em equipamentos que podem ser comprados."];
const RED='#FF5A3C';
function tagTop(txt,y=215,s=34){x.save();x.translate(540,y);x.fillStyle=OR;font(700,s,'JB');const tw=x.measureText(txt).width+40;x.fillRect(-tw/2,-s-4,tw,s*1.75);x.fillStyle=BG;x.textAlign='center';x.fillText(txt,0,s*.12);x.restore()}
function badge(t,i){if(i<1||i>13)return;const p=i==1?pop(pr(t-S[1][0],S[1][1]-S[1][0]-3.4,S[1][1]-S[1][0]-3)):1;if(p<=0)return;x.save();x.translate(780,318);x.scale(p,p);const k=.6+.4*Math.abs(Math.sin(t*2));
 x.fillStyle=BG;x.fillRect(-250,-34,500,68);x.strokeStyle=`rgba(255,106,19,${k})`;x.lineWidth=4;x.strokeRect(-250,-34,500,68);
 x.strokeStyle=OR;x.lineWidth=4;x.strokeRect(-232,-10,26,22);x.beginPath();x.arc(-219,-10,10,Math.PI,0);x.stroke();mono('QUANDO O BARATO VENCE · NO FINAL',20,10,19,OR,'center',700);x.restore()}
function pump(cx,cy,s,col){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=col;x.lineWidth=6;x.beginPath();x.arc(0,0,70,0,7);x.stroke();x.beginPath();x.moveTo(40,-58);x.lineTo(40,-130);x.moveTo(70,-48);x.lineTo(70,-130);x.stroke();x.beginPath();x.moveTo(-200,0);x.lineTo(-70,0);x.stroke();x.beginPath();x.moveTo(-60,90);x.lineTo(60,70);x.moveTo(-90,110);x.lineTo(90,110);x.stroke();x.beginPath();x.moveTo(-20,-20);x.lineTo(30,0);x.lineTo(-20,20);x.closePath();x.stroke();x.restore()}
function xmark(cx,cy,s,col=RED){x.strokeStyle=col;x.lineWidth=10*s;x.beginPath();x.moveTo(cx-40*s,cy-40*s);x.lineTo(cx+40*s,cy+40*s);x.moveTo(cx+40*s,cy-40*s);x.lineTo(cx-40*s,cy+40*s);x.stroke()}
function money(v){return 'R$ '+v.toLocaleString('pt-BR')}
function pumpsHook(lt,ga,full){x.globalAlpha=ga;[['A',300,'R$ 80 mil'],['B',780,'R$ 110 mil']].forEach(([l,cx,p],k)=>{pump(cx+40,820,.9,k?INK:OR);mono('BOMBA '+l,cx,1000,34,INK,'center',700);mono(p,cx,1060,36,k?INK:OR,'center',700)});
 if(full){const c=lt>1.4&&lt<2.6;if(c)check(300,600,1.6,OR,1);if(lt>=2.6)xmark(300,600,1);const q=eo(pr(lt,2.8,4));if(q>0){mono('+ R$ '+(1.2*q).toFixed(1).replace('.',',')+' MI',540,1200,72,RED,'center',700)}}
 else{xmark(300,600,1);mono('+ R$ 1,2 MI',540,1200,72,RED,'center',700)}x.globalAlpha=1}
window.render=function(t){x.setTransform(1,0,0,1,0,0);x.lineCap='round';x.lineJoin='round';x.globalAlpha=1;grid(t);
 let i=S.findIndex(s=>t>=s[0]&&t<s[1]);if(i<0)i=S.length-1;const lt=t-S[i][0],dur=S[i][1]-S[i][0];
 let sh=[0,0];if(i==0)sh=shk(lt,2.6,.4,12);if(i==10)sh=shk(lt,dur*.75,.35,10);
 x.save();x.translate(sh[0],sh[1]);
 const loopP=i==17?pr(lt,dur-1.2,dur-.8):0;
 if(i==0||loopP>0){const ga=i==17?eo(loopP):1;x.globalAlpha=ga;tagTop('PARA QUEM TRABALHA COM PROJETOS');x.globalAlpha=ga;head([['A bomba mais barata',INK],['pode custar caro.',OR]],420,72,i==0?pr(lt,0,.4):1);pumpsHook(i==0?lt:9,ga,i==0)}
 if(i==1){head([['É conta',INK],['simples.',OR]],440,84,pr(lt,0,.4));x.globalAlpha=.35;pumpsHook(9,.35,false);x.globalAlpha=1}
 if(i==2){const q=pop(pr(lt,.2,.6));x.save();x.translate(540,640);x.scale(q,q);box(-300,-110,600,220,OR,6,'rgba(255,106,19,.18)');mono('CAPEX',0,10,96,OR,'center',700);mono('CONSTRUIR · UMA VEZ',0,80,28,INK,'center',700);x.restore();
  const b=eo(pr(lt,1.2,3));x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.moveTo(300,1180);x.lineTo(300,1180-300*b);x.lineTo(300+360*b,1180-300*b);x.stroke();if(b>.9){x.beginPath();x.moveTo(620,880);x.lineTo(620,960);x.stroke();x.strokeRect(590,960,60,50)}
  [[700,1060,120,120],[840,1000,100,180]].forEach(([X,Y,w,h],k)=>{const qq=eo(pr(lt,2+k*.6,2.6+k*.6));x.fillStyle='rgba(238,242,239,.85)';x.fillRect(X,Y+h*(1-qq),w,h*qq)});x.fillStyle=COTA;x.fillRect(200,1180,760,6)}
 if(i==3){mono('O QUE ENTRA NO CAPEX',540,440,36,OR,'center',700);const seg=[['ENGENHARIA',.1],['EQUIPAMENTOS',.32],['MATERIAIS',.2],['CONSTRUÇÃO',.22],['GERENCIAM.',.08],['CONTINGÊNCIA',.08]];let X=110;
  seg.forEach(([l,f],k)=>{const w=860*f;const q=eo(pr(lt,.3+k*dur*.12,.7+k*dur*.12));if(q>0){x.fillStyle=k%2?INK:OR;x.globalAlpha=.4+.6*q;x.fillRect(X+1,560,(w-2)*q,140);x.globalAlpha=1;const row=Math.floor(k/2),col=k%2;const ly=820+row*120,lx=110+col*450;box(lx,ly,410,90,k%2?INK:OR,3,BG);x.fillStyle=k%2?INK:OR;x.fillRect(lx+20,ly+30,30,30);mono(l,lx+70,ly+56,26,INK,'left',700)}X+=w});
  mono('PROPORÇÕES ILUSTRATIVAS',540,1240,20,COTA,'center',700)}
 if(i==4){const q=pop(pr(lt,.2,.6));x.save();x.translate(540,560);x.scale(q,q);box(-300,-100,600,200,INK,6,BG);mono('OPEX',0,10,96,INK,'center',700);mono('OPERAR · TODO ANO',0,74,28,OR,'center',700);x.restore();
  const c=[930,470];x.strokeStyle=OR;x.lineWidth=4;x.beginPath();x.arc(c[0],c[1],34,0,7);x.stroke();x.beginPath();x.moveTo(c[0],c[1]);x.lineTo(c[0]+Math.cos(t*4)*26,c[1]+Math.sin(t*4)*26);x.stroke();
  ['ENERGIA','MATÉRIAS-PRIMAS','PESSOAL','MANUTENÇÃO','INSUMOS'].forEach((l,k)=>{const st=dur*.35+k*.6;const qq=eo(pr(lt,st,st+.4));if(qq<=0)return;x.globalAlpha=qq;box(200,730+k*105,680,85,k?COTA:OR,k?3:5,k?BG:'rgba(255,106,19,.15)');mono(l,540,786+k*105,32,INK,'center',700);x.globalAlpha=1})}
 if(i==5){mono('UMA VEZ × TODO ANO',540,440,36,OR,'center',700);x.fillStyle=COTA;x.fillRect(110,1150,860,4);const b0=eo(pr(lt,.2,.8));x.fillStyle=OR;x.fillRect(120,1150-420*b0,40,420*b0);mono('CAPEX',140,700,26,OR,'center',700);
  for(let k=1;k<=30;k++){const q=eo(pr(lt,1+k*.12,1.2+k*.12));if(q<=0)continue;x.fillStyle=INK;x.fillRect(170+k*26,1150-80*q,18,80*q)}mono('OPEX',600,1040,26,INK,'center',700);
  mono('ANO 0',140,1195,22,COTA,'center',700);mono('ANO 30',950,1195,22,COTA,'center',700);mono('ILUSTRATIVO',540,1250,20,COTA,'center',700)}
 const card=(cx,l,p,e,col,q)=>{if(q<=0)return;x.save();x.translate(cx,800);x.scale(q,q);box(-210,-330,420,620,col,col==OR?6:4,col==OR?'rgba(255,106,19,.1)':BG);mono('BOMBA '+l,0,-270,40,col,'center',700);pump(30,-90,.85,col);mono(p,0,120,48,INK,'center',700);mono('η '+e,0,210,44,col,'center',700);mono('RENDIMENTO',0,250,20,COTA,'center',700);x.restore()};
 if(i==6){mono('O EXEMPLO',540,440,36,OR,'center',700);card(300,'A','R$ 80 mil','65%',OR,pop(pr(lt,.6,1)));x.globalAlpha=.25;box(570,470,420,620,COTA,3,BG);mono('?',780,830,120,COTA,'center',700);x.globalAlpha=1;mono('VALORES ILUSTRATIVOS',540,1250,20,COTA,'center',700)}
 if(i==7){mono('O EXEMPLO',540,440,36,OR,'center',700);card(300,'A','R$ 80 mil','65%',OR,1);card(780,'B','R$ 110 mil','78%',INK,pop(pr(lt,.2,.6)));const c=pr(lt,dur*.6,dur*.6+.4);if(c>0)chip(780,1170,'+ R$ 30 MIL NA COMPRA',RED,pop(c),460);mono('VALORES ILUSTRATIVOS',540,1250,20,COTA,'center',700)}
 if(i==8){mono('POTÊNCIA PUXADA DA REDE',540,440,34,OR,'center',700);[['A',77,OR,320],['B',64,INK,760]].forEach(([l,v,c,cx],k)=>{const q=eo(pr(lt,.3+k*.3,1.5+k*.3));const h=520*v/80*q;x.strokeStyle=COTA;x.lineWidth=3;x.strokeRect(cx-90,580,180,520);x.fillStyle=c;x.fillRect(cx-88,1100-h,176,h);mono(Math.round(v*q)+' kW',cx,560-(1-q)*0,44,c==OR?OR:INK,'center',700);mono('BOMBA '+l,cx,1150,30,INK,'center',700)});
  const d=pop(pr(lt,2.2,2.6));if(d>0){const bl=.6+.4*Math.abs(Math.sin(t*5));x.globalAlpha=bl;mono('Δ 13 kW',540,840,56,RED,'center',700);x.globalAlpha=1}mono('MESMA ENERGIA ENTREGUE AO FLUIDO',540,1230,22,COTA,'center',700)}
 if(i==9){mono('A CONTA DA ENERGIA',540,440,36,OR,'center',700);[['13 kW',INK],['× 8.000 h/ano',INK],['× R$ 0,60/kWh',INK]].forEach(([l,c],k)=>{const q=eo(pr(lt,.4+k*dur*.18,.8+k*dur*.18));if(q<=0)return;x.globalAlpha=q;mono(l,540,600+k*120,58,c,'center',700);x.globalAlpha=1});
  const r=pr(lt,dur*.62,dur*.62+.5);if(r>0){x.fillStyle=INK;x.fillRect(200,935,680,5);const q=pop(r);x.save();x.translate(540,1060);x.scale(q,q);box(-340,-80,680,160,OR,6,'rgba(255,106,19,.18)');mono('≈ R$ 61 MIL / ANO',0,22,56,OR,'center',700);x.restore()}mono('VALORES ILUSTRATIVOS',540,1250,20,COTA,'center',700)}
 if(i==10){mono('A − B, ACUMULADO',540,440,34,OR,'center',700);const X0=150,X1=960,Y0=1080,Ym=560;x.strokeStyle=COTA;x.lineWidth=3;x.beginPath();x.moveTo(X0,Ym);x.lineTo(X0,Y0+60);x.moveTo(X0,1020);x.lineTo(X1,1020);x.stroke();mono('0',X0-24,1028,22,COTA,'center',700);
  const f=yr=>-30+61.4*yr;const Y=v=>1020-v/1230*420;const p=eo(pr(lt,.3,dur*.8));x.strokeStyle=OR;x.lineWidth=7;x.beginPath();for(let k=0;k<=100*p;k++){const yr=k/5;const px=X0+(X1-X0)*yr/20,py=Y(f(yr));k?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();
  if(p>.03){const px=X0+(X1-X0)*.5/20;x.fillStyle=INK;x.beginPath();x.arc(px,1020,9,0,7);x.fill();mono('6 MESES · SE PAGOU',px+20,1070,24,INK,'left',700)}
  mono('ANO 20',X1,1100,22,COTA,'right',700);if(p>=1){mono('+ R$ 1,2 MI',X1-10,Y(f(20))-24,52,OR,'right',700)}mono('VALORES ILUSTRATIVOS · SEM VALOR PRESENTE',540,1250,20,COTA,'center',700)}
 if(i==11){tagTop('FEL 2',440,34);head([['Custo do',INK],['ciclo de vida',OR]],560,72,pr(lt,.2,.7));const q=eo(pr(lt,dur*.3,dur*.3+.6));x.globalAlpha=q;box(110,740,860,150,OR,5,'rgba(255,106,19,.12)');mono('CAPEX + Σ OPEX',540,835,64,INK,'center',700);x.globalAlpha=1;
  const c=pr(lt,dur*.6,dur*.6+.4);if(c>0)chip(540,960,'TRAZIDO A VALOR PRESENTE',OR,pop(c),560);
  const b=eo(pr(lt,dur*.7,dur*.95));[['A',1,OR],['B',.84,INK]].forEach(([l,f,cl],k)=>{const Y=1060+k*80;mono(l,150,Y+40,32,cl,'center',700);x.fillStyle=cl;x.fillRect(190,Y+10,680*f*b,44)});}
 if(i==12){mono('VALE PARA TUDO',540,440,36,OR,'center',700);[['DIÂMETRO MAIOR','MENOS PERDA DE CARGA'],['ISOLAMENTO MELHOR','MENOS PERDA DE CALOR'],['MATERIAL MAIS NOBRE','MENOS TROCAS']].forEach(([a,b],k)=>{const st=.3+k*dur*.26;const q=eo(pr(lt,st,st+.5));if(q<=0)return;x.globalAlpha=q;const Y=500+k*250;box(110,Y,860,220,k==0?OR:INK,4,BG);
   const ix=260,iy=Y+110;if(k==0){x.fillStyle=INK;x.fillRect(ix-110,iy-40,220,16);x.fillStyle=OR;x.fillRect(ix-110,iy+2,220,44)}else if(k==1){x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.arc(ix-60,iy,26,0,7);x.stroke();x.beginPath();x.arc(ix-60,iy,40,0,7);x.stroke();x.beginPath();x.arc(ix+60,iy,26,0,7);x.stroke();x.lineWidth=18;x.strokeStyle=OR;x.beginPath();x.arc(ix+60,iy,52,0,7);x.stroke()}else{x.fillStyle=COTA;x.fillRect(ix-110,iy-30,100,60);x.fillStyle='#A0522D';[[-90,-10],[-50,12],[-30,-18],[-70,20]].forEach(([dx,dy])=>{x.beginPath();x.arc(ix+dx,iy+dy,7,0,7);x.fill()});x.fillStyle='#D9E2E5';x.fillRect(ix+10,iy-30,100,60)}
   mono(a,440,Y+95,34,INK,'left',700);mono(b,440,Y+145,26,OR,'left',700);x.globalAlpha=1})}
 if(i==13){mono('O MAIS CARO VENCE SEMPRE?',540,440,34,OR,'center',700);const tl=Math.sin(lt*2)*.18;x.save();x.translate(540,860);x.fillStyle=COTA;x.beginPath();x.moveTo(0,0);x.lineTo(-50,130);x.lineTo(50,130);x.closePath();x.fill();x.rotate(tl);x.strokeStyle=INK;x.lineWidth=8;x.beginPath();x.moveTo(-380,0);x.lineTo(380,0);x.stroke();
  box(-380,-110,200,110,OR,5,'rgba(255,106,19,.18)');mono('CAPEX',-280,-45,34,OR,'center',700);box(180,-110,200,110,INK,5,BG);mono('OPEX',280,-45,34,INK,'center',700);x.restore();
  x.globalAlpha=eo(pr(lt,dur*.5,dur*.5+.4));mono('CADA R$ A MAIS NO CAPEX',540,1120,32,INK,'center',700);mono('PRECISA SE PAGAR NO OPEX',540,1170,32,OR,'center',700);x.globalAlpha=1}
 if(i==14){const op=pop(pr(lt,0,.4));x.save();x.translate(540,440);x.scale(op,op);x.fillStyle=OR;font(700,38,'JB');const tw=x.measureText('QUANDO O BARATO VENCE').width+44;x.fillRect(-tw/2,-46,tw,66);x.fillStyle=BG;x.textAlign='center';x.fillText('QUANDO O BARATO VENCE',0,2);x.restore();
  [['POUCAS HORAS POR ANO','Bomba reserva, operação eventual'],['VIDA CURTA','Planta piloto, instalação provisória'],['CAPITAL LIMITADO','Quando o investimento é a restrição']].forEach(([a,b],k)=>{const st=dur*.25+k*dur*.2;const q=eo(pr(lt,st,st+.4));if(q<=0)return;x.globalAlpha=q;const Y=540+k*210;box(110,Y,860,180,OR,5,'rgba(255,106,19,.1)');check(200,Y+90,1.4,OR,1);mono(a,290,Y+80,36,INK,'left',700);font(500,30);x.fillStyle=COTA;x.textAlign='left';x.fillText(b,290,Y+130);x.globalAlpha=1})}
 if(i==15){head([['Resumindo:',INK]],420,84,pr(lt,0,.4));['CAPEX constrói','OPEX opera','Compare pelo ciclo de vida','Faça a conta da energia'].forEach((l,k)=>{const st=.4+k*dur*.18;const q=eo(pr(lt,st,st+.4));if(q<=0)return;const Y=530+k*150;x.globalAlpha=q;
   box(90+(1-q)*-200,Y,900,120,OR,5,'rgba(255,106,19,.12)');check(170+(1-q)*-200,Y+60,1.1,OR,1);font(700,48);x.fillStyle=INK;x.textAlign='left';x.fillText(l,250+(1-q)*-200,Y+77)});x.globalAlpha=1}
 if(i==16){const spl=dur*.62;if(lt<spl){head([['Ciclo de vida',INK],['ou menor preço?',OR]],440,76,pr(lt,0,.5));bubble(540,900,pop(pr(lt,.8,1.2))*(1+.04*Math.sin(lt*5)),lt)}
  else{const l2=lt-spl;head([['Salva para',INK],['consultar depois.',OR]],420,84,pr(l2,0,.4));bookmark(540,830,eio(pr(l2,.3,1.1)))}}
 if(i==17&&loopP<=0){const out=1-pr(lt,dur-1.6,dur-1.2);x.globalAlpha=out;tagTop('PRÓXIMO EPISÓDIO',400);x.globalAlpha=out;head([['Mecânica:',INK],['da folha ao equipamento.',OR]],540,68,pr(lt,.2,.8));
  const v=eo(pr(lt,.8,2.2));x.globalAlpha=out;x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.moveTo(300,1150);x.lineTo(300,1150-380*v);x.stroke();x.beginPath();x.moveTo(460,1150);x.lineTo(460,1150-380*v);x.stroke();if(v>.95){x.beginPath();x.ellipse(380,770,80,40,0,Math.PI,0);x.stroke();x.beginPath();x.ellipse(380,1150,80,40,0,0,Math.PI);x.stroke()}
  const pq=eo(pr(lt,1.6,2.6));x.globalAlpha=out*pq;pump(760,1020,.8,OR);x.globalAlpha=1}
 badge(t,i);
 x.restore();carimbo(t);caption(t)};
