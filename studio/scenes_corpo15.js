// ---------- Série verde #15 · alongamento 10 min ----------
const SRCBI='Bisconti et al. 2020 · J Physiol', SRCBA='Bandy, Irion & Briggler 1997 · Phys Ther';
const rot2=(v,a)=>[v[0]*Math.cos(a)-v[1]*Math.sin(a),v[0]*Math.sin(a)+v[1]*Math.cos(a)];
const add=(a,b,k)=>[a[0]+b[0]*(k===undefined?1:k),a[1]+b[1]*(k===undefined?1:k)];
function armTo(sh,tg,bend){const d=[tg[0]-sh[0],tg[1]-sh[1]], L=Math.hypot(...d), u=[d[0]/L,d[1]/L], r=Math.min(L,268);
  const hd=add(sh,u,r); const el=add(add(sh,u,r*.55),[u[1],-u[0]],(bend||1)*Math.max(8,(275-r)*.6)); return [el,hd];}
function mat(x0,x1){return `<rect x="${x0}" y="${FLOOR-14}" width="${x1-x0}" height="22" rx="11" fill="${C}" stroke="${OL}" stroke-width="5"/>`;}
// sentado, pernas esticadas para a direita; f: 0 tronco em pé .. 1 dobrado sobre as pernas
function seatFold(who,f,o){o=o||{}; const sc=o.s||1.12;
  const hip=[360,FLOOR-52], kn=[hip[0]+186,FLOOR-44], ft=[kn[0]+176,FLOOR-40];
  const th=(-90+58*f)*Math.PI/180, sh=add(hip,[Math.cos(th),Math.sin(th)],236), hd0=add(sh,[Math.cos(th+.25),Math.sin(th+.25)],84);
  const tg=[lerp(kn[0]+30,ft[0]+10,f),lerp(kn[1]-30,ft[1]-40,f)];
  const [el1,hd1]=armTo(sh,tg,1), [el2,hd2]=armTo(sh,[tg[0]-14,tg[1]+4],1);
  const J={hip,sh,head:hd0,kn1:kn,ft1:ft,kn2:[kn[0]-6,kn[1]-4],ft2:[ft[0]-8,ft[1]-4],el1,hd1,el2,hd2};
  let s=`<g transform="translate(540 ${FLOOR}) scale(${sc}) translate(-${o.cx||560} ${-FLOOR})">`+mat(250,900);
  if(o.band){const k=.5+.5*Math.sin((o.t||0)*5); s+=`<path d="M${hip[0]+30} ${FLOOR-96} Q${kn[0]} ${FLOOR-120} ${ft[0]-20} ${FLOOR-92}" stroke="#5BE38A" stroke-width="${14+6*k}" fill="none" stroke-linecap="round" opacity=".8"/>`;}
  s+=sidePerson(who,J,{face:1,mood:o.mood,hrot:(th*180/Math.PI+90)*.55,fa1:-80,fa2:-80});
  return s+'</g>';}
const SF=(who,t,o)=>{o=o||{}; const P=o.P||4, u=((t+(o.ph||0))%P)/P; const f=(o.f0||.25)+((o.f1||.85)-(o.f0||.25))*(u<.35?ez(u/.35):u<.75?1:1-ez((u-.75)/.25)); return seatFold(who,f,{t,...o});};
// em pé, alongando o quadríceps (puxa o pé para trás); u: 0 perna reta .. 1 calcanhar no glúteo
function quadSt(who,u,o){o=o||{}; const sc=o.s||1.05; const hip=[540,FLOOR-372], sh=[536,hip[1]-238];
  const kn=[548+10*u,FLOOR-186-6*u], a=lerp(Math.PI/2,-Math.PI/2-.35,ez(u)), ft=add(kn,[Math.cos(a),Math.sin(a)],176);
  const [el2,hd2]=armTo(sh,add(ft,[-4,-6]),-1); const J={hip,sh,head:[sh[0]+10,sh[1]-84],kn2:[kn[0]-34,kn[1]+4],ft2:[ft[0]-44,ft[1]+4],kn1:[540,FLOOR-186],ft1:[544,FLOOR-8],el2,hd2,el1:[sh[0]+120,sh[1]+70],hd1:[sh[0]+235,sh[1]+40+6*Math.sin((o.t||0)*3)]};
  let s=`<g transform="translate(540 ${FLOOR}) scale(${sc}) translate(-540 ${-FLOOR})"><rect x="380" y="${FLOOR-6}" width="320" height="18" rx="9" fill="#1A3A31"/>`;
  if(o.glow) s+=`<ellipse cx="${hip[0]+20}" cy="${hip[1]+110}" rx="70" ry="110" fill="url(#glowV)"/>`;
  s+=sidePerson(who,J,{face:1,mood:o.mood,fa2:lerp(0,-200,ez(u))});
  return s+'</g>';}
