const G='#3E8E5A',R='#D64545',INK='#2B2118',Y='#E0A93B',C='#C8553D',B='#3D6FB6',P='#FBF6EE',T='#2F5D50',CR='#F3E9DA',SAND='#E6D7C1',BR='#5A4A3C';
const FLOOR=1232, DEF=CASAL_DEFS;
const lerp=(a,b,u)=>a+(b-a)*u, cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const fr=(t,a,b)=>cl((t-a)/(b-a),0,1);
const ez=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
function pv(u){if(u<0)return 0;if(u>=.35)return 1;const x=u/.35;return x<.6?.3+.78*(x/.6):1.08-.08*((x-.6)/.4);}
const ecyc=(t,P)=>.5-.5*Math.cos(2*Math.PI*t/P);
function ik2(h,f,l1,l2,pick){ // pick: 'x+'|'y+'
  const dx=f[0]-h[0],dy=f[1]-h[1];let d=Math.hypot(dx,dy);d=Math.min(d,l1+l2-1);d=Math.max(d,Math.abs(l1-l2)+1);
  const a=Math.atan2(dy,dx),b=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d));
  const c1=[h[0]+l1*Math.cos(a-b),h[1]+l1*Math.sin(a-b)], c2=[h[0]+l1*Math.cos(a+b),h[1]+l1*Math.sin(a+b)];
  if(pick==='x+') return c1[0]>c2[0]?c1:c2; return c1[1]>c2[1]?c1:c2;}
const TX=(x,y,txt,sz,col,o)=>`<text x="${x}" y="${y}" text-anchor="${(o&&o.a)||'middle'}" font-family="${(o&&o.f)||'DM Sans'}" font-weight="800" font-size="${sz}" fill="${col}" ${o&&o.ls?`letter-spacing="${o.ls}"`:''}>${txt}</text>`;
const G0=(x,y,s,inner,rot)=>`<g transform="translate(${x} ${y}) scale(${s})${rot?` rotate(${rot})`:''}">${inner}</g>`;

