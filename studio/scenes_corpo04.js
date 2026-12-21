// ---------- prancha (antebraço, lateral, cabeça à esquerda) ----------
function plank(who,o){
  o=o||{}; const sc=o.s||1.3, ox=o.x===undefined?20:o.x, oy=o.y||0, tr=o.shake?Math.sin((o.t||0)*55)*3:0;
  const el=[350,FLOOR-22], hd=[470,FLOOR-22], sh=[350,FLOOR-170+tr], toe=[905,FLOOR-14];
  const L=Math.hypot(toe[0]-sh[0],toe[1]-sh[1]), u=[(toe[0]-sh[0])/L,(toe[1]-sh[1])/L];
  const sag=o.sag||0;
  const hip=[sh[0]+235*u[0],sh[1]+235*u[1]+sag], kn=[hip[0]+190*u[0],hip[1]+190*u[1]-sag*.4], ft=[hip[0]+360*u[0],hip[1]+360*u[1]-sag];
  const J={hip,sh,head:[sh[0]-74,sh[1]-30],kn1:kn,ft1:ft,kn2:[kn[0]+6,kn[1]-3],ft2:[ft[0]+8,ft[1]-3],el1:el,hd1:hd,el2:[el[0]+12,el[1]-4],hd2:[hd[0]+12,hd[1]-4]};
  const ang=Math.atan2(u[1],u[0])*180/Math.PI;
  const belly=[hip[0]-95,hip[1]+30];
  let s=`<g transform="translate(${540+ox} ${FLOOR+oy}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  s+=`<rect x="230" y="${FLOOR-6}" width="720" height="18" rx="9" fill="#1A3A31"/><rect x="230" y="${FLOOR-6}" width="720" height="6" rx="3" fill="#E0A93B" opacity=".55"/>`;
  s+=sidePerson(who,J,{face:-1,hrot:-ang*.4,mood:o.mood,glow:o.glow===false?null:[belly[0],belly[1]-10,110,55],glowId:o.gid,fa1:ang+70,fa2:ang+70});
  if(o.stripes){const k=o.stripes; for(let j=0;j<5;j++) s+=`<line x1="${belly[0]-80}" y1="${belly[1]-34+j*13}" x2="${belly[0]+80}" y2="${belly[1]-34+j*13}" stroke="${Y}" stroke-width="5" opacity="${k}" stroke-linecap="round"/>`;}
  if(o.elbow) s+=`<path d="M${sh[0]} ${sh[1]-20} V${FLOOR}" stroke="#5BE38A" stroke-width="6" stroke-dasharray="12 8"/>`;
  if(o.line) s+=`<path d="M${J.head[0]-10} ${J.head[1]-40} L${ft[0]+40} ${ft[1]-40}" stroke="#5BE38A" stroke-width="6" stroke-dasharray="14 10"/>`;
  if(o.umb){const k=Math.sin((o.t||0)*4)*6; s+=`<path d="M${belly[0]} ${FLOOR-6} v${-40+k} m-16 16 l16 -18 l16 18" stroke="#5BE38A" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;}
  if(o.alarm) s+=`<text x="${belly[0]}" y="${FLOOR+60}" text-anchor="middle" font-size="${60+Math.abs(Math.sin((o.t||0)*20))*8}">⏰</text>`;
  if(o.turtle) s+=`<text x="${hip[0]-30}" y="${hip[1]-60}" font-size="64">🐢</text>`;
  if(o.sweat){const v=((o.t||0)*1.2)%1; s+=`<text x="${J.head[0]+30}" y="${J.head[1]-60+v*60}" font-size="44" opacity="${1-v}">💦</text>`;}
  if(o.tags) o.tags.forEach(([p,txt])=>{const q={gl:[hip[0]-10,hip[1]-120],om:[sh[0]-10,sh[1]-120],pe:[kn[0]+20,kn[1]+90]}[p]; s+=`<ellipse cx="${{gl:hip[0],om:sh[0],pe:kn[0]}[p]}" cy="${{gl:hip[1]-20,om:sh[1],pe:kn[1]}[p]}" rx="70" ry="50" fill="url(#glowG)"/><g transform="translate(${q[0]} ${q[1]})"><rect x="-90" y="-26" width="180" height="52" rx="26" fill="${C}"/><text y="10" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="28" fill="${P}">${txt}</text></g>`;});
  if(o.gift) s+=`<text x="${hip[0]-40}" y="${hip[1]-140+Math.sin((o.t||0)*4)*10}" font-size="80">🎁</text>`;
  return s+'</g>';
}
// cinta (transverso) por cima do personagem de frente, escala 1.15 em x=540
function belt(x,s,col,o){o=o||{}; const y=FLOOR-s*300, w=s*(o.w||150), h=s*95; let r=`<g opacity="${o.op===undefined?.92:o.op}"><rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${18*s}" fill="${col}" stroke="${OL}" stroke-width="5"/>`;
  for(let k=1;k<5;k++) r+=`<line x1="${x-w/2+8}" y1="${y-h/2+k*h/5}" x2="${x+w/2-8}" y2="${y-h/2+k*h/5}" stroke="${OL}" stroke-opacity=".25" stroke-width="3"/>`;
  if(o.arrows){const k=Math.sin((o.t||0)*4)*8; r+=`<path d="M${x-w/2-70-k} ${y} h50 m-16 -14 l16 14 l-16 14" stroke="#5BE38A" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${x+w/2+70+k} ${y} h-50 m16 -14 l-16 14 l16 14" stroke="#5BE38A" stroke-width="9" fill="none" stroke-linecap="round"/>`;}
  return r+'</g>';}
