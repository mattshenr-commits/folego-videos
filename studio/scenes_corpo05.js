// ---------- utilitários (vindos do pd03) ----------
const lerp=(a,b,u)=>a+(b-a)*u, cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const fr=(t,a,b)=>cl((t-a)/(b-a),0,1);
const ez=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
function pv(u){if(u<0)return 0;if(u>=.35)return 1;const x=u/.35;return x<.6?.3+.78*(x/.6):1.08-.08*((x-.6)/.4);}
const ecyc=(t,P)=>.5-.5*Math.cos(2*Math.PI*t/P);
function ik2(h,f,l1,l2,pick){
  const dx=f[0]-h[0],dy=f[1]-h[1];let d=Math.hypot(dx,dy);d=Math.min(d,l1+l2-1);d=Math.max(d,Math.abs(l1-l2)+1);
  const a=Math.atan2(dy,dx),b=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d));
  const c1=[h[0]+l1*Math.cos(a-b),h[1]+l1*Math.sin(a-b)], c2=[h[0]+l1*Math.cos(a+b),h[1]+l1*Math.sin(a+b)];
  if(pick==='x+') return c1[0]>c2[0]?c1:c2; return c1[1]>c2[1]?c1:c2;}
const TX=(x,y,txt,sz,col,o)=>`<text x="${x}" y="${y}" text-anchor="${(o&&o.a)||'middle'}" font-family="${(o&&o.f)||'DM Sans'}" font-weight="800" font-size="${sz}" fill="${col}">${txt}</text>`;
const G0=(x,y,s,inner,rot)=>`<g transform="translate(${x} ${y}) scale(${s})${rot?` rotate(${rot})`:''}">${inner}</g>`;
function stamp(x,y,txt,col,u,rot,sz){ if(u<=0) return ''; const k=u<.25?lerp(2.2,1,u/.25):1; sz=sz||54; const w=txt.length*sz*.62+60;
  return `<g transform="translate(${x} ${y}) rotate(${rot===undefined?-8:rot}) scale(${k})" opacity="${cl(u*5,0,1)}"><rect x="${-w/2}" y="${-sz*.85}" width="${w}" height="${sz*1.55}" rx="14" fill="${P}" fill-opacity=".95" stroke="${col}" stroke-width="8"/>${TX(0,sz*.33,txt,sz,col)}</g>`;}
const SRC1='Hawari, Wilson & Gill 2019 · J Sports Sci', SRC2='Wei et al. 2023 · Scientific Reports';

