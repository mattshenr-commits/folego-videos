// ---------- cadeirinha na parede (lateral, de costas na parede, virado para a direita) ----------
const WX=300;
function wallsit(who,d,o){ // d: 0 em pé apoiado, 1 sentado; o.wrong: joelho passa do pé
  o=o||{}; const sc=o.s||1.32, ox=o.x===undefined?70:o.x, oy=o.y||0;
  const tr=o.shake?Math.sin((o.t||0)*55)*3:0;
  const hy=FLOOR-6-(372-186)*0-0; // base
  const hipY=(FLOOR-375)+(375-190)*d+(o.wrong?-25*d:0);
  const hip=[WX+52,hipY+tr], sh=[WX+44,hipY-235];
  const ft=[o.wrong?WX+52+150:WX+52+192, FLOOR-6];
  let kn; if(d<.05){kn=[hip[0]+(ft[0]-hip[0])*.51+4,hip[1]+(ft[1]-hip[1])*.51];}
  else{const a=ik(hip,ft,190,180,true),b=ik(hip,ft,190,180,false); kn=a[0]>b[0]?a:b;}
  if(o.wrong&&d>.5){ kn=[kn[0]+0,kn[1]]; }
  kn=[kn[0],kn[1]+tr];
  const J={hip,sh,head:[sh[0]+14,sh[1]-82],kn1:kn,ft1:ft,kn2:[kn[0]-10,kn[1]-4],ft2:[ft[0]-14,ft[1]],
    el1:[sh[0]+50,sh[1]+165],hd1:[kn[0]-40,kn[1]-26],el2:[sh[0]+40,sh[1]+160],hd2:[kn[0]-52,kn[1]-30]};
  let s=`<g transform="translate(${540+ox} ${FLOOR+oy}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  if(!o.nowall) s+=`<rect x="${WX-500}" y="${FLOOR-1500}" width="500" height="1500" fill="#3B7262"/><rect x="${WX-14}" y="${FLOOR-1500}" width="14" height="1500" fill="#2A5548"/>`;
  s+=`<rect x="${WX-10}" y="${FLOOR-6}" width="520" height="18" rx="9" fill="#1A3A31"/><rect x="${WX-10}" y="${FLOOR-6}" width="520" height="6" rx="3" fill="#E0A93B" opacity=".55"/>`;
  const glow=o.glow===false?null:[hip[0]+95,hip[1]-6,115,55];
  s+=sidePerson(who,J,{face:1,mood:o.mood,glow,glowId:o.gid});
  if(o.wrong&&d>.6){ s+=`<path d="M${ft[0]+48} ${FLOOR-4} V${kn[1]-60}" stroke="${R}" stroke-width="6" stroke-dasharray="12 8"/><circle cx="${kn[0]}" cy="${kn[1]}" r="44" fill="none" stroke="${R}" stroke-width="8"/>`;
    if(o.sofre) s+=`<g transform="translate(${kn[0]} ${kn[1]+80})"><rect x="-110" y="-24" width="220" height="48" rx="24" fill="${R}"/><text x="0" y="10" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="27" fill="${P}">😣 JOELHO SOFRE</text></g>`;}
  const ok=o.ok||{};
  if(ok.back) s+=`<path d="M${WX+6} ${hip[1]+20} V${sh[1]-20}" stroke="#5BE38A" stroke-width="8" stroke-dasharray="14 10"/>`;
  if(ok.thigh) s+=`<path d="M${hip[0]-20} ${hip[1]-36} H${kn[0]+40}" stroke="#5BE38A" stroke-width="7" stroke-dasharray="14 10"/>`;
  if(ok.knee) s+=`<path d="M${kn[0]} ${kn[1]-40} V${FLOOR}" stroke="#5BE38A" stroke-width="7" stroke-dasharray="12 8"/>`;
  if(ok.deg) s+=`<g transform="translate(${kn[0]-120} ${kn[1]+70})"><rect x="0" y="0" width="110" height="64" rx="14" fill="${Y}" stroke="${INK}" stroke-width="5"/><text x="55" y="46" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="38" fill="${INK}">90°</text></g>`;
  if(ok.heel) s+=`<g transform="translate(${ft[0]-20} ${FLOOR-110})"><path d="M0 0 v50 M-18 34 l18 22 l18 -22" fill="none" stroke="#4F8FE8" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  if(ok.abs) s+=`<ellipse cx="${sh[0]+40}" cy="${hip[1]-110}" rx="50" ry="70" fill="url(#glowG)"/>`;
  if(o.fire){const fl=1+.12*Math.sin(o.t*18); s+=`<text x="${hip[0]+120}" y="${hip[1]-50}" font-size="${80*fl}" text-anchor="middle">🔥</text><text x="${hip[0]+60}" y="${hip[1]-70}" font-size="${60/fl}" text-anchor="middle">🔥</text>`;}
  if(o.hatch) s+=`<ellipse cx="${hip[0]+80}" cy="${hip[1]}" rx="105" ry="48" fill="url(#hatch)" stroke="${R}" stroke-width="5"/>`;
  if(o.sweat){const u=((o.t||0)*1.2)%1; s+=`<text x="${sh[0]+80}" y="${sh[1]-80+u*80}" font-size="44" opacity="${1-u}">💦</text>`;}
  if(o.spark){const k=.6+.4*Math.abs(Math.sin(o.t*5)); s+=`<text x="${hip[0]+150}" y="${hip[1]-60}" font-size="${64*k}" text-anchor="middle">✨</text>`;}
  return s+'</g>';
}
function gauge(t,a){ // medidor de pressão: ponteiro desce
  const u=Math.max(0,Math.min(1,(t-a)/1.6)), ang=-30-60*(.5-.5*Math.cos(Math.PI*u));
  return `<g transform="translate(540 820)"><rect x="-300" y="-250" width="600" height="440" rx="40" fill="${P}" stroke="${OL}" stroke-width="6"/>
   <circle cx="0" cy="-30" r="150" fill="#fff" stroke="${OL}" stroke-width="8"/>
   <path d="M-120 -30 A120 120 0 0 1 120 -30" fill="none" stroke="#7BD389" stroke-width="22"/><path d="M60 -134 A120 120 0 0 1 120 -30" fill="none" stroke="${R}" stroke-width="22"/>
   <g transform="rotate(${ang+90} 0 -30)"><path d="M0 -30 L0 -150" stroke="${INK}" stroke-width="10" stroke-linecap="round"/></g><circle cx="0" cy="-30" r="16" fill="${INK}"/>
   <text x="0" y="80" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="50" fill="${INK}">pressão ↓</text>
   <text x="0" y="140" text-anchor="middle" font-family="DM Sans" font-weight="700" font-size="28" fill="${INK}" opacity=".65">270 estudos · BJSM 2023</text></g>`;
}
const tdur=(w,i)=>0;
const S=[
 {hl:['corpo','cadeirinha','30'], chips:[[-1,'🤔 O QUE ACONTECE?',INK],['cadeirinha','🧱 CADEIRINHA NA PAREDE',C],['30','📅 30 DIAS',B]],
  draw:t=>wallsit('ela',1,{t})},
 {hl:['parede','segundos'], chips:[[0,'🧱 SÓ UMA PAREDE',C],['segundos','⏱ ALGUNS SEGUNDOS POR DIA',Y,INK]],
  draw:t=>wallsit('ela',0,{glow:false,t})},
 {hl:['erro','todo'], chips:[[0,'✋ MAS ANTES…',INK],['erro','❌ O ERRO DE QUASE TODO MUNDO',R]],
  draw:t=>front('ele',540,FLOOR,1.2,{arms:'chin',t})},
 {hl:['joelho','pé','sofre','perna'], chips:[[0,'❌ ERRADO',R],['joelho','🦵 JOELHO PASSA DO PÉ',INK]],
  draw:(t,w)=>wallsit('ele',Math.min(1,t/.8),{wrong:true,glow:false,mood:'strain',sofre:t>w.at('sofre')-.2})},
 {hl:['certo','coladas','paralela','tornozelo','90','calcanhar','barriga'], chips:[[0,'✅ CERTO',G],['coladas','🧱 COSTAS COLADAS NA PAREDE',B],['desce','⬇️ DESCE',OR],['paralela','📏 COXA PARALELA AO CHÃO',G],['tornozelo','🦶 JOELHO EM CIMA DO TORNOZELO',G],['calcanhar','⬇️ PESO NO CALCANHAR',B],['barriga','🔥 BARRIGA CONTRAÍDA',OR]],
  draw:(t,w)=>{const a=w.at('desce'),d=t<a?0:Math.min(1,(t-a)/1.2); const A=k=>t>w.at(k)-.15;
    return wallsit('ela',d,{glow:d>.9?undefined:false,ok:{back:A('coladas'),thigh:A('paralela'),knee:A('tornozelo'),deg:A('90'),heel:A('calcanhar'),abs:A('barriga')}})}},
 {hl:['20','fácil','tremer'], chips:[[0,'1️⃣ SEMANA 1',OR],[{tmr:20}],['fácil','😏 PARECE FÁCIL…',INK],['tremer','😵 COXA TREMENDO',R]],
  draw:(t,w)=>wallsit('ele',1,{shake:t>w.at('tremer')-.2,t,mood:t>w.at('tremer')?'strain':undefined})},
 {hl:['40','fogo'], chips:[[0,'2️⃣ SEMANA 2',B],[{tmr:40}],['fogo','🔥 PERNA PEGANDO FOGO',R]],
  draw:(t,w)=>wallsit('ela',1,{fire:t>w.at('perna')-.2,t,mood:'strain'})},
 {hl:['minuto','durinhos','coxa','bumbum'], chips:[[0,'3️⃣ SEMANA 3',PU],[{tmr:60}],['coxa','🍑 COXA E BUMBUM DURINHOS',G]],
  draw:(t,w)=>wallsit('ele',1,{hatch:t>w.at('coxa')-.2,glow:false,t})},
 {hl:['maioria','desiste'], chips:[[0,'⚠️ A MAIORIA DESISTE AQUI',R]],
  draw:t=>wallsit('ela',1,{mood:'strain',shake:true,sweat:true,t})},
 {hl:['minuto','meio','mesmo'], chips:[[0,'4️⃣ SEMANA 4',G],[{tmr:90}],['mesmo','✨ SEU CORPO MUDOU',C]],
  draw:(t,w)=>wallsit('ele',1,{s:1.0,x:300,y:-120,nowall:true,glow:false,t})+wallsit('ela',1,{s:1.32,x:-10,gid:'glowV',spark:t>w.at('mesmo')-.3,t})},
 {hl:['firme','forte','escada'], chips:[[0,'📅 EM 30 DIAS',OR],['firme','🦵 PERNA MAIS FIRME',G],['bumbum','🍑 BUMBUM MAIS FORTE',C],['escada','🪜 ESCADA VIRA MOLEZA 😎',B]],
  draw:t=>front('ela',330,FLOOR,1.05,{arms:'hips',glow:'coxa',t})+front('ele',760,FLOOR,1.05,{arms:'hips',t:t+1})},
 {hl:['bônus','270','pressão'], chips:[[0,'🩺 BÔNUS: PRESSÃO ↓',R]],
  draw:(t,w)=>(t>w.at('270')-.3?gauge(t,w.at('pressão')-.4):'')+(t<w.at('270')-.3?wallsit('ela',1,{t}):'')},
 {hl:['academia','gastar'], chips:[['academia','🚫 SEM ACADEMIA',INK],['gastar','R$ 0',G,P,'big']],
  draw:t=>front('ele',540,FLOOR,1.1,{arms:'flex',t})},
 {hl:['salva','parede','fôlego'], chips:[[0,'📌 SALVA ESSE VÍDEO',PU],['comenta','💬 COMENTA',B],['parede','PAREDE',P,C,'big'],['segue','➕ SEGUE O FÔLEGO',C]],
  draw:(t,w)=>front('ela',540,FLOOR,1.05,{arms:'up',t})+`<g transform="translate(540 ${FLOOR+120})"><rect x="-150" y="-50" width="300" height="90" rx="22" fill="${w.at('segue')<t?INK:C}"/><text x="0" y="12" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="40" fill="${P}">${w.at('segue')<t?'Seguindo ✓':'Seguir'}</text></g>`},
];
