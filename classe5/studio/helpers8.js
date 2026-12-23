function bal(cx,cy,r,type,tag,num,col=INK){x.strokeStyle=col;x.lineWidth=4;
 if(type=='dcs'||type=='plc'){x.strokeRect(cx-r,cy-r,2*r,2*r)}
 if(type=='plc'){x.beginPath();x.moveTo(cx,cy-r);x.lineTo(cx+r,cy);x.lineTo(cx,cy+r);x.lineTo(cx-r,cy);x.closePath();x.stroke()}
 else{x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}
 if(type=='room'){x.beginPath();x.moveTo(cx-r,cy);x.lineTo(cx+r,cy);x.stroke()}
 if(tag){font(700,r*.62,'JB');x.fillStyle=col;x.textAlign='center';x.fillText(tag,cx,type=='room'?cy-r*.18:cy-r*.02);font(500,r*.42,'JB');x.fillText(num||'',cx,type=='room'?cy+r*.5:cy+r*.46)}}
function valveBody(cx,cy,s){x.beginPath();x.moveTo(cx-30*s,cy-18*s);x.lineTo(cx+30*s,cy+18*s);x.lineTo(cx+30*s,cy-18*s);x.lineTo(cx-30*s,cy+18*s);x.closePath();x.stroke()}
function valve(cx,cy,kind,s=1){x.lineWidth=4;valveBody(cx,cy,s);
 if(kind=='globe'){x.fillStyle=x.strokeStyle;x.beginPath();x.arc(cx,cy,7*s,0,7);x.fill()}
 if(kind=='ball'){x.beginPath();x.arc(cx,cy,11*s,0,7);x.stroke()}
 if(kind=='check'){x.fillStyle=x.strokeStyle;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+30*s,cy+18*s);x.lineTo(cx+30*s,cy-18*s);x.closePath();x.fill()}
 if(kind=='control'){x.beginPath();x.moveTo(cx,cy);x.lineTo(cx,cy-45*s);x.stroke();x.beginPath();x.arc(cx,cy-45*s,24*s,Math.PI,0);x.closePath();x.stroke()}
 if(kind=='psv'){x.beginPath();x.moveTo(cx,cy);x.lineTo(cx,cy-20*s);for(let k=0;k<4;k++){x.lineTo(cx+(k%2?-14:14)*s,cy-(28+k*9)*s)}x.lineTo(cx,cy-66*s);x.stroke()}}
function sigLine(x1,y1,x2,y2,kind,p=1){const L2=Math.hypot(x2-x1,y2-y1)*p,ux=(x2-x1)/Math.hypot(x2-x1,y2-y1),uy=(y2-y1)/Math.hypot(x2-x1,y2-y1);const ex=x1+ux*L2,ey=y1+uy*L2;
 if(kind=='proc'){x.lineWidth=8;x.beginPath();x.moveTo(x1,y1);x.lineTo(ex,ey);x.stroke()}
 if(kind=='elec'){x.lineWidth=3;x.setLineDash([16,12]);x.beginPath();x.moveTo(x1,y1);x.lineTo(ex,ey);x.stroke();x.setLineDash([])}
 if(kind=='pneu'){x.lineWidth=3;x.beginPath();x.moveTo(x1,y1);x.lineTo(ex,ey);x.stroke();for(let d=40;d<L2;d+=80){const px=x1+ux*d,py=y1+uy*d;[-6,6].forEach(o=>{x.beginPath();x.moveTo(px+o-8,py+12);x.lineTo(px+o+8,py-12);x.stroke()})}}
 if(kind=='dig'){x.lineWidth=3;x.beginPath();x.moveTo(x1,y1);x.lineTo(ex,ey);x.stroke();for(let d=30;d<L2;d+=60){x.fillStyle=BG;x.beginPath();x.arc(x1+ux*d,y1+uy*d,8,0,7);x.fill();x.stroke()}}}
function pumpSym(cx,cy,s=1){x.lineWidth=4;x.beginPath();x.arc(cx,cy,34*s,0,7);x.stroke();x.beginPath();x.moveTo(cx-34*s,cy);x.lineTo(cx,cy-34*s);x.moveTo(cx,cy-34*s);x.lineTo(cx+34*s,cy);x.stroke()}
function arrowTo(x1,y1,x2,y2,col,lw=5,p=1){x.strokeStyle=col;x.fillStyle=col;x.lineWidth=lw;poly(L([x1,y1],[x2,y2]),p);if(p>=1){const a=Math.atan2(y2-y1,x2-x1);x.beginPath();x.moveTo(x2,y2);x.lineTo(x2-22*Math.cos(a-.4),y2-22*Math.sin(a-.4));x.lineTo(x2-22*Math.cos(a+.4),y2-22*Math.sin(a+.4));x.fill()}}
function tank(cx,cy,w,h,lvl,col=INK){x.strokeStyle=col;x.lineWidth=5;x.strokeRect(cx-w/2,cy-h/2,w,h);x.fillStyle='rgba(127,179,194,.35)';x.fillRect(cx-w/2+4,cy+h/2-4-(h-8)*lvl,w-8,(h-8)*lvl);x.strokeStyle='#7FB3C2';x.lineWidth=3;x.beginPath();x.moveTo(cx-w/2+4,cy+h/2-4-(h-8)*lvl);x.lineTo(cx+w/2-4,cy+h/2-4-(h-8)*lvl);x.stroke()}
function gauge(cx,cy,r,v,col=INK){x.strokeStyle=col;x.lineWidth=6;x.beginPath();x.arc(cx,cy,r,Math.PI*.75,Math.PI*2.25);x.stroke();const a=Math.PI*.75+Math.PI*1.5*cl(v);x.strokeStyle=OR;x.lineWidth=8;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+r*.8*Math.cos(a),cy+r*.8*Math.sin(a));x.stroke();x.fillStyle=OR;x.beginPath();x.arc(cx,cy,10,0,7);x.fill()}
function pipe(x1,x2,y,h=60){x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(x1,y-h/2);x.lineTo(x2,y-h/2);x.moveTo(x1,y+h/2);x.lineTo(x2,y+h/2);x.stroke()}
function hxIcon(cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);x.beginPath();x.arc(0,0,50,0,7);x.stroke();x.beginPath();x.moveTo(-70,-20);x.lineTo(-30,-20);x.lineTo(-15,15);x.lineTo(0,-20);x.lineTo(15,15);x.lineTo(30,-20);x.lineTo(70,-20);x.stroke();x.restore()}
function vessel(cx,cy,w,h){x.beginPath();x.moveTo(cx-w/2,cy-h/2+w/2);x.arc(cx,cy-h/2+w/2,w/2,Math.PI,0);x.lineTo(cx+w/2,cy+h/2-w/2);x.arc(cx,cy+h/2-w/2,w/2,0,Math.PI);x.closePath();x.stroke()}
