// ---------- Erros comuns #01 · peças novas ----------
const SRCN='McDermott et al. 2017 · J Athl Train (NATA)', SRCH='Hall 2008 · Int J Obes';
function scaleBox(x,y,txt,col,s){return G0(x,y,s||1,`<rect x="-200" y="-34" width="400" height="58" rx="22" fill="#E9E2D6" stroke="#1E1712" stroke-width="6"/><rect x="-90" y="-28" width="180" height="40" rx="8" fill="#1E1712"/>${TX(0,4,txt,32,col||'#7BD389',{f:'Fraunces'})}`);}
function onScale(who,t,txt,o){o=o||{}; const b=Math.abs(Math.sin(t*3))*4; return scaleBox(540,FLOOR-20,txt,o.col,1.1)+G0(540,FLOOR-52-b,o.s||1.05,frontPerson(who,{arms:o.arms||'down',t,mood:o.mood,glow:o.glow}));}
function drops(x,y,t,n,sp){let s='';for(let k=0;k<(n||6);k++){const ph=(t*(sp||1)+k/(n||6))%1, xx=x+Math.sin(k*2.3)*170, yy=y+ph*260; s+=`<path d="M${xx} ${yy-26} q16 22 0 34 q-16 -12 0 -34z" fill="#6FB7E8" stroke="#1E1712" stroke-width="3" opacity="${1-ph}"/>`;}return s;}
function bottle(x,y,fill,lbl,h,col){h=h||240; const f=cl(fill,0,1); return `<g transform="translate(${x} ${y})"><rect x="-26" y="${-h-60}" width="52" height="34" rx="8" fill="${col||B}" stroke="#1E1712" stroke-width="5"/><rect x="-70" y="${-h-30}" width="140" height="${h+30}" rx="34" fill="#FFFFFF" fill-opacity=".7" stroke="#1E1712" stroke-width="6"/><rect x="-62" y="${-h*f}" width="124" height="${h*f}" rx="26" fill="#6FB7E8"/>${lbl?TX(0,60,lbl,40,INK,{f:'Fraunces'}):''}</g>`;}
function weight(x,y,lbl){return `<g transform="translate(${x} ${y})"><path d="M-70 0 L-50 -110 H50 L70 0 Z" fill="#5A4A3C" stroke="#1E1712" stroke-width="6" stroke-linejoin="round"/><circle cx="0" cy="-124" r="22" fill="none" stroke="#1E1712" stroke-width="9"/>${TX(0,-36,lbl,40,P,{f:'Fraunces'})}</g>`;}
function seesaw(x,y,tilt,L,R){return `<g transform="translate(${x} ${y})"><path d="M-60 120 L0 0 L60 120 Z" fill="${BR}" stroke="#1E1712" stroke-width="6"/><g transform="rotate(${tilt})"><rect x="-330" y="-14" width="660" height="24" rx="12" fill="${INK}"/>${L}${R}</g></g>`;}
function thermo(x,y,u){const h=260*cl(u,0,1);return `<g transform="translate(${x} ${y})"><rect x="-34" y="-300" width="68" height="320" rx="34" fill="${P}" stroke="#1E1712" stroke-width="6"/><circle cx="0" cy="40" r="56" fill="${R}" stroke="#1E1712" stroke-width="6"/><rect x="-16" y="${10-h}" width="32" height="${h+20}" rx="16" fill="${R}"/></g>`;}
function fatBlob(x,y,s,t){const k=1+.03*Math.sin((t||0)*4); return G0(x,y,(s||1)*k,`<path d="M-150 -40 q0 -90 90 -90 q40 -40 110 -10 q100 10 90 100 q30 80 -40 110 q-60 50 -150 20 q-110 0 -100 -130z" fill="#F2C94C" stroke="#1E1712" stroke-width="7"/><ellipse cx="-50" cy="-50" rx="40" ry="22" fill="#FFF1B8" opacity=".8"/>${TX(0,30,'1 KG',64,INK,{f:'Fraunces'})}${TX(0,80,'DE GORDURA',28,INK)}`);}
function calBar(x,y,u,f,lbl){const W=760; return `<g transform="translate(${x} ${y})"><rect x="${-W/2}" y="-60" width="${W}" height="120" rx="30" fill="${P}" stroke="#1E1712" stroke-width="7"/><rect x="${-W/2+10}" y="-50" width="${(W-20)*cl(u,0,1)*f}" height="100" rx="22" fill="${C}"/>${TX(0,-90,lbl,36,INK)}</g>`;}
function battery(x,y,u){const c=u>.5?G:u>.25?Y:R; return `<g transform="translate(${x} ${y})"><rect x="-200" y="-90" width="400" height="180" rx="30" fill="${P}" stroke="#1E1712" stroke-width="8"/><rect x="200" y="-36" width="30" height="72" rx="8" fill="#1E1712"/><rect x="-184" y="-74" width="${368*cl(u,0,1)}" height="148" rx="20" fill="${c}"/></g>`;}
function pctBars(x,y,u){return G0(x,y,1,panel(0,0,700,460,'REPOR DEPOIS DO TREINO',T)+`<path d="M-300 170 h600" stroke="#1E1712" stroke-width="5"/>`+[[100,'100%'],[150,'150%']].map(([v,l],k)=>{const h=240*v/150*ez(cl(u-k*.25,0,1)); const cx=-130+k*260; return `<rect x="${cx-70}" y="${170-h}" width="140" height="${h}" rx="12" fill="#6FB7E8" stroke="#1E1712" stroke-width="5"/>${u>.6?TX(cx,150-h,l,52,INK,{f:'Fraunces'}):''}`;}).join(''));}