// ---------- cadeira extensora (de lado, olhando p/ direita) ----------
function legext(who,e,o){
  o=o||{}; const sc=o.s||1.15, ox=o.x===undefined?-60:o.x, oy=o.y||0;
  const seat=[560,FLOOR-230], hip=[seat[0]-40,seat[1]-38], sh=[hip[0]-30,hip[1]-240], kn=[hip[0]+188,hip[1]+6];
  const a=lerp(0,88,e)*Math.PI/180, ft=[kn[0]+178*Math.sin(a),kn[1]+178*Math.cos(a)];
  const e2=o.other===undefined?e:o.other, a2=lerp(0,88,e2)*Math.PI/180, ft2=[kn[0]-12+178*Math.sin(a2),kn[1]-4+178*Math.cos(a2)];
  const J={hip,sh,head:[sh[0]+12,sh[1]-82],kn1:kn,ft1:ft,kn2:[kn[0]-12,kn[1]-4],ft2,el1:[sh[0]+30,sh[1]+150],hd1:[hip[0]+40,hip[1]+30],el2:[sh[0]+20,sh[1]+150],hd2:[hip[0]+30,hip[1]+28]};
  let s=`<g transform="translate(${540+ox} ${FLOOR+oy}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  s+=`<rect x="${seat[0]-250}" y="${FLOOR-6}" width="420" height="14" rx="7" fill="${INK}"/>`;
  s+=`<path d="M${seat[0]-130} ${seat[1]+20} V${FLOOR}" stroke="${BR}" stroke-width="22"/><path d="M${seat[0]-190} ${FLOOR} h140" stroke="${BR}" stroke-width="16" stroke-linecap="round"/>`;
  s+=`<rect x="${seat[0]-220}" y="${seat[1]-270}" width="34" height="290" rx="12" fill="${T}" stroke="#1E1712" stroke-width="4" transform="rotate(-8 ${seat[0]-200} ${seat[1]})"/>`;
  s+=`<rect x="${seat[0]-200}" y="${seat[1]-6}" width="250" height="34" rx="12" fill="${T}" stroke="#1E1712" stroke-width="4"/>`;
  const em=Math.max(e,e2);
  for(let k=0;k<6;k++) s+=`<rect x="${seat[0]-300}" y="${FLOOR-60-k*34-(k>=4?0:em*40)}" width="60" height="28" rx="4" fill="${k<4?'#4A3B30':'#8A7A66'}" stroke="#1E1712" stroke-width="3"/>`;
  s+=`<path d="M${kn[0]} ${kn[1]} L${ft[0]+4} ${ft[1]-20}" stroke="#7A6A58" stroke-width="10" stroke-linecap="round"/>`;
  const gl=o.glow===false?null:[(hip[0]+kn[0])/2+20,hip[1]-8,120,52];
  s+=sidePerson(who,J,{face:1,mood:o.mood,glow:gl,glowId:o.gid});
  s+=`<circle cx="${ft[0]-10}" cy="${ft[1]-34}" r="20" fill="${BR}" stroke="#1E1712" stroke-width="4"/>`;
  if(o.tags){ // etiquetas nas pernas
    o.tags.forEach(([txt,col,fg,u,dx,dy])=>{ if(u<=0) return; const y0=hip[1]-150+(dy||0), x0=kn[0]+(dx||0);
      s+=G0(x0,lerp(y0-260,y0,ez(cl(u*1.6,0,1))),pv(u),`<rect x="-150" y="-30" width="300" height="60" rx="14" fill="${col}" stroke="#1E1712" stroke-width="4"/>${TX(0,11,txt,30,fg||P)}`,u<1?-6+6*u:0);});}
  return s+'</g>';
}
// ---------- bike ergométrica (de lado, olhando p/ direita) ----------
function bike(who,t,o){
  o=o||{}; const sc=o.s||1.1, ox=o.x||0, oy=o.y||0, Pp=o.p||1.05, one=o.one;
  const BB=[560,FLOOR-170], R0=62, ph=2*Math.PI*t/Pp;
  const p1=[BB[0]+R0*Math.cos(ph),BB[1]+R0*Math.sin(ph)], p2=[BB[0]-R0*Math.cos(ph),BB[1]-R0*Math.sin(ph)];
  const hip=[468,FLOOR-462], sh=[585,FLOOR-700], hd=[700,FLOOR-540];
  const f1=[p1[0],p1[1]-14], f2=one?[440,FLOOR-140]:[p2[0],p2[1]-14];
  const k1=ik2(hip,f1,200,190,'x+'), k2=ik2(hip,f2,200,190,'x+');
  const e1=ik2(sh,hd,130,120,'y+'), e2=ik2(sh,[hd[0]-12,hd[1]+4],130,120,'y+');
  const J={hip,sh,head:[sh[0]+52,sh[1]-70],kn1:k1,ft1:f1,kn2:k2,ft2:f2,el1:e1,hd1:hd,el2:e2,hd2:[hd[0]-12,hd[1]+4]};
  let s=`<g transform="translate(${540+ox} ${FLOOR+oy}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  // base e quadro
  s+=`<path d="M380 ${FLOOR-4} h420" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M420 ${FLOOR-4} v-30 M760 ${FLOOR-4} v-30" stroke="${INK}" stroke-width="14"/>`;
  s+=`<circle cx="720" cy="${FLOOR-140}" r="100" fill="${P}" stroke="#1E1712" stroke-width="8"/><circle cx="720" cy="${FLOOR-140}" r="62" fill="none" stroke="${SAND}" stroke-width="10"/><g transform="rotate(${ph*57.3} 720 ${FLOOR-140})"><path d="M720 ${FLOOR-200} v120 M660 ${FLOOR-140} h120" stroke="${SAND}" stroke-width="8"/></g><circle cx="720" cy="${FLOOR-140}" r="16" fill="${INK}"/>`;
  s+=`<path d="M470 ${FLOOR-34} L560 ${FLOOR-170} L690 ${FLOOR-500} M560 ${FLOOR-170} L760 ${FLOOR-34} M500 ${FLOOR-200} L470 ${FLOOR-430} M560 ${FLOOR-170} L500 ${FLOOR-200}" stroke="${T}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  s+=`<path d="M430 ${FLOOR-445} h88" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>`;
  s+=`<path d="M690 ${FLOOR-500} L700 ${FLOOR-560} l30 -6" stroke="${INK}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  if(o.disp!==undefined) s+=`<g transform="translate(650 ${FLOOR-640})"><rect x="-70" y="-30" width="140" height="56" rx="10" fill="${INK}"/>${TX(0,12,o.disp,32,'#5BE3C8',{f:'monospace'})}</g>`;
  if(one) s+=`<rect x="390" y="${FLOOR-140}" width="120" height="136" rx="10" fill="${SAND}" stroke="#1E1712" stroke-width="5"/>`;
  // pedal de fundo
  if(!one) s+=`<path d="M${BB[0]} ${BB[1]} L${p2[0]} ${p2[1]}" stroke="#6B5A48" stroke-width="12" stroke-linecap="round"/>`;
  const gl=o.glow?[(hip[0]+k1[0])/2,(hip[1]+k1[1])/2,110,60]:null;
  s+=sidePerson(who,J,{face:1,mood:o.mood,glow:gl,glowId:o.gid});
  s+=`<path d="M${BB[0]} ${BB[1]} L${p1[0]} ${p1[1]}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><circle cx="${BB[0]}" cy="${BB[1]}" r="18" fill="${INK}"/>`;
  if(o.tag) s+=G0(560,FLOOR-160,1,`<rect x="-120" y="-28" width="240" height="56" rx="14" fill="${Y}" stroke="#1E1712" stroke-width="4"/>${TX(0,10,o.tag,26,INK)}`);
  return s+'</g>';
}
// ---------- peças gráficas ----------
function bubble(x,y,s,inner){ // balão de pensamento (centro x,y)
  return G0(x,y,s,`<circle cx="-150" cy="150" r="14" fill="${P}" stroke="#1E1712" stroke-width="5"/><circle cx="-115" cy="115" r="22" fill="${P}" stroke="#1E1712" stroke-width="5"/>
  <path d="M-120 40 a70 70 0 0 1 30 -110 a80 80 0 0 1 140 -20 a70 70 0 0 1 100 60 a60 60 0 0 1 -20 110 a70 70 0 0 1 -110 20 a80 80 0 0 1 -140 -60z" fill="${P}" stroke="#1E1712" stroke-width="6"/>${inner}`);}
