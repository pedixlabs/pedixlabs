/* ---------- Signal map (simulated data, for illustration only) ---------- */
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const LANES=[['Gaze on target',TEAL],['Expression variety',PINK],['Repetitive motion',PUR],['Task movement similarity',SKY]];
const BASE=[[.76,.62,.14,.8],[.46,.36,.55,.5]];let sc=0,reveal=1,series=[];
function gen(){seed=sc?41:7;series=LANES.map((_,li)=>{const b=BASE[sc][li];let v=b;return Array.from({length:120},(_,i)=>{v+=(b-v)*.18+(rnd()-.5)*.16;let x=v;if(li===2&&sc&&i%22<4)x+=.28;if(li===0&&sc&&i%30<5)x-=.22;return Math.max(.02,Math.min(.98,x))})})}
const lanesEl=document.getElementById('lanes');lanesEl.innerHTML=LANES.map((l,i)=>`<div class="lane"><b>${l[0]}</b><div class="fig"><svg data-ln="${i}" aria-label="${l[0]} stream" role="img"></svg></div></div>`).join('');
function drawLanes(){lanesEl.querySelectorAll('svg').forEach(s=>{const i=+s.dataset.ln,W=s.clientWidth,H=s.clientHeight;if(!W)return;const d=series[i],n=Math.max(2,Math.round(d.length*reveal));let bands='';for(let w=0;w<6;w++)if(w%2===0)bands+=`<rect x="${(w*W/6).toFixed(1)}" y="0" width="${(W/6).toFixed(1)}" height="${H}" fill="color-mix(in srgb,var(--o3) 22%,transparent)"/>`;
const pts=d.slice(0,n).map((v,j)=>`${(j/(d.length-1)*W).toFixed(1)},${(H-4-v*(H-8)).toFixed(1)}`).join(' ');s.innerHTML=`${bands}<polyline points="${pts}" fill="none" stroke="${LANES[i][1]}" stroke-width="2.5" stroke-linejoin="round"/>`})}
const roLanes=new ResizeObserver(drawLanes);roLanes.observe(lanesEl);
const FH=['mean','sd','min','max','trend','peaks'];
function feats(d){const n=d.length,m=d.reduce((a,b)=>a+b,0)/n,sd=Math.sqrt(d.reduce((a,b)=>a+(b-m)**2,0)/n),h=Math.floor(n/2),tr=(d.slice(h).reduce((a,b)=>a+b,0)/(n-h))-(d.slice(0,h).reduce((a,b)=>a+b,0)/h);let pk=0;for(let i=1;i<n-1;i++)if(d[i]>d[i-1]&&d[i]>d[i+1]&&d[i]>m+sd)pk++;return [m,sd*3,Math.min(...d),Math.max(...d),.5+tr*2,Math.min(1,pk/8)]}
const fvEl=document.getElementById('fv');const heat=v=>`color-mix(in srgb,${O4} ${Math.round(14+v*70)}%,#fff4ea)`;
function drawSig(){const n=Math.max(2,Math.round(120*reveal)),F=series.map(d=>feats(d.slice(0,n)));
fvEl.innerHTML='<div></div>'+FH.map(h=>`<div class="h">${h}</div>`).join('')+F.map((f,i)=>`<div class="r">${LANES[i][0].split(' ')[0]}</div>`+f.map(v=>`<div class="c" style="background:${heat(Math.max(0,Math.min(1,v)))}">${v.toFixed(2)}</div>`).join('')).join('');
const z=4-4*F[0][0]-2*F[1][0]+4*F[2][0]-3*F[3][0],p=1/(1+Math.exp(-z));document.getElementById('prob').textContent=p.toFixed(2);meter(document.getElementById('meterSig'),p);drawLanes()}
gen();drawSig();
let anim=0;function run(){cancelAnimationFrame(anim);if(RM){reveal=1;drawSig();return}const t0=performance.now();const step=t=>{reveal=Math.min(1,(t-t0)/2600);drawSig();if(reveal<1)anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step)}
document.getElementById('runSig').addEventListener('click',run);
document.querySelectorAll('[data-sc]').forEach(b=>b.addEventListener('click',()=>{sc=+b.dataset.sc;document.querySelectorAll('[data-sc]').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));gen();run()}));
