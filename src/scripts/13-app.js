/* ---------- Forms (no backend yet) ---------- */
document.querySelectorAll('form[data-form]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const st=f.querySelector('.status');const bad=[...f.querySelectorAll('[required]')].find(x=>!x.value.trim()||(x.type==='email'&&!/^\S+@\S+\.\S+$/.test(x.value)));
if(bad){st.style.color='var(--red)';st.textContent='Please fill in '+bad.closest('label').firstChild.textContent.trim().toLowerCase()+'.';bad.focus();return}
st.style.color='';st.textContent='Thank you. This draft site does not send forms yet, so please also email hello@pedixlabs.org.'}));

/* ---------- Routing (hash based: #research, #map-fl, #pol-consent ...) ---------- */
const PAGES=['home','research','us','events','policy','commitments'];
function show(){let h=location.hash.slice(1),target=null;if(!PAGES.includes(h)){const el=h?document.getElementById(h):null;if(el&&el.closest('.page')){target=el;h=el.closest('.page').dataset.p}else h='home'}
PAGES.forEach(p=>{document.getElementById('p-'+p).hidden=p!==h});
document.querySelectorAll('nav.main a').forEach(a=>{if(a.getAttribute('href')==='#'+h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
if(target)requestAnimationFrame(()=>target.scrollIntoView());else window.scrollTo(0,0);drawLanes();fitPath()}
addEventListener('hashchange',show);show();

/* ---------- Site search (Ctrl K or /) ---------- */
const IDX=[['Home','home','Start, demo, screening path'],['Try the demo','try','Video call with Pedi'],['Research','research','How the swarm works'],['System map','map-arch','Architecture, stages, inference'],['Signal map','map-sig','Windowing, features, stacking'],['Learning map','map-fl','Per-camp clients, federated semi-supervised learning'],['Weight security','weights','CryptoTensors, safetensors, AES-GCM-256'],['Data lifecycle','map-life','Consent to deletion'],['Model cards','cards','Gaze, expression, motion, dyslexia'],['Paper','paper','Draft, evaluation plan'],['Limitations','limits','Open problems'],['What we publish','open','Open vs private'],['About us','us','Mission, charter'],['Contact','contact','Email and form'],['Events','events','Camps and gallery'],['Host a camp','partner','Partner form'],['Policy','policy','All policies'],...POL.map(p=>[p[1],p[0],'Policy']),['Commitments','commitments','Scaling policy, transparency']];
const pal=document.getElementById('pal'),pin=document.getElementById('palIn'),pl2=document.getElementById('palList');let sel=0,res=[];
function renderPal(){const q=pin.value.toLowerCase().trim();res=IDX.filter(x=>!q||(x[0]+' '+x[2]).toLowerCase().includes(q)).slice(0,10);sel=Math.min(sel,Math.max(0,res.length-1));
pl2.innerHTML=res.length?res.map((x,i)=>`<li><a href="#${x[1]}" class="${i===sel?'sel':''}"><b></b><span></span></a></li>`).join(''):'<li style="padding:14px" class="note">No matches. Try "consent" or "gaze".</li>';
pl2.querySelectorAll('a').forEach((a,i)=>{a.querySelector('b').textContent=res[i][0];a.querySelector('span').textContent=res[i][2];a.addEventListener('click',()=>closePal())})}
function openPal(){pal.hidden=false;pin.value='';sel=0;renderPal();pin.focus()}
function closePal(){pal.hidden=true}
document.getElementById('openPal').addEventListener('click',openPal);
pal.addEventListener('click',e=>{if(e.target===pal)closePal()});
pin.addEventListener('input',()=>{sel=0;renderPal()});
pin.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){sel=Math.min(res.length-1,sel+1);renderPal();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);renderPal();e.preventDefault()}else if(e.key==='Enter'&&res[sel]){location.hash=res[sel][1];closePal()}else if(e.key==='Escape')closePal()});
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal.hidden?openPal():closePal()}else if(e.key==='/'&&pal.hidden&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();openPal()}});