const QS=(who,t,o)=>{o=o||{}; const P=o.P||4, v=((t+(o.ph||0))%P)/P; return quadSt(who,v<.25?ez(v/.25):v<.8?1:1-ez((v-.8)/.2),{t,...o});};
// panturrilha na parede; k: 0..1 inclinação
function calfSt(who,k,o){o=o||{}; const sc=o.s||1.05; const wx=800, hip=[500+30*k,FLOOR-352+6*k], sh=[612+36*k,FLOOR-560+14*k];
  const J={hip,sh,head:[sh[0]+56,sh[1]-66],kn1:[hip[0]+120+20*k,FLOOR-200],ft1:[hip[0]+150,FLOOR-8],kn2:[(hip[0]+350)/2,(hip[1]+FLOOR-8)/2],ft2:[350,FLOOR-8],el1:[sh[0]+70,sh[1]+100],hd1:[wx-24,sh[1]-10],el2:[sh[0]+60,sh[1]+110],hd2:[wx-28,sh[1]+6]};
  let s=`<g transform="translate(540 ${FLOOR}) scale(${sc}) translate(-${o.cx||560} ${-FLOOR})"><rect x="${wx}" y="${FLOOR-820}" width="60" height="820" rx="10" fill="#E8DCC8" stroke="${OL}" stroke-width="6"/><rect x="280" y="${FLOOR-6}" width="560" height="18" rx="9" fill="#1A3A31"/>`;
  if(o.glow) s+=`<ellipse cx="${(J.kn2[0]+350)/2}" cy="${(J.kn2[1]+FLOOR)/2}" rx="60" ry="100" fill="url(#glowV)"/>`;
  s+=sidePerson(who,J,{face:1,mood:o.mood,fa2:0});
  return s+'</g>';}
const CS=(who,t,o)=>calfSt(who,.5+.5*Math.sin(t*1.6+((o&&o.ph)||0)),{t,...(o||{})});
// artéria: tubo que dilata + glóbulos passando
function artery(x,y,u,t,wide,lbl,col){ if(u<=0) return ''; const r=lerp(44,44+34*wide,ez(cl(u*1.2,0,1))); let s=`<rect x="-420" y="-230" width="840" height="460" rx="34" fill="${P}" stroke="${OL}" stroke-width="7"/>${TX(0,-170,lbl,32,INK)}`;
  s+=`<path d="M-360 ${-r} C-120 ${-r-8} 120 ${-r-8} 360 ${-r} V${r} C120 ${r+8} -120 ${r+8} -360 ${r} Z" fill="#F2B8AE" stroke="${R}" stroke-width="12"/>`;
  const n=7+Math.round(6*wide); for(let k=0;k<n;k++){const px=-360+((k*720/n+t*(160+160*wide))%720), py=Math.sin(k*2.1)*r*.45; s+=`<ellipse cx="${px}" cy="${py}" rx="20" ry="13" fill="${R}" stroke="#8E2020" stroke-width="3"/>`;}
  if(col) s+=`<path d="M-300 ${r+70} h600" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`;
  return G0(x,y,pv(u),s);}