// de pé, de lado (virado para a direita)
function standSide(who,o){
  o=o||{}; const sc=1.3; const hip=[540,FLOOR-372], sh=[530+(o.slouch?14:0),hip[1]-238], kn=[545,FLOOR-186], ft=[548,FLOOR-8];
  const J={hip,sh,head:[sh[0]+(o.slouch?30:10),sh[1]-84],kn1:kn,ft1:ft,kn2:[kn[0]-8,kn[1]],ft2:[ft[0]-10,ft[1]],el1:[sh[0]-6,sh[1]+150],hd1:[sh[0]+4,sh[1]+275],el2:[sh[0]-12,sh[1]+150],hd2:[sh[0]-4,sh[1]+272]};
  let s=`<g transform="translate(540 ${FLOOR}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  s+=`<rect x="380" y="${FLOOR-6}" width="320" height="18" rx="9" fill="#1A3A31"/>`;
  const bel=[hip[0]+34,hip[1]-80];
  s+=sidePerson(who,J,{face:1,glow:o.glow||null,glowId:o.gid,mood:o.mood});
  if(o.belly){const k=Math.sin((o.t||0)*4)*8; s+=`<ellipse cx="${bel[0]+30}" cy="${bel[1]}" rx="${46+o.belly*16}" ry="62" fill="${R}" opacity=".25"/><path d="M${bel[0]+90+k} ${bel[1]} h70 m-18 -16 l18 16 l-18 16" stroke="${R}" stroke-width="9" fill="none" stroke-linecap="round"/>`;}
  if(o.inArrow){const k=Math.sin((o.t||0)*4)*8; s+=`<path d="M${bel[0]+150-k} ${bel[1]} h-60 m18 -16 l-18 16 l18 16" stroke="#5BE38A" stroke-width="9" fill="none" stroke-linecap="round"/>`;}
  if(o.back) s+=`<ellipse cx="${hip[0]-34}" cy="${hip[1]-60}" rx="34" ry="54" fill="${o.back==='ok'?'#9CC9C0':R}" opacity="${o.back==='ok'?.55:.75}"/>${o.back==='ok'?'':`<path d="M${hip[0]-60} ${hip[1]-90} l12 14 l-12 14 l12 14" stroke="${Y}" stroke-width="5" fill="none"/>`}`;
  if(o.shield) s+=`<text x="${hip[0]+80}" y="${hip[1]-120}" font-size="70">🛡️</text><g>${[0,1,2,3].map(k=>`<circle cx="${hip[0]-30}" cy="${hip[1]-30-k*55}" r="11" fill="${P}" stroke="${OL}" stroke-width="4"/>`).join('')}</g>`;
  if(o.post) s+=`<path d="M${J.head[0]-6} ${J.head[1]-70} V${FLOOR}" stroke="#5BE38A" stroke-width="6" stroke-dasharray="14 10"/>`;
  return s+'</g>';
}
function deskSit(who,o){ // sentado largado no computador
  o=o||{}; const sc=1.2; const seat=[520,FLOOR-280];
  const hip=[seat[0]-20,seat[1]-40], sh=[hip[0]+60,hip[1]-225], kn=[hip[0]+190,hip[1]+4], ft=[kn[0]+6,FLOOR-8];
  const J={hip,sh,head:[sh[0]+52,sh[1]-58],kn1:kn,ft1:ft,kn2:[kn[0]-14,kn[1]+4],ft2:[ft[0]-16,ft[1]],el1:[sh[0]+90,sh[1]+130],hd1:[sh[0]+220,sh[1]+110],el2:[sh[0]+80,sh[1]+130],hd2:[sh[0]+210,sh[1]+106]};
  let s=`<g transform="translate(470 ${FLOOR}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  s+=`<rect x="${seat[0]+170}" y="${FLOOR-430}" width="300" height="24" rx="8" fill="#8B6B4A" stroke="${OL}" stroke-width="5"/><path d="M${seat[0]+190} ${FLOOR-406} V${FLOOR} M${seat[0]+450} ${FLOOR-406} V${FLOOR}" stroke="#8B6B4A" stroke-width="14"/>`;
  s+=`<g transform="translate(${seat[0]+320} ${FLOOR-430})"><rect x="-10" y="-130" width="130" height="10" rx="5" fill="#4F8FE8" transform="rotate(-70 -10 -10)"/><path d="M-20 -6 L60 -140 L72 -134 L-6 -4 Z" fill="#9FB6CF" stroke="${OL}" stroke-width="5"/><rect x="-30" y="-10" width="120" height="12" rx="4" fill="#6B7C8F" stroke="${OL}" stroke-width="4"/></g>`;
  s+=`<rect x="${seat[0]-130}" y="${seat[1]}" width="230" height="26" rx="10" fill="${PU}" stroke="${OL}" stroke-width="5"/><path d="M${seat[0]-110} ${seat[1]+26} V${FLOOR} M${seat[0]+80} ${seat[1]+26} V${FLOOR}" stroke="${PU}" stroke-width="16"/>`;
  s+=sidePerson(who,J,{face:1,glow:o.grey?[hip[0]+40,hip[1]-90,90,70]:null,glowId:'glowZ'});
  return s+'</g>';
}

