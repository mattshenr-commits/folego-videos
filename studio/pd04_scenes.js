
// ---------- panturrilha em pé (máquina) ----------
function calfStand(who,r,o){
  o=o||{}; const sc=o.s||1, ox=o.x||0, oy=o.y||0;
  const stepTop=FLOOR-70, toe=[612,stepTop], a=lerp(8,-32,r)*Math.PI/180; // ângulo do pé (positivo = calcanhar abaixo)
  const ank=[toe[0]-54*Math.cos(a),toe[1]-54*Math.sin(a)-8], lift=(FLOOR-70-8)-ank[1];
  const hip=[ank[0]-6,ank[1]-366], kn=[ank[0]+4,ank[1]-182], sh=[hip[0]+4,hip[1]-240];
  const J={hip,sh,head:[sh[0]+16,sh[1]-82],kn1:kn,ft1:ank,kn2:[kn[0]-10,kn[1]],ft2:[ank[0]-10,ank[1]],el1:[sh[0]+56,sh[1]+40],hd1:[sh[0]+50,sh[1]-26],el2:[sh[0]+46,sh[1]+36],hd2:[sh[0]+40,sh[1]-28]};
  let s=`<g transform="translate(${540+ox} ${FLOOR+oy}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  s+=`<rect x="660" y="${FLOOR-900}" width="44" height="900" rx="10" fill="#4A3B30" stroke="#1E1712" stroke-width="5"/>`;
  for(let k=0;k<6;k++) s+=`<rect x="708" y="${FLOOR-60-k*34-(k>=3?0:r*50)}" width="56" height="28" rx="4" fill="${k<3?'#6B5A48':'#8A7A66'}" stroke="#1E1712" stroke-width="3"/>`;
  s+=`<rect x="480" y="${FLOOR-70}" width="170" height="70" rx="8" fill="${SAND}" stroke="#1E1712" stroke-width="5"/>`;
  const gl=o.glow===false?null:[kn[0]-14,kn[1]+80,44,70];
  s+=sidePerson(who,J,{face:1,mood:o.mood,glow:gl,glowId:o.gid||'glowG',fa1:a*57.3,fa2:a*57.3});
  s+=`<path d="M${sh[0]-30} ${sh[1]-10} h100 L682 ${sh[1]-10}" stroke="#4A3B30" stroke-width="16" stroke-linecap="round"/><rect x="${sh[0]-40}" y="${sh[1]-36}" width="80" height="30" rx="14" fill="${T}" stroke="#1E1712" stroke-width="4"/>`;
  return s+'</g>';}
// ---------- panturrilha sentado ----------
function calfSeat(who,r,o){
  o=o||{}; const sc=o.s||1, ox=o.x||0, oy=o.y||0;
  const stepTop=FLOOR-60, toe=[650,stepTop], a=lerp(8,-32,r)*Math.PI/180;
  const ank=[toe[0]-54*Math.cos(a),toe[1]-54*Math.sin(a)-8], kn=[ank[0]-6,ank[1]-176];
  const hip=[kn[0]-186,FLOOR-262], sh=[hip[0]-14,hip[1]-240];
  const J={hip,sh,head:[sh[0]+16,sh[1]-82],kn1:kn,ft1:ank,kn2:[kn[0]-10,kn[1]+2],ft2:[ank[0]-10,ank[1]],el1:[sh[0]+70,sh[1]+130],hd1:[kn[0]-40,kn[1]-40],el2:[sh[0]+60,sh[1]+128],hd2:[kn[0]-50,kn[1]-42]};
  let s=`<g transform="translate(${540+ox} ${FLOOR+oy}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  s+=`<path d="M${hip[0]+20} ${FLOOR-230} V${FLOOR} M${hip[0]-40} ${FLOOR} h120" stroke="${BR}" stroke-width="20" stroke-linecap="round"/><rect x="${hip[0]-60}" y="${FLOOR-250}" width="170" height="32" rx="12" fill="${T}" stroke="#1E1712" stroke-width="4"/>`;
  s+=`<rect x="560" y="${FLOOR-60}" width="150" height="60" rx="8" fill="${SAND}" stroke="#1E1712" stroke-width="5"/><path d="M760 ${FLOOR} V${FLOOR-330}" stroke="#4A3B30" stroke-width="22"/>`;
  const gl=o.glow===false?null:[kn[0]-14,kn[1]+86,40,64];
  s+=sidePerson(who,J,{face:1,mood:o.mood,glow:gl,glowId:o.gid||'glowG',fa1:a*57.3,fa2:a*57.3});
  s+=`<path d="M${kn[0]-20} ${kn[1]-36} L760 ${kn[1]-36}" stroke="#4A3B30" stroke-width="16" stroke-linecap="round"/><rect x="${kn[0]-60}" y="${kn[1]-62}" width="110" height="34" rx="14" fill="${T}" stroke="#1E1712" stroke-width="4"/><circle cx="790" cy="${kn[1]-36}" r="${48}" fill="${INK}" stroke="#1E1712" stroke-width="5"/><circle cx="790" cy="${kn[1]-36}" r="12" fill="${SAND}"/>`;
  return s+'</g>';}
