/* ---------- Confetti ---------- */
let cs=11;const cr=()=>(cs=cs*16807%2147483647)/2147483647;
function confetti(el,kind){const W=1400,H=700,cols=kind==='hero'?[O3,'#ffd9bd',YEL,TEAL,SKY,PINK,PUR]:['#ffffff'];const op=kind==='hero'?.45:.14;let s='';
const spots=kind==='hero'?[[30,60],[1340,90],[1260,620],[70,560],[700,30],[1370,360],[20,330],[560,670],[960,660],[1180,30]]:[[40,40],[1320,60],[1350,520],[80,600],[640,24],[1000,640],[260,640],[1150,300],[30,300]];
spots.forEach(([x,y],i)=>{const c=cols[i%cols.length],r=10+cr()*14,t=Math.floor(cr()*4),rot=Math.floor(cr()*90);
s+=`<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${op}">${t===0?`<circle r="${r}" fill="${c}"/>`:t===1?`<path d="M0 ${-r}L${r} ${r*.8}H${-r}Z" fill="${c}"/>`:t===2?`<rect x="${-r}" y="${-r*.45}" width="${r*2}" height="${r*.9}" rx="${r*.45}" fill="${c}"/>`:`<path d="M${-r} 0q${r/2} ${-r} ${r} 0t${r} 0" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`}</g>`});
el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`}
document.querySelectorAll('[data-confetti]').forEach(el=>confetti(el,el.dataset.confetti));

/* ---------- Crew ---------- */
document.getElementById('crew').innerHTML=Object.keys(CREW).map(k=>`<div class="mate" tabindex="0">${crewSvg(k)}<b>${CREW[k][2]}</b><span>${CREW[k][3]}</span></div>`).join('');

/* ---------- Meter ---------- */
const MCOL=[TEAL,'#7cc79a',YEL,O4,RED];
function meter(el,p){if(!el)return;let arcs='';const r=118,cx=150,cy=150;
for(let i=0;i<5;i++){const a0=Math.PI*(1-i/5)-.012,a1=Math.PI*(1-(i+1)/5)+.012;arcs+=`<path d="M${(cx+r*Math.cos(a0)).toFixed(1)} ${(cy-r*Math.sin(a0)).toFixed(1)}A${r} ${r} 0 0 1 ${(cx+r*Math.cos(a1)).toFixed(1)} ${(cy-r*Math.sin(a1)).toFixed(1)}" stroke="${MCOL[i]}" stroke-width="34" fill="none"/>`}
const a=Math.PI*(1-p),nx=cx+92*Math.cos(a),ny=cy-92*Math.sin(a);
el.innerHTML=`<svg viewBox="0 0 300 196" role="img" aria-label="Screening meter" style="width:100%;max-width:380px;display:block;margin:0 auto">${arcs}<path d="M${cx} ${cy}L${nx.toFixed(1)} ${ny.toFixed(1)}" stroke="var(--ink)" stroke-width="8" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="13" fill="var(--ink)"/><circle cx="${cx}" cy="${cy}" r="5" fill="${O4}"/><text x="30" y="188" font-size="15" font-weight="800" fill="var(--ink)">Fewer signs</text><text x="270" y="188" font-size="15" font-weight="800" fill="var(--ink)" text-anchor="end">More signs</text></svg>`}
meter(document.getElementById('meterHome'),.3);
document.getElementById('meterHome').insertAdjacentHTML('beforeend','<h3 style="margin-top:8px">Sample result</h3><p>Suggested next step: an assessment with a developmental paediatrician. Your NGO partner can help book it.</p>');