const S=[
 {hl:['acontece','barriga'], chips:[[-1,'🤔 O QUE ACONTECE?',INK]],
  draw:t=>plank('ela',{s:1.75,x:130,y:-40,stripes:.8,t})},
 {hl:['1','minuto','prancha','30','dias'], chips:[[0,'⏱ 1 MINUTO DE PRANCHA',C],[{tmr:60}],['30','📅 POR 30 DIAS',B]], day:['30',1,30],
  draw:t=>plank('ela',{t})},
 {hl:['músculo','barriga','ninguém','conhece'], chips:[[0,'🔍 UM MÚSCULO DA BARRIGA',INK],['ninguém','😮 QUE QUASE NINGUÉM CONHECE',C]],
  draw:t=>front('ela',540,FLOOR,1.15,{arms:'chin',glow:'abs',t})+`<text x="760" y="${620+Math.sin(t*3)*12}" font-family="Fraunces" font-weight="800" font-size="110" fill="${Y}" opacity=".85">?</text>`},
 {hl:['transverso','abraça','cintura'], chips:[[0,'🎗 TRANSVERSO',C],['abraça','🤗 ABRAÇA A CINTURA INTEIRA',INK]],
  draw:(t,w)=>front('ela',540,FLOOR,1.15,{arms:'hips',t})+(t>w.at('transverso')-.2?belt(540,1.15,'#F08A7A',{t,arrows:t>w.at('abraça')}):'')},
 {hl:['problema','sentado','largado','tanto'], chips:[[0,'⚠️ O PROBLEMA',R],['sentado','💻 SENTADO E LARGADO',INK]],
  draw:t=>deskSit('ela',{t})},
 {hl:['desliga'], chips:[[0,'😴 ELE DESLIGA',G2]],
  draw:t=>front('ela',540,FLOOR,1.15,{arms:'down',t})+belt(540,1.15,'#8A929B',{})},
 {hl:['barriga','frente','magra'], chips:[[0,'➡️ A BARRIGA FICA SOLTA',R],['magra','😮 ATÉ EM QUEM É MAGRO',INK]],
  draw:t=>standSide('ela',{belly:1,slouch:true,t})},
 {hl:['prancha','acorda','músculo'], chips:[[0,'💪 A PRANCHA',C],['acorda','⏰ ACORDA ESSE MÚSCULO',G]],
  draw:(t,w)=>plank('ela',{alarm:true,t,stripes:fr2(t,w.at('acorda'),w.at('acorda')+1)})},
 {hl:['simples','cotovelos','ombros'], chips:[[0,'✅ É SIMPLES',G],['cotovelos','💪 COTOVELOS EMBAIXO DOS OMBROS',B]],
  draw:(t,w)=>plank('ele',{s:1.6,x:150,y:-20,elbow:t>w.at('cotovelos')-.2,glow:false})},
 {hl:['reto','cabeça','calcanhar'], chips:[[0,'📏 CORPO RETO',B],['cabeça','🧍 DA CABEÇA AO CALCANHAR',G]],
  draw:(t,w)=>plank('ele',{line:t>w.at('cabeça')-.2,glow:false})},
 {hl:['umbigo','dentro'], chips:[[0,'⬆️ UMBIGO PRA DENTRO',C]],
  draw:t=>plank('ele',{s:1.75,x:130,y:-40,umb:true,t})},
 {hl:['segura','20'], chips:[[0,'⏸ E SEGURA',INK],[{tmr:20}]],
  draw:t=>plank('ele',{t})},
 {hl:['treme','eternidade','corpo'], chips:[[0,'1️⃣ SEMANA 1',OR],['treme','😵 O CORPO INTEIRO TREME',R],['eternidade','⏳ 1 MINUTO = ETERNIDADE',INK]], max:2, day:['1',1,4],
  draw:(t,w)=>plank('ela',{shake:true,mood:'strain',turtle:t>w.at('eternidade')-.2,sweat:true,t})},
 {hl:['transverso','ligando','dormindo','anos'], chips:[[0,'1️⃣ SEMANA 1',OR],['transverso','⚡ O TRANSVERSO LIGANDO',Y,INK],['anos','💤 DEPOIS DE ANOS DORMINDO',B]], max:2, day:['5',5,7],
  draw:t=>plank('ela',{s:1.75,x:130,y:-40,stripes:.4+.6*Math.abs(Math.sin(t*3)),t})},
 {hl:['tremer','barriga','trabalhando','verdade'], chips:[[0,'2️⃣ SEMANA 2',B],['tremer','✅ PARA DE TREMER',G],['barriga','🔥 SENTE A BARRIGA TRABALHANDO',R]], max:2, day:['8',8,10],
  draw:t=>plank('ela',{stripes:1,t})},
 {hl:['dorzinha','costas','diminui'], chips:[[0,'😣 DORZINHA NAS COSTAS',R],['diminui','📉 PODE DIMINUIR',G]], day:['11',11,12],
  draw:(t,w)=>standSide('ela',{back:t>w.at('diminui')-.2?'ok':'pain',t})},
 {hl:['barriga','forte','coluna'], chips:[[0,'💪 BARRIGA MAIS FORTE',C],['coluna','🛡 SEGURA A SUA COLUNA',G]], day:['13',13,14],
  draw:(t,w)=>standSide('ela',{shield:t>w.at('coluna')-.2,glow:[540,FLOOR-470,70,90],t})},
 {hl:['postura','sozinha','reta','perceber'], chips:[[0,'3️⃣ SEMANA 3',PU],['postura','🧍 A POSTURA MUDA SOZINHA',INK],['reta','📏 MAIS RETA SEM PERCEBER',G]], max:2, day:['15',15,18],
  draw:(t,w)=>standSide('ela',{post:t>w.at('reta')-.2,inArrow:true,t})},
 {hl:['cinta','natural','apertando'], chips:[[0,'3️⃣ SEMANA 3',PU],['cinta','🎗 A SUA CINTA NATURAL',B],['apertando','🫸 APERTANDO DE NOVO',G]], max:2, day:['19',19,21],
  draw:(t,w)=>front('ela',540,FLOOR,1.15,{arms:'hips',t})+belt(540,1.15,'#F08A7A',{t,arrows:true,w:150-12*fr2(t,w.at('apertando')-.2,w.at('apertando')+1)})},
 {hl:['surpresa','só','barriga'], chips:[[0,'4️⃣ SEMANA 4',G],['surpresa','🎁 A SURPRESA',Y,INK],['só','☝️ NÃO É SÓ A BARRIGA',INK]], max:2, day:['22',22,25],
  draw:(t,w)=>plank('ela',{s:1.75,x:130,y:-40,gift:t<w.at('só'),t})},
 {hl:['bumbum','ombros','pernas','corpo','inteiro'], chips:[[0,'4️⃣ SEMANA 4',G],['inteiro','🔥 1 MINUTO = CORPO INTEIRO',R]], day:['26',26,30],
  draw:(t,w)=>{const tg=[]; if(t>w.at('bumbum')-.2) tg.push(['gl','BUMBUM']); if(t>w.at('ombros')-.2) tg.push(['om','OMBROS']); if(t>w.at('pernas')-.2) tg.push(['pe','PERNAS']); return plank('ela',{tags:tg,t})}},
 {hl:['firme','costas','postura','treina'], chips:[[0,'💪 BARRIGA MAIS FIRME',C],['costas','✅ COSTAS MAIS PROTEGIDAS',G],['postura','👑 POSTURA DE QUEM TREINA',PU]],
  draw:t=>front('ela',330,FLOOR,1.05,{arms:'hips',glow:'abs',t})+front('ele',760,FLOOR,1.05,{arms:'hips',t:t+1})},
 {hl:['1','minuto','chão','sala'], chips:[[0,'1 MIN',P,INK,'big'],['chão','🏠 NO CHÃO DA SALA',INK]],
  draw:t=>plank('ele',{s:1.1,x:30,glow:false})},
 {hl:['salva','prancha','fôlego'], chips:[[0,'📌 SALVA ESSE VÍDEO',PU],['comenta','💬 COMENTA',B],['prancha','PRANCHA',P,C,'big'],['segue','➕ SEGUE O FÔLEGO',C]],
  draw:(t,w)=>front('ela',540,FLOOR,1.05,{arms:'up',t})+`<g transform="translate(540 ${FLOOR+120})"><rect x="-150" y="-50" width="300" height="90" rx="22" fill="${w.at('segue')<t?INK:C}"/><text x="0" y="12" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="40" fill="${P}">${w.at('segue')<t?'Seguindo ✓':'Seguir'}</text></g>`},
];
