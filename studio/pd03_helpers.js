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
function weeks(x,y,n,N){N=N||5;const W=N*90+50;let s=`<g transform="translate(${x} ${y})"><rect x="${-W/2}" y="-80" width="${W}" height="160" rx="22" fill="${P}" stroke="#1E1712" stroke-width="6"/>${TX(0,-38,N+' SEMANAS',30,INK,{ls:3})}`;
  for(let k=0;k<N;k++){const cx=-(N-1)*45+k*90, on=k<n; s+=`<rect x="${cx-34}" y="-14" width="68" height="68" rx="12" fill="${on?T:CR}" stroke="#1E1712" stroke-width="5"/>${on?`<path d="M${cx-16} 20 l12 12 l22 -26" stroke="${P}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:TX(cx,32,k+1,30,BR)}`;}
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

