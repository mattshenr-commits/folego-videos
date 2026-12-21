
// ---------- elevação pélvica no banco (deitada de costas, cabeça à esquerda) ----------
function thrust(who,lift,o){
  o=o||{}; const sc=o.s||1, ox=o.x||0, oy=o.y||0;
  const sh=[330,FLOOR-170], a=lerp(-34,3,lift)*Math.PI/180;
  const hip=[sh[0]+235*Math.cos(a),sh[1]-235*Math.sin(a)];
  const ft1=[740,FLOOR-6], ft2=[755,FLOOR-10];
  const kn1=ik2(hip,ft1,190,180,'y-'), kn2=ik2(hip,ft2,190,180,'y-');
  const bar=[hip[0]+6,hip[1]-58];
  const J={hip,sh,head:[245,FLOOR-205],kn1,ft1,kn2,ft2,el1:[lerp(sh[0],hip[0],.45),Math.min(sh[1],hip[1])-40],hd1:[bar[0]-20,bar[1]+10],el2:[lerp(sh[0],hip[0],.45)-10,Math.min(sh[1],hip[1])-46],hd2:[bar[0]-30,bar[1]+8]};
  let s=`<g transform="translate(${540+ox} ${FLOOR+oy}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  // banco
  s+=`<rect x="170" y="${FLOOR-160}" width="230" height="40" rx="12" fill="${T}" stroke="#1E1712" stroke-width="5"/><path d="M200 ${FLOOR-120} V${FLOOR} M370 ${FLOOR-120} V${FLOOR}" stroke="${BR}" stroke-width="18"/>`;
  const gl=[hip[0]-6,hip[1]+16,90,78];
  s+=sidePerson(who,J,{hrot:90,face:-1,mood:o.mood,glow:o.glow===false?null:gl,glowId:o.gid});
  // barra
  s+=`<circle cx="${bar[0]}" cy="${bar[1]}" r="62" fill="${INK}" stroke="#1E1712" stroke-width="5"/><circle cx="${bar[0]}" cy="${bar[1]}" r="40" fill="#4A3B30"/><circle cx="${bar[0]}" cy="${bar[1]}" r="12" fill="${SAND}"/>`;
  if(o.fire){const k=o.fire, f=1+.12*Math.sin((o.t||0)*14); s+=`<text x="${gl[0]}" y="${gl[1]+30}" text-anchor="middle" font-size="${90*k*f}" opacity="${cl(k*1.5,0,1)}">🔥</text>`;}
  if(o.sensor){s+=`<g>${[[-30,10],[0,30],[30,8]].map(([dx,dy])=>`<rect x="${gl[0]+dx-14}" y="${gl[1]+dy-10}" width="28" height="20" rx="5" fill="${P}" stroke="${T}" stroke-width="4"/><path d="M${gl[0]+dx} ${gl[1]+dy-10} C ${gl[0]+dx} ${gl[1]-150}, ${gl[0]+150} ${gl[1]-220}, ${gl[0]+250} ${gl[1]-260}" stroke="${T}" stroke-width="3" fill="none"/>`).join('')}</g>`;}
  if(o.crown!==undefined){const u=o.crown, cx=245+lerp(0,-40,u), cy=FLOOR-300+lerp(0,250,ez(u)); s+=`<g transform="translate(${cx} ${cy}) rotate(${lerp(-10,-80,u)})"><path d="M-50 30 L-55 -25 L-25 0 L0 -40 L25 0 L55 -25 L50 30 Z" fill="${Y}" stroke="#1E1712" stroke-width="5" stroke-linejoin="round"/></g>`;}
  return s+'</g>';
}
const tcyc=(t,P)=>{const u=((t%P)+P)%P/P; return u<.35?ez(u/.35):u<.55?1:u<.9?1-ez((u-.55)/.35):0;};
// ---------- agachamento no rack (de lado, olhando p/ direita) ----------
function squat(who,d,o){
  o=o||{}; const sc=o.s||1, ox=o.x||0, oy=o.y||0;
  const ft=[575,FLOOR-14], ft2=[560,FLOOR-18];
  const hip=[lerp(545,430,d),lerp(FLOOR-380,FLOOR-175,d)];
  const kn=ik2(hip,ft,200,190,'x+'), kn2=ik2(hip,ft2,200,190,'x+');
  const lean=lerp(6,42,d)*Math.PI/180, sh=[hip[0]+235*Math.sin(lean),hip[1]-235*Math.cos(lean)];
  const head=[sh[0]+82*Math.sin(lean*.5)+14,sh[1]-82*Math.cos(lean*.5)];
  const bar=[sh[0]-18,sh[1]-8];
  const J={hip,sh,head,kn1:kn,ft1:ft,kn2,ft2,el1:[sh[0]+30,sh[1]+70],hd1:[sh[0]+48,sh[1]-6],el2:[sh[0]+20,sh[1]+64],hd2:[sh[0]+38,sh[1]-10]};
  let s=`<g transform="translate(${540+ox} ${FLOOR+oy}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  s+=`<path d="M360 ${FLOOR} V${FLOOR-640} M700 ${FLOOR} V${FLOOR-640}" stroke="#6B5A48" stroke-width="26" stroke-linecap="round"/><path d="M340 ${FLOOR} h40 M680 ${FLOOR} h40" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>`;
  for(let k=0;k<9;k++) s+=`<circle cx="360" cy="${FLOOR-120-k*56}" r="5" fill="${INK}"/><circle cx="700" cy="${FLOOR-120-k*56}" r="5" fill="${INK}"/>`;
  const gl=[hip[0]-14,hip[1]+6,82,72];
  s+=sidePerson(who,J,{face:1,mood:o.mood,glow:o.glow===false?null:gl,glowId:o.gid});
  s+=`<path d="M${bar[0]-120} ${bar[1]} h240" stroke="#8A7A66" stroke-width="12" stroke-linecap="round"/><circle cx="${bar[0]-10}" cy="${bar[1]}" r="66" fill="${INK}" stroke="#1E1712" stroke-width="5"/><circle cx="${bar[0]-10}" cy="${bar[1]}" r="42" fill="#4A3B30"/><circle cx="${bar[0]-10}" cy="${bar[1]}" r="12" fill="${SAND}"/>`;
  return s+'</g>';
}
const scyc=(t,P)=>ecyc(t,P);
function duo(t,o){o=o||{}; const L=tcyc(t,1.9), D=scyc(t+.4,2.1);
  return thrust('ela',o.lift!==undefined?o.lift:L,{s:.85,x:-215,y:-10,fire:o.fire,t,glow:o.glow,crown:o.crown})+squat('ele',o.d!==undefined?o.d:D,{s:.85,x:255,glow:o.glow2===undefined?false:o.glow2})
   +(o.tags?G0(290,FLOOR+56,1,`<rect x="-130" y="-30" width="260" height="60" rx="16" fill="${C}" stroke="#1E1712" stroke-width="4"/>${TX(0,11,'ELEVAÇÃO',30,P)}`)+G0(790,FLOOR+56,1,`<rect x="-150" y="-30" width="300" height="60" rx="16" fill="${Y}" stroke="#1E1712" stroke-width="4"/>${TX(0,11,'AGACHAMENTO',30,INK)}`):'');}