const S=[
 {ch:'ERRO 1', hl:['balança','quilo','leve','não','gordura'], chips:[[-1,'⚖️ −1 KG NO TREINO?',INK]],
  ev:[['thud','gordura']],
  draw:(t,w)=>{const q=w.at('quilo'); const kg=(71-fr(t,q-.2,q+.9)).toFixed(1).replace('.',','); return onScale('ela',t,kg+' kg',{glow:undefined})+drops(540,520,t,6,.9)+stamp(540,470,'NÃO FOI GORDURA',R,fr(t,w.at('gordura')-.1,w.at('gordura')+.5)*1.2,-6,56);}},
 {ch:'ERRO 1', hl:['fim','conta','certa'], chips:[['conta','🧮 A CONTA CERTA NO FIM',Y,INK]],
  draw:(t,w)=>onScale('ela',t,'70,0 kg',{arms:'chin'})+`<text x="820" y="${620+Math.sin(t*3)*12}" font-family="Fraunces" font-weight="800" font-size="150" fill="${C}">?</text>`},
 {ch:'SUOR', hl:['corpo','esquenta','suor','resfria'], chips:[['esquenta','🌡 O CORPO ESQUENTA',R],['suor','💦 O SUOR RESFRIA',B]],
  draw:(t,w)=>{const e=w.at('esquenta'),s=w.at('suor'); return thermo(200,880,fr(t,e-.3,e+1.2)*(1-.4*fr(t,s,s+1.5)))+G0(600,FLOOR,1.1,frontPerson('ela',{arms:'down',t,glow:t>e&&t<s+.6?'abs':null}))+(t>s-.2?drops(600,480,t,8,1.2):'');}},
 {ch:'SUOR', src:SRCN, hl:['meio','litro','quatro','litros','hora'], chips:[['meio','💧 POR HORA DE TREINO',B]],
  draw:(t,w)=>{const m=w.at('meio'),q=w.at('quatro'); return (t>m-.3?bottle(310,1050,fr(t,m-.2,m+.8)*.125,'0,5 L',420):'')+(t>q-.3?bottle(770,1050,fr(t,q-.2,q+1.4),'4 L',420):'')+(t>q+.4?TX(540,560,'até',60,BR,{f:'Fraunces'}):'');}},
 {ch:'SUOR', src:SRCN, hl:['litro','suor','quilo'], chips:[['quilo','1 L ≈ 1 KG',P,INK,'big']],
  draw:(t,w)=>{const q=w.at('quilo'); const tl=lerp(-12,0,ez(fr(t,q-.6,q+.4))); return seesaw(540,900,tl,bottle(-230,-14,1,'',200),weight(230,-14,'1 kg'))+(t>w.at('suor')-.2?TX(310,1080,'SUOR',40,B):'');}},
 {ch:'GORDURA', hl:['conta','gordura'], chips:[[0,'🧈 A CONTA DA GORDURA',Y,INK]],
  draw:(t,w)=>fatBlob(540,800,1.3,t)},
 {ch:'GORDURA', src:SRCH, hl:['quilo','regra','clássica','déficit','sete','mil','setecentas','calorias'], chips:[['sete','🔥 ~7.700 KCAL',C]],
  ev:[['thud','sete']],
  draw:(t,w)=>{const s=w.at('sete'); const n=Math.round(7700*ez(fr(t,s-.2,s+1.4))); return fatBlob(540,640,.9,t)+calBar(540,1000,fr(t,s-.3,s+1.4),1,'DÉFICIT PRA PERDER 1 KG')+(t>s-.3?TX(540,1150,n.toLocaleString('pt-BR')+' kcal',70,C,{f:'Fraunces'}):'');}},
 {ch:'GORDURA', src:SRCH, hl:['treino','hora','perto'], chips:[['treino','🏃 1 HORA DE TREINO',INK]],
  ev:[['thud','perto']],
  draw:(t,w)=>calBar(540,700,1,1,'PRA PERDER 1 KG')+calBar(540,980,fr(t,w.at('treino'),w.at('hora')+.8),.08,'1 HORA DE TREINO')+stamp(540,1180,'NEM PERTO',R,fr(t,w.at('perto')-.1,w.at('perto')+.5)*1.2,-6,62)},
 {ch:'ERRO 1', dark:1, hl:['quilo','sumiu','água'], chips:[['água','💧 ERA ÁGUA',B]],
  ev:[['thud','água']],
  draw:(t,w)=>onScale('ela',t,'70,0 kg',{arms:'chin'})+stamp(800,760,'ÁGUA',B,fr(t,w.at('água')-.1,w.at('água')+.5)*1.2,-6,80)+drops(540,500,t,5,.8)},
 {ch:'SIGA', hl:['segue','fôlego','sexta','erro'], chips:[['sexta','📅 SEXTA TEM MAIS UM ERRO',INK]],
  draw:(t,w)=>G0(540,FLOOR,1.05,frontPerson('ele',{arms:'flex',t}))+G0(540,640,pv(t-.1),followBtn(t>w.at('fôlego'),0,0))},
 {ch:'ERRO 2', src:SRCN, hl:['segundo','erro','repor','dois','rendimento'], chips:[[0,'2️⃣ SEGUNDO ERRO',R],['repor','🚱 NÃO REPOR',INK],['dois','📉 −2% DE ÁGUA = RENDE MENOS',R]], max:2,
  draw:(t,w)=>{const d=w.at('dois'); return battery(540,700,1-.75*fr(t,d,w.at('rendimento')+.6))+G0(540,FLOOR,.95,frontPerson('ela',{arms:'down',t,mood:t>d?'strain':null}))+drops(540,560,t,4,.8);}},
 {ch:'ERRO 2', src:SRCN, hl:['setenta','quilos','quilo','quatrocentos'], chips:[['setenta','70 KG',P,INK,'big'],['quatrocentos','2% = 1,4 KG',C,P,'big']],
  draw:(t,w)=>{const q=w.at('quatrocentos'); const kg=(70-1.4*fr(t,q-.3,q+.6)).toFixed(1).replace('.',','); return onScale('ele',t,kg+' kg',{s:1});}},
 {ch:'A CONTA', src:SRCN, hl:['pese','antes','depois','quilo','litro','repor'], chips:[['antes','⚖️ ANTES E DEPOIS',INK],['litro','1 KG A MENOS = 1 L',B]], max:2,
  draw:(t,w)=>{const d=w.at('depois'),l=w.at('litro'); return scaleBox(300,900,'70,0 kg','#7BD389',1)+TX(300,820,'ANTES',40,INK)+(t>d-.2?scaleBox(780,900,'69,0 kg','#FF8A73',1)+TX(780,820,'DEPOIS',40,INK):'')+(t>l-.3?bottle(540,1220,fr(t,l-.2,l+.8)*.67,'',180):'');}},
 {ch:'A CONTA', src:SRCN, hl:['recomendação','cem','cento','cinquenta'], chips:[['recomendação','✅ A RECOMENDAÇÃO',G]],
  draw:(t,w)=>pctBars(540,860,fr(t,w.at('cem')-.3,w.at('cinquenta')+.8)*1.3)},
 {ch:'A CONTA', src:SRCN, hl:['quilo','litro','meio','poucos'], chips:[['litro','💧 1 L A 1,5 L',B],['poucos','🥤 AOS POUCOS',T]], max:2,
  draw:(t,w)=>{const a=w.at('litro'),m=w.at('meio'); return bottle(330,1100,fr(t,a-.3,a+.8),'1 L',300)+(t>m-.3?bottle(750,1100,fr(t,m-.3,m+1),'1,5 L',450):'')+(t>m-.3?TX(540,900,'a',70,BR,{f:'Fraunces'}):'');}},
 {ch:'RESUMO', hl:['gordura','devagar','balança','suor'], chips:[['gordura','🐢 GORDURA SAI DEVAGAR',Y,INK],['balança','⚖️ A BALANÇA MEDE O SUOR',B]], max:2,
  draw:(t,w)=>{const b=w.at('balança'); return t<b-.3?fatBlob(540,800,1-.25*fr(t,.3,b),t)+`<text x="780" y="1000" font-size="110">🐢</text>`:onScale('ela',t,'70,0 kg',{})+drops(540,500,t,6,1);}},
 {ch:'E VOCÊ?', hl:['você','comemorou','quilo','comenta'], chips:[['você','E VOCÊ?',INK,P,'big'],['comenta','💬 COMENTA AQUI',C]],
  draw:(t,w)=>onScale('ela',t,'−1 kg 🎉',{arms:'flex'})+`<text x="840" y="${640+Math.sin(t*3)*14}" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="170" fill="${Y}" stroke="#1E1712" stroke-width="5">?</text>`},
];