function muscleIcon(x,y,k,col){return `<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx="70" ry="30" fill="${col||'#E4573F'}" stroke="#1E1712" stroke-width="5"/><path d="M-70 0 h-30 M70 0 h30" stroke="${P}" stroke-width="12" stroke-linecap="round"/><path d="M-40 -6 q40 -14 80 0" stroke="#FFB4A2" stroke-width="5" fill="none" stroke-linecap="round"/></g>`}
function bikeIcon(x,y,s,col){col=col||INK;return G0(x,y,s||1,`<circle cx="-34" cy="12" r="24" fill="none" stroke="${col}" stroke-width="7"/><circle cx="34" cy="12" r="24" fill="none" stroke="${col}" stroke-width="7"/><path d="M-34 12 L-8 -22 H24 L34 12 M-8 -22 L4 12 L24 -22 M-14 -30 h14" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)}
function guy(x,y,c,s){return G0(x,y,s||1,`<circle cy="-46" r="17" fill="${c}"/><path d="M-22 0 v-10 a22 18 0 0 1 44 0 v10z" fill="${c}"/>`)}
function stamp(x,y,txt,col,u,rot,sz){ if(u<=0) return ''; const k=u<.25?lerp(2.2,1,u/.25):1; sz=sz||54; const w=txt.length*sz*.62+60;
  return `<g transform="translate(${x} ${y}) rotate(${rot===undefined?-8:rot}) scale(${k})" opacity="${cl(u*5,0,1)}"><rect x="${-w/2}" y="${-sz*.85}" width="${w}" height="${sz*1.55}" rx="14" fill="${P}" fill-opacity=".9" stroke="${col}" stroke-width="8"/>${TX(0,sz*.33,txt,sz,col,{ls:2})}</g>`;}
function panel(x,y,w,h,head,hc,fg){return `<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="26" fill="${P}" stroke="#1E1712" stroke-width="6"/>${head?`<path d="M${-w/2} ${-h/2+26} a26 26 0 0 1 26 -26 h${w-52} a26 26 0 0 1 26 26 v34 h${-w} z" fill="${hc}"/><path d="M${-w/2} ${-h/2+60} h${w}" stroke="#1E1712" stroke-width="5"/>${TX(0,-h/2+42,head,30,fg||P)}`:''}</g>`}
function clipboard(x,y,s,rot){return G0(x,y,s,`<rect x="-230" y="-170" width="460" height="360" rx="20" fill="${P}" stroke="#1E1712" stroke-width="7"/><rect x="-70" y="-196" width="140" height="50" rx="12" fill="${INK}"/>${TX(0,-90,'O ESTUDO',30,T,{ls:4})}${TX(0,-30,'Mid Sweden University',38,INK,{f:'Fraunces'})}${TX(0,16,'🇸🇪 SUÉCIA',28,BR)}<path d="M-170 56 h340" stroke="${SAND}" stroke-width="4"/>${TX(0,104,'FORÇA × BIKE + FORÇA',28,INK)}${TX(0,146,'uma perna de cada jeito',26,BR)}`,rot)}
function weeks(x,y,n,pop){let s=`<g transform="translate(${x} ${y})"><rect x="-250" y="-80" width="500" height="160" rx="22" fill="${P}" stroke="#1E1712" stroke-width="6"/>${TX(0,-38,'5 SEMANAS',30,INK,{ls:3})}`;
  for(let k=0;k<5;k++){const cx=-180+k*90, on=k<n; s+=`<rect x="${cx-34}" y="-14" width="68" height="68" rx="12" fill="${on?T:CR}" stroke="#1E1712" stroke-width="5"/>${on?`<path d="M${cx-16} 20 l12 12 l22 -26" stroke="${P}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:TX(cx,32,k+1,30,BR)}`;}
  return s+'</g>';}
function crowd(x,y,n,col,gap,s){let r='';for(let k=0;k<n;k++) r+=guy(x+(k-(n-1)/2)*(gap||84),y,col,s||1.3);return r;}
function clock(x,y,h,lbl){const a=h*30;return `<g transform="translate(${x} ${y})"><circle r="110" fill="${P}" stroke="#1E1712" stroke-width="8"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(k=>`<path d="M0 -96 v14" stroke="${INK}" stroke-width="5" transform="rotate(${k*30})"/>`).join('')}<path d="M0 0 V-62" stroke="${INK}" stroke-width="10" stroke-linecap="round" transform="rotate(${a})"/><path d="M0 0 V-86" stroke="${C}" stroke-width="6" stroke-linecap="round" transform="rotate(${a*12})"/><circle r="10" fill="${INK}"/>${lbl?TX(0,160,lbl,34,INK):''}</g>`}
function timerRing(x,y,f,txt,col){const r=80,a=cl(f,0,.9999)*2*Math.PI;return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${P}" stroke="#1E1712" stroke-width="7"/>${f>0?`<path d="M0 0 L0 ${-r+6} A${r-6} ${r-6} 0 ${f>.5?1:0} 1 ${Math.sin(a)*(r-6)} ${-Math.cos(a)*(r-6)} Z" fill="${col||T}" opacity=".85"/>`:''}<circle r="44" fill="${P}"/>${TX(0,12,txt,32,INK)}</g>`}
function checkCard(x,y,icon,lbl,u,on,dim){ if(u<=0) return ''; return G0(x,y,pv(u),`<g opacity="${dim?.4:1}"><rect x="-120" y="-90" width="240" height="180" rx="22" fill="${P}" stroke="#1E1712" stroke-width="6"/><text x="0" y="10" text-anchor="middle" font-size="76">${icon}</text>${TX(0,66,lbl,24,INK)}</g>${on?`<circle cx="110" cy="-82" r="30" fill="${G}" stroke="#1E1712" stroke-width="5"/><path d="M96 -82 l10 10 l18 -20" stroke="${P}" stroke-width="7" fill="none" stroke-linecap="round"/>`:''}`)}
function followBtn(on,x,y){return `<g transform="translate(${x} ${y})"><rect x="-190" y="-52" width="380" height="104" rx="52" fill="${on?T:P}" stroke="#1E1712" stroke-width="6"/>${TX(0,16,on?'✓ Seguindo':'+ Seguir',46,on?P:INK)}</g>`}
function mri(t,u){ // máquina de ressonância; u: perna entrando
  let s=`<g transform="translate(540 960)"><rect x="-440" y="140" width="640" height="40" rx="14" fill="${BR}"/><path d="M-340 180 V272 M120 180 V272" stroke="${BR}" stroke-width="26"/>`;
  s+=`<g transform="translate(${-80+250*u} 0)"><rect x="-360" y="96" width="420" height="44" rx="20" fill="${Y}" stroke="#1E1712" stroke-width="4"/><circle cx="-392" cy="110" r="40" fill="#C98B5E" stroke="#1E1712" stroke-width="5"/></g>`;
  s+=`<circle cx="240" cy="70" r="230" fill="${P}" stroke="#1E1712" stroke-width="8"/><circle cx="240" cy="70" r="140" fill="${SAND}" stroke="#1E1712" stroke-width="8"/>`;
  if(u>.95){const sc=(t*1.4)%1; s+=`<line x1="${140+200*sc}" y1="-60" x2="${140+200*sc}" y2="200" stroke="${T}" stroke-width="10" stroke-linecap="round"/>`;}
  s+=`<rect x="-150" y="-260" width="300" height="64" rx="32" fill="${INK}"/>${TX(0,-216,u>.95?'ESCANEANDO…':'RESSONÂNCIA',30,'#5BE3C8',{ls:3})}`;
  return s+'</g>';}
function thigh(x,y,grow,head,hc,fg,pct,u,glow){ // corte do quadríceps
  if(u<=0) return ''; const k=1+grow; return G0(x,y,pv(u),panel(0,0,400,480,head,hc,fg)+`<ellipse cx="0" cy="30" rx="158" ry="130" fill="${SAND}" stroke="#1E1712" stroke-width="4"/>${glow?`<ellipse cx="0" cy="40" rx="${150*k}" ry="${110*k}" fill="url(#glowG)"/>`:''}<ellipse cx="0" cy="40" rx="${110*k}" ry="${80*k}" fill="#D9573F" stroke="#1E1712" stroke-width="5"/><ellipse cx="-28" cy="28" rx="${40*k}" ry="${26*k}" fill="#F08A6E" opacity=".7"/><circle cx="18" cy="72" r="20" fill="${P}" stroke="#1E1712" stroke-width="4"/>${pct?TX(0,212,pct,60,hc===Y?'#B07E1E':hc,{f:'Fraunces'}):''}`)}
function bars(x,y,vals,cols,lbls,max,head,u){ // gráfico de barras
  let s=`<g transform="translate(${x} ${y})">`+panel(0,0,760,600,head,INK)+`<path d="M-320 220 h640" stroke="#1E1712" stroke-width="5"/>`;
  const n=vals.length, gap=640/n;
  vals.forEach((v,k)=>{const cx=-320+gap*(k+.5), h=360*v/max*ez(cl(u,0,1)); s+=`<rect x="${cx-58}" y="${220-h}" width="116" height="${h}" rx="10" fill="${cols[k]}" stroke="#1E1712" stroke-width="5"/>${TX(cx,262,lbls[k][0],24,INK)}${u>.6?TX(cx,206-h,lbls[k][1],46,INK,{f:'Fraunces'}):''}`;});
  return s+'</g>';}
function papers(x,y,n){let s='';for(let k=0;k<n;k++){const r=k%2?1.5:-1.5; s+=`<rect x="${x-120+(k%3)*3}" y="${y-k*9}" width="240" height="30" rx="5" fill="${k%5===4?SAND:P}" stroke="#1E1712" stroke-width="3" transform="rotate(${r} ${x} ${y-k*9})"/>`;}return s;}
function jumper(x,base,h,col,lbl,line,showLine){const y=base-h;
  return `${showLine?`<path d="M${x-90} ${base-line} h180" stroke="${col}" stroke-width="7" stroke-dasharray="16 12"/>`:''}${guy(x,y,col,3)}<path d="M${x-80} ${base+6} h160" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>${TX(x,base+56,lbl,28,INK)}`;}
function timeline(x,y,bx,px,lbl,extra){ // bx/px: posição 0..1 dos blocos BIKE e PESO
  const L=-380,W=760; let s=`<g transform="translate(${x} ${y})">`+panel(0,0,880,360,lbl,INK)+`<path d="M${L} 90 h${W}" stroke="#1E1712" stroke-width="6" stroke-linecap="round"/>`;
  ['6h','9h','12h','15h','18h','21h'].forEach((h,k)=>{const xx=L+k*W/5; s+=`<path d="M${xx} 78 v24" stroke="#1E1712" stroke-width="5"/>${TX(xx,140,h,26,BR)}`;});
  const blk=(p,txt,col,fg)=>`<g transform="translate(${L+p*W} 30)"><rect x="-70" y="-34" width="140" height="68" rx="14" fill="${col}" stroke="#1E1712" stroke-width="5"/>${TX(0,11,txt,30,fg)}</g>`;
  s+=blk(bx,'🚲 BIKE',Y,INK)+blk(px,'🏋️ PESO',C,P);
  if(extra) s+=extra;
  return s+'</g>';}
function fiberDisc(x,y,shrink,lbl,u){ if(u<=0) return ''; let s=`<circle r="170" fill="#F4C9BD" stroke="#8E3424" stroke-width="8"/>`; const pts=[];
  for(let r=0;r<5;r++){const n=r===0?1:r*7; for(let k=0;k<n;k++){const a=k/n*2*Math.PI+r*.4, rr=r*34; pts.push([Math.cos(a)*rr,Math.sin(a)*rr,(k+r)%2===0]);}}
  pts.forEach(([px,py,slow])=>{const rad=slow?15*(1-shrink*.45):15; s+=`<circle cx="${px}" cy="${py}" r="${rad}" fill="${slow?'#A3261C':'#EE8B7A'}" stroke="#7A1F16" stroke-width="2"/>`;});
  return G0(x,y,pv(u),s+TX(0,230,lbl,34,INK,{ls:2}));}

// ---------- cenas ----------
const SRC1='Lundberg et al. 2013 · J Appl Physiol', SRC2='Schumann et al. 2022 · Sports Med', SRC3='Lundberg et al. 2022 · Sports Med';
const S=[
 {ch:'CARDIO', hl:['perna','quarenta','bike'], chips:[[0,'CARDIO…',INK,P,'big'],[.35,'COME MÚSCULO?',C,P,'big']],
  draw:(t,w)=>{const q=w.at('quarenta'); return legext('ela',ecyc(t,1.6),{s:.95,x:-250,glow:false})+bike('ele',t,{s:.9,x:180,disp:'40:00'})
   +(t>q-.2?G0(880,640,pv(t-q+.2),`<rect x="-110" y="-48" width="220" height="96" rx="26" fill="${P}" stroke="#1E1712" stroke-width="6"/><path d="M-30 46 l-20 40 l50 -40" fill="${P}" stroke="#1E1712" stroke-width="6" stroke-linejoin="round"/><rect x="-36" y="36" width="70" height="14" fill="${P}"/>${TX(0,16,'40 min?',44,INK)}`):'')}},
 {ch:'CARDIO', hl:['cuidado','cardio','comer','músculo','será'], chips:[['cardio','😱 O CARDIO COME MÚSCULO?',R],['será','🤔 SERÁ?',INK]],
  draw:(t,w)=>{const c=w.at('comer'); const k=1-.45*fr(t,c,c+1.6); return legext('ela',ecyc(t,1.8),{s:1.05,x:-200,glow:false,mood:t>c?'strain':undefined})
   +bubble(760,640,1.05,muscleIcon(-10,-30,k)+bikeIcon(110,-30,.9)+(t>c?`<path d="M-10 30 v40 l-16 -16 M-10 70 l16 -16" stroke="${R}" stroke-width="9" fill="none" stroke-linecap="round"/>`:''))}},
 {ch:'O ESTUDO', src:SRC1, hl:['suécia','dez','homens','cinco','semanas','truque','genial'], chips:[['dez','👥 10 HOMENS',INK],['cinco','📅 5 SEMANAS',T]],
  draw:(t,w)=>{const d=w.at('dez'),c=w.at('cinco'); const drop=ez(fr(t,0,.6));
   let s=clipboard(540,lerp(200,720,drop),1.15,lerp(-14,-2,drop));
   if(t>d-.3){ s=clipboard(540,lerp(720,600,fr(t,d-.3,d+.3)),lerp(1.15,.9,fr(t,d-.3,d+.3)),-2); let cr=''; for(let k=0;k<10;k++){const u=t-(d-.2+k*.08); if(u>0) cr+=G0(540+(k-4.5)*86,1150,pv(u),guy(0,0,k%2?Y:C,1.5));} s+=cr;}
   if(t>c-.3) s+=weeks(540,940,Math.round(fr(t,c,c+1.4)*5),1);
   return s;}},
 {ch:'O ESTUDO', src:SRC1, hl:['cada','perna','jeito'], chips:[['cada','🦵 UMA PERNA DE CADA JEITO',INK]],
  draw:(t,w)=>legext('ele',0,{s:1.15,x:-80,glow:false,tags:[['SÓ FORÇA',C,P,fr(t,.1,.9),40,-60],['BIKE + FORÇA',Y,INK,fr(t,.5,1.3),80,30]]})},
 {ch:'O ESTUDO', src:SRC1, hl:['perna','um','só','extensora'], chips:[['perna','PERNA 1: SÓ FORÇA',C]],
  draw:(t,w)=>legext('ele',ecyc(t,1.5),{other:0,s:1.15,x:-80,tags:[['SÓ FORÇA',C,P,1,40,-60]],mood:ecyc(t,1.5)>.7?'strain':undefined})},
 {ch:'O ESTUDO', src:SRC1, hl:['dois','quarenta','cinco','minutos','sozinha','seis','horas','depois','mesma'], chips:[['dois','PERNA 2: BIKE + FORÇA',Y,INK],['seis','⏰ 6 H ANTES',INK],['depois','🦵 DEPOIS: EXTENSORA',C]], max:2,
  draw:(t,w)=>{const q=w.at('quarenta'),s6=w.at('seis'),dp=w.at('depois');
   if(t<dp-.3){const m=45*fr(t,q,s6+1.2); return bike('ele',t,{s:1.1,x:-60,one:true,p:1.0,glow:true,gid:'glowV',disp:`${String(Math.floor(m)).padStart(2,'0')}:00`})+timerRing(180,560,m/45,`${Math.floor(m)} min`,T)+(t>s6-.3?G0(880,600,pv(t-s6+.3),clock(0,0,lerp(3,9,fr(t,s6,s6+1.2)),'6 H ANTES'),0):'');}
   return legext('ele',0,{other:ecyc(t-dp,1.5),s:1.15,x:-80,glow:false,tags:[['BIKE + FORÇA',Y,INK,1,80,30]]});}},
 {ch:'REPARA', hl:['mesma','pessoa','comida','sono','única','diferença','bike'], chips:[['mesma','👤 MESMA PESSOA',INK],['única','SÓ MUDA: A BIKE',Y,INK]],
  draw:(t,w)=>{const p=w.at('pessoa'),c=w.at('comida'),so=w.at('sono'),u=w.at('única'),b=w.at('bike'); const dim=t>b-.3;
   let s=legext('ele',0,{s:.95,x:-280,glow:false});
   s+=checkCard(330,600,'🍽️','MESMA COMIDA',t-c+.2,t>c+.2,dim)+checkCard(590,600,'🛏️','MESMO SONO',t-so+.2,t>so+.2,dim)+checkCard(850,600,'🏋️','MESMO TREINO',t-u+.4,t>u+.6,dim);
   if(t>b-.3){const v=pv(t-b+.3); s+=`<path d="M560 1000 C 640 980, 700 960, 780 910" stroke="${Y}" stroke-width="7" stroke-dasharray="14 10" fill="none" opacity="${v}"/>`+G0(850,880,v,`<rect x="-140" y="-70" width="280" height="140" rx="22" fill="${P}" stroke="${Y}" stroke-width="8"/>${bikeIcon(0,-14,1,'#B07E1E')}${TX(0,50,'SÓ ESTA PERNA',26,'#B07E1E')}`);}
   return s;}},
 {ch:'SIGA', hl:['segue','fôlego','ciência','treino'], chips:[['ciência','🔬 A CIÊNCIA TESTANDO O TREINO',T]],
  draw:(t,w)=>{const f=w.at('fôlego'); return bike('ele',t,{s:1.05,x:-40})+G0(540,640,pv(t-.1),followBtn(t>f,0,0))}},
 {ch:'RESULTADO', src:SRC1, hl:['cinco','semanas','ressonância','sem','bike','oito'], chips:[['ressonância','🧲 RESSONÂNCIA',INK],['oito','SEM BIKE: +8%',C]],
  ev:[['thud','oito']],
  draw:(t,w)=>{const pe=w.at('perna'),o8=w.at('oito');
   if(t<pe-.4) return mri(t,ez(fr(t,.2,1.6)));
   const g=.12*ez(fr(t,o8-.2,o8+.8)); return thigh(300,840,g,'SÓ FORÇA',C,P,t>o8?'+8%':'',t-pe+.4)+thigh(780,840,0,'BIKE + FORÇA',Y,INK,'',t-pe+.1);}},
 {ch:'RESULTADO', src:SRC1, hl:['pedalou','catorze','dobro'], chips:[['catorze','COM BIKE: +14%',Y,INK]],
  ev:[['thud','catorze'],['thud','dobro']],
  draw:(t,w)=>{const c=w.at('catorze'),d=w.at('dobro'); const g=.22*ez(fr(t,c-.3,c+1)); const pul=t>c&&t<c+1.4?1+.04*Math.sin((t-c)*12):1;
   return thigh(300,840,.12,'SÓ FORÇA',C,P,'+8%',1)+G0(780,840,pul,thigh(0,0,g,'BIKE + FORÇA',Y,INK,t>c?'+14%':'',1,t>c))+stamp(540,1160,'QUASE O DOBRO',T,fr(t,d-.2,d+.4)*1.2,-6,50);}},
 {ch:'RESULTADO', src:SRC1, hl:['força','parecida'], chips:[['força','💪 E A FORÇA?',INK]],
  ev:[['thud','parecida']],
  draw:(t,w)=>{const p=w.at('parecida'); return bars(540,860,[11,9],[C,Y],[['SÓ FORÇA','+11%'],['BIKE + FORÇA','+9%']],14,'FORÇA ISOMÉTRICA',fr(t,.2,1.4)*1.2)+stamp(540,1200,'PARECIDA',T,fr(t,p-.2,p+.4)*1.2,-8,56);}},
 {ch:'REVISÃO', src:SRC2, hl:['só','dez','pessoas','revisão','2022','quarenta','três','estudos'], chips:[['dez','⚠️ SÓ 10 PESSOAS',R],['quarenta','📚 43 ESTUDOS',T]],
  draw:(t,w)=>{const rv=w.at('revisão'),q=w.at('quarenta'); let s='';
   const fade=1-fr(t,rv-.2,rv+.5); if(fade>0) s+=`<g opacity="${fade}">${crowd(540,900,10,INK,86,1.6)}</g>`;
   if(t>rv-.2){const n=Math.round(43*ez(fr(t,rv,q+1.2))); s+=papers(540,1150,n)+G0(540,700,pv(t-rv),`<rect x="-180" y="-50" width="360" height="100" rx="26" fill="${INK}"/>${TX(0,18,n+' estudos',52,Y,{f:'Fraunces'})}`);}
   return s;}},
 {ch:'REVISÃO', src:SRC2, hl:['crescimento','músculo','força','máxima','iguais','sem','cardio'], chips:[['iguais','= MÚSCULO E FORÇA: IGUAIS',G]],
  ev:[['thud','iguais']],
  draw:(t,w)=>{const i=w.at('iguais'); return bars(540,860,[10,10,10,10],[C,Y,C,Y],[['SÓ FORÇA','='],['+ CARDIO','='],['SÓ FORÇA','='],['+ CARDIO','=']],12,'MÚSCULO  ·  FORÇA MÁXIMA',fr(t,.2,1.4)*1.2)+stamp(540,1200,'IGUAL',G,fr(t,i-.2,i+.4)*1.2,-8,60);}},
 {ch:'REVISÃO', src:SRC2, hl:['uma','coisa','piorou','explosiva','salto'], chips:[['piorou','📉 UMA COISA PIOROU',R],['explosiva','⚡ FORÇA EXPLOSIVA',Y,INK]],
  draw:(t,w)=>{const sa=w.at('salto'); const j=Math.max(0,Math.sin(Math.PI*((t*.9)%1))); const on=t>w.at('explosiva')-.3;
   return panel(540,860,800,620,'SALTO VERTICAL',INK)+jumper(360,1080,j*260,C,'SÓ FORÇA',300,on)+jumper(720,1080,j*190,Y,'FORÇA + CARDIO',230,on)+(t>sa-.2?G0(720,700,pv(t-sa+.2),`<rect x="-110" y="-36" width="220" height="72" rx="20" fill="${R}"/>${TX(0,14,'▼ MENOR',36,P)}`):'');}},
 {ch:'REVISÃO', src:SRC2, hl:['mesmo','treino','três','horas','intervalo','não','piorou'], chips:[['mesmo','🚲🏋️ MESMO TREINO',R],['três','⏱ 3 H OU MAIS: OK',G]], max:2,
  ev:[['thud','mesmo'],['thud','não']],
  draw:(t,w)=>{const m=w.at('treino'),tr=w.at('três'),n=w.at('não'); const sep=ez(fr(t,tr-.3,tr+.9));
   return timeline(540,800,.2,lerp(.36,.85,sep),sep>.5?'SEPARADOS':'NO MESMO TREINO',sep>.2?`<path d="M${-380+.2*760+70} -40 H${-380+lerp(.36,.85,sep)*760-70}" stroke="${T}" stroke-width="5" stroke-dasharray="10 8" opacity="${sep}"/>${sep>.6?TX(-380+.52*760,-56,'3 h ou mais',30,T):''}`:'')
     +stamp(540,1120,'SALTO PIOROU',R,fr(t,m,m+.5)*(1-fr(t,tr-.4,tr))*1.2,-6,48)+stamp(540,1120,'SEM DIFERENÇA',G,fr(t,n-.2,n+.4)*1.2,-6,48);}},
 {ch:'RESSALVA', src:SRC3, hl:['ressalva','corrida','fibras','lentas','bike'], chips:[['corrida','🏃 CORRIDA: FIBRAS LENTAS ▼',C],['bike','🚲 BIKE: NÃO APARECEU',G]], max:2,
  note:['sugere','evidência preliminar'],
  draw:(t,w)=>{const co=w.at('corrida'),l=w.at('lentas'),b=w.at('bike'); return fiberDisc(300,820,fr(t,l-.2,l+1),'CORRIDA',t-co+.3)+fiberDisc(780,820,0,'BIKE',t-co)
   +(t>l?`<g transform="translate(300 600)">${TX(0,0,'● fibras lentas',30,'#A3261C')}</g>`:'')+(t>b-.2?G0(780,600,pv(t-b+.2),`<circle r="34" fill="${G}"/><path d="M-14 0 l10 10 l20 -22" stroke="${P}" stroke-width="8" fill="none" stroke-linecap="round"/>`):'');}},
 {ch:'CONCLUSÃO', hl:['não','cardio','come','músculo'], chips:[],
  ev:[['thud','come']],
  draw:(t,w)=>{const c=w.at('come'); const k=lerp(.75,1.15,ez(fr(t,.3,1.6))); return legext('ela',ecyc(t,1.8),{s:1.05,x:-200,glow:false})
   +bubble(760,640,1.05,muscleIcon(-10,-30,k)+bikeIcon(110,-30,.9)+`<circle cx="150" cy="-110" r="30" fill="${G}" stroke="#1E1712" stroke-width="5"/><path d="M136 -110 l10 10 l18 -20" stroke="${P}" stroke-width="7" fill="none" stroke-linecap="round"/>`)
   +stamp(540,400,'NÃO COME MÚSCULO',G,fr(t,c-.2,c+.4)*1.2,-6,58);}},
 {ch:'DICA', hl:['saltar','alto','separa','três','horas'], chips:[['saltar','🦘 QUER SALTAR MAIS?',INK],['separa','⏱ SEPARA 3 HORAS',T]],
  draw:(t,w)=>{const s=w.at('separa'); const sep=ez(fr(t,s-.2,s+.9)); const j=Math.max(0,Math.sin(Math.PI*((t*.9)%1)));
   return timeline(540,720,.2,lerp(.36,.85,sep),'BIKE E PESO',sep>.6?TX(-380+.52*760,-56,'3 h',30,T):'')+`<g transform="translate(0 0)">${jumper(540,1180,j*lerp(160,260,sep),T,'',260,sep>.5)}</g>`;}},
 {ch:'E VOCÊ?', hl:['você','cardio','mesmo','dia','treino','comenta'], chips:[['você','E VOCÊ?',INK,P,'big'],['comenta','💬 COMENTA AQUI',C]],
  draw:(t,w)=>bike('ela',t,{s:.82,x:-230,p:1.1})+bike('ele',t+.3,{s:.82,x:200,p:.95})+`<text x="540" y="${720+Math.sin(t*3)*14}" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="170" fill="${Y}" stroke="#1E1712" stroke-width="5">?</text>`},
];