function graph(x,y,dir,dot,lbl,col){ // curva de esforço: dir +1 sobe, -1 desce; dot 0..1 (0 = dobrado, 1 = reto)
  const W=420,H=230, f=u=>dir>0?Math.pow(u,1.6):Math.pow(1-u,1.6);
  let p=''; for(let k=0;k<=40;k++){const u=k/40; p+=(k?'L':'M')+(-W/2+u*W)+' '+(H/2-f(u)*H*.85);}
  const du=cl(dot,0,1);
  return `<g transform="translate(${x} ${y})"><rect x="${-W/2-40}" y="${-H/2-80}" width="${W+80}" height="${H+150}" rx="24" fill="${P}" stroke="#1E1712" stroke-width="6"/>${TX(0,-H/2-34,'ESFORÇO DO GLÚTEO',28,INK,{ls:2})}<path d="M${-W/2} ${H/2} h${W} M${-W/2} ${H/2} v${-H}" stroke="${INK}" stroke-width="4"/><path d="${p}" stroke="${col}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="${-W/2+du*W}" cy="${H/2-f(du)*H*.85}" r="16" fill="${col}" stroke="#1E1712" stroke-width="4"/>${TX(-W/2,H/2+40,'dobrado',24,BR,{a:'start'})}${TX(W/2,H/2+40,'reto',24,BR,{a:'end'})}${lbl?G0(0,H/2+100,1,`<rect x="-170" y="-30" width="340" height="60" rx="16" fill="${col}" stroke="#1E1712" stroke-width="4"/>${TX(0,11,lbl,30,col===Y?INK:P)}`):''}</g>`;}