const ccyc=(t,P)=>{const u=((t%P)+P)%P/P; return u<.4?ez(u/.4):u<.55?1:u<.95?1-ez((u-.55)/.4):0;};
function duo4(t,o){o=o||{}; return calfStand('ela',o.r1!==undefined?o.r1:ccyc(t,1.7),{s:.92,x:-250,glow:o.glow,gid:o.gid}) + calfSeat('ele',o.r2!==undefined?o.r2:ccyc(t+.5,1.7),{s:.92,x:200,glow:o.glow,gid:o.gid})
  +(o.tags?G0(270,FLOOR+56,1,`<rect x="-120" y="-30" width="240" height="60" rx="16" fill="${C}" stroke="#1E1712" stroke-width="4"/>${TX(0,11,'EM PÉ',30,P)}`)+G0(740,FLOOR+56,1,`<rect x="-130" y="-30" width="260" height="60" rx="16" fill="${Y}" stroke="#1E1712" stroke-width="4"/>${TX(0,11,'SENTADO',30,INK)}`):'');}
// ---------- perna anatômica (raio-x) ----------
const RED='#E0493A', GRY='#8D8A86';
function legX(o){ // o: bent(0/1), g:'hi'|'dim', so:'hi'|'dim', slack 0..1, x,y,s, lbl
  o=o||{}; const sc=o.s||1, bent=o.bent||0;
  const K=bent?[600,620]:[560,760], A=[K[0],K[1]+360];
  const hipP=bent?[K[0]-380,K[1]]:[K[0],K[1]-380];
  const toe=[A[0]+170,A[1]+30], heel=[A[0]-30,A[1]+30];
  const bone=(a,b,w)=>`<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="#F4EFE8" stroke-width="${w}" stroke-linecap="round"/><path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="#1E1712" stroke-width="${w-14}" stroke-linecap="round" opacity=".55"/>`;
  let s=`<g transform="translate(${o.x||0} ${o.y||0}) scale(${sc})">`;
  // contorno da perna
  const out=bent?`M${hipP[0]} ${K[1]-70} L${K[0]+60} ${K[1]-70} L${K[0]+60} ${A[1]} L${toe[0]+10} ${toe[1]-14} L${toe[0]} ${toe[1]+14} L${heel[0]-10} ${heel[1]+14} L${K[0]-90} ${K[1]+120} L${hipP[0]} ${K[1]+70} Z`
                 :`M${K[0]-70} ${hipP[1]} L${K[0]+70} ${hipP[1]} L${K[0]+60} ${A[1]} L${toe[0]+10} ${toe[1]-14} L${toe[0]} ${toe[1]+14} L${heel[0]-10} ${heel[1]+14} L${K[0]-90} ${K[1]+120} L${K[0]-70} ${hipP[1]} Z`;
  s+=`<path d="${out}" fill="#FFFFFF" fill-opacity=".05" stroke="#F4EFE8" stroke-width="4" stroke-linejoin="round" opacity=".7"/>`;
  s+=bone(hipP,K,40)+bone(K,A,34)+bone(A,toe,26)+`<circle cx="${K[0]}" cy="${K[1]}" r="30" fill="#F4EFE8"/><circle cx="${K[0]+40}" cy="${K[1]+(bent?-30:0)}" r="18" fill="#F4EFE8"/>`;
  // sóleo (abaixo do joelho)
  const sc1=o.so==='hi'?RED:GRY;
  s+=`<path d="M${K[0]-18} ${K[1]+50} C ${K[0]-95} ${K[1]+130}, ${K[0]-95} ${K[1]+250}, ${K[0]-36} ${A[1]-30} L${heel[0]+8} ${heel[1]-10} L${heel[0]+20} ${heel[1]-10} L${K[0]-14} ${A[1]-40} C ${K[0]-30} ${K[1]+220}, ${K[0]-26} ${K[1]+120}, ${K[0]-6} ${K[1]+50} Z" fill="${sc1}" stroke="#1E1712" stroke-width="4" opacity="${o.so==='hi'?1:.75}"/>`;
  // gastrocnêmio (acima do joelho -> calcanhar)
  const org=bent?[K[0]-60,K[1]-22]:[K[0]-22,K[1]-60], sl=o.slack||0, bul=lerp(120,70,sl);
  const g1=o.g==='hi'?RED:GRY;
  const wv=sl>0?` Q ${heel[0]-14+18*sl} ${A[1]-60}, ${heel[0]+2} ${heel[1]-12}`:` L${heel[0]+2} ${heel[1]-12}`;
  s+=`<path d="M${org[0]} ${org[1]} C ${K[0]-bul} ${K[1]+20}, ${K[0]-bul-10} ${K[1]+170}, ${K[0]-46} ${K[1]+230}${wv} L${heel[0]+12} ${heel[1]-12} L${K[0]-30} ${K[1]+230} C ${K[0]-40} ${K[1]+150}, ${K[0]-30} ${K[1]+30}, ${org[0]+24} ${org[1]+(bent?18:8)} Z" fill="${g1}" stroke="#1E1712" stroke-width="4" opacity="${o.g==='hi'?1:.85}"/>`;
  if(o.g==='hi') s+=`<path d="M${K[0]-70} ${K[1]+70} q-14 60 4 120" stroke="#FF9A8A" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>`;
  if(o.ring) s+=`<circle cx="${K[0]-60}" cy="${K[1]+120}" r="${150}" fill="none" stroke="#5BE3C8" stroke-width="7" opacity="${o.ring}"/>`;
  return s+'</g>';}
