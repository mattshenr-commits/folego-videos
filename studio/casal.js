// ---------- Personagens do casal (Fôlego · série "O que acontece com seu corpo") ----------
// Rig em capsulas com contorno: cada membro = linha grossa de contorno + linha de pele por cima.
const CASAL={
  ela:{skin:'#E9A27A',skin2:'#D78C63',hair:'#3A2418',top:'#C8553D',shorts:'#2B2118',shoe:'#FBF6EE',sole:'#E0A93B'},
  ele:{skin:'#C98B5E',skin2:'#B37A50',hair:'#2B2118',top:'#E0A93B',shorts:'#2B2118',shoe:'#FBF6EE',sole:'#C8553D'}
};
const OL='#1E1712';
function cap(a,b,w,c,ol){ // capsula com contorno
  const L=(p,q,ww,cc)=>`<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${cc}" stroke-width="${ww}" stroke-linecap="round"/>`;
  return (ol===false?'':L(a,b,w+9,OL))+L(a,b,w,c);
}
function poly(pts,fill,sw){return `<path d="M${pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')} Z" fill="${fill}" stroke="${OL}" stroke-width="${sw||6}" stroke-linejoin="round"/>`}
function faceFront(cx,cy,k,who,mood){ // cabeca de frente
  const C=CASAL[who]; let s='';
  if(who==='ela') s+=`<path d="M${cx+30} ${cy-40} q60 10 52 90 q-6 40 -22 70 q4 -50 -16 -90z" fill="${C.hair}" stroke="${OL}" stroke-width="5"/>`; // rabo de cavalo
  s+=`<rect x="${cx-15}" y="${cy+40}" width="30" height="34" fill="${C.skin2}" stroke="${OL}" stroke-width="5"/>`;
  s+=`<ellipse cx="${cx}" cy="${cy}" rx="50" ry="56" fill="${C.skin}" stroke="${OL}" stroke-width="6"/>`;
  s+=`<ellipse cx="${cx-50}" cy="${cy+6}" rx="9" ry="13" fill="${C.skin}" stroke="${OL}" stroke-width="5"/><ellipse cx="${cx+50}" cy="${cy+6}" rx="9" ry="13" fill="${C.skin}" stroke="${OL}" stroke-width="5"/>`;
  if(who==='ela') s+=`<path d="M${cx-54} ${cy+4} q-4 -66 54 -66 q58 0 54 66 q-14 -40 -54 -46 q-30 6 -54 46z" fill="${C.hair}" stroke="${OL}" stroke-width="5"/><circle cx="${cx-52}" cy="${cy+24}" r="6" fill="#E0A93B"/><circle cx="${cx+52}" cy="${cy+24}" r="6" fill="#E0A93B"/>`;
  else s+=`<path d="M${cx-52} ${cy-6} q-6 -56 52 -58 q56 2 52 58 q-8 -30 -26 -34 q-20 10 -50 4 q-18 6 -28 30z" fill="${C.hair}" stroke="${OL}" stroke-width="5"/>`;
  const e = mood==='strain' ? `<path d="M${cx-26} ${cy+2} l14 6 l-14 6" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M${cx+26} ${cy+2} l-14 6 l14 6" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
          : `<ellipse cx="${cx-18}" cy="${cy+6}" rx="6" ry="8" fill="${OL}"/><ellipse cx="${cx+18}" cy="${cy+6}" rx="6" ry="8" fill="${OL}"/><circle cx="${cx-16}" cy="${cy+3}" r="2.2" fill="#fff"/><circle cx="${cx+20}" cy="${cy+3}" r="2.2" fill="#fff"/>`;
  s+=e+`<path d="M${cx-28} ${cy-14} q10 -7 20 -2 M${cx+28} ${cy-14} q-10 -7 -20 -2" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
  s+= mood==='strain' ? `<path d="M${cx-14} ${cy+30} h28" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`
     : `<path d="M${cx-14} ${cy+28} q14 12 28 0" fill="${who==='ela'?'#C8553D':'none'}" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
  s+=`<ellipse cx="${cx-30}" cy="${cy+22}" rx="9" ry="5" fill="#E07A5F" opacity=".45"/><ellipse cx="${cx+30}" cy="${cy+22}" rx="9" ry="5" fill="#E07A5F" opacity=".45"/>`;
  return s;
}
// De frente, em pe. glow: 'abs'|'gluteo'|'coxa'|null ; arms: 'hips'|'flex'|'down'|'chin'
function frontPerson(who,o){
  o=o||{}; const C=CASAL[who], m=who==='ele';
  const sw=m?150:128, hw=m?110:120, br=Math.sin((o.t||0)*2.6)*3;
  const sy=-470-br, hy=-250, cx=0;
  let s='';
  // pernas
  const lx=hw/2-14, kneeY=-130;
  s+=cap([-lx,hy+20],[-lx-6,kneeY],m?50:46,C.skin)+cap([-lx-6,kneeY],[-lx-4,-30],m?44:40,C.skin);
  s+=cap([lx,hy+20],[lx+6,kneeY],m?50:46,C.skin)+cap([lx+6,kneeY],[lx+4,-30],m?44:40,C.skin);
  // tenis
  [[-lx-4,-1],[lx+4,1]].forEach(([x,d])=>{s+=`<path d="M${x-30} -40 h52 q24 0 28 30 v10 h-84 z" transform="${d<0?`translate(${2*x},0) scale(-1,1)`:''}" fill="${C.shoe}" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/><rect x="${x-32}" y="-12" width="${86}" height="12" rx="4" fill="${C.sole}" stroke="${OL}" stroke-width="5" transform="${d<0?`translate(${2*x},0) scale(-1,1)`:''}"/>`});
  // short
  s+=poly([[-hw/2-14,hy-40],[hw/2+14,hy-40],[hw/2+22,hy+60],[8,hy+66],[0,hy+30],[-8,hy+66],[-hw/2-22,hy+60]],C.shorts);
  // tronco
  const tor=[[-sw/2,sy+20],[sw/2,sy+20],[hw/2+6,hy-30],[-hw/2-6,hy-30]];
  s+=poly(tor,C.skin);
  if(m) s+=poly([[-sw/2-4,sy+14],[sw/2+4,sy+14],[sw/2-8,sy+60],[hw/2+8,hy-34],[-hw/2-8,hy-34],[-sw/2+8,sy+60]],C.top); // camiseta
  else  s+=poly([[-sw/2+6,sy+24],[sw/2-6,sy+24],[sw/2-14,sy+110],[-sw/2+14,sy+110]],C.top); // top
  if(!m){ // abdomen
    s+=`<path d="M0 ${sy+125} v${hy-sy-160}" stroke="${C.skin2}" stroke-width="4" stroke-linecap="round"/>`;
    [0,1].forEach(i=>s+=`<path d="M-26 ${sy+150+i*34} q26 8 52 0" fill="none" stroke="${C.skin2}" stroke-width="4" stroke-linecap="round"/>`);
  }
  // glow
  if(o.glow){const g={abs:[0,(sy+hy)/2+30,70,90],gluteo:[0,hy+10,90,60],coxa:[0,kneeY-50,110,60]}[o.glow];
    s+=`<ellipse class="glow" cx="${g[0]}" cy="${g[1]}" rx="${g[2]}" ry="${g[3]}" fill="url(#glowG)"/>`;}
  // bracos
  const shL=[-sw/2+6,sy+34], shR=[sw/2-6,sy+34], aw=m?40:34;
  const A0={hips:[[-sw/2-46,sy+140],[-hw/2-10,hy-40]], down:[[-sw/2-22,sy+150],[-sw/2-26,hy-10]], flex:[[-sw/2-120,sy+60],[-sw/2-118,sy-70]]}; const A=A0[o.arms]||A0.hips;
  const mir=p=>[-p[0],p[1]];
  if(o.arms!=='none') s+=cap(shL,A[0],aw,C.skin)+cap(A[0],A[1],aw-4,C.skin)+`<circle cx="${A[1][0]}" cy="${A[1][1]}" r="${aw/2+2}" fill="${C.skin}" stroke="${OL}" stroke-width="5"/>`;
  if(o.arms==='none'){}
  else if(o.arms==='chin'){ s+=cap(shR,[sw/2-30,sy+110],aw,C.skin)+cap([sw/2-30,sy+110],[24,sy-30],aw-4,C.skin); }
  else if(o.arms==='up'){ s+=cap(shR,[sw/2+40,sy-60],aw,C.skin)+cap([sw/2+40,sy-60],[sw/2+30,sy-200],aw-4,C.skin)+`<circle cx="${sw/2+30}" cy="${sy-200}" r="${aw/2+2}" fill="${C.skin}" stroke="${OL}" stroke-width="5"/>`; }
  else s+=cap(shR,mir(A[0]),aw,C.skin)+cap(mir(A[0]),mir(A[1]),aw-4,C.skin)+`<circle cx="${-A[1][0]}" cy="${A[1][1]}" r="${aw/2+2}" fill="${C.skin}" stroke="${OL}" stroke-width="5"/>`;
  if(o.arms==='flex'){[-1,1].forEach(d=>s+=`<ellipse cx="${d*(sw/2+56)}" cy="${sy+30}" rx="${m?34:26}" ry="${m?26:20}" fill="${C.skin}" stroke="${OL}" stroke-width="5"/>`);}
  s+=faceFront(cx,sy-60,1,who,o.mood);
  if(o.arms==='chin') s+=`<circle cx="24" cy="${sy-24}" r="${aw/2+2}" fill="${C.skin}" stroke="${OL}" stroke-width="5"/>`;
  return s;
}
const CASAL_DEFS=`<defs><radialGradient id="glowG"><stop offset="0" stop-color="#FF5A3C" stop-opacity=".85"/><stop offset=".6" stop-color="#FF5A3C" stop-opacity=".35"/><stop offset="1" stop-color="#FF5A3C" stop-opacity="0"/></radialGradient><radialGradient id="glowV"><stop offset="0" stop-color="#5BE38A" stop-opacity=".85"/><stop offset=".6" stop-color="#5BE38A" stop-opacity=".35"/><stop offset="1" stop-color="#5BE38A" stop-opacity="0"/></radialGradient><radialGradient id="glowZ"><stop offset="0" stop-color="#9AA5B1" stop-opacity=".8"/><stop offset=".6" stop-color="#9AA5B1" stop-opacity=".3"/><stop offset="1" stop-color="#9AA5B1" stop-opacity="0"/></radialGradient><pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="14" height="14" fill="#D64545" opacity=".55"/><line x1="0" y1="0" x2="0" y2="14" stroke="#FBF6EE" stroke-width="3" opacity=".5"/></pattern></defs>`;

// ---------- vista lateral (exercicios) ----------
function headSide(p,who,mood,rot,face){
  const C=CASAL[who]; const [x,y]=p; let s=`<g transform="rotate(${rot||0} ${x} ${y})${(face||-1)<0?` translate(${2*x} 0) scale(-1 1)`:''}">`;
  if(who==='ela') s+=`<path d="M${x-40} ${y-30} q-56 4 -50 70 q14 -30 40 -36z" fill="${C.hair}" stroke="${OL}" stroke-width="5"/>`;
  s+=`<ellipse cx="${x}" cy="${y}" rx="46" ry="50" fill="${C.skin}" stroke="${OL}" stroke-width="6"/>`;
  s+= who==='ela' ? `<path d="M${x-48} ${y+6} q-4 -62 48 -60 q46 2 50 40 q-30 -26 -60 -8 q-20 10 -38 28z" fill="${C.hair}" stroke="${OL}" stroke-width="5"/><circle cx="${x-14}" cy="${y+26}" r="6" fill="#E0A93B"/>`
    : `<path d="M${x-48} ${y} q-4 -56 48 -54 q46 2 48 34 q-28 -14 -56 -6 q-20 8 -40 26z" fill="${C.hair}" stroke="${OL}" stroke-width="5"/>`;
  s+=`<ellipse cx="${x-6}" cy="${y+12}" rx="9" ry="12" fill="${C.skin}" stroke="${OL}" stroke-width="5"/>`;
  s+= mood==='strain' ? `<path d="M${x+18} ${y} l12 5 l-12 5" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`
      : `<ellipse cx="${x+24}" cy="${y+4}" rx="5.5" ry="7.5" fill="${OL}"/>`;
  s+=`<path d="M${x+14} ${y-14} q10 -6 20 0" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
  s+= mood==='strain' ? `<path d="M${x+26} ${y+28} h16" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>` : `<path d="M${x+24} ${y+26} q10 6 18 -2" fill="none" stroke="${OL}" stroke-width="5" stroke-linecap="round"/>`;
  s+=`<ellipse cx="${x+20}" cy="${y+22}" rx="8" ry="5" fill="#E07A5F" opacity=".45"/></g>`;
  return s;
}
function shoeSide(f,who,ang){
  const C=CASAL[who]; return `<g transform="translate(${f[0]} ${f[1]}) rotate(${ang||0})"><path d="M-18 -26 h30 q30 0 36 22 v4 h-66 z" fill="${C.shoe}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/><rect x="-20" y="-4" width="70" height="10" rx="4" fill="${C.sole}" stroke="${OL}" stroke-width="4"/></g>`;
}
// pose lateral generica a partir de juntas. J = {hip, sh, head, kn1, ft1, kn2, ft2, el1, hd1, el2, hd2}
function sidePerson(who,J,o){
  o=o||{}; const C=CASAL[who], m=who==='ele', far=C.skin2;
  const lw=m?46:42, aw=m?36:32, tw=m?96:86;
  let s='';
  // membros do fundo
  s+=cap(J.hip,J.kn2,lw,far)+cap(J.kn2,J.ft2,lw-6,far)+shoeSide(J.ft2,who,o.fa2||0);
  s+=cap(J.sh,J.el2,aw,far)+cap(J.el2,J.hd2,aw-4,far);
  // tronco
  s+=cap(J.hip,J.sh,tw,C.skin);
  // short
  const v=[J.sh[0]-J.hip[0],J.sh[1]-J.hip[1]], L=Math.hypot(...v), u=[v[0]/L,v[1]/L];
  const sp=[J.hip[0]+u[0]*28,J.hip[1]+u[1]*28];
  s+=cap([J.hip[0]-u[0]*6,J.hip[1]-u[1]*6],sp,tw+4,C.shorts);
  s+=cap(J.hip,[J.hip[0]+(J.kn1[0]-J.hip[0])*.42,J.hip[1]+(J.kn1[1]-J.hip[1])*.42],lw+10,C.shorts);
  // camiseta / top
  const t0=[J.hip[0]+u[0]*(m?44:L*.55),J.hip[1]+u[1]*(m?44:L*.55)];
  s+=cap(t0,[J.sh[0]-u[0]*6,J.sh[1]-u[1]*6],tw+2,C.top);
  if(o.glow){ const g=o.glow; s+=`<ellipse class="glow" cx="${g[0]}" cy="${g[1]}" rx="${g[2]}" ry="${g[3]}" fill="url(#${o.glowId||'glowG'})"/>`;}
  // perna da frente
  s+=cap(J.hip,J.kn1,lw,C.skin)+cap(J.kn1,J.ft1,lw-6,C.skin)+shoeSide(J.ft1,who,o.fa1||0);
  s+=cap([J.hip[0]-2,J.hip[1]],[J.hip[0]+(J.kn1[0]-J.hip[0])*.4,J.hip[1]+(J.kn1[1]-J.hip[1])*.4],lw+10,C.shorts);
  // pescoco + cabeca
  s+=cap(J.sh,[J.sh[0]+(J.head[0]-J.sh[0])*.6,J.sh[1]+(J.head[1]-J.sh[1])*.6],m?30:26,C.skin2);
  s+=headSide(J.head,who,o.mood,o.hrot||0,o.face);
  // braco da frente
  s+=cap(J.sh,J.el1,aw,C.skin)+cap(J.el1,J.hd1,aw-4,C.skin)+`<circle cx="${J.hd1[0]}" cy="${J.hd1[1]}" r="${aw/2+2}" fill="${C.skin}" stroke="${OL}" stroke-width="5"/>`;
  return s;
}
