function pasta(w){return `<svg width="${w}" height="${w*.62}" viewBox="0 0 200 124"><ellipse cx="100" cy="80" rx="96" ry="40" fill="${P}" stroke="${INK}" stroke-width="5"/><ellipse cx="100" cy="74" rx="70" ry="26" fill="#F3E9DA"/><path d="M48 70 q14 -30 30 -6 q14 -28 30 -2 q16 -26 30 0 q10 -18 18 4 q-20 22 -54 22 q-40 0 -54 -18z" fill="${Y}" stroke="${INK}" stroke-width="4"/><path d="M60 66 q20 -10 40 4 M90 60 q20 -10 40 6" stroke="#B9822A" stroke-width="3" fill="none"/><circle cx="96" cy="62" r="10" fill="${C}" stroke="${INK}" stroke-width="3"/><circle cx="122" cy="68" r="7" fill="${C}" stroke="${INK}" stroke-width="3"/></svg>`}
function clk(w,h,m){const a=(h%12)*30+m*.5,b=m*6;return `<svg width="${w}" height="${w}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="${P}" stroke="${INK}" stroke-width="6"/><path d="M50 50 L50 26" stroke="${INK}" stroke-width="7" stroke-linecap="round" transform="rotate(${a} 50 50)"/><path d="M50 50 L50 16" stroke="${C}" stroke-width="4" stroke-linecap="round" transform="rotate(${b} 50 50)"/><circle cx="50" cy="50" r="5" fill="${INK}"/></svg>`}
function scaleW(w,num,col){return `<svg width="${w}" height="${w*.7}" viewBox="0 0 140 98"><rect x="6" y="20" width="128" height="74" rx="18" fill="${P}" stroke="${INK}" stroke-width="5"/><rect x="34" y="34" width="72" height="30" rx="6" fill="${INK}"/><text x="70" y="57" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="20" fill="${col||'#8EE6A6'}">${num}</text></svg>`}
function bigStamp(txt,d,top,col){return `<div class="abs a stamp" style="--d:${d}s;left:0;right:0;top:${top}px;text-align:center"><span class="sf" style="display:inline-block;border:14px solid ${col||Y};color:${col||Y};font-size:150px;font-weight:800;font-style:italic;padding:0 50px;border-radius:40px;line-height:1.15;background:#2B2118E6">${txt}</span></div>`}
const S=[
 {cap:'carbo à noite **engorda?**', body:`
   <div class="abs a pop" style="--d:-1s;left:300px;top:180px">${pasta(480)}</div>
   <div class="abs a pop" style="--d:-1s;left:110px;top:20px">${clk(200,21,0)}</div>
   <div class="abs a pop" style="--d:-.8s;left:100px;top:230px"><span class="pill" style="font-size:40px">21:00</span></div>
   <div class="abs a pop" style="--d:-.6s;left:700px;top:20px"><div class="a pulse" style="--d:0s;animation-duration:.6s;animation-iteration-count:infinite"><span class="pill coral" style="font-size:48px">🚨 PROIBIDO?</span></div></div>
   <div class="abs a pop" style="--d:{{0:contrário}};left:0;right:0;top:520px;text-align:center"><span class="pill yellow" style="font-size:42px">um estudo mostrou o contrário 👀</span></div>`},
 {cap:'MITO ou **VERDADE**?', body:`
   <div class="abs a pop" style="--d:.1s;left:0;right:0;top:0;text-align:center"><div class="a pulse" style="--d:0s;display:inline-block;animation-duration:1.2s;animation-iteration-count:infinite"><span class="sf" style="display:flex;align-items:center;justify-content:center;background:${Y};color:${INK};font-size:42px;font-weight:800;border-radius:50%;width:220px;height:220px;line-height:1.1;text-align:center">MITO OU<br>VERDADE?</span></div></div>
   <div class="abs a pop" style="--d:.5s;left:300px;top:290px">${pasta(480)}</div>
   <div class="abs a fall" style="--d:{{1:noite}};left:640px;top:220px;font-size:120px;animation-duration:.8s">🌙</div>
   <div class="abs a pop" style="--d:{{1:metabolismo}};left:60px;top:250px"><span class="pill" style="font-size:36px">metabolismo dorme? 😴</span></div>
   <div class="abs a pop" style="--d:{{1:gordura}};left:0;right:0;top:580px;text-align:center"><span class="pill coral" style="font-size:38px">carbo → gordura enquanto dorme?</span></div>`},
 {cap:'a única coisa que **muda**', body:`
   <div class="abs card a pop" style="--d:.1s;left:190px;top:40px;width:700px;height:400px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 8px ${Y}">
     <span class="sf" style="font-size:120px;font-weight:800;color:${C};filter:blur(18px)">A FOME</span></div>
   <div class="abs a stamp" style="--d:.9s;left:470px;top:150px;font-size:150px">🔒</div>
   <div class="abs a pop" style="--d:{{2:peso}};left:0;right:0;text-align:center;top:490px"><span class="pill" style="font-size:40px">e não é o peso 👀</span></div>`},
 {cap:'carbo à noite engorda?', body:`
   <div class="abs a pop" style="--d:.1s;left:70px;top:110px"><div class="a pulse" style="--d:0s"><span class="sf" style="display:inline-block;background:${C};color:${P};font-size:80px;font-weight:800;font-style:italic;padding:20px 50px;border-radius:40px">MITO</span></div></div>
   <div class="abs a pop" style="--d:.4s;left:470px;top:110px"><div class="a pulse" style="--d:-.6s"><span class="sf" style="display:inline-block;background:${T};color:${P};font-size:80px;font-weight:800;font-style:italic;padding:20px 40px;border-radius:40px">VERDADE</span></div></div>
   <div class="abs a rise" style="--d:1.2s;left:0;right:0;text-align:center;top:400px;font-weight:700;font-size:46px">comenta antes do final 👇</div>`},
 {cap:'teste 1: **78 policiais**', src:'Sofer et al., Obesity 2011', body:`
   <div class="abs a pop" style="--d:.1s;left:70px;top:20px;font-size:110px">👮</div>
   <div class="abs a pop" style="--d:.2s;left:220px;top:20px"><span class="sf" style="font-size:120px;font-weight:800;color:${Y}">${counter(78,.2,1.2)}</span></div>
   <div class="abs a pop" style="--d:{{4:seis}};left:640px;top:50px"><span class="pill" style="font-size:42px">📅 6 MESES</span></div>
   <div class="abs card a pop" style="--d:{{4:metade}};left:90px;top:230px;width:420px;height:360px;padding:26px;text-align:center"><div class="lbl">carbo o dia todo</div><div style="display:flex;justify-content:center;gap:6px;margin-top:20px">${['☀️','🌤️','🌙'].map(e=>`<div style="display:flex;flex-direction:column;align-items:center"><span style="font-size:54px">${e}</span><span style="font-size:60px">🍝</span></div>`).join('')}</div></div>
   <div class="abs card a pop" style="--d:{{4:outra}};left:570px;top:230px;width:420px;height:360px;padding:26px;text-align:center"><div class="lbl">carbo no jantar</div><div style="display:flex;justify-content:center;gap:6px;margin-top:20px">${['☀️','🌤️','🌙'].map((e,i)=>`<div style="display:flex;flex-direction:column;align-items:center"><span style="font-size:54px">${e}</span><span style="font-size:60px;${i<2?'opacity:.2':''}">🍝</span></div>`).join('')}</div></div>`},
 {cap:'resultado do **teste 1**', src:'Sofer et al., Obesity 2011', body:`
   <div class="abs card a pop" style="--d:.1s;left:90px;top:60px;width:420px;height:470px;padding:26px;text-align:center"><div class="lbl">carbo o dia todo</div><div style="margin-top:30px">${scaleW(260,'−',P)}</div><div class="a gy" style="--d:{{5:peso}};--t:.8s;margin:20px auto 0;width:90px;height:90px;border-radius:14px;background:${T}"></div></div>
   <div class="abs card a pop" style="--d:.3s;left:570px;top:60px;width:420px;height:470px;padding:26px;text-align:center"><div class="lbl">carbo no jantar</div><div style="margin-top:30px">${scaleW(260,'− −',Y)}</div><div class="a gy" style="--d:{{5:peso}};--t:1s;margin:20px auto 0;width:90px;height:140px;border-radius:14px;background:${Y}"></div></div>
   <div class="abs a stamp" style="--d:{{5:gordura}};left:720px;top:-30px;font-size:110px">👑</div>
   <div class="abs a pop" style="--d:{{5:barriga}};left:0;right:0;top:570px;text-align:center"><span class="pill yellow" style="font-size:38px">+ peso · + barriga · + gordura perdidos</span></div>`},
 {cap:'', body:`
   <div class="abs a slam" style="--d:0s;left:110px;top:40px;width:860px;height:200px;border-radius:44px;background:${Y};display:flex;align-items:center;justify-content:center;transform:rotate(-2deg)"><span class="sf" style="font-size:120px;font-weight:800;color:${INK}">CALMA ✋</span></div>
   <div class="abs a fall" style="--d:.4s;left:470px;top:300px;font-size:120px;animation-duration:.9s">👑</div>
   <div class="abs a pop" style="--d:{{6:emagrece}};left:0;right:0;top:500px;text-align:center"><span class="pill coral" style="font-size:40px">comer à noite ≠ emagrecer</span></div>`},
 {cap:'teste 2: **mesmas calorias**', src:'Ruddick-Collins et al., Cell Metab 2022', body:`
   <div class="abs a pop" style="--d:.1s;left:0;right:0;top:0;text-align:center"><span class="pill" style="font-size:40px">🔬 30 PESSOAS · 4 SEMANAS CADA</span></div>
   <div class="abs card a pop" style="--d:{{7:manhã}};left:90px;top:130px;width:420px;height:420px;padding:26px;text-align:center"><div class="lbl">mais de manhã ☀️</div><div style="font-size:90px;margin-top:20px">🍳🥞🍞</div><div style="font-size:50px;opacity:.35;margin-top:10px">🍝</div></div>
   <div class="abs card a pop" style="--d:{{7:noite}};left:570px;top:130px;width:420px;height:420px;padding:26px;text-align:center"><div class="lbl">mais à noite 🌙</div><div style="font-size:50px;opacity:.35;margin-top:20px">🍞</div><div style="font-size:90px;margin-top:10px">🍝🍗🥗</div></div>
   <div class="abs a stamp" style="--d:{{7:mesmas}};left:0;right:0;top:590px;text-align:center"><span class="pill yellow" style="font-size:44px">= MESMAS CALORIAS</span></div>`},
 {cap:'resultado do **teste 2**', src:'Ruddick-Collins et al., Cell Metab 2022', body:`
   <div class="abs a pop" style="--d:.1s;left:140px;top:60px;text-align:center">${scaleW(320,'−',P)}<div class="lbl" style="margin-top:6px">☀️ manhã</div></div>
   <div class="abs a pop" style="--d:.3s;left:620px;top:60px;text-align:center">${scaleW(320,'−',P)}<div class="lbl" style="margin-top:6px">🌙 noite</div></div>
   <div class="abs a stamp" style="--d:{{8:mesmo}};left:0;right:0;top:360px;text-align:center"><span class="sf" style="display:inline-block;background:${T};color:${INK};font-size:80px;font-weight:800;padding:10px 50px;border-radius:30px;transform:rotate(-4deg)">EMPATE</span></div>
   <div class="abs a pop" style="--d:{{8:gasto}};left:0;right:0;top:560px;text-align:center"><span class="pill" style="font-size:38px">🔥 gasto de energia: igual</span></div>`},
 {cap:'o veredito', body:`
   <div class="abs a pop" style="--d:.1s;left:300px;top:200px">${pasta(480)}</div>
   <div class="abs a pop" style="--d:.1s;left:110px;top:60px">${clk(170,21,0)}</div>
   ${stampMito('{{9:mito}}',110)}`},
 {cap:'o que engorda é **o total**', body:`
   <svg class="abs a pop" style="--d:.1s;left:190px;top:40px" width="700" height="440" viewBox="0 0 700 440">
     <path d="M350 60 V400 M250 400 H450" stroke="${P}" stroke-width="14" stroke-linecap="round"/><path d="M110 120 H590" stroke="${P}" stroke-width="12" stroke-linecap="round"/>
     <path d="M110 120 l-70 140 h140 z M590 120 l-70 140 h140 z" fill="none" stroke="${P}" stroke-width="6"/>
     <ellipse cx="110" cy="262" rx="80" ry="18" fill="${Y}"/><ellipse cx="590" cy="262" rx="80" ry="18" fill="${C}"/>
     <text x="110" y="320" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="30" fill="${P}">calorias que entram</text>
     <text x="590" y="320" text-anchor="middle" font-family="DM Sans" font-weight="800" font-size="30" fill="${P}">calorias que saem</text></svg>
   <div class="abs a pop" style="--d:{{10:relógio}};left:800px;top:500px">${clk(140,21,0)}</div>
   <div class="abs a stamp" style="--d:{{10:conta}};left:830px;top:490px;font-size:130px;color:${R};font-weight:800;line-height:1">✕</div>
   <div class="abs a pop" style="--d:{{10:total}};left:120px;top:540px"><span class="pill yellow" style="font-size:42px">📊 total do dia</span></div>`},
 {cap:'o que o horário muda: **a fome**', src:'Ruddick-Collins et al., Cell Metab 2022', body:`
   <div class="abs card a pop" style="--d:-.2s;left:190px;top:10px;width:700px;height:200px;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 8px ${Y}">
     <span class="sf a unblur" style="--d:.2s;font-size:110px;font-weight:800;color:${C}">A FOME</span></div>
   ${[['☀️ café grande',.3,G,'{{11:menos}}'],['🌙 jantar grande',.85,R,'{{11:menos}}']].map((r,k)=>`<div class="abs a pop" style="--d:${r[3]};left:120px;top:${280+k*150}px;width:840px;display:flex;align-items:center;gap:24px"><span class="lbl" style="width:290px">${r[0]}</span><div style="flex:1;height:60px;border-radius:999px;background:#4A3B2E;overflow:hidden"><div class="a gx" style="--d:${r[3]};--t:1s;width:${r[1]*100}%;height:100%;background:${r[2]};transform-origin:left"></div></div></div>`).join('')}
   <div class="abs a pop" style="--d:{{11:ajudar}};left:0;right:0;top:600px;text-align:center"><span class="pill teal" style="font-size:38px">menos fome = dieta mais fácil</span></div>`},
 {cap:'o vilão real: **beliscar**', body:`
   <div class="abs a pop" style="--d:.1s;left:80px;top:150px;font-size:200px">🛋️</div>
   <div class="abs a pop" style="--d:.3s;left:700px;top:120px;font-size:180px">📺</div>
   <div class="abs a fall" style="--d:{{12:beliscar}};left:400px;top:140px;font-size:120px;animation-duration:.8s">🍪</div>
   <div class="abs a pop" style="--d:{{12:soma}};left:0;right:0;top:440px;text-align:center"><span class="sf" style="font-size:120px;font-weight:800;color:${C}">+${counter(500,'{{12:soma}}',1.8)}</span><span class="lbl" style="font-size:44px"> kcal</span></div>
   <div class="abs a pop" style="--d:{{12:perceber}};left:0;right:0;top:610px;text-align:center"><span class="pill" style="font-size:36px">sem você perceber 🤫</span></div>`},
 {cap:'**mas calma**', body:`
   <div class="abs" style="left:100px;top:20px;width:880px">
     ${[['pessoas com sobrepeso','{{13:sobrepeso}}'],['pouco tempo de estudo','{{13:pouco}}'],['jantar pesado pode atrapalhar o sono','{{13:pesado}}']].map(c=>`<div class="ck a left" style="--d:${c[1]};margin-bottom:30px"><span class="i">!</span>${c[0]}</div>`).join('')}</div>`},
 {cap:'**na prática**', body:`
   <div class="abs card a pop" style="--d:.1s;left:110px;top:20px;width:860px;padding:40px 50px">
     ${[['olha o total do dia','{{14:total}}'],['arroz no jantar sem culpa','{{14:arroz}}'],['treina à noite? carbo ajuda','{{14:treina}}'],['cuidado com o beliscar','{{14:recuperação}}']].map(c=>`<div class="a left" style="--d:${c[1]};display:flex;gap:18px;align-items:center;margin:18px 0;font-weight:700;font-size:40px"><span style="width:58px;height:58px;border-radius:50%;background:${T};color:${P};display:flex;align-items:center;justify-content:center;flex:none">✓</span>${c[0]}</div>`).join('')}</div>`},
 {cap:'o problema é o **tamanho da ceia**', body:`
   <div class="abs a pop" style="--d:.1s;left:300px;top:120px">${pasta(480)}</div>
   <div class="abs a pop" style="--d:.1s;left:110px;top:20px">${clk(170,21,0)}</div>
   <div class="abs a stamp" style="--d:.6s;left:760px;top:20px"><span class="pill teal" style="font-size:48px">✓ PODE</span></div>
   <div class="abs a pop" style="--d:{{15:ceia}};left:0;right:0;top:470px;text-align:center"><span class="pill yellow" style="font-size:40px">🎄 o tamanho da ceia, não a hora</span></div>
   <div class="abs a rise" style="--d:{{15:manda}};left:0;right:0;top:580px;text-align:center"><span class="pill" style="font-size:38px">📲 manda pro amigo do arroz</span></div>`},
 {cap:'qual o próximo **mito?**', body:`
   <div class="abs a pop" style="--d:.1s;left:0;right:0;top:20px;text-align:center">
     <svg width="200" height="200" viewBox="0 0 64 64"><circle cx="32" cy="32" r="31" fill="#C8553D"/><path d="M14 26 h24 a7 7 0 1 0 -7 -7" fill="none" stroke="#F3E9DA" stroke-width="4.5" stroke-linecap="round"/><path d="M14 35 h30 a7 7 0 1 1 -7 7" fill="none" stroke="#F3E9DA" stroke-width="4.5" stroke-linecap="round"/><path d="M14 44 h12" fill="none" stroke="#F3E9DA" stroke-width="4.5" stroke-linecap="round"/></svg>
     <div class="sf" style="font-size:90px;font-weight:800;margin-top:6px">fôlego</div></div>
   <div class="abs a pop" style="--d:.7s;left:0;right:0;top:400px;text-align:center"><span class="pill yellow" style="font-size:42px">comenta o próximo mito 👇</span></div>
   <div class="abs a pop" style="--d:1.2s;left:0;right:0;top:500px;text-align:center"><span class="pill" style="font-size:38px">segue pra não perder o #06</span></div>`}
];
