// ---------- Por dentro #11 · treino em jejum (esteira, de lado, olhando p/ direita) ----------
const SRC11='Schoenfeld, Aragon et al. 2014 · JISSN', SRC11B='Vieira et al. 2016 · Br J Nutr (27 estudos)';
function wleg(p,S,H){p=((p%1)+1)%1; if(p<.6) return [S/2-S*(p/.6),0]; const q=(p-.6)/.4; return [-S/2+S*ez(q),-H*Math.sin(Math.PI*q)];}
function runJ(ph){const S=210, H=70; const f1=wleg(ph,S,H), f2=wleg(ph+.5,S,H); const bob=-10*Math.cos(4*Math.PI*ph);
  const hip=[0,-352+bob], lean=9*Math.PI/180; const sh=[hip[0]+235*Math.sin(lean),hip[1]-235*Math.cos(lean)], head=[sh[0]+20,sh[1]-82];
  const kn1=ik2(hip,f1,200,190,'x+'), kn2=ik2(hip,f2,200,190,'x+'); const sw=Math.cos(2*Math.PI*ph);
  const arm=(sg)=>{const a=(90+sg*38*sw)*Math.PI/180; const el=[sh[0]+140*Math.cos(a),sh[1]+140*Math.sin(a)]; const a2=a-1.2; return [el,[el[0]+110*Math.cos(a2),el[1]+110*Math.sin(a2)]];};
  const [el1,hd1]=arm(1), [el2,hd2]=arm(-1); return {hip,sh,head,kn1,ft1:f1,kn2,ft2:f2,el1,hd1,el2,hd2};}
// o: s escala, x deslocamento, lbl/lblc etiqueta, fire: chama na barriga, shk: shake ('a' antes, 'd' depois), zzz: estômago vazio
function tread(who,t,o){o=o||{}; const sc=o.s||1, ox=o.x||0, PP=.72, ph=(t+(o.ph||0))/PP, J=runJ(ph);
  let s=`<g transform="translate(${540+ox} ${FLOOR-40}) scale(${sc})">`;
  s+=`<path d="M300 -20 L250 -560" stroke="#6E747B" stroke-width="26" stroke-linecap="round"/><path d="M300 -20 L250 -560" stroke="#1E1712" stroke-width="4" stroke-linecap="round" opacity=".3"/><rect x="170" y="-600" width="170" height="70" rx="18" fill="${INK}" stroke="#1E1712" stroke-width="5"/>${TX(255,-552,(o.num||'6,5'),34,'#5BE38A',{f:'Fraunces'})}`;
  s+=`<rect x="-300" y="-6" width="640" height="46" rx="23" fill="#3A3F45" stroke="#1E1712" stroke-width="6"/>`;
  for(let k=0;k<10;k++){const x=((k*64-t*420)%640+640)%640-290; s+=`<rect x="${x}" y="4" width="26" height="8" rx="4" fill="#8A929B"/>`;}
  s+=`<rect x="-310" y="36" width="40" height="30" rx="8" fill="#1E1712"/><rect x="300" y="36" width="40" height="30" rx="8" fill="#1E1712"/>`;
  const gl=o.fire?[J.hip[0]+30,J.hip[1]-90,95,80]:null;
  s+=sidePerson(who,J,{face:1,glow:gl,glowId:'glowG',mood:o.mood});
  if(o.fire){const q=(t*1.4)%1; s+=`<text x="${J.hip[0]+120}" y="${J.hip[1]-80-q*60}" font-size="${60+q*20}" opacity="${1-q*.6}">🔥</text>`;}
  if(o.sweat){const q=(t*1.2)%1; s+=`<text x="${J.head[0]+50}" y="${J.head[1]-50+q*70}" font-size="46" opacity="${1-q}">💦</text>`;}
  s+='</g>';
  if(o.lbl){const w=o.lbl.length*22+70; s+=G0(540+ox,FLOOR+110,1,`<rect x="${-w/2}" y="-40" width="${w}" height="80" rx="24" fill="${o.lblc||INK}" stroke="#1E1712" stroke-width="5"/>${TX(0,14,o.lbl,40,P)}`);}
  if(o.shk) s+=shaker(540+ox,FLOOR-610+Math.sin(t*3)*8,.9,o.shk==='a'?C:T)+TX(540+ox,FLOOR-770,o.shk==='a'?'SHAKE ANTES':'SHAKE DEPOIS',36,o.shk==='a'?C:T);
  return s;}