function predCard(x,y,u,strike){ if(u<=0) return ''; return G0(x,y,pv(u),`<rect x="-300" y="-110" width="600" height="220" rx="24" fill="${P}" stroke="#1E1712" stroke-width="6"/>${TX(0,-50,'PREVISÃO DO SENSOR',28,BR,{ls:3})}${TX(0,30,'"VAI CRESCER MAIS"',52,INK,{f:'Fraunces'})}<path d="M-260 70 h520" stroke="${SAND}" stroke-width="4"/>${strike>0?`<path d="M-270 14 h${540*strike}" stroke="${R}" stroke-width="12" stroke-linecap="round"/>`:''}`);}
function wave(x,y,t,amp,col){let p='';for(let k=0;k<=120;k++){const xx=-280+k*560/120; const v=Math.sin(k*.5+t*9)*.6+Math.sin(k*1.3-t*6)*.4; p+=(k?'L':'M')+xx+' '+(v*amp*(.6+.4*Math.sin(k*.11)));}
  return `<g transform="translate(${x} ${y})"><rect x="-310" y="-110" width="620" height="220" rx="24" fill="${INK}" stroke="#5BE3C8" stroke-width="4"/>${TX(-280,-72,'SENSOR · GLÚTEO',24,'#5BE3C8',{a:'start',ls:2})}<path d="${p}" transform="translate(0 20)" stroke="${col||'#5BE3C8'}" stroke-width="5" fill="none"/></g>`;}
function crowd34(x,y,t,t0,split){let s='';const cols=9; for(let k=0;k<34;k++){const r=Math.floor(k/cols),c=k%cols; const u=t-(t0+k*.04); if(u<=0) continue;
  const g=k<18; let px=x+(c-(cols-1)/2)*92, py=y+r*120; if(split>0){const kk=g?k:k-18, cc=kk%5, rr=Math.floor(kk/5); const tx=(g?300:780)+(cc-2)*78, ty=y-40+rr*110; px=lerp(px,tx,ez(split)); py=lerp(py,ty,ez(split));}
  s+=G0(px,py,pv(u),guy(0,0,split>0?(g?C:Y):INK,1.7));} return s;}
function glute(x,y,g,head,hc,fg,u){ if(u<=0) return ''; const k=1+g;
  return G0(x,y,pv(u),panel(0,0,400,440,head,hc,fg)+`<path d="M-120 140 C -150 20, -110 -80, 0 -90 C 110 -80, 150 20, 120 140 Z" fill="${SAND}" stroke="#1E1712" stroke-width="4"/><ellipse cx="-50" cy="40" rx="${56*k}" ry="${70*k}" fill="#D9573F" stroke="#1E1712" stroke-width="4"/><ellipse cx="50" cy="40" rx="${56*k}" ry="${70*k}" fill="#D9573F" stroke="#1E1712" stroke-width="4"/>`);}