function tagX(x,y,txt,col,u,fg){ if(u<=0) return ''; const w=txt.length*17+44; return G0(x,y,pv(u),`<rect x="${-w/2}" y="-26" width="${w}" height="52" rx="10" fill="${col}" stroke="#1E1712" stroke-width="4"/>${TX(0,10,txt,26,fg||P,{ls:1})}`);}
function rope(x,y,sl){const L=-260,R=260, my=lerp(0,140,ez(sl));
  return `<g transform="translate(${x} ${y})"><rect x="${L-30}" y="-120" width="26" height="240" rx="8" fill="${INK}"/><rect x="${R+4}" y="-120" width="26" height="240" rx="8" fill="${INK}"/><path d="M${L} -60 Q 0 ${-60+my*2} ${R-lerp(0,40,sl)} ${-60+lerp(0,90,sl)}" stroke="${Y}" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="${L}" cy="-60" r="14" fill="${C}"/><circle cx="${R-lerp(0,40,sl)}" cy="${-60+lerp(0,90,sl)}" r="14" fill="${sl>.5?P:C}" stroke="#1E1712" stroke-width="3"/>${TX(0,160,sl>.5?'SOLTOU UMA PONTA':'ESTICADA',32,P,{ls:3})}</g>`;}
function crowd14(x,y,t,t0){let s='';for(let k=0;k<14;k++){const r=Math.floor(k/7),c=k%7,u=t-(t0+k*.06); if(u>0) s+=G0(x+(c-3)*112,y+r*140,pv(u),guy(0,0,k%2?C:Y,2));} return s;}
function xrayCard(x,y,u){ if(u<=0) return ''; return G0(x,y,pv(u),`<rect x="-150" y="-260" width="300" height="520" rx="22" fill="#1E1712" stroke="#5BE3C8" stroke-width="5"/>${legX({g:'hi',so:'dim',s:.55,x:-330,y:-640})}${TX(0,240,'RAIO-X',22,'#5BE3C8',{ls:3})}`);}