const duo11=(t,o)=>{o=o||{}; return tread('ela',t,{s:.6,x:-250,lbl:'EM JEJUM',lblc:T,shk:o.shk?'d':null,fire:o.fire})+tread('ela',t,{s:.6,x:250,ph:.3,lbl:'ALIMENTADA',lblc:C,shk:o.shk?'a':null});};
function papers(x,y,t,t0,n,cols){let s='';for(let k=0;k<n;k++){const r=Math.floor(k/cols),c=k%cols,u=t-(t0+k*.04); if(u>0) s+=G0(x+(c-(cols-1)/2)*112,y+r*140,pv(u),`<rect x="-42" y="-55" width="84" height="110" rx="10" fill="${P}" stroke="#1E1712" stroke-width="5"/><path d="M-26 -30 h52 M-26 -10 h52 M-26 10 h34" stroke="${k%2?C:T}" stroke-width="7" stroke-linecap="round"/>`);} return s;}
function trainVsMonth(x,y,u,u2){ if(u<=0) return ''; const card=(cx,head,hc,ic,big,bc,sub)=>`<rect x="${cx-200}" y="-230" width="400" height="460" rx="30" fill="${P}" stroke="#1E1712" stroke-width="7"/><path d="M${cx-200} -170 v-30 a30 30 0 0 1 30 -30 h340 a30 30 0 0 1 30 30 v30z" fill="${hc}"/>${TX(cx,-186,head,32,P)}<text x="${cx}" y="10" text-anchor="middle" font-size="140">${ic}</text>${TX(cx,130,big,80,bc,{f:'Fraunces'})}${TX(cx,190,sub,26,INK+'AA')}`;
  return G0(x,y,pv(u),card(-215,'NO TREINO',C,'🔥','✓',G,'USA MAIS GORDURA')+(u2>0?G0(215,0,pv(u2),card(0,'NO MÊS',T,'⚖️','?',R,'PERDE MAIS GORDURA?')):''));}
function kcalCard(x,y,u,t){ if(u<=0) return ''; const k=1+.04*Math.sin(t*4); return G0(x,y,pv(u),`<rect x="-300" y="-230" width="600" height="460" rx="34" fill="${P}" stroke="#1E1712" stroke-width="7"/>${TX(0,-165,'AS DUAS TURMAS',30,INK)}<text x="0" y="0" text-anchor="middle" font-size="${140*k}">🍽️</text>${TX(0,150,'−500 kcal/dia',64,C,{f:'Fraunces'})}`);}
function fatBars11(x,y,u,v){ if(u<=0) return ''; const f=ez(cl(u*1.2,0,1)), H=330, max=1.3;
  let s=panel(0,0,800,680,'GORDURA PERDIDA · 4 SEMANAS',INK,P)+`<path d="M-320 250 h640" stroke="#1E1712" stroke-width="6"/>`;
  const bar=(cx,val,txt,c,l)=>{const h=H*val/max*f; return `<rect x="${cx-100}" y="${250-h}" width="200" height="${h}" rx="14" fill="${c}" stroke="#1E1712" stroke-width="5"/>${f>.85?TX(cx,250-h-24,txt,58,c,{f:'Fraunces'}):''}${TX(cx,300,l,32,c)}`;};
  s+=bar(-170,1.1,'−1,1 kg',T,'⏰ EM JEJUM')+bar(170,.7,'−0,7 kg',C,'🥤 ALIMENTADA');
  if(v>0){s+=G0(0,150,pv(v),`<circle r="60" fill="${P}" stroke="#1E1712" stroke-width="6"/>${TX(0,28,'≈',90,INK,{f:'Fraunces'})}`);}
  return G0(x,y,pv(u),s);}
