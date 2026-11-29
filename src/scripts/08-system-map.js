/* ---------- System map ----------
   N: the text for each node (shown in the detail panel). POS: node positions in the SVG. */
const N={
consent:{t:'Consent forms',z:'tablet',c:TEAL,d:'Digital and written consent in English, Hindi and the local language, explaining the whole process. The session starts only after every guardian signature.',in:['Guardian signatures'],out:['Consent record'],pv:'Designed with the DPDP Act 2023 in mind, which requires verifiable parental consent.'},
app:{t:'Pedi app',z:'tablet',c:TEAL,d:'The 2D avatar talks to the parent and child, explains each task and keeps the child engaged, so no specialist is needed in the room.',in:['Parent taps and answers'],out:['Questionnaire answers','Task events']},
cam:{t:'Camera and mic',z:'tablet',c:TEAL,d:'Captures the child during the games and reading tasks.',in:['Video','Audio'],out:['Live stream to the event instance']},
rec:{t:'Fallback recording',z:'tablet',c:RED,d:'If the connection is poor, the session is recorded and predictions run on the recording afterwards. The family gets the same result either way.',in:['Session video'],out:['Recording, processed later'],pv:'Deleted with all other video and images after the event.'},
qm:{t:'Questionnaire model',z:'s1',c:O5,d:'Adaptive questioning with gradient boosting (XGBoost). Places the child in a sub-group that sets how many tasks follow and how long each lasts.',in:['Parent answers, including age'],out:['Starting group','Task plan'],tech:'XGBoost',pv:'A starting likelihood, never a diagnosis.'},
am:{t:'Age-adaptive model',z:'s1',c:GRN,d:'Takes the age the parent reported and sets up the later models: age-specific settings, a narrower set of outcomes, and dyslexia task difficulty.',in:['Reported age','Starting group'],out:['Model settings','Task difficulty'],pv:'Does not guess age from the face.'},
gz:{t:'Gaze model',z:'s2',c:TEAL,d:'Estimates where the child is looking and studies the pattern over time, for example faces versus the task.',in:['Face video'],out:['Gaze direction stream'],tech:'19-layer residual CNN, 11.3M parameters, ~45,000 face images, ~1.8 GFLOPs per frame'},
ex:{t:'Expression model',z:'s2',c:PINK,d:'Sorts each frame into one of seven expression classes, in real time.',in:['Face video'],out:['Expression probability stream'],tech:'9-layer CNN, 1.17M parameters, ~29,000 face images, real time on a laptop CPU'},
gm:{t:'General motion model',z:'s2',c:PUR,d:'When no movement task is given, such as when we call the child\'s name or while they try to recall, it watches how the child moves and flags repetitive movements.',in:['33-point body skeleton sequences'],out:['Repetitive-movement scores'],tech:'Temporal CNN, 446K parameters'},
bm:{t:'Body movement model',z:'s2',c:SKY,d:'When a task asks for a movement, compares the child\'s movement with children with and without autism doing the same task.',in:['Task video'],out:['Similarity scores']},
dy:{t:'Dyslexia model',z:'s3',c:YEL,d:'Speaking, listening, recall and reading tasks in national and regional languages, with difficulty set by age. An expression of struggle adds context to a wrong answer.',in:['Speech and answers','Expression signals'],out:['Dyslexia prediction']},
fe:{t:'Feature builder',z:'s4',c:RED,d:'Cuts each stream into windows, describes each window with summary statistics and temporal descriptors, and joins them into one vector per child.',in:['All model streams'],out:['Fixed-length feature vector x'],tech:'Windowing, summary statistics, temporal descriptors'},
st:{t:'Stacking model',z:'s4',c:RED,d:'Logistic regression that learns how much to trust each model\'s signal: p = 1 / (1 + e^-(wᵀx + b)).',in:['Feature vector x'],out:['Autism screening meter position'],tech:'Logistic regression stacking, trained on clinical diagnoses',pv:'The only model that learns at camps.'},
res:{t:'Result card',z:'out',c:O5,d:'Given at the end of the session, like a blood test report: a round colour meter and a separate dyslexia prediction.',in:['Stacking and dyslexia outputs'],out:['Shown to the family'],pv:'Name, serial number and result are kept so each child gets their own result.'},
ngo:{t:'NGO follow-up',z:'out',c:TEAL,d:'The partner NGO helps families flagged for follow-up reach a specialist.',in:['Result'],out:['Referral'],pv:'Raw data is never shown to NGOs; they are briefed on deletion.'},
cli:{t:'Clinician',z:'out',c:TEAL,d:'Only a qualified clinician diagnoses. Clinicians also check labels and re-verify unclear camp cases.',in:['Referral'],out:['Diagnosis and support plan']},
ev:{t:'Event copy of stacker',z:'train',c:TEAL,d:'A local copy of the global stacking model, made for this event. It learns in the background using federated semi-supervised learning, only from cases above a high confidence threshold.',in:['Confident cases from this event'],out:['Updated local weights'],pv:'Unclear cases are re-checked clinically instead.'},
ct:{t:'Encrypted weights',z:'train',c:PUR,d:'After the event, all video and images are deleted. The updated weights are saved with CryptoTensors and safetensors.',in:['Updated local weights'],out:['Encrypted, signed weight file'],tech:'AES-GCM-256 per tensor, signed header, keys only for approved loaders'},
gl:{t:'Global model update',z:'train',c:O5,d:'Weights from each event update the global stacking model, which is the source of the next event copies.',in:['Encrypted weights from events'],out:['Candidate global model']},
vg:{t:'Validation gate',z:'train',c:GRN,d:'The candidate is tested on a held-out labelled set. If it does worse than the current model, it is not shipped.',in:['Candidate global model'],out:['Shipped model, or kept old one']}};
const ZN={tablet:'On the tablet',s1:'Stage 1 · runs once',s2:'Stage 2 · continuous',s3:'Stage 3 · reading tasks',s4:'Stage 4 · decide',out:'Output',train:'After each camp'};
const POS={consent:[37,100],app:[37,192],cam:[37,284],rec:[37,430],qm:[342,150],am:[342,250],gz:[574,120],ex:[574,192],gm:[574,264],bm:[574,336],dy:[796,226],fe:[1008,150],st:[1008,300],res:[1253,140],ngo:[1253,280],cli:[1253,400],ev:[996,652],ct:[774,652],gl:[556,652],vg:[338,652]};
const NW=196,NH=58;
const nodeSvg=k=>{const n=N[k],[x,y]=POS[k];return `<g class="node" data-k="${k}" tabindex="0" role="button" aria-label="${n.t}"><rect class="nb" x="${x}" y="${y}" width="${NW}" height="${NH}" rx="14" fill="var(--card)" stroke="${n.c}" stroke-width="2.5"/><rect x="${x}" y="${y}" width="9" height="${NH}" rx="4.5" fill="${n.c}"/><text class="t3" x="${x+20}" y="${y+25}" fill="var(--ink)">${n.t}</text><text class="t2" x="${x+20}" y="${y+45}" fill="var(--muted)">${ZN[n.z]}</text></g>`};
const mk=(id,c)=>`<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
const ar=(d,c,dash,m)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="2.5" ${dash?`stroke-dasharray="${dash}"`:''} marker-end="url(#${m||'ah'})"/>`;
const arch=document.getElementById('archMap');
arch.innerHTML=`<svg viewBox="0 0 1480 740" role="img" aria-label="PedixLabs system map"><defs>${mk('ah','var(--ink)')}${mk('ahr',RED)}${mk('aht',TEAL)}${mk('aho',O5)}</defs>
<rect x="20" y="40" width="230" height="520" rx="22" fill="var(--mist)" stroke="var(--line2)" stroke-width="2"/><text class="t1" x="37" y="74" fill="var(--ink)">Camp tablet</text>
<rect x="320" y="40" width="894" height="520" rx="22" fill="var(--mist)" stroke="var(--line2)" stroke-width="2"/><text class="t1" x="342" y="74" fill="var(--ink)">Private GPU instance for this event · E2E Networks, India</text>
<rect x="330" y="110" width="220" height="216" rx="16" fill="none" stroke="${O5}" stroke-width="2" stroke-dasharray="6 6"/><text class="t2" x="342" y="134" fill="var(--muted)">Stage 1 · talk</text>
<rect x="562" y="88" width="220" height="322" rx="16" fill="none" stroke="${SKY}" stroke-width="2" stroke-dasharray="6 6"/><text class="t2" x="574" y="110" fill="var(--muted)">Stage 2 · play on camera</text>
<text class="t2" x="1008" y="134" fill="var(--muted)">Stage 4 · decide</text><text class="t2" x="796" y="304" fill="var(--muted)">Stage 3 · read and speak</text>
<rect x="1236" y="40" width="230" height="460" rx="22" fill="var(--mist)" stroke="var(--line2)" stroke-width="2"/><text class="t1" x="1253" y="74" fill="var(--ink)">Family and care</text>
<rect x="320" y="596" width="894" height="134" rx="22" fill="var(--mist)" stroke="${TEAL}" stroke-width="2" stroke-dasharray="8 6"/><text class="t1" x="342" y="626" fill="var(--ink)">After each camp</text><text class="t2" x="540" y="626" fill="${RED}">all video and images deleted · only weights continue</text>
${ar('M135 158V188','var(--ink)')}${ar('M135 250V280','var(--ink)')}
${ar('M233 221H296V179H340','var(--ink)')}<text class="t2" x="240" y="212" fill="var(--muted)">answers</text>
${ar('M233 313H304V392H560','var(--ink)')}<text class="t2" x="316" y="384" fill="var(--muted)">live stream</text>
${ar('M135 342V426',RED,'7 6','ahr')}${ar('M233 459H672V414',RED,'7 6','ahr')}<text class="t2" x="252" y="450" fill="${RED}">if the connection is poor, processed afterwards</text>
${ar('M440 208V246','var(--ink)')}
${ar('M538 279H560',O5,'3 5','aho')}<text class="t2" x="342" y="346" fill="${O5}">Age settings configure</text><text class="t2" x="342" y="364" fill="${O5}">stages 2 and 3</text>
${ar('M782 255H794','var(--ink)')}${ar('M782 179H1006','var(--ink)')}<text class="t2" x="800" y="170" fill="var(--muted)">all signal streams</text>
${ar('M894 226V194H1006','var(--ink)')}${ar('M1106 208V298','var(--ink)')}
${ar('M1204 329H1226V169H1251','var(--ink)')}
${ar('M1351 198V278',TEAL,'','aht')}${ar('M1351 338V398',TEAL,'','aht')}
${ar('M1106 358V650',TEAL,'8 6','aht')}<text class="t2" x="1116" y="520" fill="${TEAL}">learns from</text><text class="t2" x="1116" y="538" fill="${TEAL}">confident cases</text>
${ar('M996 681H972',TEAL,'','aht')}${ar('M774 681H754',TEAL,'','aht')}${ar('M556 681H536',TEAL,'','aht')}
${ar('M500 650V564',TEAL,'8 6','aht')}<text class="t2" x="510" y="588" fill="${TEAL}">ships only if better on a held-out set</text>
${Object.keys(N).map(nodeSvg).join('')}</svg>`;
const ad=document.getElementById('archDetail');
function showNode(k){const n=N[k];arch.querySelectorAll('.node').forEach(g=>g.classList.toggle('on',g.dataset.k===k));
ad.innerHTML=`<div><span class="pill"></span><h3></h3><p class="d"></p></div><div><div class="lbl">Inputs</div><ul class="in"></ul><div class="lbl">Outputs</div><ul class="out"></ul></div><div>${n.tech?'<div class="lbl">Technique</div><p class="tech" style="margin:0"></p>':''}${n.pv?'<div class="lbl">Safeguard</div><p class="pv" style="margin:0"></p>':''}${!n.tech&&!n.pv?'<div class="lbl">Tip</div><p class="note" style="margin:0">Select another part of the map to compare.</p>':''}</div>`;
const pill=ad.querySelector('.pill');pill.textContent=ZN[n.z];pill.style.background=n.c;pill.style.color=(n.c===YEL||n.c===GRN)?K:'#fff';
ad.querySelector('h3').textContent=n.t;ad.querySelector('.d').textContent=n.d;if(n.tech)ad.querySelector('.tech').textContent=n.tech;if(n.pv)ad.querySelector('.pv').textContent=n.pv;
n.in.forEach(v=>{const li=document.createElement('li');li.textContent=v;ad.querySelector('.in').appendChild(li)});n.out.forEach(v=>{const li=document.createElement('li');li.textContent=v;ad.querySelector('.out').appendChild(li)})}
arch.querySelectorAll('.node').forEach(g=>{g.addEventListener('click',()=>showNode(g.dataset.k));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showNode(g.dataset.k)}})});
showNode('ev');