// ---------- agachamento livre (de lado, olhando p/ direita) ----------
// d: 0 em pé .. 1 coxa paralela. o.bar: barra nas costas; o.chair: cadeira atrás; o.sofa: sofá atrás
function bsq(who,d,o){
  o=o||{}; const sc=o.s||1.2, ox=o.x===undefined?0:o.x, oy=o.y||0, tr=o.shake?Math.sin((o.t||0)*50)*3:0;
  const ft=[585,FLOOR-14], ft2=[570,FLOOR-18];
  const hip=[lerp(548,415,d),lerp(FLOOR-378,FLOOR-190,d)+tr];
  const kn=ik2(hip,ft,200,190,'x+'), kn2=ik2(hip,ft2,200,190,'x+');
  const lean=lerp(4,38,d)*Math.PI/180, sh=[hip[0]+235*Math.sin(lean),hip[1]-235*Math.cos(lean)];
  const head=[sh[0]+82*Math.sin(lean*.5)+12,sh[1]-82*Math.cos(lean*.5)];
  let J;
  if(o.bar){ J={hip,sh,head,kn1:kn,ft1:ft,kn2,ft2,el1:[sh[0]+30,sh[1]+70],hd1:[sh[0]+48,sh[1]-6],el2:[sh[0]+20,sh[1]+64],hd2:[sh[0]+38,sh[1]-10]}; }
  else { const a=lerp(96,4,ez(cl(d*1.15,0,1)))*Math.PI/180, a2=a-.06;
    J={hip,sh,head,kn1:kn,ft1:ft,kn2,ft2,el1:[sh[0]+150*Math.cos(a),sh[1]+150*Math.sin(a)],hd1:[sh[0]+272*Math.cos(a),sh[1]+272*Math.sin(a)],el2:[sh[0]+148*Math.cos(a2),sh[1]+148*Math.sin(a2)],hd2:[sh[0]+268*Math.cos(a2),sh[1]+268*Math.sin(a2)]}; }
  let s=`<g transform="translate(${540+ox} ${FLOOR+oy}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  s+=`<rect x="330" y="${FLOOR-6}" width="420" height="18" rx="9" fill="#1A3A31"/><rect x="330" y="${FLOOR-6}" width="420" height="6" rx="3" fill="#E0A93B" opacity=".55"/>`;
  if(o.chair) s+=`<rect x="250" y="${FLOOR-200}" width="200" height="24" rx="10" fill="${PU}" stroke="${OL}" stroke-width="5"/><path d="M268 ${FLOOR-176} V${FLOOR} M430 ${FLOOR-176} V${FLOOR}" stroke="${PU}" stroke-width="14"/><path d="M262 ${FLOOR-200} V${FLOOR-430}" stroke="${PU}" stroke-width="18" stroke-linecap="round"/>`;
  if(o.sofa) s+=`<rect x="150" y="${FLOOR-330}" width="120" height="330" rx="30" fill="#7A55B8" stroke="${OL}" stroke-width="6"/><rect x="180" y="${FLOOR-200}" width="300" height="120" rx="28" fill="#9A7BD0" stroke="${OL}" stroke-width="6"/><rect x="180" y="${FLOOR-90}" width="300" height="90" rx="14" fill="#7A55B8" stroke="${OL}" stroke-width="6"/>`;
  if(o.ghost) s+=`<rect x="250" y="${FLOOR-200}" width="200" height="24" rx="10" fill="none" stroke="${P}" stroke-width="5" stroke-dasharray="14 10" opacity="${o.ghost}"/><path d="M268 ${FLOOR-176} V${FLOOR} M430 ${FLOOR-176} V${FLOOR}" stroke="${P}" stroke-width="5" stroke-dasharray="14 10" opacity="${o.ghost}"/>`;
  const gl=[hip[0]+40,hip[1]-4,110,70];
  s+=sidePerson(who,J,{face:1,mood:o.mood,glow:o.glow===false?null:gl,glowId:o.gid});
  if(o.bar) s+=`<path d="M${sh[0]-150} ${sh[1]-6} h290" stroke="#8A929B" stroke-width="12" stroke-linecap="round"/><circle cx="${sh[0]-28}" cy="${sh[1]-6}" r="70" fill="${INK}" stroke="${OL}" stroke-width="5"/><circle cx="${sh[0]-28}" cy="${sh[1]-6}" r="44" fill="#4A3B30"/><circle cx="${sh[0]-28}" cy="${sh[1]-6}" r="12" fill="#8A929B"/>`;
  if(o.hipArrow){const k=Math.sin((o.t||0)*4)*8; s+=`<path d="M${hip[0]-60-k} ${hip[1]-30} h-90 m22 -20 l-22 20 l22 20" stroke="#5BE38A" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;}
  if(o.kneeLine) s+=`<path d="M${kn[0]} ${kn[1]-10} L${ft[0]+44} ${FLOOR-20}" stroke="#5BE38A" stroke-width="7" stroke-dasharray="14 10"/><circle cx="${kn[0]}" cy="${kn[1]}" r="38" fill="none" stroke="#5BE38A" stroke-width="7"/>`;
  if(o.heel) s+=`<g transform="translate(${ft[0]-10} ${FLOOR-130})"><path d="M0 0 v60 M-20 40 l20 24 l20 -24" fill="none" stroke="#4F8FE8" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  if(o.sweat){const u=((o.t||0)*1.2)%1; s+=`<text x="${head[0]+50}" y="${head[1]-50+u*70}" font-size="46" opacity="${1-u}">💦</text>`;}
  if(o.bolt){const k=.6+.4*Math.abs(Math.sin((o.t||0)*6)); s+=`<text x="${kn[0]+40}" y="${kn[1]-60}" font-size="${64*k}" text-anchor="middle">⚡</text><text x="${hip[0]-40}" y="${hip[1]+80}" font-size="${50/k}" text-anchor="middle">⚡</text>`;}
  if(o.spark){const k=.6+.4*Math.abs(Math.sin((o.t||0)*5)); s+=`<text x="${hip[0]+150}" y="${hip[1]-80}" font-size="${66*k}" text-anchor="middle">✨</text>`;}
  if(o.lbl) s+=`<g transform="translate(${o.lblx||460} ${FLOOR+70})"><rect x="-130" y="-34" width="260" height="68" rx="20" fill="${o.lblc||C}" stroke="${OL}" stroke-width="5"/>${TX(0,14,o.lbl,34,o.lblf||P)}</g>`;
  return s+'</g>';
}
const sq=(t,P,ph)=>ecyc(t+(ph||0),P||2.2);
function brain(x,y,t,on){const k=1+.05*Math.sin(t*5); return G0(x,y,k,`<ellipse rx="120" ry="92" fill="#F4A7B9" stroke="${OL}" stroke-width="7"/><path d="M0 -88 V88 M-70 -50 q30 20 0 50 q-30 30 10 50 M70 -50 q-30 20 0 50 q30 30 -10 50" fill="none" stroke="${OL}" stroke-width="6" stroke-linecap="round"/>${on?`<path d="M120 0 h${60+on*90}" stroke="${Y}" stroke-width="12" stroke-linecap="round" stroke-dasharray="20 14"/><text x="${200+on*60}" y="24" font-size="70">⚡</text>`:''}`);}
function bigCard(x,y,u,num,lbl,col,icon,sub){ if(u<=0) return ''; return G0(x,y,pv(u),`<rect x="-220" y="-180" width="440" height="360" rx="34" fill="${P}" stroke="${OL}" stroke-width="7"/><text x="0" y="-70" text-anchor="middle" font-size="80">${icon}</text>${TX(0,60,num,120,col,{f:'Fraunces'})}${TX(0,120,lbl,34,INK)}${sub?TX(0,160,sub,24,INK+'AA'):''}`);}
function fatCard(x,y,u,head,hc,a,b,ok){ if(u<=0) return ''; return G0(x,y,pv(u),`<rect x="-220" y="-200" width="440" height="400" rx="30" fill="${P}" stroke="${OL}" stroke-width="7"/><path d="M-220 -140 v-30 a30 30 0 0 1 30 -30 h380 a30 30 0 0 1 30 30 v30z" fill="${hc}"/>${TX(0,-155,head,34,P)}${TX(0,-60,'GORDURA',30,INK)}${TX(0,10,a,64,INK+'88',{f:'Fraunces'})}${TX(0,70,'↓',50,INK)}${TX(0,140,b,74,ok?G:INK,{f:'Fraunces'})}`);}
function upCard(x,y,u,lbl,icon){ if(u<=0) return ''; const k=Math.sin(u*6)*6; return G0(x,y,pv(u),`<rect x="-200" y="-150" width="400" height="300" rx="30" fill="${P}" stroke="${OL}" stroke-width="7"/><text x="0" y="-30" text-anchor="middle" font-size="90">${icon}</text>${TX(0,60,lbl,40,INK)}<path d="M150 ${-100-k} l-34 40 h22 v44 h24 v-44 h22z" fill="#5BE38A" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>`);}
function clockIco(x,y,t){const a=t*90; return `<g transform="translate(${x} ${y})"><circle r="80" fill="${P}" stroke="${OL}" stroke-width="7"/><path d="M0 0 V-46" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M0 0 V-64" stroke="${C}" stroke-width="6" stroke-linecap="round" transform="rotate(${a})"/><circle r="9" fill="${INK}"/></g>`;}
function stairs(x,y){let s='';for(let k=0;k<5;k++) s+=`<rect x="${x+k*60}" y="${y-k*50}" width="${300-k*60}" height="50" fill="${k%2?'#E0A93B':'#F2C25B'}" stroke="${OL}" stroke-width="5"/>`;return s;}