function lossCards(x,y,u){ if(u<=0) return ''; const card=(cx,l,c,d)=>{const f=ez(cl((u-d)*1.3,0,1)); return G0(cx,0,pv(u-d),`<rect x="-200" y="-220" width="400" height="440" rx="30" fill="${P}" stroke="#1E1712" stroke-width="7"/><path d="M-200 -160 v-30 a30 30 0 0 1 30 -30 h340 a30 30 0 0 1 30 30 v30z" fill="${c}"/>${TX(0,-176,l,34,P)}<text x="0" y="20" text-anchor="middle" font-size="130">⚖️</text><path d="M0 ${60} v${40+50*f} m-26 -30 l26 30 l26 -30" stroke="${G}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${TX(0,200,'PESO E GORDURA',28,INK)}`);};
  return G0(x,y,1,card(-215,'EM JEJUM',T,0)+card(215,'ALIMENTADA',C,.3));}
function caveat11(x,y,u){ if(u<=0) return ''; const it=[['📅','SÓ 4 SEMANAS',C],['👩','20 MULHERES JOVENS',B],['🏃','CARDIO MODERADO',T]]; let s='';
  it.forEach(([ic,l,c],k)=>{s+=G0(0,(k-1)*170,pv(u-k*.45),`<rect x="-380" y="-70" width="760" height="140" rx="26" fill="${P}" stroke="#1E1712" stroke-width="6"/><text x="-300" y="26" text-anchor="middle" font-size="76">${ic}</text>${TX(-220,20,l,44,c,{a:'start'})}`);});
  return G0(x,y,1,s);}
