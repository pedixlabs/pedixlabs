/* ---------- Screening path ---------- */
const PATH=[['Consent','pen',TEAL,'#0b7a6d','Digital and written consent in English, Hindi and the local language. Nothing starts until every signature is in.','No model runs before this.'],
['Questions','chat',O5,O6,"Adaptive questions for the parent, starting with the child's age.",'Quizzy, the questionnaire model (gradient boosting).'],
['Age setup','gear',GRN,'#3f8f1a','The reported age sets task difficulty and the settings of every later model.','Ages, the age-adaptive model.'],
['Balloon game','eye',SKY,'#2766d6','The child follows a floating balloon with their eyes.','Looky (gaze), with Smiles and Wiggle listening.'],
['Name game','bell',PUR,'#6d3fe0',"Pedi calls the child's name and waits for a response.",'Looky, Smiles and Wiggle.'],
['Copy the face','face',PINK,'#d63d7c','The child copies happy, surprised and silly faces.','Smiles (expression) and Moves (body movement).'],
['Words and recall','book',YEL,'#d9a200',"Saying words, listening and remembering, in the family's language.",'Wordy, the dyslexia model, with Smiles noticing effort.'],
['Results','flag',RED,'#d63333','A screening meter, a dyslexia prediction and next steps, given at the end like a blood test report.','Judge, the stacking model, combines every signal.']];
const pathEl=document.getElementById('path'),OFF=[0,40,64,40,0,-40,-64,-40];
pathEl.innerHTML=PATH.map((s,i)=>`<div class="prow"><button class="pnode" type="button" aria-expanded="${i===3}" aria-controls="pi${i}" style="background:${s[2]};--d:${s[3]};--c:${s[2]}" aria-label="Step ${i+1}: ${s[0]}">${ic(s[1],2.6)}</button><div class="pinfo" id="pi${i}"><h4>${i+1}. ${s[0]}</h4><p>${s[4]}</p><p class="more"${i===3?'':' hidden'}><b>Listening:</b> ${s[5]}</p></div></div>`).join('');
pathEl.querySelectorAll('.pnode').forEach(b=>b.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')==='true';pathEl.querySelectorAll('.pnode').forEach(x=>{x.setAttribute('aria-expanded','false');x.nextElementSibling.querySelector('.more').hidden=true});if(!open){b.setAttribute('aria-expanded','true');b.nextElementSibling.querySelector('.more').hidden=false}}));
function fitPath(){const w=pathEl.clientWidth,k=Math.max(0,Math.min(1,(w-Math.min(560,w))/2/64));pathEl.querySelectorAll('.prow').forEach((r,i)=>r.style.transform=`translateX(${(OFF[i]*k).toFixed(0)}px)`)}
const roPath=new ResizeObserver(fitPath);roPath.observe(pathEl);

/* ---------- Gallery: captions for each scene ---------- */
const PHOTOS=[{kind:'camp',cap:'Families waiting under the shamiana',sub:'Camp day, morning'},{kind:'balloon',cap:'The balloon game with Pedi',sub:'Gaze and attention task'},{kind:'reading',cap:'Reading words aloud in Hindi',sub:'Dyslexia tasks'},{kind:'consent',cap:'Signing the consent form',sub:'English, Hindi or the local language'},{kind:'results',cap:'Results explained to a parent',sub:'Follow-up desk'}];
document.querySelectorAll('[data-gal]').forEach(g=>{g.innerHTML=PHOTOS.map(()=>`<figure><div class="ph"></div><figcaption></figcaption></figure>`).join('');
g.querySelectorAll('figure').forEach((f,i)=>{fillPhoto(f.querySelector('.ph'),PHOTOS[i].kind,PHOTOS[i].cap);const fc=f.querySelector('figcaption');fc.textContent=PHOTOS[i].cap;const s=document.createElement('span');s.textContent=PHOTOS[i].sub;fc.appendChild(s)})});
document.querySelectorAll('[data-g]').forEach(b=>b.addEventListener('click',()=>{const g=b.closest('.wrap').querySelector('.gal');g.scrollBy({left:Number(b.dataset.g)*g.clientWidth*.8,behavior:RM?'auto':'smooth'})}));