function vascBars(x,y,u,k){ if(u<=0) return ''; const it=[['FLUXO NA COXA','+30%',30,G,'🩸'],['DILATAÇÃO (JOELHO)','+25%',25,B,'🦵'],['RIGIDEZ','−25%',25,R,'🧱'],['BRAÇO (NÃO ALONGADO)','+8%',8,PU,'💪']];
  let s=`<rect x="-440" y="-330" width="880" height="660" rx="30" fill="${P}" stroke="${OL}" stroke-width="7"/><path d="M-440 -270 v-30 a30 30 0 0 1 30 -30 h820 a30 30 0 0 1 30 30 v30z" fill="${INK}"/>${TX(0,-286,'12 SEMANAS ALONGANDO',32,P)}`;
  it.forEach(([l,v,n,c,ic],j)=>{ if(j>=k) return; const f=ez(cl((u-j*.12)*1.6,0,1)), yy=-190+j*130;
    s+=`<text x="-400" y="${yy+30}" font-size="56">${ic}</text>${TX(-320,yy-12,l,26,INK,{a:'start'})}<rect x="-320" y="${yy+4}" width="${540*n/30*f}" height="52" rx="12" fill="${c}" stroke="${OL}" stroke-width="5"/>${f>.8?TX(-320+540*n/30*f+18,yy+46,v,46,c,{a:'start',f:'Fraunces'}):''}`;});
  return G0(x,y,pv(u),s);}
function groups2(x,y,u,t,t2){ if(u<=0) return ''; const f2=cl(t2,0,1);
  const card=(cx,head,hc,ic,sub)=>`<rect x="${cx-200}" y="-220" width="400" height="440" rx="30" fill="${P}" stroke="${OL}" stroke-width="7"/><path d="M${cx-200} -160 v-30 a30 30 0 0 1 30 -30 h340 a30 30 0 0 1 30 30 v30z" fill="${hc}"/>${TX(cx,-176,head,32,P)}<text x="${cx}" y="60" text-anchor="middle" font-size="150">${ic}</text>${TX(cx,170,sub,30,INK)}`;
  return G0(x,y,pv(u),card(-215,'ALONGOU',G,'🧘','5× POR SEMANA')+(f2>0?G0(215,0,pv(t2),card(0,'NADA',INK+'CC','🛋️','SÓ A ROTINA')):''));}
function caveat15(x,y,u){ if(u<=0) return ''; const it=[['⏱','NO ESTUDO: 20 A 40 MIN',B],['📅','POR 12 SEMANAS',T13],['🌱','30 DIAS = O COMEÇO',C]]; let s='';
  it.forEach(([ic,l,c],k)=>{s+=G0(0,(k-1)*170,pv(u-k*.6),`<rect x="-430" y="-70" width="860" height="140" rx="26" fill="${P}" stroke="${OL}" stroke-width="6"/><text x="-350" y="26" text-anchor="middle" font-size="76">${ic}</text>${TX(-270,18,l,42,c,{a:'start'})}`);});
  return G0(x,y,1,s);}
function three(x,y,u,k){ if(u<=0) return ''; const it=[['POSTERIOR','🦵',B],['QUADRÍCEPS','🦿',C],['PANTURRILHA','🦶',G]]; let s='';
  it.forEach(([l,ic,c],j)=>{ if(j>=k) return; s+=G0((j-1)*300,0,pv(u-j*.0),`<rect x="-135" y="-150" width="270" height="300" rx="28" fill="${P}" stroke="${OL}" stroke-width="7"/><text x="0" y="10" text-anchor="middle" font-size="110">${ic}</text>${TX(0,100,l,30,c)}`);});
  return G0(x,y,1,s);}
function secCmp(x,y,u){ if(u<=0) return ''; const f=ez(cl(u*1.3,0,1));
  const col=(cx,l,c,h)=>`<rect x="${cx-120}" y="${-h*f}" width="240" height="${h*f}" rx="16" fill="${c}" stroke="${OL}" stroke-width="6"/>${f>.9?TX(cx,-h-30,l,64,c,{f:'Fraunces'}):''}`;
  return G0(x,y,1,`<rect x="-380" y="-440" width="760" height="560" rx="30" fill="${P}" stroke="${OL}" stroke-width="7"/>`+col(-170,'30 s',G,300)+col(170,'60 s',INK+'99',300)+`<path d="M-330 0 h660" stroke="${OL}" stroke-width="6"/>`+TX(-170,70,'GANHO',30,INK)+TX(170,70,'MESMO GANHO',30,INK));}