const S=[
 {ch:'JEJUM', hl:['jejum','queima','gordura'], chips:[[0,'TREINO EM JEJUM',T,P,'big'],['queima','🔥 QUEIMA MAIS?',C,P,'big']], max:2,
  draw:t=>duo11(t,{fire:t>.8})},
 {ch:'O MITO', hl:['jura','sim','fim','ganhou'], chips:[['jura','🙋 "EU JURO QUE SIM"',INK],['ganhou','🏆 NO FIM: QUEM GANHOU',Y,INK]], max:2,
  draw:t=>tread('ela',t,{s:1.02,x:-40,sweat:true})},
 {ch:'A VERDADE', src:SRC11B, hl:['verdade','jejum','gordura','durante','treino'], chips:[['verdade','✅ O QUE É VERDADE',G],['durante','🔥 MAIS GORDURA DURANTE O TREINO',C]], max:2,
  draw:(t,w)=>tread('ela',t,{s:1.02,x:-40,fire:t>w.at('gordura')-.3,num:'JEJUM'})},
 {ch:'A REVISÃO', src:SRC11B, hl:['revisão','vinte','sete','estudos','duzentas','setenta','confirmou'], chips:[['vinte','📚 27 ESTUDOS',INK],['duzentas','👥 273 PESSOAS',B]], max:2,
  ev:[['thud','confirmou']],
  draw:(t,w)=>papers(540,520,t,w.at('vinte')-.5,27,7)+stamp(540,1120,'CONFIRMADO',G,fr(t,w.at('confirmou')-.1,w.at('confirmou')+.5)*1.2,-6,64)},
 {ch:'MAS…', hl:['queimar','treino','perder','mês'], chips:[[0,'🤔 MAS…',Y,INK]],
  draw:(t,w)=>trainVsMonth(540,800,t-.1,t-w.at('perder')+.3)},
 {ch:'SIGA', hl:['segue','fôlego','ciência','treino'], chips:[['ciência','🔬 A CIÊNCIA TESTANDO O TREINO',T]],
  draw:(t,w)=>tread('ela',t,{s:.9,x:-40})+G0(540,1380,pv(t-.1),followBtn(t>w.at('fôlego'),0,0))},
 {ch:'O ESTUDO', src:SRC11, hl:['estudo','2014','vinte','mulheres','jovens'], chips:[['estudo','📄 ESTUDO DE 2014',INK],['vinte','👩 20 MULHERES JOVENS',C]], max:2,
  draw:(t,w)=>crowdM(540,520,t,.15,20,5)},
 {ch:'O TREINO', src:SRC11, hl:['quatro','semanas','três','vezes','hora','esteira'], chips:[['quatro','📅 4 SEMANAS',C],['três','📆 3X POR SEMANA',T],['hora','⏱ 1 HORA NA ESTEIRA',INK]], max:2,
  draw:(t,w)=>weeksBar2(540,545,t-w.at('quatro')+.4,4,'3× POR SEMANA')+tread('ela',t,{s:.72,x:-30})},
 {ch:'A DIETA', src:SRC11, hl:['duas','turmas','dieta','quinhentas','calorias'], chips:[['dieta','🥗 AS DUAS EM DIETA',T]], max:1,
  ev:[['thud','quinhentas']],
  draw:(t,w)=>kcalCard(540,780,t-w.at('quinhentas')+.5,t)},
 {ch:'A DIFERENÇA', src:SRC11, hl:['única','diferença','shake','antes','depois'], chips:[['shake','🥤 O SHAKE',INK],['antes','⬅️ ANTES OU DEPOIS ➡️',C]], max:2,
  draw:(t,w)=>duo11(t,{shk:t>w.at('shake')-.3})},
 {ch:'RESULTADO', src:SRC11, hl:['resultado','duas','perderam','peso','gordura'], chips:[[0,'📊 RESULTADO',Y,INK]],
  draw:(t,w)=>lossCards(540,800,t-w.at('duas')+.3)},
 {ch:'RESULTADO', dark:1, src:SRC11, hl:['jejum','quilo','cem','alimentada','setecentos'], chips:[['quilo','⏰ −1,1 kg',T],['setecentos','🥤 −0,7 kg',C]], max:2,
  ev:[['thud','quilo'],['thud','setecentos']],
  draw:(t,w)=>fatBars11(540,820,t-.1,0)},
 {ch:'RESULTADO', dark:1, src:SRC11, hl:['vitória','pequena','demais','estatisticamente','empate'], chips:[['vitória','🏆 VITÓRIA DO JEJUM?',T],['empate','EMPATE',P,G,'big']], max:2,
  ev:[['thud','empate']],
  draw:(t,w)=>fatBars11(540,820,1,t-w.at('pequena')+.3)+stamp(540,1290,'NÃO SIGNIFICATIVO',Y,fr(t,w.at('estatisticamente')-.1,w.at('estatisticamente')+.5)*1.2,-5,46)},
 {ch:'QUEM GANHOU?', hl:['ganhou','empate','dieta','treino','jejum','resultado'], chips:[[0,'🏆 QUEM GANHOU?',Y,INK],['dieta','⚖️ MESMA DIETA, MESMO TREINO',INK]], max:2,
  ev:[['thud','empate']],
  draw:(t,w)=>duo11(t,{})+stamp(540,560,'EMPATE',G,fr(t,w.at('empate')-.1,w.at('empate')+.5)*1.2,-6,72)},
 {ch:'RESSALVA', dark:1, src:SRC11, hl:['ressalva','quatro','semanas','vinte','mulheres','moderado'], chips:[[0,'⚠️ RESSALVA',Y,INK]],
  draw:(t,w)=>caveat11(540,800,t-.15)},
 {ch:'NA PRÁTICA', hl:['prática','horário','manter','comendo'], chips:[['horário','⏰ O HORÁRIO QUE VOCÊ MANTÉM',T],['comendo','🍌 COMENDO OU NÃO',C]], max:2,
  draw:(t,w)=>tread('ela',t,{s:1.02,x:-40})},
 {ch:'E VOCÊ?', hl:['você','jejum','comendo','comenta'], chips:[['você','E VOCÊ?',INK,P,'big'],['comenta','💬 COMENTA AQUI',C]],
  draw:(t,w)=>tread('ela',t,{s:.82,x:-140})+`<text x="860" y="${640+Math.sin(t*3)*14}" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="170" fill="${Y}" stroke="#1E1712" stroke-width="5">?</text>`},
];
