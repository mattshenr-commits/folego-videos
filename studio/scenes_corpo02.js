// ---------- ponte de glúteo (lateral, deitado, cabeça à esquerda) ----------
function ik(h,f,l1,l2,up){ // joelho pelo método de dois segmentos (joelho para cima)
  const dx=f[0]-h[0],dy=f[1]-h[1]; let d=Math.hypot(dx,dy); d=Math.min(d,l1+l2-1);
  const a=Math.atan2(dy,dx), b=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d));
  const ang=a-(up?b:-b); return [h[0]+l1*Math.cos(ang),h[1]+l1*Math.sin(ang)];
}
function bridge(who,lift,o){ // lift 0..1
  o=o||{}; const sc=o.s||1.36, ox=o.x===undefined?20:o.x, oy=o.y||0;
  const sh=[290,FLOOR-50], ang=(3+31*lift)*Math.PI/180;
  const hip=[sh[0]+235*Math.cos(ang),sh[1]-235*Math.sin(ang)];
  const ft1=[745,FLOOR-6], ft2=[760,FLOOR-10];
  const kn1=ik(hip,ft1,190,180,true), kn2=ik(hip,ft2,190,180,true);
  let J={hip,sh,head:[200,FLOOR-70],kn1,ft1,kn2,ft2,el1:[390,FLOOR-24],hd1:[490,FLOOR-20],el2:[380,FLOOR-30],hd2:[480,FLOOR-26]};
  if(o.single){ // perna da frente esticada na linha do corpo, um pouco acima
    const u=[(hip[0]-sh[0])/235,(hip[1]-sh[1])/235], r=-.55, d=[u[0]*Math.cos(r)-u[1]*Math.sin(r),u[0]*Math.sin(r)+u[1]*Math.cos(r)];
    J.kn1=[hip[0]+190*d[0],hip[1]+190*d[1]]; J.ft1=[hip[0]+372*d[0],hip[1]+372*d[1]];
  }
  const gl=[hip[0]-10,hip[1]+18,85,75];
  let s=`<g transform="translate(${540+ox} ${FLOOR+oy}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  s+=`<rect x="120" y="${FLOOR-6}" width="760" height="18" rx="9" fill="#1A3A31"/><rect x="120" y="${FLOOR-6}" width="760" height="6" rx="3" fill="#E0A93B" opacity=".55"/>`;
  s+=sidePerson(who,J,{hrot:90,face:-1,mood:o.mood,glow:o.glow===false?null:gl,glowId:o.gid,fa1:o.single?-Math.atan2(-(J.ft1[1]-hip[1]),J.ft1[0]-hip[0])*180/Math.PI:0});
  if(o.hatch) s+=`<circle cx="${gl[0]}" cy="${gl[1]}" r="62" fill="url(#hatch)" stroke="${R}" stroke-width="5"/><path d="M${gl[0]} ${gl[1]-62} L${gl[0]+40} ${gl[1]-230}" stroke="${R}" stroke-width="5"/><g transform="translate(${gl[0]+40} ${gl[1]-262})"><rect x="-130" y="-30" width="260" height="58" rx="29" fill="${R}"/><text x="0" y="10" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="30" fill="${P}">GLÚTEO MÁXIMO</text></g>`;
  if(o.lombar) s+=`<circle cx="${sh[0]+120}" cy="${FLOOR-40-lift*50}" r="${40}" fill="none" stroke="${R}" stroke-width="6" opacity="${o.lombar}"/><g opacity="${o.lombar}" transform="translate(${sh[0]+120} ${FLOOR-120-lift*60})"><rect x="-70" y="-24" width="140" height="46" rx="23" fill="${R}"/><text x="0" y="9" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="26" fill="${P}">LOMBAR</text></g>`;
  if(o.arrow) s+=`<g transform="translate(${hip[0]} ${hip[1]-150})"><path d="M0 -50 l-34 40 h20 v44 h28 v-44 h20z" fill="#5BE38A" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/></g>`;
  if(o.spark) {const k=.6+.4*Math.abs(Math.sin(o.t*5)); s+=`<text x="${gl[0]+40}" y="${gl[1]-40}" font-size="${70*k}" text-anchor="middle">✨</text>`;}
  return s+'</g>';
}
// ciclo da ponte: sobe .55s, segura H, desce .55s, pausa .35s
function bcyc(t,H){const P=.55+H+.55+.35,u=((t%P)+P)%P; if(u<.55)return {l:.5-.5*Math.cos(Math.PI*u/.55),hold:0}; if(u<.55+H)return {l:1,hold:u-.55}; if(u<1.1+H)return {l:.5+.5*Math.cos(Math.PI*(u-.55-H)/.55),hold:0}; return {l:0,hold:0};}
function timerCard(x,y,sec,col){const s=Math.min(59,Math.floor(sec)); return `<g transform="translate(${x} ${y})"><rect x="-90" y="-46" width="180" height="92" rx="22" fill="${col}" stroke="${OL}" stroke-width="5"/><text x="0" y="18" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="56" fill="${INK}">0:${String(s).padStart(2,'0')}</text><rect x="-70" y="30" width="${140*Math.min(1,sec%1+.001)}" height="7" rx="3" fill="${INK}" opacity=".4"/></g>`}
function chair(who,o){ // sentado de lado na cadeira (virado para a direita)
  o=o||{}; const sc=1.25; const seat=[540,FLOOR-280];
  const hip=[seat[0]-30,seat[1]-40], sh=[hip[0]-20,hip[1]-250], kn=[hip[0]+190,hip[1]+4], ft=[kn[0]+6,FLOOR-8];
  const J={hip,sh,head:[sh[0]+16,sh[1]-82],kn1:kn,ft1:ft,kn2:[kn[0]-14,kn[1]+4],ft2:[ft[0]-16,ft[1]],el1:[sh[0]+40,sh[1]+150],hd1:[sh[0]+170,sh[1]+190],el2:[sh[0]+30,sh[1]+150],hd2:[sh[0]+160,sh[1]+186]};
  let s=`<g transform="translate(540 ${FLOOR}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  s+=`<rect x="${seat[0]-150}" y="${seat[1]}" width="260" height="26" rx="10" fill="${PU}" stroke="${OL}" stroke-width="5"/><path d="M${seat[0]-130} ${seat[1]+26} V${FLOOR} M${seat[0]+90} ${seat[1]+26} V${FLOOR}" stroke="${PU}" stroke-width="16"/><path d="M${seat[0]-150} ${seat[1]} V${seat[1]-230}" stroke="${PU}" stroke-width="18" stroke-linecap="round"/>`;
  s+=sidePerson(who,J,{face:1,glow:[hip[0]-30,hip[1]-10,95,70],glowId:'glowZ'});
  s+=`<g transform="translate(${hip[0]+60} ${hip[1]+90})"><rect x="-110" y="-26" width="220" height="52" rx="26" fill="#5D6670"/><text x="0" y="10" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="28" fill="${P}">🔌 DESLIGADO</text></g>`;
  const z=((o.t||0)*.8)%1; s+=`<text x="${J.head[0]+80+z*40}" y="${J.head[1]-60-z*80}" font-family="Fraunces" font-weight="800" font-size="${40+z*30}" fill="#BFD7E6" opacity="${1-z}">z</text><text x="${J.head[0]+60}" y="${J.head[1]-40}" font-family="Fraunces" font-weight="800" font-size="44" fill="#BFD7E6">Z</text>`;
  return s+'</g>';
}
function workbar(p){ // p: 0 = lombar domina, 1 = equilibrado
  const g=.2+.3*p; return `<g transform="translate(540 600)"><text x="0" y="-26" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="30" fill="${P}">DIVIDINDO O TRABALHO</text><rect x="-300" y="-10" width="600" height="44" rx="22" fill="${R}" stroke="${OL}" stroke-width="5"/><rect x="-300" y="-10" width="${600*g}" height="44" rx="22" fill="#3E8E5A" stroke="${OL}" stroke-width="5"/><text x="${-300+600*g/2}" y="21" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="24" fill="${P}">GLÚTEO</text><text x="${-300+600*g+(600-600*g)/2}" y="21" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="24" fill="${P}">LOMBAR</text></g>`;
}
function mirror(){return `<rect x="110" y="300" width="860" height="${FLOOR-280}" rx="420" fill="#DCEBF2" opacity=".9" stroke="${Y}" stroke-width="16"/>`}
const qmark=t=>`<text x="790" y="${560+Math.sin(t*3)*14}" font-family="Fraunces" font-weight="800" font-size="110" fill="${Y}">?</text>`;