function degCard(x,y,u){ if(u<=0) return ''; const f=ez(cl(u*1.2,0,1)), a=8.5*f*4; return G0(x,y,pv(u),`<rect x="-260" y="-230" width="520" height="460" rx="34" fill="${P}" stroke="${OL}" stroke-width="7"/>${TX(0,-170,'AMPLITUDE DO JOELHO',30,INK)}<path d="M-160 120 h300" stroke="${OL}" stroke-width="14" stroke-linecap="round"/><path d="M-160 120 l${300*Math.cos(-(20+a)*Math.PI/180)} ${300*Math.sin(-(20+a)*Math.PI/180)}" stroke="${G}" stroke-width="14" stroke-linecap="round"/><path d="M-160 120 l${300*Math.cos(-20*Math.PI/180)} ${300*Math.sin(-20*Math.PI/180)}" stroke="${INK}55" stroke-width="10" stroke-linecap="round" stroke-dasharray="14 10"/>${TX(60,-40,'+'+(8.5*f).toFixed(1).replace('.',',')+'°',96,G,{f:'Fraunces'})}`);}
const S=[
 {hl:['alongamento','dez','minutos','todo','dia','trinta','acontece'], chips:[[-1,'🧘 10 MIN TODO DIA',INK],['acontece','👀 O QUE ACONTECE?',C]], max:2, day:['trinta',1,30],
  draw:(t,w)=>SF('ela',t,{P:3.2,ph:.6,band:t>w.at('acontece')-.2})},
 {hl:['fim','ninguém','espera','artérias'], chips:[[0,'🏆 NO FIM: A SURPRESA',Y,INK],['artérias','🫀 SUAS ARTÉRIAS',R]], max:2,
  draw:(t,w)=>{const a=w.at('artérias'); return t<a-.3?QS('ele',t,{P:3.4,ph:.8}):artery(540,820,t-a+.3,t,.2,'ARTÉRIA',null);}},
 {hl:['três','posterior','coxa','quadríceps','panturrilha'], chips:[[0,'3️⃣ TRÊS ALONGAMENTOS',INK]], max:1,
  draw:(t,w)=>{const a=w.at('posterior'), b=w.at('quadríceps'), c=w.at('panturrilha'); return three(540,560,t-a+.2,1+(t>b-.2?1:0)+(t>c-.2?1:0))+(t<b-.2?G0(540,FLOOR,.62,`<g transform="translate(-540 ${-FLOOR})">${SF('ela',t,{P:3,ph:.4})}</g>`):t<c-.2?G0(540,FLOOR,.62,`<g transform="translate(-540 ${-FLOOR})">${QS('ele',t,{P:3})}</g>`):G0(540,FLOOR,.62,`<g transform="translate(-540 ${-FLOOR})">${CS('ela',t)}</g>`));}},
 {hl:['semana','um','trinta','segundos','dor','tensão'], chips:[[0,'1️⃣ SEMANA 1',OR],[{tmr:30},''],['dor','🚫 SEM DOR',R]], max:2, day:['semana',1,7],
  draw:(t,w)=>SF('ele',t,{P:5,f0:.35,f1:.7,mood:t>w.at('tensão')-.2?'strain':null})},
 {src:SRCBA, hl:['estudo','noventa','três','trinta','segundos','bastam'], chips:[['noventa','👥 93 PESSOAS',B],['trinta','30 s JÁ BASTAM',P,G,'big']], max:2,
  ev:[['thud','trinta']],
  draw:(t,w)=>{const a=w.at('trinta'); return t<a-.4?crowdN(540,460,t,.2,93,12):secCmp(540,1020,t-a+.4);}},
 {hl:['semana','dois','segue','fôlego','amanhã','desafio'], chips:[[0,'2️⃣ SEMANA 2',B],['segue','➕ SEGUE O FÔLEGO',C],['amanhã','📅 AMANHÃ TEM OUTRO DESAFIO',INK]], max:2, day:['semana',8,14],
  draw:(t,w)=>SF('ela',t,{P:4,f0:.4,f1:1,band:true})+followB(540,1350,t>w.at('fôlego'))},
 {src:SRCBI, hl:['semana','três','joelho','oito','graus','amplitude','seis'], chips:[[0,'3️⃣ SEMANA 3',PU],['oito','+8,5°',P,G,'big']], max:2, day:['semana',15,21],
  ev:[['thud','oito']],
  draw:(t,w)=>{const a=w.at('joelho'); return t<a-.3?QS('ele',t,{P:3.6,glow:true}):degCard(540,820,t-a+.3);}},
 {src:SRCBI, hl:['semana','quatro','dentro','italiano','trinta','nove','jovens'], chips:[[0,'4️⃣ SEMANA 4',G],['dentro','🔬 E POR DENTRO?',C],['trinta','🇮🇹 39 JOVENS',INK]], max:2, day:['semana',22,30],
  draw:(t,w)=>{const a=w.at('trinta'); return t<a-.3?CS('ele',t,{glow:true}):crowdN(540,680,t-a+.3,0,39,8);}},
 {src:SRCBI, hl:['grupo','alongou','pernas','cinco','vezes','outro','nada'], chips:[['cinco','🧘 5× POR SEMANA',G],['nada','🛋️ O OUTRO: NADA',INK]], max:2,
  draw:(t,w)=>groups2(540,820,t-.1,t,t-w.at('outro')+.2)},
 {src:SRCBI, dark:1, hl:['doze','semanas','fluxo','sangue','coxa','trinta'], chips:[['doze','📅 12 SEMANAS',INK],['trinta','+30% DE FLUXO',P,G,'big']], max:2,
  ev:[['thud','trinta']],
  draw:(t,w)=>{const a=w.at('trinta'); return artery(540,820,t,t,t>a-.2?1:.2,'ARTÉRIA DA COXA',null)+(t>a-.2?stamp(540,1130,'+30%',G,fr(t,a-.2,a+.4)*1.2,-6,80):'');}},
 {src:SRCBI, dark:1, hl:['artéria','joelho','dilatação','vinte','cinco'], chips:[['joelho','🦵 ARTÉRIA ATRÁS DO JOELHO',B],['vinte','+25%',P,B,'big']], max:2,
  ev:[['thud','vinte']],
  draw:(t,w)=>vascBars(540,840,t+.3,1+(t>w.at('vinte')-.3?1:0))},
 {src:SRCBI, dark:1, hl:['rigidez','artérias','caiu','vinte','cinco'], chips:[['rigidez','🧱 RIGIDEZ',R],['vinte','ATÉ −25%',P,R,'big']], max:2,
  ev:[['thud','vinte']],
  draw:(t,w)=>vascBars(540,840,1,2+(t>w.at('vinte')-.3?1:0))},
 {src:SRCBI, hl:['curioso','braço','alongado','oito'], chips:[['curioso','🤯 O MAIS CURIOSO',Y,INK],['oito','+8% NO BRAÇO',P,PU,'big']], max:2,
  ev:[['thud','oito']],
  draw:(t,w)=>vascBars(540,840,1,3+(t>w.at('oito')-.3?1:0))},
 {src:SRCBI, hl:['quem','não','alongou','nada','mudou'], chips:[[0,'🛋️ QUEM NÃO ALONGOU?',INK]], max:1,
  ev:[['thud','nada']],
  draw:(t,w)=>{const a=w.at('nada'); return artery(540,800,t+.2,t,0,'ARTÉRIA · GRUPO CONTROLE',null)+stamp(540,1150,'NADA MUDOU',INK,fr(t,a-.1,a+.5)*1.2,-6,62);}},
 {src:SRCBI, hl:['ressalva','vinte','quarenta','minutos','doze'], chips:[[0,'⚠️ RESSALVA',Y,INK]],
  draw:(t,w)=>caveat15(540,800,t-.15)},
 {hl:['prática','dez','minutos','dor','todo','dia'], chips:[[0,'✅ NA PRÁTICA',G],['dez','⏱ 10 MIN, SEM DOR',INK],['todo','📅 TODO DIA',C]], max:2,
  draw:(t,w)=>CS('ela',t)},
 {hl:['salva','alonga','topa','trinta'], chips:[[0,'📌 SALVA E COMENTA',PU],['alonga','ALONGA',P,C,'big']], max:2,
  draw:(t,w)=>SF('ela',t,{P:3,f0:.5,f1:1,band:true})},
];
