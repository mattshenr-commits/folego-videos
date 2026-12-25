// ---------- abdominal deitado (lateral, cabeça à esquerda) ----------
// o.c: subida do tronco 0..1 · o.nf: flexão do pescoço (graus) · o.arms: 'pull'|'temple'|'down'|'chinhand'
// o.legs: 'bent'|'bike' · o.bp: fase da bicicleta 0..1 (1 = joelho da frente no peito) · o.mat: cor do tapete
function ikS(h,f,l1,l2){const dx=f[0]-h[0],dy=f[1]-h[1]; let d=Math.min(Math.hypot(dx,dy),l1+l2-1); const a=Math.atan2(dy,dx), b=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d)); const g=a-b; return [h[0]+l1*Math.cos(g),h[1]+l1*Math.sin(g)];}
function supine(who,o){
  o=o||{}; const sc=o.s||1.36, ox=o.x===undefined?28:o.x, oy=o.y||0, D2R=Math.PI/180;
  const hip=[520,FLOOR-52], a=(o.c||0)*36*D2R, Ltr=235;
  const sh=[hip[0]-Ltr*Math.cos(a), hip[1]-Ltr*Math.sin(a)];
  const nf=o.nf===undefined?6+(o.c||0)*10:o.nf, b=a+nf*D2R;
  const d=[-Math.cos(b),-Math.sin(b)], n=[Math.sin(b),-Math.cos(b)];
  const head=[sh[0]+92*d[0], sh[1]+92*d[1]];
  const P2=(p,k1,v1,k2,v2)=>[p[0]+k1*v1[0]+(k2||0)*(v2||[0,0])[0], p[1]+k1*v1[1]+(k2||0)*(v2||[0,0])[1]];
  // pernas
  let kn1,ft1,kn2,ft2,fa1=0,fa2=0;
  if(o.legs==='bike'){
    const leg=q=>{const ta=lerp(28,108,q)*D2R, sa=lerp(26,-6,q)*D2R; const k=[hip[0]+190*Math.cos(ta),hip[1]-190*Math.sin(ta)]; return [k,[k[0]+180*Math.cos(sa),k[1]-180*Math.sin(sa)],-sa/D2R];};
    const bp=o.bp||0, A=leg(bp), Bq=leg(1-bp); kn1=A[0];ft1=A[1];fa1=A[2];kn2=Bq[0];ft2=Bq[1];fa2=Bq[2];
  } else { ft1=[745,FLOOR-6]; ft2=[760,FLOOR-10]; kn1=ikS(hip,ft1,190,180,true); kn2=ikS(hip,ft2,190,180,true); }
  // braços
  let el1,hd1,el2,hd2;
  if(o.arms==='pull'){ el1=P2(head,72,n,-34,d); hd1=P2(head,-34,n,8,d); el2=P2(head,64,n,-20,d); hd2=P2(head,-30,n,14,d); }
  else if(o.arms==='temple'||o.arms==='bike'){ el1=P2(head,62,d,-30,n); hd1=P2(head,-12,n,0,d); el2=P2(head,52,d,-20,n); hd2=P2(head,-6,n,4,d);
    if(o.arms==='bike'&&o.legs==='bike'){ const bp=o.bp||0, w=Math.max(0,(bp-.5)*2), w2=Math.max(0,(.5-bp)*2);
      const tgt1=[kn2[0]-60,kn2[1]-10], tgt2=[kn1[0]-60,kn1[1]-10];
      el1=[lerp(el1[0],lerp(sh[0],tgt1[0],.55),w2*.7),lerp(el1[1],lerp(sh[1],tgt1[1],.55),w2*.7)];
      el2=[lerp(el2[0],lerp(sh[0],tgt2[0],.55),w*.7),lerp(el2[1],lerp(sh[1],tgt2[1],.55),w*.7)]; } }
  else if(o.arms==='chinhand'){ el1=P2(sh,-60,d,52,n); hd1=P2(sh,58,d,52,n); el2=[sh[0]+120,sh[1]+20]; hd2=[sh[0]+225,FLOOR-30]; }
  else { el1=[sh[0]+120,FLOOR-24]; hd1=[sh[0]+225,FLOOR-24]; el2=[sh[0]+110,FLOOR-30]; hd2=[sh[0]+215,FLOOR-30]; }
  const J={hip,sh,head,kn1,ft1,kn2,ft2,el1,hd1,el2,hd2};
  const mid=[(hip[0]+sh[0])/2+10,(hip[1]+sh[1])/2-20];
  let s=`<g transform="translate(${540+ox} ${FLOOR+oy}) scale(${sc}) translate(-540 ${-FLOOR})">`;
  s+=`<rect x="110" y="${FLOOR-6}" width="780" height="18" rx="9" fill="${o.mat||'#1A3A31'}"/><rect x="110" y="${FLOOR-6}" width="780" height="6" rx="3" fill="#E0A93B" opacity=".55"/>`;
  s+=sidePerson(who,J,{hrot:90+b/D2R,face:-1,mood:o.mood,glow:o.glow?[mid[0],mid[1],110,70]:null,glowId:o.glow==='v'?'glowV':o.glow==='z'?'glowZ':'glowG',fa1,fa2});
  if(o.pull){ // seta vermelha puxando a cabeça + pescoço em alerta
    const nk=[(sh[0]+head[0])/2,(sh[1]+head[1])/2];
    s+=`<circle cx="${nk[0]}" cy="${nk[1]}" r="${46}" fill="url(#glowG)"/><circle cx="${nk[0]}" cy="${nk[1]}" r="40" fill="none" stroke="${R}" stroke-width="7" stroke-dasharray="12 9"/>`;
    const pa=P2(head,90,n,-60,d), pb=P2(head,170,n,-150,d);
    s+=`<path d="M${pa[0]} ${pa[1]} L${pb[0]} ${pb[1]}" stroke="${R}" stroke-width="12" stroke-linecap="round"/><path d="M${pb[0]} ${pb[1]} l${-30*n[0]+22*d[0]} ${-30*n[1]+22*d[1]} M${pb[0]} ${pb[1]} l${-6*n[0]+40*d[0]} ${-6*n[1]+40*d[1]}" stroke="${R}" stroke-width="12" stroke-linecap="round"/>`;
  }
  if(o.fist){ // punho entre queixo e peito
    const fp=P2(sh,56,d,44,n); s+=`<circle cx="${fp[0]}" cy="${fp[1]}" r="26" fill="none" stroke="#5BE38A" stroke-width="7" stroke-dasharray="10 7"/>`;
  }
  if(o.scm){ const nk=[(sh[0]+head[0])/2+n[0]*12,(sh[1]+head[1])/2+n[1]*12]; s+=`<path d="M${sh[0]+n[0]*18} ${sh[1]+n[1]*18} L${head[0]+n[0]*8-d[0]*6} ${head[1]+n[1]*8-d[1]*6}" stroke="${o.scm}" stroke-width="16" stroke-linecap="round" opacity=".9"/>`; }
  if(o.sweat){const u=((o.t||0)*1.1)%1; s+=`<text x="${head[0]+30}" y="${head[1]-70+u*50}" font-size="40" opacity="${1-u}">💦</text>`;}
  if(o.spark){const k=.6+.4*Math.abs(Math.sin((o.t||0)*5)); s+=`<text x="${mid[0]}" y="${mid[1]-110}" font-size="${66*k}" text-anchor="middle">✨</text>`;}
  if(o.flat) s+=`<path d="M${hip[0]-150} ${FLOOR+4} H${hip[0]+20}" stroke="#7BD389" stroke-width="8" stroke-dasharray="16 12" stroke-linecap="round"/>`;
  return s+'</g>';
}
const bikeP=(t,P)=>.5-.5*Math.cos(2*Math.PI*t/(P||1.6));
function bk(who,t,o){o=o||{}; return supine(who,{c:.55+.12*Math.sin(2*Math.PI*t/(o.P||1.6)*2),legs:'bike',arms:'bike',bp:bikeP(t+(o.ph||0),o.P),t,s:1.2,x:40,...o});}
const crcyc=(t,P)=>{const u=((t%P)+P)%P/P; return u<.35?ez(u/.35):u<.55?1:u<.9?1-ez((u-.55)/.35):0;};
