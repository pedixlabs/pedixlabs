/* ---------- Learning map: every camp is a client ---------- */
const EVS=[['Camp A','Example NGO camp',0],['Camp B','Example health camp',0],['School event','Example school',0],['NGO centre','Example centre',0],['Hospital','Next: trains on-site',1]];
const HX=380,HY=250,SP=EVS.map((_,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;return [HX+286*Math.cos(a),HY+184*Math.sin(a)]});
document.getElementById('flMap').innerHTML=`<svg viewBox="0 0 760 500" role="img" aria-label="Each camp gets a copy of the global model, learns, deletes video and returns encrypted weights"><g>${SP.map(([x,y])=>`<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${HX}" y2="${HY}" stroke="var(--line2)" stroke-width="3" stroke-dasharray="4 8"/>`).join('')}</g>
<g id="ring"><circle cx="${HX}" cy="${HY}" r="88" fill="none" stroke="${GRN}" stroke-width="4" stroke-dasharray="14 12"/></g>
<circle cx="${HX}" cy="${HY}" r="72" fill="${K}"/><circle cx="${HX}" cy="${HY}" r="72" fill="none" stroke="${O4}" stroke-width="3"/><svg x="${HX-26}" y="${HY-62}" width="52" height="56">${crewSvg('s')}</svg><text x="${HX}" y="${HY+18}" text-anchor="middle" class="t3" fill="#fff">Global</text><text x="${HX}" y="${HY+38}" text-anchor="middle" class="t3" fill="#fff">stacking model</text>
${SP.map(([x,y],i)=>`<g><rect x="${(x-100).toFixed(0)}" y="${(y-32).toFixed(0)}" width="200" height="64" rx="16" fill="var(--card)" stroke="${EVS[i][2]?SKY:O5}" stroke-width="2.5" ${EVS[i][2]?'stroke-dasharray="7 5"':''}/><circle class="pulse" cx="${(x-76).toFixed(0)}" cy="${y.toFixed(0)}" r="12" fill="${EVS[i][2]?SKY:O5}"/><g class="trash" transform="translate(${(x-88).toFixed(0)} ${(y-12).toFixed(0)})" stroke="#fff" fill="none" stroke-width="2.6" stroke-linecap="round" opacity="0"><circle cx="12" cy="12" r="14" fill="${RED}" stroke="none"/>${ICON.trash}</g><text class="t3" x="${(x-56).toFixed(0)}" y="${(y-3).toFixed(0)}" fill="var(--ink)">${EVS[i][0]}</text><text class="t2" x="${(x-56).toFixed(0)}" y="${(y+17).toFixed(0)}" fill="var(--muted)" font-size="12.5">${EVS[i][1]}</text></g>`).join('')}
<g>${SP.map((_,i)=>`<g id="pk${i}"><circle r="15" fill="${O5}"/><g transform="translate(-9 -10) scale(.75)" stroke="#fff" fill="none" stroke-width="2.6" stroke-linecap="round">${ICON.lock}</g></g>`).join('')}</g>
<g id="gateOk" opacity="0"><circle cx="${HX+62}" cy="${HY-62}" r="18" fill="${GRN}"/><path d="M${HX+53} ${HY-62}l6 6 11-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
const flSteps=[...document.querySelectorAll('#flSteps li')],flRound=document.getElementById('flRound'),pkts=SP.map((_,i)=>document.getElementById('pk'+i)),ring=document.getElementById('ring'),trash=[...document.querySelectorAll('#flMap .trash')],pulses=[...document.querySelectorAll('#flMap .pulse')],gateOk=document.getElementById('gateOk');
let flOn=!RM,flT=0,flLast=0,round=1;const CY=10;
function flDraw(t){const ph=(t%CY)/CY,st=Math.min(4,Math.floor(ph*5)),f=(ph*5)%1;flSteps.forEach((li,i)=>li.classList.toggle('on',i===st));
const r=Math.floor(t/CY)+1;if(r!==round){round=r;flRound.textContent='Camp round '+round}
pkts.forEach((g,i)=>{const[x,y]=SP[i];let k=0,vis=0,col=O5;if(st===0){k=1-f;vis=1;col=O4}else if(st===3){k=f;vis=1;col=PUR}const px=x+(HX-x)*k*.74,py=y+(HY-y)*k*.74;g.setAttribute('transform',`translate(${px.toFixed(1)} ${py.toFixed(1)})`);g.style.opacity=vis;g.querySelector('circle').setAttribute('fill',col)});
pulses.forEach(c=>c.setAttribute('r',st===1?(12+3*Math.sin(t*7)).toFixed(1):12));
trash.forEach(g=>g.setAttribute('opacity',st===2?Math.min(1,f*3).toFixed(2):'0'));
ring.setAttribute('transform',`rotate(${st===4?(f*360).toFixed(1):0} ${HX} ${HY})`);gateOk.setAttribute('opacity',st===4&&f>.5?'1':'0')}
flDraw(2.6);
function flLoop(n){if(!flOn)return;flT+=flLast?(n-flLast)/1000:0;flLast=n;flDraw(flT);requestAnimationFrame(flLoop)}
const flBtn=document.getElementById('flPlay');
function setFl(on){flOn=on;flBtn.textContent=on?'Pause':'Play';flBtn.setAttribute('aria-pressed',on?'true':'false');if(on){flLast=0;requestAnimationFrame(flLoop)}}
flBtn.addEventListener('click',()=>setFl(!flOn));setFl(flOn);
flSteps.forEach((li,i)=>li.addEventListener('click',()=>{setFl(false);flT=(i+.75)*2;flDraw(flT)}));