// ---------- cenas ----------
const SRC='Plotkin et al. 2023 · Front Physiol';
const S=[
 {ch:'GLÚTEO', hl:['elevação','pélvica','glúteo','queima','agachamento'], chips:[[0,'QUEIMA MAIS…',INK,P,'big'],[.3,'CRESCE MAIS?',C,P,'big']],
  draw:(t,w)=>duo(t,{fire:fr(t,w.at('queima')-.3,w.at('queima')+.8),tags:true,glow:undefined})},
 {ch:'GLÚTEO', hl:['cresce','mais','cientistas','testar'], chips:[['cresce','🤔 ENTÃO CRESCE MAIS?',INK],['testar','🔬 A CIÊNCIA FOI TESTAR',T]],
  draw:(t,w)=>duo(t,{fire:1.3,tags:true})},
 {ch:'O ESTUDO', src:SRC, hl:['trinta','quatro','iniciantes','nunca'], chips:[['trinta','👥 34 INICIANTES',INK]],
  draw:(t,w)=>crowd34(540,620,t,w.at('trinta')-.3,0)+(t>w.at('nunca')-.2?G0(540,1130,pv(t-w.at('nunca')+.2),`<rect x="-260" y="-40" width="520" height="80" rx="24" fill="${P}" stroke="#1E1712" stroke-width="5"/>${TX(0,14,'nunca tinham treinado',36,INK)}`):'')},
 {ch:'O ESTUDO', src:SRC, hl:['dezoito','elevação','pélvica','dezesseis','agachamento'], chips:[['dezoito','18 · ELEVAÇÃO',C],['dezesseis','16 · AGACHAMENTO',Y,INK]],
  draw:(t,w)=>{const sp=fr(t,w.at('dezoito')-.4,w.at('dezoito')+.6); return crowd34(540,620,t,-5,sp)
   +(t>w.at('dezoito')?G0(300,1150,pv(t-w.at('dezoito')),`<rect x="-150" y="-40" width="300" height="80" rx="20" fill="${C}" stroke="#1E1712" stroke-width="5"/>${TX(0,16,'18',52,P,{f:'Fraunces'})}`):'')
   +(t>w.at('dezesseis')?G0(780,1150,pv(t-w.at('dezesseis')),`<rect x="-150" y="-40" width="300" height="80" rx="20" fill="${Y}" stroke="#1E1712" stroke-width="5"/>${TX(0,16,'16',52,INK,{f:'Fraunces'})}`):'');}},
 {ch:'O ESTUDO', src:SRC, hl:['mesmo','séries','duas','semana'], chips:[['mesmo','✓ MESMAS SÉRIES',T],['duas','✓ 2× POR SEMANA',T]],
  draw:(t,w)=>duo(t,{tags:true,glow:false})},
 {ch:'O ESTUDO', src:SRC, hl:['nove','semanas','ressonância'], chips:[['nove','📅 9 SEMANAS',INK],['ressonância','🧲 RESSONÂNCIA',T]], max:2,
  draw:(t,w)=>{const r=w.at('ressonância'); if(t<r-.4) return weeks(540,800,Math.round(fr(t,.1,r-.6)*9),9); return mri(t,ez(fr(t,r-.4,r+.8)));}},
 {ch:'SIGA', hl:['segue','fôlego','ciência','treino'], chips:[['ciência','🔬 A CIÊNCIA TESTANDO O TREINO',T]],
  draw:(t,w)=>duo(t,{glow:false})+G0(540,640,pv(t-.1),followBtn(t>w.at('fôlego'),0,0))},
 {ch:'SENSOR', dark:1, src:SRC, hl:['primeiro','treino','sensores','glúteo','todo'], chips:[['sensores','📡 SENSORES NO GLÚTEO',T]],
  draw:(t,w)=>{const sn=w.at('sensores'); return thrust('ela',tcyc(t,2.2),{s:1.05,x:-30,y:-60,sensor:t>sn-.2,glow:false})+(t>sn?G0(540,560,pv(t-sn),wave(0,0,t,40)):'');}},
 {ch:'SENSOR', dark:1, src:SRC, hl:['sensor','claro','elevação','pélvica','glúteo','muito','mais'], chips:[['muito','📈 ELEVAÇÃO: MUITO MAIS',C]],
  draw:(t,w)=>bars(540,860,[10,4.5],[C,Y],[['ELEVAÇÃO','▲'],['AGACHAMENTO','']],12,'ATIVAÇÃO DO GLÚTEO (SENSOR)',fr(t,.3,1.6)*1.2)+(t>w.at('muito')?`<g transform="translate(${-320+640/4+540} ${860-140})">${G0(0,0,pv(t-w.at('muito')),`<circle r="30" fill="${G}" stroke="#1E1712" stroke-width="4"/><path d="M-12 0 l9 9 l17 -19" stroke="${P}" stroke-width="7" fill="none" stroke-linecap="round"/>`)}</g>`:'')},
 {ch:'SENSOR', dark:1, src:SRC, hl:['previsão','óbvia','elevação','crescer','mais'], chips:[['previsão','🔮 A PREVISÃO',T]],
  draw:(t,w)=>wave(540,560,t,40)+predCard(540,880,t-w.at('elevação')+.3,0)},
 {ch:'RESULTADO', src:SRC, hl:['resultado','glúteo','cresceu','igual','dois'], chips:[['cresceu','= CRESCEU IGUAL',G]],
  ev:[['thud','igual']],
  draw:(t,w)=>{const g=.16*ez(fr(t,w.at('cresceu')-.3,w.at('cresceu')+1)); return glute(300,840,g,'ELEVAÇÃO',C,P,t-.1)+glute(780,840,g,'AGACHAMENTO',Y,INK,t-.3)+(t>w.at('igual')-.2?TX(540,870,'=',120,INK,{f:'Fraunces'}):'')+stamp(540,1170,'EMPATE',G,fr(t,w.at('igual')-.1,w.at('igual')+.5)*1.2,-6,60);}},
 {ch:'RESULTADO', src:SRC, hl:['sensor','errou','queimar','crescer'], chips:[['queimar','🔥 QUEIMAR ≠ CRESCER',R]],
  ev:[['thud','errou']],
  draw:(t,w)=>predCard(540,760,1,fr(t,.1,.7))+stamp(540,1080,'O SENSOR ERROU',R,fr(t,w.at('errou')-.1,w.at('errou')+.5)*1.2,-6,58)},
 {ch:'POR QUÊ', dark:1, src:SRC, hl:['elevação','aperta','forte','cima','quadril','reto'], chips:[['aperta','⬆️ APERTA EM CIMA',C]],
  draw:(t,w)=>{const L=tcyc(t,2.2); return graph(540,560,1,L,t>w.at('cima')-.2?'APERTA EM CIMA':'',C)+thrust('ela',L,{s:.95,x:-20,y:0,fire:L*.9,t,glow:false});}},
 {ch:'POR QUÊ', dark:1, src:SRC, hl:['agachamento','esforço','embaixo','dobrado','esticado'], chips:[['embaixo','⬇️ ESFORÇO EMBAIXO',Y,INK],['esticado','↔️ GLÚTEO ESTICADO',T]],
  draw:(t,w)=>{const D=scyc(t,2.4); return G0(290,640,.85,graph(0,0,-1,1-D,t>w.at('embaixo')-.2?'ESFORÇO EMBAIXO':'',Y))+squat('ele',D,{s:.92,x:230,glow:D>.6?undefined:false,gid:'glowG'});}},
 {ch:'POR QUÊ', dark:1, src:SRC, hl:['sensor','menos','músculo','cresceu','igual'], chips:[['menos','📡 SENSOR: MENOS',T],['igual','💪 CRESCEU IGUAL',G]],
  draw:(t,w)=>{const i=w.at('músculo'); return G0(300,860,.62,bars(0,0,[10,4.5],[C,Y],[['ELEV.',''],['AGACH.','']],12,'SENSOR',fr(t,.1,1)*1.2))+(t>i-.3?G0(780,860,.62*pv(t-i+.3),bars(0,0,[10,10],[C,Y],[['ELEV.','='],['AGACH.','=']],12,'CRESCIMENTO',fr(t,i-.3,i+.8)*1.2)):'');}},
 {ch:'BÔNUS', src:SRC, hl:['bônus','agachamento','frente','dentro','coxa'], chips:[['bônus','🎁 BÔNUS',Y,INK],['frente','🦵 AGACHAMENTO: + COXA',Y,INK]],
  draw:(t,w)=>{const f=w.at('frente'),d=w.at('dentro'); return (t>f-.4?G0(300,860,.62*pv(t-f+.4),bars(0,0,[4,7],[C,Y],[['ELEV.',''],['AGACH.','▲']],9,'FRENTE DA COXA',fr(t,f-.3,f+.8)*1.2)):'')+(t>d-.4?G0(780,860,.62*pv(t-d+.4),bars(0,0,[3,7],[C,Y],[['ELEV.',''],['AGACH.','▲']],9,'PARTE DE DENTRO',fr(t,d-.3,d+.8)*1.2)):'')+(t<f-.4?squat('ele',scyc(t,2),{s:.95,glow:false}):'');}},
 {ch:'FORÇA', src:SRC, hl:['força','cada','grupo','forte','exercício','treinou'], chips:[['força','💪 E A FORÇA?',INK],['justamente','🎯 CADA UM NO SEU',T]],
  draw:(t,w)=>G0(300,860,.62,bars(0,0,[9,4],[C,Y],[['ELEV.','▲'],['AGACH.','']],10,'TESTE: ELEVAÇÃO',fr(t,.3,1.3)*1.2))+(t>w.at('grupo')-.3?G0(780,860,.62*pv(t-w.at('grupo')+.3),bars(0,0,[4,9],[C,Y],[['ELEV.',''],['AGACH.','▲']],10,'TESTE: AGACHAMENTO',fr(t,w.at('grupo')-.2,w.at('grupo')+.9)*1.2)):'')},
 {ch:'CONCLUSÃO', hl:['elevação','pélvica','rainha','glúteo','duas','funcionam'], chips:[['rainha','👑 RAINHA DO GLÚTEO?',INK],['funcionam','✅ AS DUAS FUNCIONAM',G]],
  ev:[['thud','não'],['thud','funcionam']],
  draw:(t,w)=>{const d=w.at('duas'); if(t<d-.3){const n=w.at('não'); return thrust('ela',tcyc(t,2.4),{s:1,x:-20,y:-40,glow:false,crown:fr(t,n,n+.9)})+stamp(780,560,'NÃO É',R,fr(t,n,n+.5)*1.2,-8,56);}
   return duo(t,{tags:true,glow:false})+stamp(540,640,'EMPATE',G,fr(t,w.at('funcionam')-.2,w.at('funcionam')+.4)*1.2,-6,62);}},
 {ch:'E VOCÊ?', hl:['queima','não','cresce','você','elevação','agachamento','comenta'], chips:[['você','E VOCÊ?',INK,P,'big'],['comenta','💬 COMENTA AQUI',C]], max:2,
  draw:(t,w)=>{const v=w.at('você'); if(t<v-.3){const a=w.at('queima'),b=w.at('não'),c=w.at('cresce'); return `<text x="540" y="560" text-anchor="middle" font-size="130">🔥</text>`
     +(t>a-.2?G0(540,720,pv(t-a+.2),TX(0,0,'O QUE MAIS QUEIMA',66,C,{f:'Fraunces'})):'')+(t>b-.2?G0(540,840,pv(t-b+.2),TX(0,0,'NÃO É',72,R,{f:'Fraunces'})):'')+(t>c-.2?G0(540,960,pv(t-c+.2),TX(0,0,'O QUE MAIS CRESCE',66,T,{f:'Fraunces'})):'');}
   return duo(t,{tags:true,glow:false})+`<text x="540" y="${720+Math.sin(t*3)*14}" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="170" fill="${Y}" stroke="#1E1712" stroke-width="5">?</text>`;}},
];