const S=[
 {hl:['trinta','agachamento','dias','pernas'], chips:[[-1,'🤔 30 DIAS DE AGACHAMENTO',INK],['acontece','🦵 O QUE ACONTECE?',C]], day:['trinta',1,30],
  draw:t=>bsq('ela',sq(t,1.8,.45),{s:1.15,x:-10,t})},
 {hl:['ganhou','casa','barra'], chips:[['ganhou','🏆 QUEM GANHOU?',Y,INK]],
  draw:(t,w)=>bsq('ela',sq(t,2),{s:.95,x:-250,lbl:'🏠 EM CASA',lblc:C})+bsq('ele',sq(t,2,.5),{s:.95,x:230,bar:true,glow:false,lbl:'🏋️ BARRA',lblc:Y,lblf:INK})+`<text x="540" y="${700+Math.sin(t*3)*10}" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="120" fill="${Y}">×</text>`},
 {hl:['pés','ombro','quadril','trás','sentar'], chips:[['pés','🦶 PÉS NA LARGURA DO OMBRO',B],['quadril','⬅️ QUADRIL PRA TRÁS',C]],
  draw:(t,w)=>{const d=t<w.at('quadril')-.2?.0:ecyc(t-w.at('quadril')+.2+1.1,2.6); return bsq('ele',d,{s:1.15,x:-10,glow:false,hipArrow:t>w.at('quadril')-.2,ghost:t>w.at('sentar')-.3?.7:0,t});}},
 {hl:['joelho','pé','calcanhar','chão'], chips:[['joelho','🎯 JOELHO NA DIREÇÃO DO PÉ',G],['calcanhar','👟 CALCANHAR NO CHÃO',B]],
  draw:(t,w)=>bsq('ele',.15+.85*ecyc(t+1.2,2.8),{s:1.15,x:-10,glow:false,kneeLine:t>w.at('joelho')-.2,heel:t>w.at('calcanhar')-.2})},
 {hl:['semana','um','coxa','bumbum','doloridos','normal'], chips:[[0,'1️⃣ SEMANA 1',OR],['coxa','😣 COXA E BUMBUM DOLORIDOS',R],['normal','👌 É NORMAL',G]], max:2, day:['semana',1,7],
  draw:(t,w)=>bsq('ela',sq(t,2.4),{s:1.15,x:-10,mood:'strain',sweat:true,t})},
 {hl:['semana','dois','dor','passa','fácil'], chips:[[0,'2️⃣ SEMANA 2',B],['passa','✅ A DOR PASSA',G],['fácil','🧠 FICA MAIS FÁCIL',PU]], max:2, day:['semana',8,14],
  draw:(t,w)=>{const f=w.at('fácil'); return bsq('ela',sq(t,1.9),{s:1.05,x:90,glow:false,spark:t>w.at('passa'),t})+(t>f-.3?brain(240,640,t,fr(t,f,f+.8)):'');}},
 {hl:['segue','fôlego','amanhã','desafio'], chips:[['segue','➕ SEGUE O FÔLEGO',C],['amanhã','📅 AMANHÃ TEM OUTRO DESAFIO',INK]],
  draw:(t,w)=>bsq('ele',sq(t,2),{s:1.1,x:-10,glow:false})+`<g transform="translate(540 ${FLOOR+120})"><rect x="-170" y="-50" width="340" height="96" rx="24" fill="${t>w.at('fôlego')?INK:C}"/>${TX(0,16,t>w.at('fôlego')?'Seguindo ✓':'+ Seguir',44,P)}</g>`},
 {hl:['semana','três','sofá','escada','leve'], chips:[[0,'3️⃣ SEMANA 3',PU],['sofá','🛋 LEVANTAR DO SOFÁ',INK],['escada','🪜 SUBIR ESCADA',B],['leve','🪶 MAIS LEVE',G]], max:2, day:['semana',15,21],
  draw:(t,w)=>{const e=w.at('escada'); if(t<e-.2) return bsq('ela',1-ez(fr(t%2.6,.4,1.4)),{s:1.1,x:40,sofa:true,glow:false}); const k=fr(t,e-.2,e+1.6); return G0(540,0,1,stairs(-150,FLOOR-50))+bsq('ela',.35*ecyc(t,1.2),{s:.9,x:-260+k*200,y:-k*170,glow:false,spark:true,t});}},
 {hl:['bônus','dia','sentado'], chips:[[0,'🎁 BÔNUS',Y,INK],['sentado','💻 PRA QUEM PASSA O DIA SENTADO',INK]],
  draw:t=>deskSit('ela',{t})},
 {src:SRC1, hl:['estudo','sentada','dez','agachamentos','cadeira','vinte','minutos'], chips:[[{ctr:10,lbl:'AGACHAMENTOS NA CADEIRA'}],['vinte','⏰ A CADA 20 MINUTOS',C]],
  draw:(t,w)=>bsq('ela',ecyc(t,1.4),{s:1.1,x:60,chair:true,glow:false})+(t>w.at('vinte')-.3?clockIco(190,560,t):'')},
 {src:SRC1, hl:['dezesseis','energia','insulina','onze'], chips:[],
  ev:[['thud','dezesseis'],['thud','onze']],
  draw:(t,w)=>bigCard(290,560,t-w.at('dezesseis')+.3,'+16%','DE ENERGIA',C,'🔥','gasta mais')+bigCard(790,560,t-w.at('onze')+.3,'−11%','DE INSULINA',G,'🩸','depois do café')+bsq('ela',ecyc(t,1.4),{s:.6,x:0,chair:true,glow:false})},
 {hl:['semana','quatro','fortes','peso','funciona'], chips:[[0,'4️⃣ SEMANA 4',G],['fortes','💪 PERNAS MAIS FORTES',C],['peso','🤔 SEM PESO FUNCIONA?',INK]], max:2, day:['semana',22,30],
  draw:(t,w)=>bsq('ela',sq(t,1.7),{s:1.15,x:-10,bolt:true,t})},
 {src:SRC2, hl:['china','mulheres','sedentárias','seis','semanas','corpo','barra'], chips:[['mulheres','🌏 MULHERES SEDENTÁRIAS',INK],['seis','📅 6 SEMANAS · 2× POR SEMANA',B]], max:2,
  draw:(t,w)=>{const c=w.at('corpo'),b=w.at('barra'); return (t>c-.3?bsq('ela',sq(t,2),{s:.95,x:-250,glow:false,lbl:'CORPO',lblc:C}):'')+(t>b-.3?bsq('ela',sq(t,2.2,.6),{s:.95,x:230,bar:true,glow:false,lbl:'BARRA',lblc:Y,lblf:INK}):'')+(t<c-.3?G0(540,760,1,`<text x="0" y="0" text-anchor="middle" font-size="200">👩</text>`)+TX(540,880,'6 SEMANAS DE AGACHAMENTO',44,P):'');}},
 {src:SRC2, hl:['força','músculo','aumentaram','dois','grupos','empate'], chips:[],
  ev:[['thud','força'],['thud','músculo'],['thud','empate']],
  draw:(t,w)=>{const e=w.at('empate'); return upCard(290,560,t-w.at('força')+.3,'FORÇA','💪')+upCard(790,560,t-w.at('músculo')+.3,'MÚSCULO','📈')+(t>w.at('dois')-.2&&t<e-.15?G0(540,790,pv(t-w.at('dois')+.2),`<rect x="-300" y="-46" width="600" height="92" rx="46" fill="${INK}"/>${TX(0,16,'NOS DOIS GRUPOS',46,P)}`):'')+stamp(540,800,'EMPATE',G,fr(t,e-.1,e+.5)*1.2,-6,80)+bsq('ela',sq(t,2),{s:.5,x:-200,glow:false})+bsq('ela',sq(t,2.2,.6),{s:.5,x:200,bar:true,glow:false});}},
 {src:SRC2, hl:['gordura','só','caiu','barra'], chips:[['gordura','⚠️ MAS A GORDURA…',R]],
  ev:[['thud','caiu']],
  draw:(t,w)=>fatCard(290,760,t-w.at('caiu')+.4,'CORPO',C,'24,2%','24,0%',false)+fatCard(790,760,t-w.at('caiu')+.2,'BARRA','#B07E1E','28,7%','25,0%',true)+stamp(790,1040,'CAIU',G,fr(t,w.at('barra')-.1,w.at('barra')+.5)*1.2,-6,54)},
 {hl:['casa','agachamento','força','gordura','basta'], chips:[['casa','✅ EM CASA: FORÇA E MÚSCULO',G],['gordura','🍽 GORDURA: PRECISA DO RESTO',INK]],
  draw:(t,w)=>bsq('ela',sq(t,1.9),{s:1.15,x:-10,bolt:true,t})},
 {hl:['salva','agachamento','topa','trinta'], chips:[[0,'📌 SALVA ESSE VÍDEO',PU],['comenta','💬 COMENTA',B],['agachamento','AGACHAMENTO',P,C,'big']], max:3,
  draw:(t,w)=>bsq('ela',sq(t,1.9),{s:.8,x:-200,glow:false})+bsq('ele',sq(t,1.9,.5),{s:.8,x:200,glow:false})},
];