const S=[
 {hl:['corpo','ponte','glúteo','30'], chips:[[-1,'🍑 PONTE DE GLÚTEO',C],['30','📅 DESAFIO 30 DIAS',B]],
  draw:t=>{const b=bcyc(t+1.3,.5);return bridge('ela',b.l,{gid:'glowG'})}},
 {hl:['fácil','calma'], chips:[[0,'🤔 FÁCIL DEMAIS?',Y,INK]],
  draw:t=>front('ela',540,FLOOR,1.2,{arms:'chin',t})+qmark(t)},
 {hl:['chão','joelhos','quadril'], chips:[[0,'🟣 DEITA NO CHÃO',PU],['joelhos','🦵 JOELHOS DOBRADOS',B]],
  draw:(t,w)=>{const a=w.at('sobe'); const l=t<a?0:Math.min(1,(t-a)/.8); return bridge('ele',l,{glow:l>.1?undefined:false,arrow:t>=a-.2})}},
 {hl:['15','segurando','queimar','bumbum'], chips:[[0,'1️⃣ SEMANA 1',OR],[{ctr:15,lbl:'REPETIÇÕES'}]],
  draw:(t,w)=>{const b=bcyc(t,2);return bridge('ela',b.l)+(t>w.at('segurando')-.3?timerCard(820,560,b.hold,Y):'')}},
 {hl:['máximo','maior','músculo'], chips:[],
  draw:t=>bridge('ela',1,{hatch:true,glow:false})+`<text x="900" y="${560+Math.sin(t*20)*4}" font-size="80">⏰</text>`},
 {hl:['sentado','desligado'], chips:[[0,'🪑 O DIA INTEIRO SENTADO',PU]],
  draw:t=>chair('ele',{t})},
 {hl:['20','5','acordar'], chips:[[0,'2️⃣ SEMANA 2',B],[{ctr:20,lbl:'REPETIÇÕES'}],['acordar','💪 GLÚTEO ACORDANDO',G]],
  draw:(t,w)=>{const a=w.at('segura'),wk=t>w.at('acordar')-.2; const l=t<a-.6?bcyc(t,.3).l:Math.min(1,(t-a+.6)/.5); return bridge('ele',l,{gid:wk?'glowV':'glowG'})+(t>a-.3?timerCard(820,560,Math.max(0,t-a+.1)*1.15,'#7BD389'):'')}},
 {hl:['lombar','sozinha','glúteo','divide'], chips:[],
  draw:(t,w)=>{const a=w.at('agora'),p=t<a?0:Math.min(1,(t-a)/1.2);return workbar(p)+bridge('ela',.5-.5*Math.cos(t*2.6),{gid:p>.5?'glowV':'glowG',lombar:1-p})}},
 {hl:['perna','10','lado'], chips:[[0,'3️⃣ SEMANA 3',PU],['perna','🦵 UMA PERNA SÓ',OR],[{ctr:10,lbl:'CADA LADO'}]],
  draw:(t,w)=>{const s=t>w.at('perna')-.3; return bridge('ela',s?bcyc(t,.4).l:.5-.5*Math.cos(t*3),{single:s})}},
 {hl:['maioria','desiste'], chips:[[0,'⚠️ A MAIORIA DESISTE AQUI',R]],
  draw:t=>front('ele',540,FLOOR,1.2,{arms:'down',mood:'strain',t})+[0,1].map(k=>{const u=((t*1.2+k*.5)%1);return `<text x="${[400,640][k]}" y="${560+u*140}" font-size="54" opacity="${1-u}">💦</text>`}).join('')},
 {hl:['firmeza'], chips:[['firmeza','✨ FIRMEZA',G]],
  draw:t=>bridge('ela',bcyc(t,.6).l,{single:true,gid:'glowV',spark:true,t})},
 {hl:['aperta','segura','4'], chips:[[0,'4️⃣ SEMANA 4',G],['aperta','🍑 APERTA',C]],
  draw:(t,w)=>{const a=w.at('aperta'),l=t<a-.8?bcyc(t,.2).l:Math.min(1,(t-a+.8)/.5); return bridge('ele',l,{s:1.0,x:-30,y:-170,glow:false})+bridge('ela',l,{s:1.25,x:30})+(t>a-.3?timerCard(840,520,Math.max(0,t-a+.3)*2.2,Y):'')}},
 {hl:['espelho','postura','diferente'], chips:[['postura','🔵 POSTURA DIFERENTE',B]],
  draw:t=>mirror()+front('ela',360,FLOOR,1.0,{arms:'hips',t})+front('ele',730,FLOOR,1.0,{arms:'hips',t:t+1})},
 {hl:['academia','peso','graça'], chips:[['academia','❌ ACADEMIA   ❌ PESO',INK],['graça','R$ 0',G,P,'big']],
  draw:(t,w)=>front('ele',540,FLOOR,1.1,{arms:'flex',t})+(t>w.at('graça')?`<g transform="translate(540 660)"><rect x="-80" y="-24" width="160" height="48" rx="24" fill="${Y}" stroke="${OL}" stroke-width="4"/><text x="0" y="10" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="28" fill="${INK}">GRÁTIS</text></g>`:'')},
 {hl:['salva','hoje','ponte','fôlego'], chips:[[0,'📌 SALVA ESSE VÍDEO',PU],['comenta','💬 COMENTA',B],['ponte','PONTE',P,C,'big'],['segue','➕ SEGUE O FÔLEGO',C]],
  draw:(t,w)=>front('ela',540,FLOOR,1.05,{arms:'up',t})+`<g transform="translate(830 ${780+Math.sin(t*5)*12})"><rect x="-45" y="-60" width="90" height="110" rx="14" fill="${P}" stroke="${OL}" stroke-width="5"/><path d="M-22 -38 h44 v60 l-22 -16 l-22 16z" fill="${C}"/></g><g transform="translate(540 ${FLOOR+120})"><rect x="-150" y="-50" width="300" height="90" rx="22" fill="${w.at('segue')<t?INK:C}"/><text x="0" y="12" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="40" fill="${P}">${w.at('segue')<t?'Seguindo ✓':'Seguir'}</text></g>`},
];