// ---------- cenas ----------
const SRC='Kinoshita, Maeo et al. 2023 · Front Physiol';
const S=[
 {ch:'PANTURRILHA', hl:['sentado','máquina','amigo','pé'], chips:[[0,'QUEM CRESCE',INK,P,'big'],[.3,'MAIS?',C,P,'big']],
  draw:(t,w)=>{const am=w.at('amigo'); return `<g opacity="${lerp(.35,1,fr(t,am-.3,am+.3))}">${calfStand('ela',t>am?ccyc(t-am,1.7):0,{s:.92,x:-250,glow:false})}</g>`+calfSeat('ele',ccyc(t,1.7),{s:.92,x:200,glow:false})
   +tagX(740,FLOOR+56,'VOCÊ: SENTADO',Y,t-.4,INK)+tagX(270,FLOOR+56,'AMIGO: EM PÉ',C,t-am+.1);}},
 {ch:'PANTURRILHA', hl:['mesmas','séries','esforço','quem','cresce','mais'], chips:[['mesmas','= MESMAS SÉRIES',T],['quem','🤔 QUEM CRESCE MAIS?',INK]],
  draw:(t,w)=>duo4(t,{tags:true,glow:false})},
 {ch:'O ESTUDO', src:SRC, hl:['japão','catorze','pessoas','nunca','treinado'], chips:[['japão','🇯🇵 JAPÃO',P,INK],['catorze','👥 14 INICIANTES',INK]],
  draw:(t,w)=>crowd14(540,700,t,w.at('catorze')-.3)+(t>w.at('nunca')-.2?G0(540,1110,pv(t-w.at('nunca')+.2),`<rect x="-260" y="-40" width="520" height="80" rx="24" fill="${P}" stroke="#1E1712" stroke-width="5"/>${TX(0,14,'nunca tinham treinado',36,INK)}`):'')},
 {ch:'O ESTUDO', src:SRC, hl:['doze','semanas','perna','pé','outra','sentada'], chips:[['doze','📅 12 SEMANAS · 2× POR SEMANA',INK],['perna','🦵 UMA PERNA DE CADA JEITO',C]], max:2,
  draw:(t,w)=>{const p=w.at('perna'); if(t<p-.3) return weeks(540,780,Math.round(fr(t,.1,p-.5)*12),12);
   const o=w.at('outra'); return `<g opacity="${lerp(1,.35,0)}">${calfStand('ela',ccyc(t,1.7),{s:.92,x:-250,glow:false})}</g><g opacity="${lerp(.3,1,fr(t,o-.3,o+.3))}">${calfSeat('ele',t>o?ccyc(t-o,1.7):0,{s:.92,x:200,glow:false})}</g>`+tagX(270,FLOOR+56,'UMA PERNA: EM PÉ',C,t-p+.3)+tagX(740,FLOOR+56,'A OUTRA: SENTADA',Y,t-o+.1,INK);}},
 {ch:'O ESTUDO', src:SRC, hl:['cinco','séries','dez','setenta','máximo','perna'], chips:[['cinco','5 × 10',T],['setenta','💪 70% DO MÁXIMO',Y,INK]],
  draw:(t,w)=>duo4(t,{tags:true,glow:false})},
 {ch:'O ESTUDO', src:SRC, hl:['fim','ressonância','panturrilha'], chips:[['ressonância','🧲 RESSONÂNCIA',T]],
  draw:(t,w)=>mri(t,ez(fr(t,.1,1.3)))},
 {ch:'O ESTUDO', dark:1, src:SRC, hl:['uma','pernas','músculo','quase','não','cresceu','entende'], chips:[['músculo','⚠️ UM MÚSCULO QUASE NÃO CRESCEU',R]],
  draw:(t,w)=>legX({g:'dim',so:'dim',x:0,y:0,s:1})+(t>w.at('músculo')?`<text x="250" y="${980+Math.sin(t*3)*12}" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="200" fill="#5BE3C8">?</text>`:'')},
 {ch:'SIGA', hl:['segue','fôlego','ciência','treino'], chips:[['ciência','🔬 A CIÊNCIA TESTANDO O TREINO',T]],
  draw:(t,w)=>calfStand('ela',ccyc(t,1.7),{s:1.05,x:40,glow:false})+G0(330,640,pv(t-.1),followBtn(t>w.at('fôlego'),0,0))},
 {ch:'POR DENTRO', dark:1, hl:['gastrocnêmio','formato','acima','joelho','calcanhar'], chips:[['gastrocnêmio','🔴 GASTROCNÊMIO',R],['formato','✨ DÁ O FORMATO',T]], max:2,
  draw:(t,w)=>legX({g:'hi',so:'dim'})+tagX(330,890,'GASTROCNÊMIO',R,t-w.at('gastrocnêmio')+.2)+tagX(780,560,'ACIMA DO JOELHO',T,t-w.at('acima')+.2)+tagX(780,1180,'ATÉ O CALCANHAR',T,t-w.at('calcanhar')+.2)
   +(t>w.at('acima')?`<path d="M650 560 H560 V690" stroke="#5BE3C8" stroke-width="4" stroke-dasharray="10 8" fill="none"/>`:'')+(t>w.at('calcanhar')?`<path d="M660 1180 H560" stroke="#5BE3C8" stroke-width="4" stroke-dasharray="10 8" fill="none"/>`:'')},
 {ch:'POR DENTRO', dark:1, hl:['sóleo','baixo','abaixo','joelho'], chips:[['sóleo','🔴 SÓLEO: POR BAIXO',R]],
  draw:(t,w)=>legX({g:'dim',so:'hi'})+tagX(330,1040,'SÓLEO',R,t-w.at('sóleo')+.2)+tagX(780,860,'ABAIXO DO JOELHO',T,t-w.at('abaixo')+.2)},
 {ch:'POR DENTRO', dark:1, hl:['sentado','joelho','dobrado','gastrocnêmio','frouxo'], chips:[['dobrado','📐 JOELHO A 90°',T],['frouxo','〰️ GASTROCNÊMIO FROUXO',R]], max:2,
  draw:(t,w)=>{const f=fr(t,w.at('frouxo')-.3,w.at('frouxo')+.6); return legX({bent:1,g:'hi',so:'dim',slack:f,x:-40,y:40})+tagX(330,980,'FROUXO',R,t-w.at('frouxo'));}},
 {ch:'POR DENTRO', hl:['corda','solta','ponta'], chips:[['corda','🪢 UMA CORDA SOLTA',Y,INK]],
  draw:(t,w)=>`<g transform="translate(0 0)">${rope(540,820,fr(t,w.at('solta')-.3,w.at('solta')+.5))}</g>`},
 {ch:'POR DENTRO', dark:1, hl:['sóleo','muda','nada'], chips:[['sóleo','✅ SÓLEO: IGUAL',G]],
  draw:(t,w)=>legX({bent:1,g:'dim',so:'hi',slack:1,x:-40,y:40})+tagX(330,1080,'SÓLEO',R,t-w.at('sóleo')+.2)},
 {ch:'RESULTADO', src:SRC, hl:['sóleo','dois','nove','sentado','dois','um','pé','empate'], chips:[['primeiro','SÓLEO · VOLUME',INK]],
  ev:[['thud','empate']],
  draw:(t,w)=>{const a=w.at('nove'),b=w.at('um'); return bars(540,840,[2.1,2.9],[C,Y],[['EM PÉ',t>b?'+2,1%':''],['SENTADO',t>a?'+2,9%':'']],13,'SÓLEO (mesma escala)',1.2*Math.min(1,fr(t,.3,1)))+stamp(540,1190,'EMPATE',G,fr(t,w.at('empate')-.1,w.at('empate')+.5)*1.2,-6,58);}},
 {ch:'RESULTADO', src:SRC, hl:['gastrocnêmio','fora','doze','quatro','pé','um','sete','sentado'], chips:[['fora','GASTRO · PARTE DE FORA',INK]],
  ev:[['thud','doze'],['pop','um']],
  draw:(t,w)=>{const a=w.at('doze'),b=w.at('contra'); return bars(540,840,[t>a-.2?12.4*ez(fr(t,a-.2,a+.6)):0,t>b?1.7:0],[C,Y],[['EM PÉ',t>a?'+12,4%':''],['SENTADO',t>b+.3?'+1,7%':'']],13,'GASTROCNÊMIO · FORA',1.2);}},
 {ch:'RESULTADO', src:SRC, hl:['dentro','nove','dois','zero','seis'], chips:[['dentro','GASTRO · PARTE DE DENTRO',INK]],
  ev:[['thud','nove'],['pop','zero']],
  draw:(t,w)=>{const a=w.at('nove'),b=w.at('zero'); return G0(300,860,.62,bars(0,0,[12.4,1.7],[C,Y],[['EM PÉ','+12,4%'],['SENTADO','+1,7%']],13,'FORA',1.2))+G0(780,860,.62*pv(t),bars(0,0,[t>a-.2?9.2*ez(fr(t,a-.2,a+.6)):0,t>b?.6:0],[C,Y],[['EM PÉ',t>a?'+9,2%':''],['SENTADO',t>b+.2?'+0,6%':'']],13,'DENTRO',1.2));}},
 {ch:'RESULTADO', dark:1, src:SRC, hl:['sentado','gastrocnêmio','quase','não','cresceu'], chips:[['gastrocnêmio','🔎 É ESSE: O GASTROCNÊMIO',T],['quase','😬 SENTADO: QUASE NÃO CRESCEU',R]], max:2,
  draw:(t,w)=>legX({bent:1,g:'hi',so:'dim',slack:1,x:-40,y:40,ring:fr(t,w.at('gastrocnêmio')-.2,w.at('gastrocnêmio')+.3)})},
 {ch:'CONCLUSÃO', hl:['máquina','sentada','não','inútil','treina','sóleo'], chips:[['não','👍 NÃO É INÚTIL',INK],['treina','✓ TREINA O SÓLEO',Y,INK]],
  draw:(t,w)=>calfSeat('ele',ccyc(t,1.8),{s:1.1,x:-20})},
 {ch:'RESSALVA', dark:1, src:SRC, hl:['catorze','iniciantes','outro','lado','própria','perna'], chips:[['catorze','⚠️ SÓ 14 INICIANTES',Y,INK],['própria','✓ A MESMA PESSOA',T]], max:2,
  draw:(t,w)=>{const p=w.at('outro')-.3; return t<p?crowd14(540,760,t,-5):G0(0,0,1,legX({g:'hi',so:'dim',s:.62,x:-20,y:300})+legX({bent:1,g:'dim',so:'hi',slack:1,s:.62,x:360,y:390})+TX(330,1230,'EM PÉ',28,'#5BE3C8')+TX(760,1230,'SENTADO',28,'#5BE3C8')+`<path d="M260 1270 Q 540 1340 840 1270" stroke="#5BE3C8" stroke-width="4" fill="none"/>`);}},
 {ch:'CONCLUSÃO', hl:['músculo','formato','cresce','pé','joelho','esticado'], chips:[['cresce','✅ CRESCE EM PÉ',G],['esticado','📏 JOELHO ESTICADO',T]], max:2,
  draw:(t,w)=>calfStand('ela',ccyc(t,1.7),{s:1,x:-200})+xrayCard(800,780,t-w.at('formato')+.2)},
 {ch:'E VOCÊ?', hl:['você','panturrilha','pé','sentado','comenta'], chips:[['você','E VOCÊ?',INK,P,'big'],['comenta','💬 COMENTA AQUI',C]],
  draw:(t,w)=>duo4(t,{tags:true,glow:false})+`<text x="540" y="${640+Math.sin(t*3)*14}" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="170" fill="${Y}" stroke="#1E1712" stroke-width="5">?</text>`},
];
