"use strict";

const $=id=>document.getElementById(id);

const subjects=[
["Mathematical Physics","Arfken, Weber and Harris",[
["Vector calculus","For a smooth field the nonzero gradient points uphill. The divergence of a curl vanishes for continuous second derivatives.","div(curl F) = 0","What is the divergence of a curl?","Zero"],
["Linear algebra","Eigenvectors retain their direction under a linear transformation.","Av = λv","What is the sum of matrix eigenvalues?","Trace"],
["Complex analysis","Residues determine contour integrals around isolated poles.","∮f(z)dz = 2πi ΣRes","What is the residue of 1/z at zero?","1"],
["Differential equations","Linear homogeneous equations obey superposition.","y'' + ω²y = 0","What is the angular frequency in this equation?","ω"],
["Fourier transforms","Transforms resolve functions into frequency components.","F(k) = ∫f(x)e^(-ikx)dx","What does a Fourier transform reveal?","Frequency components"]
]],
["Classical Mechanics","Herbert Goldstein",[
["Lagrangian mechanics","Stationary action gives equations of motion.","L = T − V","What is conserved for a cyclic coordinate?","Conjugate momentum"],
["Hamiltonian mechanics","Hamiltonian dynamics uses coordinates and momenta.","dq/dt = ∂H/∂p","What generates time evolution in Hamiltonian mechanics?","Hamiltonian"],
["Central forces","A central force produces zero torque about its centre.","L = r × p","What is conserved under a central force?","Angular momentum"],
["Oscillations","A restoring force proportional to displacement gives SHM.","ω = √(k/m)","What is the period of SHM?","2π√(m/k)"],
["Relativity","The speed of light is invariant in inertial frames.","γ = 1/√(1−v²/c²)","What is the rest energy of a particle?","mc²"]
]],
["Quantum Mechanics","David Griffiths",[
["Wave functions","The squared modulus gives probability density.","∫|ψ|²dx = 1","What does |ψ|² represent?","Probability density"],
["Operators","Observables are represented by self-adjoint operators.","[x,p] = iℏ","What is the position-momentum commutator?","iℏ"],
["Uncertainty principle","Noncommuting observables obey uncertainty relations.","ΔxΔp ≥ ℏ/2","What is the minimum uncertainty product for position and momentum?","ℏ/2"],
["Harmonic oscillator","Oscillator energy levels are equally spaced.","Eₙ = ℏω(n+1/2)","What is the oscillator ground-state energy?","ℏω/2"],
["Angular momentum","Angular momentum is quantised.","L² = ℏ²l(l+1)","What is the orbital angular momentum quantum number for an s orbital?","0"]
]],
["Electromagnetic Theory","David Griffiths",[
["Electrostatics","Electric flux is related to enclosed charge.","∮E·dA = Q/ε₀","What law relates electric flux to enclosed charge?","Gauss law"],
["Magnetostatics","Magnetic monopoles are absent in classical Maxwell theory.","∇·B = 0","What is the divergence of B?","Zero"],
["Induction","Changing magnetic flux produces an EMF.","EMF = −dΦ/dt","Which law explains the negative sign?","Lenz law"],
["EM waves","Electric and magnetic fields propagate as transverse waves in vacuum.","c = 1/√(μ₀ε₀)","What is the ratio E/B for a plane wave in vacuum?","c"],
["Energy flow","The Poynting vector describes electromagnetic energy flux.","S = E × B/μ₀","What describes electromagnetic energy flux?","Poynting vector"]
]],
["Thermodynamics and Statistical Mechanics","R. K. Pathria",[
["First law","Energy is conserved in thermodynamic processes.","dU = δQ − δW","What is the internal energy change in a complete cycle?","Zero"],
["Entropy","Entropy is a thermodynamic state function.","dS = δQᵣₑᵥ/T","What quantity is constant in a reversible adiabatic process?","Entropy"],
["Canonical ensemble","A canonical system exchanges energy with a reservoir.","Z = ∑ᵢ exp(−βEᵢ)","What is β in statistical mechanics?","1/kBT"],
["Free energy","Helmholtz free energy governs equilibrium at fixed temperature and volume.","F = −kBT ln Z","Which free energy is natural at fixed T and V?","Helmholtz free energy"],
["Quantum statistics","Fermions obey the Pauli exclusion principle.","f(E) = 1/[e^((E−μ)/kBT)+1]","Which statistics describe electrons?","Fermi-Dirac"]
]],
["Electronics and Experimental Methods","Boylestad",[
["Operational amplifiers","An ideal op-amp has infinite input impedance.","Aᵥ = −R_f/R_in","What is the gain of an ideal inverting amplifier?","−Rf/Rin"],
["Diodes","A PN junction conducts preferentially in one direction.","I = Is(e^(qV/nkBT)−1)","What is a common diode application?","Rectification"],
["Transistors","A BJT can amplify electrical signals.","β = Ic/Ib","What is the common-emitter current gain called?","Beta"],
["Digital electronics","Logic gates implement Boolean operations.","Y = A·B","Which gate outputs one only when both inputs are one?","AND"],
["Measurement errors","Independent random uncertainties combine in quadrature.","σ = √(σ₁²+σ₂²)","How do independent additive random uncertainties combine?","In quadrature"]
]],
["Solid State Physics","Charles Kittel",[
["Crystal diffraction","Constructive interference occurs at Bragg angles.","2d sinθ = nλ","What law describes crystal diffraction?","Bragg law"],
["Reciprocal lattice","Reciprocal vectors describe crystal periodicity in momentum space.","G·R = 2πn","What space contains the Brillouin zone?","Reciprocal space"],
["Phonons","Phonons are quantised lattice vibrations.","E = ℏω","What is a quantum of lattice vibration?","Phonon"],
["Band theory","Electronic states form allowed and forbidden energy regions.","Eg = Ec − Ev","What separates valence and conduction bands?","Band gap"],
["Superconductivity","Superconductors exhibit zero DC resistance and magnetic flux expulsion.","Φ₀ = h/2e","What is magnetic flux expulsion called?","Meissner effect"]
]],
["Atomic and Molecular Physics","Bransden and Joachain",[
["Atomic spectra","Spectral lines arise from transitions between energy levels.","ΔE = hν","What determines photon frequency in a transition?","Energy difference"],
["Zeeman effect","Magnetic fields split atomic energy levels.","ΔE = gμB mJ B","Which field produces the Zeeman effect?","Magnetic field"],
["Stark effect","Electric fields shift or split atomic levels.","H' = −p·E","Which field produces the Stark effect?","Electric field"],
["Molecular rotation","Rigid rotors have quantised rotational energy.","EJ = ℏ²J(J+1)/2I","What is the electric-dipole rotational selection rule for a polar rigid rotor?","ΔJ = ±1"],
["Lasers","Laser amplification requires stimulated emission and population inversion.","ΔE = hν","What process produces coherent amplification?","Stimulated emission"]
]],
["Nuclear and Particle Physics","Kenneth Krane",[
["Binding energy","Nuclear binding arises from mass defect.","B = Δmc²","What produces nuclear binding energy?","Mass defect"],
["Radioactive decay","Radioactive decay follows an exponential law.","N = N₀e^(−λt)","What is the half-life?","ln(2)/λ"],
["Nuclear reactions","Reaction Q values follow mass-energy conservation.","Q = (mi−mf)c²","What does positive Q indicate?","Energy release"],
["Nuclear size","Nuclear radius approximately scales with mass number.","R = r₀A^(1/3)","How does nuclear radius scale with A?","Cube root"],
["Particle physics","Hadrons are composite particles made of quarks.","Qproton = +e","What particles mediate the strong interaction?","Gluons"]
]],
["General Aptitude","Official examination practice material",[
["Probability","For independent events, multiply probabilities.","P(A∩B) = P(A)P(B)","Probability of two heads in two fair tosses?","1/4"],
["Percentages","Percentage expresses a fraction per hundred.","Percentage = 100 × part/whole","What is 20 percent of 150?","30"],
["Arithmetic","Arithmetic sequences have constant differences.","an = a+(n−1)d","Next term in 2,5,8,11?","14"],
["Statistics","The arithmetic mean is the sum divided by count.","Mean = Σx/n","What is the mean of 2,4,6?","4"],
["Combinations","Combinations count unordered selections.","nCr = n!/[r!(n−r)!]","How many ways to choose two from four?","6"]
]]
];

const bank=subjects.flatMap((s,i)=>s[2].map((t,j)=>({
 id:i+"-"+j,
 subject:s[0],
 topic:t[0],
 note:t[1],
 formula:t[2],
 q:t[3],
 a:t[4]
})));

const fresh=()=>({
 done:{},
 notes:[],
 tasks:[],
 results:[],
 mistakes:{},
 reviews:{},
 minutes:0,
 days:[],
 pomodoros:0,
 settings:{focus:25,short:5,long:15,sound:true}
});

let state=fresh();

function today(){
 let d=new Date();
 return d.getFullYear()+"-"+
 String(d.getMonth()+1).padStart(2,"0")+"-"+
 String(d.getDate()).padStart(2,"0");
}

function activity(){
 if(!state.days.includes(today()))state.days.push(today());
 save();
}

function esc(s){
 return String(s).replace(/[&<>"']/g,c=>({
 "&":"&amp;","<":"&lt;",">":"&gt;",
 '"':"&quot;","'":"&#39;"
 })[c]);
}

let toastTimeout;
function notify(message){
 $("toast").textContent=message;
 $("toast").hidden=false;
 clearTimeout(toastTimeout);
 toastTimeout=setTimeout(()=>$("toast").hidden=true,4500);
}

const groups=[
 ["LEARNING",["Dashboard","Roadmap","Library","Syllabus","Formulas","Knowledge Map"]],
 ["PRACTICE",["Quick Recap","Adaptive","PYQs","Flashcards","Mock Tests","Study Sessions","Laboratory"]],
 ["PRODUCTIVITY",["Planner","Timer","Notes","Mistakes","Revision"]],
 ["SYSTEM",["Analytics","Readiness","Profile","Content","Backup"]]
];

const icons={
 Dashboard:"⌂",Library:"▤",Syllabus:"☷",Formulas:"∑",
 "Quick Recap":"ϟ",PYQs:"▧",Flashcards:"▣",
 "Mock Tests":"◎","Study Sessions":"◈",
 Planner:"▦",Timer:"◷",Notes:"✎",Mistakes:"⚑",
 Analytics:"▥",Backup:"⇅"
};

Object.assign(icons,{Roadmap:'↗','Knowledge Map':'⌘',Adaptive:'◒',Laboratory:'∿',Revision:'↻',Readiness:'◉',Profile:'⚙',Content:'▥'});
const pages=groups.flatMap(g=>g[1]);
let currentPage="Dashboard";

groups.forEach(g=>{
 let heading=document.createElement("div");
 heading.className="nav-group";
 heading.textContent=g[0]+'  −';
 heading.tabIndex=0;heading.setAttribute('role','button');
 heading.onclick=()=>{let hide=heading.textContent.endsWith('−');heading.textContent=g[0]+(hide?'  +':'  −');document.querySelectorAll('.nav-button').forEach(b=>{if(g[1].includes(b.dataset.page))b.hidden=hide})};
 heading.onkeydown=e=>{if(e.key==='Enter')heading.click()};
 $("nav").append(heading);
 g[1].forEach(p=>{
  let b=document.createElement("button");
  b.className="nav-button";
  b.dataset.page=p;
  b.innerHTML=`<span class="nav-icon">${icons[p]}</span>${p}`;
  b.onclick=()=>openPage(p);
  $("nav").append(b);
  let section=document.createElement("section");
  section.id="page"+pages.indexOf(p);
  $("main").append(section);
 });
});

let footer=document.createElement("footer");
footer.textContent="PHYSICS HUB   /   05.3 RC1     •     CONNECTED OBSERVATORY";
$("main").append(footer);

function toggleMenu(){if(innerWidth>700){document.body.classList.toggle("compact");return}
 $("sidebar").classList.toggle("open");
}

function panel(p){
 return $("page"+pages.indexOf(p));
}

function put(p,h){
 panel(p).innerHTML=`<h2 class="page-title">${icons[p]} ${p==="Formulas"?"Formula Handbook":p}</h2>${h}`;
}

function openPage(p){
 if(!pages.includes(p))return;
 currentPage=p;
 document.querySelectorAll("main section").forEach(s=>s.classList.remove("active"));
 panel(p).classList.add("active");
 document.querySelectorAll(".nav-button").forEach(b=>{
  b.classList.toggle("active",b.dataset.page===p);
 });
 $("sidebar").classList.remove("open");
 if(views[p])views[p]();
 if(p==="Analytics")analytics();
 if(p==="Planner")planner();
 if(p==="Mistakes")mistakes();
 if(p==="Syllabus")syllabus();
 if(p==="Timer")renderTimer();
 window.scrollTo(0,0);
}

function streak(){
 let d=new Date();
 let dateString=x=>x.getFullYear()+"-"+
 String(x.getMonth()+1).padStart(2,"0")+"-"+
 String(x.getDate()).padStart(2,"0");
 if(!state.days.includes(dateString(d)))d.setDate(d.getDate()-1);
 let count=0;
 while(state.days.includes(dateString(d))){
  count++;
  d.setDate(d.getDate()-1);
 }
 return count;
}

function metrics(){
 let completed=bank.filter(q=>state.done[q.id]).length;
 let correct=state.results.reduce((n,r)=>n+r.correct,0);
 let wrong=state.results.reduce((n,r)=>n+r.wrong,0);
 return{
  completed,
  percent:Math.round(100*completed/bank.length),
  accuracy:correct+wrong?Math.round(100*correct/(correct+wrong))+"%":"—",
  due:recallDeck.filter(q=>!state.reviews[q.id]||state.reviews[q.id]<=Date.now()).length,
  streak:streak()
 };
}

function statCard(label,value,extra=""){
 return `<div class="card stat-card">
 <small>${label}</small>
 <div class="stat">${value}</div>${extra}</div>`;
}

function filterCards(id,value){
 $(id).querySelectorAll(".card").forEach(c=>{
  c.hidden=!c.textContent.toLowerCase().includes(value.toLowerCase());
 });
}

function selector(id){
 return `<select id="${id}">
 <option value="all">All subjects</option>
 ${subjects.map(s=>`<option>${s[0]}</option>`).join("")}
 </select>`;
}

function pool(id){
 let s=$(id).value;
 return recallDeck.filter(q=>s==="all"||q.subject===s);
}

function shuffle(a){
 a=[...a];
 for(let i=a.length-1;i>0;i--){
  let j=Math.floor(Math.random()*(i+1));
  [a[i],a[j]]=[a[j],a[i]];
 }
 return a;
}

let cards=[],cardIndex=0;

function flashSetup(){
 put("Flashcards",`
 <div class="card">
  <div class="eyebrow">Active recall station</div>
  <p>Review due cards and schedule your next revision.</p>
  <div class="row">
   ${selector("flashSubject")}
   <select id="flashCount">
    <option>5</option><option>10</option><option>20</option>
   </select>
   <button class="primary" onclick="startCards()">Review Due Cards</button>
  </div>
 </div>
 <div id="flashArea"></div>`);
}

function startCards(){if(!state.quiet52)notify(greet52());
 cards=shuffle(pool("flashSubject").filter(q=>
 !state.reviews[q.id]||state.reviews[q.id]<=Date.now()))
 .slice(0,Number($("flashCount").value));
 cardIndex=0;
 showCard();
}

function showCard(){
 if(cardIndex>=cards.length){
  $("flashArea").innerHTML=`
   <div class="card flash-card">
    <div class="stat">✦</div>
    <h2>Review complete</h2>
    <p>No more due cards in this session.</p>
   </div>`;
  return;
 }
 let q=cards[cardIndex];
 $("flashArea").innerHTML=`
 <div class="card flash-card">
  <div class="eyebrow">Card ${cardIndex+1} of ${cards.length}</div>
  <progress max="${cards.length}" value="${cardIndex}"></progress>
  <p class="muted">${q.subject} · ${q.topic}</p>
  <h2>${esc(q.q)}</h2>
  <button class="primary" onclick="$('flashAnswer').hidden=false;this.hidden=true">Reveal Answer</button>
  <div id="flashAnswer" hidden>
   <div class="formula">${esc(q.a)}</div>
   <p>${q.note}</p>
   <button onclick="rateCard(1)">Again · Tomorrow</button>
   <button onclick="rateCard(3)">Good · 3 days</button>
   <button onclick="rateCard(7)">Easy · 7 days</button>
  </div>
 </div>`;
}

function rateCard(days){
 if(cardIndex>=cards.length)return;
 state.reviews[cards[cardIndex].id]=Date.now()+days*86400000;
 activity();
 cardIndex++;
 showCard();
}

function planner(){
 put("Planner",`
 <div class="card">
  <div class="eyebrow">Set a new mission</div>
  <p><input id="taskText" style="width:100%" placeholder="What would you like to study?"></p>
  <div class="row">
   <input id="taskDate" type="date" value="${today()}">
   <select id="taskPeriod">
    <option>Daily</option>
    <option>Weekly</option>
    <option>Monthly</option>
   </select>
   <button class="primary" onclick="addTask()">Add Target</button>
  </div>
 </div>
 <div class="section-heading"><h2>Your targets</h2></div>
 ${state.tasks.length?state.tasks.map((t,i)=>`
 <div class="card">
  <label>
   <input type="checkbox" ${t.done?"checked":""}
    onchange="state.tasks[${i}].done=this.checked;activity();planner()">
   <span style="${t.done?"text-decoration:line-through;opacity:.6":""}">${esc(t.text)}</span>
  </label>
  <p><small>${esc(t.period)} · ${esc(t.date)}</small></p>
  <button class="danger" onclick="state.tasks.splice(${i},1);save();planner()">Remove</button>
 </div>`).join(""):"<p class='muted'>No study targets added yet.</p>"}`);
}

function addTask(){
 let text=$("taskText").value.trim();
 if(!text)return;
 state.tasks.push({
  text,
  date:$("taskDate").value||today(),
  period:$("taskPeriod").value,
  done:false
 });
 save();
 planner();
 notify("Study target added.");
}

/* POMODORO TIMER */

let timerMode="Focus";
let timerLeft=state.settings.focus*60;
let timerRunning=false;
let timerEnd=0;
let timerInterval=null;
let focusElapsed=0;
let lastTick=0;
let audioContext=null;

function formatTime(seconds){
 seconds=Math.max(0,Math.ceil(seconds));
 return String(Math.floor(seconds/60)).padStart(2,"0")+":"+
 String(seconds%60).padStart(2,"0");
}

function durationFor(mode){
 return mode==="Focus"?state.settings.focus:
 mode==="Short Break"?state.settings.short:state.settings.long;
}

function timerPage(){
 put("Timer",`
 <div class="card timer-center">
  <div class="eyebrow">Focus station / Pomodoro</div>
  <div class="row" style="justify-content:center;margin-top:20px">
   <button onclick="selectMode('Focus')">Focus</button>
   <button onclick="selectMode('Short Break')">Short Break</button>
   <button onclick="selectMode('Long Break')">Long Break</button>
  </div>
  <h3 id="timerMode" style="margin-top:25px">Focus</h3>
  <div class="timer-large" id="timerDisplay">25:00</div>
  <progress id="timerProgress" max="1500" value="0"></progress>
  <div class="rounds" id="rounds"></div>
  <p id="timerStatus" class="muted">Ready to focus</p>
  <div class="row" style="justify-content:center">
   <button class="primary" id="timerPlay" onclick="toggleTimer()">▶ Start</button>
   <button onclick="resetTimer()">↺ Reset</button>
  </div>
 </div>
 <div class="card">
  <h3>Timer settings</h3>
  <div class="grid">
   <label>Focus duration (min)<br>
    <input id="focusDuration" type="number" min="1" max="180" value="${state.settings.focus}">
   </label>
   <label>Short break (min)<br>
    <input id="shortDuration" type="number" min="1" max="60" value="${state.settings.short}">
   </label>
   <label>Long break (min)<br>
    <input id="longDuration" type="number" min="1" max="90" value="${state.settings.long}">
   </label>
  </div>
  <label><input type="checkbox" id="soundSetting" ${state.settings.sound?"checked":""}>Sound notifications</label>
  <button onclick="saveTimerSettings()">Save Settings</button>
  <p class="muted">A long break follows every four completed focus sessions. Start each new session manually.</p>
 </div>
 <div class="card">
  <h3>How Pomodoro works</h3>
  <p>Focus on one task, take a short break, then repeat. After four focus sessions, take a longer break. Your focus minutes are automatically recorded.</p>
  <p class="muted">Keep this browser tab open. The timer remains available while navigating within Physics Hub.</p>
 </div>`);
 renderTimer();
}

function renderTimer(){
 $("miniTimer").textContent=formatTime(timerLeft);
 $("miniMode").textContent=timerMode.toUpperCase();
 $("miniPlay").textContent=timerRunning?"Ⅱ":"▶";

 if($("timerDisplay")){
  $("timerDisplay").textContent=formatTime(timerLeft);
  $("timerMode").textContent=timerMode;
  $("timerPlay").textContent=timerRunning?"Ⅱ Pause":"▶ Start";
  $("timerStatus").textContent=timerRunning?
   "Session in progress":"Ready when you are";
  let total=durationFor(timerMode)*60;
  $("timerDisplay").style.setProperty("--elapsed",(100-100*timerLeft/total)+"%");
  $("timerProgress").max=total;
  $("timerProgress").value=Math.max(0,total-timerLeft);
  $("rounds").innerHTML=Array.from({length:4},(_,i)=>
   `<span class="round ${i<state.pomodoros%4?"filled":""}"></span>`).join("");
 }
}

function unlockAudio(){
 if(!state.settings.sound)return;
 try{
  if(!audioContext){
   let AC=window.AudioContext||window.webkitAudioContext;
   if(AC)audioContext=new AC();
  }
  if(audioContext&&audioContext.state==="suspended"){
   audioContext.resume().catch(()=>{});
  }
 }catch(e){}
}

function beep(){
 if(!state.settings.sound||!audioContext)return;
 try{
  [660,880,1040].forEach((frequency,i)=>{
   let oscillator=audioContext.createOscillator();
   let gain=audioContext.createGain();
   oscillator.type="square";
   oscillator.frequency.value=frequency;
   gain.gain.value=.035;
   oscillator.connect(gain);
   gain.connect(audioContext.destination);
   let start=audioContext.currentTime+i*.18;
   oscillator.start(start);
   oscillator.stop(start+.13);
  });
 }catch(e){}
}

function selectMode(mode){
 if(timerRunning&&!confirm("Switch the current timer session?"))return;
 pauseTimer();
 timerMode=mode;
 timerLeft=durationFor(mode)*60;
 renderTimer();
}

function startTimer(){
 if(timerRunning)return;
 if(timerMode==='Focus'&&timerLeft===durationFor(timerMode)*60&&!state.quiet52)notify(greet52());
 unlockAudio();
 if(timerLeft<=0)timerLeft=durationFor(timerMode)*60;
 timerRunning=true;
 timerEnd=Date.now()+timerLeft*1000;
 lastTick=Date.now();
 timerInterval=setInterval(timerTick,200);
 renderTimer();
}

function timerTick(){
 if(!timerRunning)return;
 let now=Date.now();
 if(timerMode==="Focus"){
  focusElapsed+=Math.max(0,Math.min(now,timerEnd)-lastTick);
  if(focusElapsed>=60000){
   state.focusLog[today()]=(state.focusLog[today()]||0)+Math.floor(focusElapsed/60000);state.minutes+=Math.floor(focusElapsed/60000);
   focusElapsed%=60000;
   activity();
   if(currentPage==="Dashboard")dashboard();
  }
 }
 lastTick=now;
 timerLeft=Math.max(0,Math.ceil((timerEnd-now)/1000));
 renderTimer();
 if(timerLeft===0)completeTimer();
}

function pauseTimer(){
 if(timerRunning){
  timerTick();
  if(timerRunning){
   clearInterval(timerInterval);
   timerRunning=false;
  }
 }
 renderTimer();
}

function toggleTimer(){
 timerRunning?pauseTimer():startTimer();
}

function resetTimer(){
 pauseTimer();
 timerLeft=durationFor(timerMode)*60;
 renderTimer();
}

function completeTimer(){
 clearInterval(timerInterval);
 timerRunning=false;
 beep();

 if(timerMode==="Focus"){
  state.pomodoros++;
  activity();
  timerMode=state.pomodoros%4===0?"Long Break":"Short Break";
  notify("Focus mission complete! Time for a "+timerMode.toLowerCase()+".");
 }else{
  timerMode="Focus";
  notify("Break complete. Ready for your next mission?");
 }

 timerLeft=durationFor(timerMode)*60;
 renderTimer();
 if(currentPage==="Dashboard")dashboard();
 if(currentPage==="Analytics")analytics();
}

function saveTimerSettings(){
 if(timerRunning){
  notify("Pause the timer before changing durations.");
  return;
 }
 state.settings={
  focus:Math.min(180,Math.max(1,Math.round(Number($("focusDuration").value)||25))),
  short:Math.min(60,Math.max(1,Math.round(Number($("shortDuration").value)||5))),
  long:Math.min(90,Math.max(1,Math.round(Number($("longDuration").value)||15))),
  sound:$("soundSetting").checked
 };
 save();
 timerLeft=durationFor(timerMode)*60;
 timerPage();
 notify("Pomodoro settings saved.");
}

/* PERSONAL NOTES */

let editing=-1;

function notes(){
 put("Notes",`
 <div class="card">
  <div class="eyebrow">Personal knowledge archive · stored on this device only</div>
  ${selector("noteSubject")}<p><input id="noteTitle" style="width:100%" placeholder="Note title"></p>
  <textarea id="noteText" placeholder="Write your concepts, derivations or revision notes here..."></textarea>
  <p><button class="primary" id="saveNoteButton" onclick="addNote()">Save Note</button>
  <button onclick="editing=-1;notes()">Clear</button></p>
 </div>
 <input class="search" placeholder="Search your notes..." oninput="filterCards('noteList',this.value)">
 <div id="noteList">
 ${state.notes.map((n,i)=>`
 <div class="card">
  <small>${esc(n.subject||"all")} · ${esc(n.date)} ${n.star?" · ★ Bookmarked":""}</small>
  <h3 style="margin-top:12px">${esc(n.title)}</h3>
  <pre>${esc(n.text)}</pre>
  <div class="row">
   <button onclick="bookmarkNote(${i})">${n.star?"★ Remove Bookmark":"☆ Bookmark"}</button>
   <button onclick="editNote(${i})">Edit</button>
   <button class="danger" onclick="deleteNote(${i})">Delete</button>
  </div>
 </div>`).join("")}
 </div>`);
}

function bookmarkNote(i){
 state.notes[i].star=!state.notes[i].star;
 save();
 editing=-1;
 notes();
}

function deleteNote(i){
 if(confirm("Delete this note?")){
  state.notes.splice(i,1);
  editing=-1;
  save();
  notes();
 }
}

function editNote(i){
 editing=i;$("noteSubject").value=state.notes[i].subject||"all";
 $("noteTitle").value=state.notes[i].title;
 $("noteText").value=state.notes[i].text;
 $("saveNoteButton").textContent="Update Note";
 window.scrollTo(0,0);
}

function addNote(){
 let text=$("noteText").value.trim();
 if(!text)return;
 let n={
  subject:$('noteSubject').value,
  title:$("noteTitle").value.trim()||"Untitled",
  text,date:today(),
  star:editing>=0?state.notes[editing].star:false
 };
 if(editing>=0)state.notes[editing]=n;
 else state.notes.unshift(n);
 editing=-1;
 activity();
 notes();
 notify("Note saved.");
}

/* PROGRESS ANALYTICS */

function backup(){
 let blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
 let url=URL.createObjectURL(blob);
 let a=document.createElement("a");
 a.href=url;
 a.download="PhysicsHubV53-backup-"+today()+".json";
 document.body.append(a);
 a.click();
 a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}


const wrong=`One|A constant vector|The Laplacian of the potential
Determinant|Rank|Largest diagonal entry
0|−1|2πi
ω²|2πω|1/ω
Only its maximum|Only its mean|Only its zeros
Generalized velocity|Kinetic energy|Generalized coordinate
Lagrangian|Action|Linear momentum
Linear momentum|Radial speed|Kinetic energy
2π√(k/m)|π√(m/k)|√(m/k)
mc|mc²/2|2mc²
Probability amplitude|Probability current|Phase
−iℏ|0|iℏ/2
ℏ|0|2ℏ
ℏω|0|3ℏω/2
1|2|3
Faraday law|Ampère law|Coulomb force law
μ₀J|ρ/ε₀|−∂B/∂t
Gauss law|Ohm law|Biot–Savart law
1/c|c²|1
Electric displacement|Vector potential|Magnetic induction
Net heat input in every cycle|Net work in every cycle|Always positive
Temperature|Pressure|Enthalpy
kBT|T/kB|kB/T
Gibbs energy|Enthalpy|Internal energy
Bose–Einstein|Rayleigh–Jeans|Planck photon distribution
Rf/Rin|1+Rf/Rin|−Rin/Rf
Linear voltage gain by a passive ideal diode alone|Magnetic shielding|DC energy storage in an ideal diode
Alpha|Transconductance|Output resistance
OR|XOR|NAND
Linearly in all cases|By subtraction|By multiplying
Snell law|Malus law|Beer law
Real space|Time domain|Spin space
Photon|Magnon|Exciton
Fermi velocity|Work function|Mobility
Hall effect|Zeeman effect|Stark effect
Sum of energies|Lower energy alone|Photon intensity
Electric field|Gravitational field|Pressure alone
Magnetic field|Gravitational field|Temperature alone
ΔJ = 0 only|ΔJ = ±2|ΔJ = ±3
Spontaneous emission|Absorption|Nonradiative decay
Mass number alone|Charge number alone|Nuclear radius alone
λ ln 2|1/λ|λ/ln 2
Energy absorption|Zero kinetic energy|No change in rest mass
Square root|Linear|Inverse cube root
Photons|W bosons|Gravitons
1/2|3/4|1/8
15|20|45
12|13|15
2|3|6
4|8|12`.split('\n');
const hints=`Mixed partial derivatives cancel in pairs for a smooth field.
Count algebraic multiplicities. The coefficient of the next-to-leading term gives the sum.
Read the coefficient of z⁻¹ in the Laurent expansion.
Compare with a cosine solution for positive ω.
The complex coefficients describe the amplitude and phase of each frequency.
If ∂L/∂q vanishes, the Euler–Lagrange equation gives dp/dt = 0.
Both canonical equations follow from derivatives of the same function.
Torque r × F vanishes because the vectors are parallel.
Use T = 2π/ω with k and m positive.
Set momentum to zero in E² = p²c² + m²c⁴.
Integrate this quantity over a region to obtain probability.
Apply xp − px to a test function using p = −iℏ∂ₓ.
A minimum-uncertainty Gaussian saturates the bound.
Substitute n = 0. The zero-point term remains.
The sequence s, p, d begins at ℓ = 0.
Use a closed surface and include only charge inside it.
The net magnetic flux through every closed surface vanishes.
The induced response opposes the flux change.
Use E = cB for the field magnitudes.
In vacuum take the cross product of E and H.
Internal energy is a state function, even when net heat is nonzero.
For a reversible path δQ = T dS and adiabatic means δQ = 0.
The exponent βE is dimensionless, so β = 1/(kBT).
For fixed particle number take U − TS. Its differential is −S dT − p dV.
Electrons have half-integer spin and obey exclusion.
Apply current balance at the virtual ground with negative feedback in linear operation.
Asymmetric conduction allows one half-cycle to pass.
Divide collector current by base current.
The truth table gives 0,0,0,1 in binary input order.
Add variances of independent additive errors before taking a square root.
The extra path across adjacent lattice planes is 2d sin θ.
This zone is the Wigner–Seitz cell of the reciprocal lattice.
Each normal mode gains ℏω for one excitation.
Subtract the valence maximum from the conduction minimum in a semiconductor.
A superconductor below its critical field excludes bulk magnetic flux.
Divide the magnitude of the transition energy by h.
The magnetic moment couples to the external field.
The electric dipole couples to the external field.
A dipole photon connects adjacent rotational levels of a polar rigid rotor.
An incident photon induces radiation in the same mode.
Compare separated nucleon masses with the bound nuclear mass.
Set N/N₀ = 1/2 and take a logarithm.
When initial rest mass exceeds final rest mass the difference becomes available energy.
Nearly constant nuclear density means volume scales as A.
The gauge bosons of QCD couple to colour charge.
Independent tosses give (1/2) × (1/2).
Multiply 150 by 0.20.
The common difference is 3.
Add 12 and divide by 3.
Divide 4 × 3 by 2 because order does not matter.`.split('\n');
bank[3].q="For y″ + ω²y = 0 with ω > 0, what is the angular frequency?";
bank[12].q="What is the lower bound on Δx Δpₓ?";
bank[17].q="Which law fixes the opposition sign in electromagnetic induction?";
bank[22].a="1/(kBT)";
bank[32].q="What is one quantum of a lattice vibration called?";
bank[40].a='Mass defect (sum of free nucleon masses minus nuclear mass)';bank[40].q="Which mass difference determines nuclear binding energy?";
bank[46].q="What is 20% of 150?";
bank[47].q="Next term of the arithmetic progression 2, 5, 8, 11?";
bank.forEach((q,i)=>Object.assign(q,{i,s:Math.floor(i/5),level:1,h:hints[i],bad:wrong[i].split('|'),solution:hints[i],uid:q.id}));
const paths=[1,8,13,15,22,25,30,38,41,45];
// Each row gives a problem, exact result, approach and worked reasoning.
function variations(s,n){
let a=n+1,b=n+2;
return [
[
[`A diagonal matrix has entries ${n}, ${a}. Find its determinant.`,n*a,'Use the product of eigenvalues.',`det A = ${n} × ${a} = ${n*a}.`],
[`A 2×2 matrix has trace ${2*n+1} and determinant ${n*a}. Find its larger eigenvalue.`,a,'Factor the characteristic polynomial.',`λ² − ${2*n+1}λ + ${n*a} = (λ − ${n})(λ − ${a}).`],
[`A matrix has trace ${2*n+1}, determinant ${n*a} and order 2. Find tr(A²).`,n*n+a*a,'Expand the square of the trace.',`tr(A²) = tr(A)² − 2 det A = ${(2*n+1)**2} − ${2*n*a}.`],
[`Let A = [[${n},1],[0,${n}]]. Find the upper-right entry of A⁴.`,4*n**3,'Write A as a scalar plus a nilpotent matrix.',`N² = 0, so A⁴ = ${n**4}I + 4 × ${n}³ N.`]
],[
[`A spring with k = ${n*n} N/m carries 1 kg. Find ω in rad/s.`,n,'Use the spring angular frequency.',`√(k/m) = √${n*n}.`],
[`At x = ${n} cm a harmonic oscillator of amplitude ${2*n} cm has speed v. Find K/E.`,.75,'Compare potential and total energy.', 'K/E = 1 − (x/A)² = 1 − 1/4.'],
[`For x″ + ${2*n}x′ + ${n*n+9}x = 0 find the damped angular frequency.`,3,'Separate damping from the natural frequency.',`ωd² = ${n*n+9} − ${n*n} = 9.`],
[`Two unit masses each have a wall spring of stiffness ${n*n} and share a spring of stiffness ${2*n+2}. Find the higher angular frequency in SI units.`,b,'In the antisymmetric mode the coupling spring stretches twice as far.',`ω² = k + 2κ = ${n*n} + ${4*n+4} = ${b*b}.`]
],[
[`Find E for oscillator state n = ${n} in units of ℏω.`,n+.5,'Include zero-point energy.',`E/(ℏω) = ${n} + 1/2.`],
[`An oscillator in state ${n} drops to state 1. Find released energy in ℏω units.`,n-1,'Zero-point terms cancel.',`(${n}+1/2) − (1+1/2) = ${n-1}.`],
[`In oscillator state ${n}, find ⟨x²⟩ in units of ℏ/(2mω).`,2*n+1,'Expand (a + a†)².',`Only aa† and a†a survive. Their sum is ${a} + ${n}.`],
[`For H′ = εℏω(a + a†)², find the squared modulus of the n → n+2 matrix element in units of (εℏω)² for n = ${n}.`,a*b,'Only the double creation term connects the two states.',`The amplitude is √[(n+1)(n+2)]. Squaring gives ${a} × ${b}.`]
],[
[`A closed surface encloses ${n} C. Find ε₀ times outward electric flux in coulombs.`,n,'Integrate Gauss’s law.', 'Only the enclosed charge contributes.'],
[`A uniformly charged solid sphere carries ${8*n} nC. Find the enclosed charge at R/2 in nC.`,n,'Use a volume ratio.',`Qenc = ${8*n}/8 nC.`],
[`A point charge of ${6*n} nC is at a cube centre. Find ε₀ times flux through one face in nC.`,n,'All six faces are equivalent.',`Divide ${6*n} by 6.`],
[`Inside a sphere ρ = Cr² with total charge ${32*n} nC. Find ε₀ times flux at R/2 in nC.`,n,'The spherical volume element contributes two more powers of r.',`Integrating r⁴ gives Q(r) ∝ r⁵. Use ${32*n}/32.`]
],[
[`There are ${n} degenerate states at zero energy and no others. Find Z.`,n,'Each state has weight one.', 'Sum the unit weights.'],
[`A level has degeneracy ${2*n} and βE = ln 2. Find its contribution to Z.`,n,'Multiply the weight by degeneracy.',`${2*n} exp(−ln 2) = ${n}.`],
[`There are ${n} ground states at 0 and ${2*n} states at ε, with βε = ln 2. Find ⟨E⟩/ε.`,.5,'Compare total weights of the levels.',`Both weights equal ${n}. The excited fraction is 1/2.`],
[`A two-level gas of ${4*n} independent distinguishable spins has equal level populations at infinite temperature. Find Var(total energy)/ε² for gap ε.`,n,'Independent variances add.',`Each energy is a Bernoulli variable scaled by ε, so variance is ${4*n} × ε²/4.`]
],[
[`Ideal inverting amplifier, Rf = ${n} kΩ, Rin = 1 kΩ. Find gain.`,-n,'Check polarity.',`−${n}/1.`],
[`Ideal non-inverting amplifier has Rf/Rg = ${n}. Find gain.`,a,'Include the unity term.',`1 + ${n}.`],
[`An ideal inverting summer has inputs 1 V and 2 V, input resistors 1 and 2 kΩ and feedback ${n} kΩ. Find output in volts with adequate rails.`,-2*n,'Sum the input currents.',`Each supplies 1 mA. Output is −2 × ${n} V.`],
[`An ideal inverting integrator with RC = 1 s starts at 0 V and receives Vin = 2t V for ${n} s. With adequate rails find Vout in volts.`,-n*n,'Integrate the ramp and invert.',`−∫2t dt from 0 to ${n} gives −${n*n} V.`]
],[
[`First-order Bragg reflection at θ = 30° with d = ${n} Å. Find λ in Å.`,n,'Use sin 30° = 1/2.',`λ = 2 × ${n} × 0.5.`],
[`A cubic crystal has a = ${2*n} Å. Find d₂₀₀ in Å.`,n,'Use the cubic spacing law.',`d = a/√(4+0+0) = ${n} Å.`],
[`Cubic lattice constant ${3*n} Å. Find the first-order wavelength for (221) at θ = 30° in Å.`,n,'Combine the spacing and diffraction equations.', '√(4+4+1) = 3. Here λ = d = a/3.'],
[`For an FCC monatomic powder with a = ${2*n} Å and λ = ${n} Å, find 16 sin²θ for the first allowed low-angle peak.`,3,'FCC indices must have the same parity.', 'First is (111). sin²θ = 3λ²/(4a²) = 3/16.']
],[
[`For rotor E = BJ(J+1), find E/B at J = ${n}.`,n*a,'Multiply adjacent integers.',`${n} × ${a}.`],
[`Find the degeneracy of rotor level J = ${n}, ignoring spin.`,2*n+1,'Count magnetic projections.',`From −${n} to +${n} inclusive gives 2J+1.`],
[`A rigid polar rotor absorbs from J = ${n}. Find the photon energy in units of B.`,2*a,'Use ΔJ = +1.',`E(J+1) − E(J) = 2B(J+1) = ${2*a}B.`],
[`Rotor isotopic substitution doubles reduced mass at fixed bond length. For absorption from J = ${n}, find new line energy in units of the original B.`,a,'Find how inertia changes.',`B halves. New line = 2(B/2)(${n}+1).`]
],[
[`After one half-life, how many of ${2*n} million nuclei remain on average, in millions?`,n,'Divide by two.',`${2*n}/2.`],
[`A sample falls to 1/8 activity in ${3*n} h. Find half-life in hours.`,n,'Count halvings.',`1/8 = 2⁻³. Divide ${3*n} by 3.`],
[`Two independent decay channels have partial half-lives ${2*n} h each. Find effective half-life in hours.`,n,'Add rates, not half-lives.', '1/T = 1/T₁ + 1/T₂, so T = T₁/2.'],
[`Initially ${4*n} million parents and no daughters. Parent rate λ, daughter rate 2λ, unit branching. Find daughters in millions after one parent half-life.`,n,'Solve dD/dt + 2λD = λP₀ exp(−λt).',`D = P₀(e⁻ˡᵗ − e⁻²ˡᵗ) = ${4*n}(1/2 − 1/4) million.`]
],[
[`One winning ticket among ${n} tickets. Find the reciprocal of the win probability.`,n,'All outcomes are equally likely.', 'P = 1/N.'],
[`A fair coin is tossed ${n} times. Find the reciprocal of the probability of all heads.`,2**n,'Multiply independent probabilities.',`The reciprocal is 2^${n}.`],
[`Choose two from ${b} people. How many distinct pairs?`,a*b/2,'Order is irrelevant.',`${b} × ${a} / 2.`],
[`A fair coin is tossed ${b} times. Given exactly one head, find the reciprocal probability it is in the first two positions.`,b/2,'Condition on the possible head positions.',`Two favourable positions among ${b}. Invert 2/${b}.`]
]][s]}
function generate(s,l,n){
let [q,v,h,solution]=variations(s,n)[l-2],base=bank[paths[s]];
return {...base,level:l,q,a:String(v),h,solution,bad:[...new Set([[2*v,v/2,-v],[v+n,v-n,v*n],[v-1,v+1,v*2],[n,n+1,n*n]][(n+l+s)%4].concat([v-2,v+3,v-1,v+1]))].filter(z=>z!==v).slice(0,3).map(String),uid:'v'+s+'-'+l+'-'+n}
}
let questions=bank.concat(paths.flatMap((_,s)=>[2,3,4,5].flatMap(l=>Array.from({length:9},(_,i)=>generate(s,l,i+2)))));


const exams=['CSIR NET JRF','GATE PH','JEST'],dayMS=86400000;
function init(d){
if(!d||!['notes','tasks','results','days'].every(k=>Array.isArray(d[k]))||!['done','mistakes','reviews'].every(k=>d[k]&&typeof d[k]=='object'))throw Error();
let v={...fresh(),profile:{hours:1.5,days:[1,2,3,4,5,6],dates:[],confidence:[],degree:'Physics',level:1},seen:{},stars:{},focusLog:{},history:[],errors:{},packs:[],...d};
v.settings={...fresh().settings,...d.settings};
for(let k of ['short','long','focus'])v.settings[k]=Math.max(1,Math.min(180,Math.round(+v.settings[k]||25)));
if(!Array.isArray(v.history)||!Array.isArray(v.packs)||!Array.isArray(v.profile?.days)||!v.profile.days.length||!v.profile.dates||!v.profile.confidence||!v.results.every(r=>[r.correct,r.wrong,r.total,r.score].every(Number.isFinite))||!Number.isFinite(v.minutes)||!Number.isInteger(v.pomodoros))throw Error();
v.packs.forEach(validatePack);
v.archivedPacks??=[];v.archivedPacks.forEach(validatePack);
if(!Number.isFinite(v.profile.hours)||![1,2,3].includes(v.profile.level)||!v.history.every(x=>Number.isInteger(x.i)&&bank[x.i]&&Number.isFinite(x.time))||!v.tasks.every(t=>typeof t.date==='string')||!v.notes.every(t=>typeof t.text==='string')||!v.days.every(x=>typeof x==='string')||!Object.values(v.focusLog).every(Number.isFinite))throw Error();
if(v.run){let r=v.run,ids=new Set([...original.map(q=>q.uid),...[...v.packs,...v.archivedPacks].flatMap(p=>p.items.map((_,i)=>'pack_'+p.id+'_'+p.version+'_'+i))]);
if(!['Adaptive','Mock Tests','Quick Recap','Study Sessions'].includes(r.page)||!Number.isInteger(r.j)||!r.rows[r.j]||!r.rows.every(t=>ids.has(t.uid)&&t.options.every(Number.isInteger)&&Number.isFinite(t.marks)&&Number.isFinite(t.loss)&&Number.isFinite(t.cap)))throw Error()}
return v}
function save(){return Hub.save(state)}
const lessons=[[0, "Flux through a closed surface", "Partial derivatives", "Imagine a tiny box in moving water. Flow entering one face cancels equal flow leaving the opposite face. Divergence measures the leftover outward flow per unit volume.", "∮ F·dS = ∫ (∇·F) dV", "Across the x faces, the difference in Fₓ is approximately ∂ₓFₓ Δx. Multiply by Δy Δz. Add the other faces and divide by volume. When small boxes are joined, internal faces cancel. Use an outward normal and a smooth field throughout the volume.", "For F=(x,y,z) the divergence is 3. Inside a sphere of radius 2 the volume is 32π/3. Multiply to get 32π outward flux.", "A singularity inside the surface can invalidate the smooth-field argument.", [["What is the divergence of (xy,yz,zx) at (1,2,3)?", "6", "0", "3", "11", "Differentiate each component along its own axis.", "The three derivatives are y, z and x. Their sum at the point is 2+3+1=6."], ["Find the outward flux of (2x,−y,3z) through a closed cube of side 2.", "32", "16", "24", "0", "Compute the constant divergence first.", "The divergence is 2−1+3=4. The cube encloses 8 volume units, so the flux is 4×8=32."]]], [1, "Finding natural directions", "2 × 2 determinants", "A matrix can stretch a vector and change its direction. A nonzero eigenvector stays on the same line. Such directions let us split coupled motions into simpler independent modes.", "Av = λv   ·   det(A − λI) = 0", "Move λv to the left. The homogeneous system needs a nonzero solution, so its matrix must be singular. For a 2 × 2 matrix the determinant expands to λ² − tr(A)λ + det(A).", "For rows (3,1) and (1,3), solve (3−λ)²−1=0 to get 4 and 2. Substitution gives directions (1,1) and (1,−1). Divide each by √2 for unit length.", "A repeated root need not supply independent eigenvectors.", [["A matrix has rows (2,1) and (1,2). Which eigenvalue belongs to (1,−1)?", "1", "2", "3", "−1", "Multiply the matrix by the given column.", "The first entry is 2−1=1 and the second is 1−2=−1. The vector is unchanged, giving λ=1."], ["A 2 × 2 matrix has rows (5,1) and (0,5). How many independent eigenvectors exist?", "1", "0", "2", "5", "Find the null space after subtracting 5I.", "Both roots are 5. The equation forces the second component to vanish, leaving only multiples of (1,0). The matrix cannot be diagonalised."]]], [2, "Choosing the poles that count", "Complex numbers and factorisation", "Integrating around a closed curve detects the coefficient of the inverse first power at enclosed singularities. First draw the contour and locate the poles. Assume a counterclockwise simple contour with no pole on it.", "∮ f(z) dz = 2πi Σ Res(f,a)", "On a circle z−a = r exp(iθ), the term 1/(z−a) times dz becomes i dθ. All other integer powers integrate to zero over one turn. For a simple pole, cancel its factor and evaluate the remainder at a.", "Integrate 1/[(z−1)(z−4)] around a circle of radius 2 centred at zero. Only 1 lies inside. The residue is 1/(1−4)=−1/3, giving −2πi/3.", "Reversing orientation changes the sign.", [["What is the residue of z/(z−2) at 2?", "2", "1", "0", "−2", "Remove the simple pole factor.", "Multiplication by z−2 leaves z. Its limit at 2 is 2."], ["Integrate exp(z)/z² around the clockwise unit circle.", "−2πi", "2πi", "0", "−πi", "Find the inverse first power in the series.", "Divide 1+z+z²/2+… by z². The residue is 1. A clockwise turn contributes −2πi."]]], [3, "Relaxation towards equilibrium", "Exponentials and separation of variables", "A warm body in a cooler room loses heat fastest at the start. In a linear model the rate is proportional to the remaining temperature difference. The difference decays even when the final temperature is nonzero.", "T(t) = Tₑ + (T₀ − Tₑ) exp(−kt)", "For constant ambient Tₑ and positive k set u=T−Tₑ. Then du/dt=−ku. Integration gives ln(abs(u/u₀))=−kt for nonzero initial difference. Restore Tₑ. If u₀=0 the solution is constant.", "Tea cools from 80°C to 50°C in a 20°C room in 10 minutes. The difference falls from 60 to 30. After another 10 minutes it is 15, so the tea reaches 35°C.", "Apply decay to the difference from equilibrium.", [["Solve y′+2y=6 with y(0)=3.", "3", "3 exp(−2t)", "6", "6t+3", "Try a constant solution.", "At equilibrium 2y=6, giving y=3. The initial condition already matches, so no transient remains."], ["A sensor moves from 0 towards 12 with first-order relaxation. At 4 s it reads 9. What is its reading at 8 s?", "11.25", "10.5", "12", "9.75", "Track the unfilled gap.", "The gap shrinks from 12 to 3, a factor of 1/4. After four more seconds the gap is 0.75. Subtract from 12."]]], [4, "Reading a frequency spectrum", "Euler’s identity and integration", "Each frequency component is a projection onto a complex sinusoid. Our convention uses angular frequency ω and a negative sign in the forward exponential. At zero frequency, the transform measures signed area.", "F(ω) = ∫ f(t) exp(−iωt) dt", "For a unit pulse on [−a,a], the sine part is odd and integrates to zero. Integrate twice the cosine from 0 to a. This gives 2 sin(ωa)/ω. The limit at zero equals 2a.", "A pulse of width 4 s has a=2 s. Its first positive zero occurs at ωa=π, hence ω=π/2 rad/s. A wider pulse has a narrower central peak.", "Cycles per second and angular frequency differ by 2π.", [["What is F(0) for a height-3 pulse lasting 2 seconds?", "6", "3", "0", "1.5", "Set the exponential to one.", "At zero angular frequency only the area remains. Height times duration gives 3×2=6."], ["How does delaying a signal by τ change F(ω) under the negative-sign convention?", "Multiply by exp(−iωτ)", "Multiply by exp(iωτ)", "Shift ω by τ", "Divide by τ", "Set u=t−τ.", "Substitute t=u+τ. The exponential splits into a factor independent of u and the original kernel. The extra phase is −ωτ and magnitude is preserved."]]], [8, "Small oscillations near a minimum", "Taylor expansion", "A stable equilibrium with positive curvature acts locally like a spring. The value of potential energy at the minimum sets the energy reference. Its curvature sets the restoring force.", "ω² = U″(x₀)/m", "Write x=x₀+ξ. The linear potential term vanishes since U′(x₀)=0. Keep the quadratic term U″ξ²/2. Its negative gradient yields mξ″=−U″ξ.", "For U=4x²+7 in SI units and m=2 kg, U″=8 N/m. Thus ω=√(8/2)=2 rad/s and the period is π seconds.", "A flat minimum with zero curvature needs higher-order terms.", [["A spring oscillator doubles its mass at fixed stiffness. What happens to its period?", "Multiplies by √2", "Doubles", "Halves", "Unchanged", "Period is inversely proportional to angular frequency.", "T=2π√(m/k). Replacing m by 2m multiplies T by √2."], ["For U=x⁴−2x² and unit mass in scaled units, what is the small-oscillation frequency at x=1 in radians per time unit?", "√8", "2", "4", "0", "Differentiate twice at the stated point.", "U′=4x³−4x vanishes at 1. U″=12x²−4 equals 8 there. Taking the square root gives √8."]]], [13, "Why the ground state has energy", "Oscillations and operator products", "A quantum oscillator cannot have both position and momentum sharply fixed at zero. Its lowest allowed energy remains positive. Ladder operators connect adjacent stationary states.", "Eₙ = ℏω(n + ½),  n = 0,1,…", "Define a=(mωx+ip)/√(2mℏω). Expand a†a using [x,p]=iℏ to get H/(ℏω)−½. Since a†a is nonnegative and a annihilates the ground state, E₀=ℏω/2. Each raising operation adds ℏω.", "For ℏω=4 meV the ground energy is 2 meV and n=2 has 10 meV. The energy difference is 8 meV.", "Energy differences cancel the common zero-point term.", [["What is E₁/E₀ for a one-dimensional quantum harmonic oscillator?", "3", "2", "1", "1.5", "Start numbering at zero.", "Divide 3ℏω/2 by ℏω/2. The ratio is 3."], ["An oscillator has equal probabilities for n=0 and n=3. What is its mean energy in units of ℏω?", "2", "1.5", "3.5", "4", "Average the possible energy readings.", "The readings are 0.5 and 3.5. Their equal-weight mean is 2, even though 2 is not a possible single reading."]]], [15, "Using symmetry in Gauss’s law", "Flux and spherical area", "A Gaussian surface turns total enclosed charge into electric flux. To extract a field directly, symmetry must also determine its direction and magnitude on the surface.", "∮ E·dS = Qᵢₙ/ε₀", "For a uniformly charged solid sphere in vacuum, choose a concentric surface of radius r inside. Enclosed charge is 4πρr³/3. Divide by 4πε₀r² to obtain Eᵣ=ρr/(3ε₀).", "At half the sphere radius, the enclosed charge is one eighth of the total. The area is one quarter of the outer area, giving half the surface field.", "Zero net flux alone does not imply zero field everywhere.", [["A point charge is outside a closed empty cube. What is the net electric flux through it?", "Zero", "q/ε₀", "q/(6ε₀)", "Depends on distance", "Count enclosed charge.", "The cube encloses no charge. Flux entering and leaving cancels, although the external field can be nonzero."], ["At what exterior radius does the field of a uniformly charged sphere of radius R equal its magnitude at R/4 inside?", "2R", "4R", "√2 R", "8R", "Compare each field with the surface field.", "The inside value is one quarter of the surface value. Outside, the ratio is (R/r)². Setting it to 1/4 gives r=2R."]]], [22, "Thermal populations", "Exponentials and probability", "At fixed temperature a system can exchange energy with its surroundings. Each microstate receives a Boltzmann weight. An energy level may contain many microstates.", "Pᵢ = gᵢ exp(−βEᵢ)/Z   ·   β=1/(k_B T)", "Count gᵢ states at level i. Sum their weights and divide by the sum over all levels. Differentiating this sum gives dZ/dβ=−Σ Eᵢgᵢ exp(−βEᵢ), so the mean energy is −d ln Z/dβ.", "A nondegenerate ground state and a doubly degenerate excited level with βΔ=ln 2 have weights 1 and 2/2. Each level has probability 1/2.", "Use degeneracy once when grouping states.", [["Two nondegenerate levels have gap Δ with βΔ=ln 3. What is the excited probability?", "1/4", "1/3", "1/2", "3/4", "Normalise both weights.", "Set the lower energy to zero. The weights are 1 and 1/3, so the excited fraction is (1/3)/(4/3)=1/4."], ["A ground level has one state and an excited level has three. What is the excited population as T tends to infinity for this two-level system?", "3/4", "1/2", "1", "0", "Each microstate gets equal weight.", "As β approaches zero the exponentials approach one. Three of the four states belong to the upper level, giving 3/4."]]], [25, "The inverting amplifier", "Kirchhoff’s current law", "Negative feedback keeps the input voltages of an ideal op-amp nearly equal in linear operation. With the positive terminal grounded, the negative terminal sits near zero while drawing negligible current.", "Vₒ = −(R_f/Rᵢₙ)Vᵢₙ", "Current entering the summing node through the input resistor is Vᵢₙ/Rᵢₙ. The feedback branch carries (0−Vₒ)/R_f. Equate the two and solve for output.", "With 10 kΩ input and 47 kΩ feedback, 0.2 V produces −0.94 V if the device can supply it. The minus sign indicates inversion.", "Check supply limits before applying the linear gain.", [["An ideal inverting stage has gain −4 and input −0.5 V. What is the linear output?", "2 V", "−2 V", "0.125 V", "−0.125 V", "Keep both signs.", "Multiply −4 by −0.5 V. Two negatives give a positive 2 V."], ["Two inputs of 1 V and −1 V reach an ideal inverting summer through 10 and 20 kΩ respectively. Feedback is 20 kΩ. Find the linear output.", "−1 V", "0 V", "1 V", "−3 V", "Add the currents entering the virtual ground.", "The two currents are 100 and −50 μA. Net current is 50 μA. Multiply by −20 kΩ to get −1 V."]]], [30, "Reading a diffraction peak", "Trigonometry and interference", "Waves scattered from neighbouring lattice planes reinforce when the extra path is an integer number of wavelengths. The glancing angle θ is measured from the plane.", "2d sin θ = nλ", "The incoming ray to the deeper plane travels an extra d sin θ. The outgoing ray adds the same amount. Set their sum equal to nλ for constructive interference.", "A first-order peak at 2θ=60° with wavelength 0.154 nm gives θ=30°. Divide 0.154 by twice 0.5 to obtain d=0.154 nm.", "Diffractometers often report 2θ.", [["For first-order diffraction at θ=30° with λ=0.2 nm, find d.", "0.2 nm", "0.1 nm", "0.4 nm", "0.05 nm", "Use the glancing angle directly.", "Since 2 sin 30°=1, d equals the wavelength, or 0.2 nm."], ["Planes have spacing 0.25 nm. What is the highest geometrically possible order for λ=0.18 nm?", "2", "3", "1", "4", "The sine cannot exceed one.", "n cannot exceed 2d/λ=0.50/0.18≈2.78. The largest integer allowed is 2. Structure factors may suppress peaks."]]], [38, "Rotational spectra", "Angular momentum and moments of inertia", "A rigid diatomic molecule rotates about its centre of mass. A larger moment of inertia lowers the energy required for a given angular momentum. A permanent electric dipole allows pure electric-dipole rotational transitions.", "E(J) = BJ(J+1)   ·   B=ℏ²/(2I)", "Insert the angular momentum eigenvalue ℏ²J(J+1) into L²/(2I). For absorption subtract E(J) from E(J+1). The difference is 2B(J+1), so successive lines are spaced by 2B/h in frequency.", "For B/h=5 GHz, the transitions from J=0 and J=1 occur at 10 and 20 GHz respectively. The spacing is 10 GHz.", "Here B has energy units. Convert before using frequency data.", [["What is the energy of a rigid rotor at J=2 in units of B?", "6", "4", "2", "8", "Use J(J+1).", "Substitute J=2 to get 2×3=6."], ["Isotope substitution doubles the reduced mass at fixed bond length. How does the rotational line spacing change?", "Halves", "Doubles", "Stays fixed", "Drops to one quarter", "Write I in terms of reduced mass.", "I=μr² doubles. B is inversely proportional to I, so the frequency spacing 2B/h halves."]]], [41, "Half-life and activity", "First-order decay", "Each undecayed nucleus has a constant probability of decay per unit time in the simple model. Activity counts expected decays per second. It falls as the available population decreases.", "N=N₀ exp(−λt)   ·   A=λN", "Separate dN/dt=−λN and integrate between the initial and final populations. Setting N/N₀=1/2 gives t½=ln 2/λ. With a single isotope and no replenishment, activity has the same half-life.", "A sample with half-life 4 h starts at 160 Bq. After 12 h it has passed through three half-lives. Divide by 8 to obtain 20 Bq.", "A constant detector background must be removed before estimating the half-life.", [["What fraction of a pure parent population has decayed after two half-lives?", "3/4", "1/4", "1/2", "1/8", "First find what survives.", "Two halvings leave 1/4. Subtract from one to obtain 3/4 decayed."], ["A counter falls from 420 to 120 counts/min in 6 h. Background is 20 counts/min. Find the half-life.", "3 h", "6 h", "2 h", "1.5 h", "Subtract background from both readings.", "Net rates are 400 and 100. A fourfold drop takes two half-lives, hence each lasts 3 h."]]], [45, "Conditioning on new information", "Fractions and sample spaces", "Learning that an event occurred changes which outcomes remain possible. Restrict the sample space before calculating the new fraction.", "P(A given B) = P(A ∩ B)/P(B)", "For equally likely outcomes count the intersection and divide by the count in B. Divide both counts by the original total to obtain the probability ratio. This requires P(B) greater than zero.", "Two fair coins are tossed independently. Given at least one head, HH, HT and TH remain equally likely. Only HH has two heads, so the probability is 1/3.", "The probability of B given A generally differs from the probability of A given B.", [["A fair die shows an even number. What is the probability it exceeds 3?", "2/3", "1/2", "1/3", "1/6", "List the even outcomes.", "Among 2, 4 and 6, two values exceed 3. The conditional probability is 2/3."], ["One of two boxes is chosen uniformly. A has two red balls and B has one red and one blue. A random draw is red. What is the probability of box A?", "2/3", "1/2", "3/4", "1/3", "Compare the joint probabilities for red.", "Box A contributes 1/2×1=1/2 and B contributes 1/2×1/2=1/4. Normalise the first contribution by their sum to get 2/3."]]]];
const course=lessons.map(([i,title,prior,idea,formula,proof,example,trap,items])=>{
 const qs=items.map(([q,a,b,c,d,h,solution],j)=>({...bank[i],q,a,bad:[b,c,d],h,solution,level:j+1,uid:'core52_'+i+'_'+j}));
 questions.push(...qs);
 return {i,title,prior,idea,formula,proof,example,trap,qs}
});
const recallDeck=bank.concat(course.map(l=>({...bank[l.i],id:'formula52_'+l.i,q:'Recall the key equation for '+l.title.toLowerCase()+'.',a:l.formula,note:l.trap})));
const entrySet=paths.map(i=>course.find(l=>l.i===i).qs[0]);
function nextLesson(){
 let left=course.filter(l=>!state.read52?.[l.i]);
 return left.find(l=>state.check52?.[l.i]==='Review')||left.find(l=>state.check52?.[l.i]==='Skipped')||left[0]||course.find(l=>due(l.i))||course[0]
}
function dailyPlan(){
 let t=Math.round(budget52()*60),b=[0,.35,.55,.8,.95,1].map(x=>Math.round(x*t));
 return '<div class="card"><div class="pairs"><h3>' + esc(Hub.possessive()) + ' study day</h3><span>'+t+' min · flexible order</span></div><div class="plan52">'+['Read the concept','Work through the derivation','Solve problems','Recall formulas','Review mistakes'].map((s,i)=>'<div><b>'+(b[i+1]-b[i])+' min</b><br>'+s+'</div>').join('')+'</div><p>Choose the time you have today. This changes today’s focus goal only.</p><div class=row>'+[2,3,4].map(h=>'<button onclick="state.budget52={day:today(),hours:'+h+'};save();roadmap()">'+h+' hours</button>').join('')+'<button onclick="lesson52('+nextLesson().i+')">Open lesson →</button></div></div>'
}
function budget52(){return state.budget52?.day===today()?state.budget52.hours:state.profile.hours}
function menu52(){
 const n=course.filter(l=>state.read52?.[l.i]).length;
 return `<details class="card"><summary>Guided lessons · ${n} / 14 read</summary><p>Read in order or choose a subject. Each lesson has two original problems. Reading and practice are recorded separately.</p>${course.map(l=>`<button class=stripe onclick="lesson52(${l.i})"><span>${state.read52?.[l.i]?'✓ ':''}${l.title}</span><small>${bank[l.i].subject} ↗</small></button>`).join('')}</details>`
}
function lesson52(i){
 if(currentPage!=='Library')openPage('Library');
 const l=course.find(x=>x.i===i),n=course.indexOf(l),after=course[n+1];
 put('Library',`<div class="pairs"><button onclick="library()">← All topics</button><small>${bank[i].subject} · ${n+1} / 14</small></div>
 <article class="card guide52"><div class=eyebrow>Before you start · ${l.prior}</div><h2>${l.title}</h2><p>${l.idea}</p>
 <details><summary>Recall the equation, then check</summary><div class=formula>${l.formula}</div></details>
 <h3>Derivation</h3><ol>${l.proof.split(/(?<=\.) (?=[A-Z])/).map(x=>'<li>'+x+'</li>').join('')}</ol>
 <h3>Worked example</h3><p>${l.example}</p><aside class=notice>${l.trap}</aside>
 <div class=row><button class=primary onclick="begin('Lesson practice',course[${n}].qs)">Try two problems</button><button onclick="state.read52??={};state.read52[${i}]=!state.read52[${i}];activity();this.textContent=state.read52[${i}]?'✓ Read · undo':'Mark as read'">${state.read52?.[i]?'✓ Read · undo':'Mark as read'}</button>${after?`<button onclick="lesson52(${after.i})">Next lesson →</button>`:''}</div></article>`);
 window.scrollTo(0,0)
}
function result52(){
 if(!state.check52)return '';
 return `<details open class=card><summary>Starting points</summary><p>One question per subject gives an initial signal. A hint or a guess suggests another look. Skipped questions stay unassessed.</p>${entrySet.map(q=>`<button class=stripe onclick="lesson52(${q.i})">${q.subject}<span>${esc(state.check52[q.i])} ↗</span></button>`).join('')}</details>`
}
function greet52(){
 const h=new Date().getHours();
 return h<5||h>=22?'Still awake, '+Hub.nick()+'? Take it easy tonight.':h<12?'Good morning, '+Hub.nick()+'. Slept well?':h<17?'Good afternoon, '+Hub.nick()+'. Had lunch yet?':'Good evening, '+Hub.nick()+'. Hope you’ve had a good day.'
}
function welcome52(step=0){
 let d=$('welcome52');
 if(!d){d=document.createElement('dialog');d.id='welcome52';document.body.append(d);d.oncancel=ev=>{ev.preventDefault();welcome52(3)}}
 if(step===3){state.welcome52=true;save();d.close();return}
 const personal=Hub.name()==='Pridhi'&&Hub.nick()==='Piddi';
 const [title,body]=(personal?[
 ['Hey, '+Hub.nick()+'.','What started as a little study website got slightly out of hand.'],
 ['A little something for your big ambitions.','I know how much this means to you, so I wanted to make the journey a little easier, in whatever way I could.'],
 ['It’s yours now, '+Hub.name()+'.','I hope you enjoy using it as much as I enjoyed making it. And yes, I may have gotten slightly carried away.']
 ]:[['Hey, '+Hub.nick()+'.','Welcome to your physics study workspace.'],['Build your understanding.','Explore guided lessons, practice problems and your study roadmap.'],['Your observatory awaits.','Study at your own pace, online or offline.']])[step];
 d.innerHTML=`<div class="sky"></div><div class="intro52"><div class=eyebrow>Physics Hub &nbsp; / &nbsp; 0${step+1} of 03</div><h1>${esc(title)}</h1><p>${body}</p><div class=row><button class=primary onclick="welcome52(${step+1})">${step===2?'Enter your observatory':'Continue →'}</button>${step<2?'<button onclick="welcome52(3)">Skip</button>':''}</div></div>`;
 if(!d.open)d.showModal();d.querySelector('button').focus()
}
function start52(){
 if(state.run)return;
 if(!state.welcome52)welcome52();
 else if(!state.quiet52){
 const banner=document.createElement('div');banner.className='hello52';banner.textContent=greet52();panel('Dashboard').prepend(banner);
 setTimeout(()=>banner.remove(),9000)}
}

const original=questions.slice();
function validatePack(p){
HubAPI.pack(p);}

function packRows(packs){return packs.flatMap(p=>p.items.map((x,i)=>({...bank[x.index],q:x.q,a:x.a,bad:x.bad,h:x.h,solution:x.solution,level:x.level,uid:'pack_'+p.id+'_'+p.version+'_'+i,source:p.source})))}
let archivedRows=[];
function populate(){
 questions=original.concat(packRows(state.packs));
 archivedRows=packRows(state.archivedPacks||[])
}
state=init(fresh());
state.profile.hours=3;

populate();timerLeft=state.settings.focus*60;
async function importData(input,pack=false){
let f=input.files[0];if(!f)return;
if(f.size>25000000)return notify('File too large. Maximum import size is 25 MB.');
try{let d=Hub.parse(await f.text()),v;
if(pack&&state.run)return notify("Finish your session before updating content.");if(pack){validatePack(d);let old=state.packs.find(x=>x.id===d.id);if(old&&old.version>=d.version)throw Error();
v={...state,archivedPacks:old?[...(state.archivedPacks||[]),old]:(state.archivedPacks||[]),packs:[...state.packs.filter(p=>p.id!==d.id),d]}}
else v=init(d);
if(!confirm(pack?'Install '+d.items.length+' questions from '+d.source+'?':'Replace this workspace and sync it if signed in? Export your existing backup first.'))return;
await Hub.replace(v)
}catch{notify('Import failed. Check the JSON format, version and storage space.')}finally{input.value=''}}
function dataPage(pack){
let p=pack?'Content':'Backup';
put(p,pack?`<div class="card"><div class="eyebrow">Core 5.3</div><h3>${questions.length} practice items</h3>28 guided problems, 50 recall questions and 40 numerical templates with nine inputs each. Some variants have the same answer. Levels describe practice steps, not certified exam difficulty. <p>Imported packs are unverified and sync with signed-in accounts. Keep question order stable and increase the version to update.</p><button onclick="sample()">Download example JSON</button><label>Install practice pack <input type=file accept=".json" onchange="importData(this,true)"></label>${state.packs.map(p=>esc(p.id)+' · v'+p.version+' · '+esc(p.source)).join('<br>')}</div>`:`<div class="grid"><div class="card"><h3>Save a portable copy</h3><p>Includes notes, progress, settings and question packs. Finish active tests before moving devices.</p><button class="primary" onclick="backup()">Export backup</button></div><div class="card"><h3>Restore V2–V5</h3><p>Select a trusted JSON backup. Restoring replaces this workspace and syncs when signed in.</p><input type=file accept=".json" onchange="importData(this)"></div></div>`)}
function sample(){let a=document.createElement('a');a.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify({id:'vectors',version:1,source:'Personal study notes',items:[{index:0,level:2,q:'Find div(x,y,z).',a:'3',bad:['0','1','2'],h:'Differentiate each corresponding component.',solution:'1 + 1 + 1 = 3.'}]},null,2));a.download='example.json';a.click()}
const btn=(p,t=p)=>`<button onclick="openPage('${p}')">${t} <span>↗</span></button>`;
function day(i=0){let d=new Date();d.setDate(d.getDate()+i);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function attempt(i){return state.history.filter(x=>x.i===i)}
function level(i){let l=state.profile.level||1;if(state.profile.confidence[bank[i].s]===0&&state.profile.level===1)l=1;
let trials=attempt(i),window=[];if(!paths.includes(i))return course.some(l=>l.i===i)&&trials.some(x=>x.ok&&!x.hint&&x.conf!=="Guess")?2:1;
for(let x of trials){if(x.level!==l||l!==1&&window.some(y=>y.uid===x.uid))continue;window.push(x);if(l===1&&x.ok&&!x.hint&&x.conf!=='Guess'){l=2;window=[];continue}if(l===1){window=[];continue}if(window.length>=5){let n=window.filter(y=>y.ok&&!y.hint&&y.conf!=='Guess').length;
if(n>=4&&l<5){l++;window=[]}else if(n<=2&&l>1){l--;window=[]}else window.shift()}}
return l}
function due(i){let a=attempt(i).at(-1);return a?a.next<=Date.now():false}
function priority(i){let a=attempt(i).at(-1);return (due(i)?12:0)+(a&&!a.ok?6:0)+(!a?3:0)+(state.done[bank[i].id]?0:1)-(state.profile.confidence[bank[i].s]||0)}
function order(){return bank.slice().sort((a,b)=>priority(b.i)-priority(a.i))}
function profile(){let p=state.profile;put('Profile',`<div class="card"><div class="eyebrow">${esc(Hub.name())} / Personal study plan</div><h3>How much time can you set aside?</h3><div class="grid"><label>Background<br><input id="degree" value="${esc(p.degree)}"></label><label>Hours per study day<br><input type=number min=".5" max="12" step=".5" id="hours" value="${+p.hours}"></label><label>Initial difficulty<br><select id="initial">${['Foundation','Application','Competitive'].map((l,i)=>`<option value="${i+1}" ${p.level==i+1?'selected':''}>${l}</option>`).join('')}</select></label></div><div class="row">${'Sun Mon Tue Wed Thu Fri Sat'.split(' ').map((d,i)=>`<label><input type=checkbox id="d${i}" ${p.days.includes(i)?'checked':''}>${d}</label>`).join('')}</div>
<div class="grid">${exams.map((e,i)=>`<label>${e} · target date<br><input type=date id="date${i}" value="${esc(p.dates[i]||'')}"></label>`).join('')}</div></div>
<div class="card"><div class="eyebrow">02 / Subject confidence</div><div class="tiles">${subjects.map((s,i)=>`<label>${s[0]}<br><select id="c${i}">${['New','Learning','Confident'].map((l,j)=>`<option value="${j}" ${(p.confidence[i]??1)==j?'selected':''}>${l}</option>`).join('')}</select></label>`).join('')}</div><p>CSIR JRF is primary. Dates are personal targets. Confidence is self-reported. Your selections stay on this device.</p><div class="row"><label><input type=checkbox ${state.quiet52?'checked':''} onchange="state.quiet52=this.checked;save()">Quiet session starts</label><button onclick="welcome52()">Replay welcome</button><button class=primary onclick="prefs(true)">Save & take diagnostic</button><button onclick="prefs(false)">Save & view roadmap</button></div></div>`)}
function prefs(test){let days=[0,1,2,3,4,5,6].filter(i=>$('d'+i).checked);if(!days.length)return notify('Choose a study day.');
state.profile={days,hours:Math.max(.5,Math.min(12,+$('hours').value||1.5)),level:+$('initial').value,degree:$('degree').value,dates:exams.map((_,i)=>$('date'+i).value),confidence:subjects.map((_,i)=>+$('c'+i).value)};state.setup=true;save();if(test)diagnostic();else openPage('Roadmap')}
function dashboard(){
let m=metrics(),q=order()[0],t=state.tasks.find(t=>!t.done&&t.date<=today()),p=state.profile,focus=state.focusLog[today()]||0;
panel('Dashboard').innerHTML=`${state.run?btn(state.run.page,"Resume "+esc(state.run.mode)):""}<div class="obs"><div><div class="eyebrow">● &nbsp; CSIR NET JRF</div><h1>${esc(Hub.possessive())}<br><em>observatory</em></h1><p>${state.check52?'Continue with '+nextLesson().title:'Find a starting point with 10 untimed questions, one per subject.'}</p><button class=primary onclick="${state.run?"openPage(state.run.page)":state.check52?'lesson52(nextLesson().i)':'diagnostic()'}">${state.run?'Resume session':state.check52?'Continue learning':'Start diagnostic'} →</button><button class=stripe onclick="lesson52(nextLesson().i)">${nextLesson().title} ↗</button><br><br><small>Topic coverage · ${m.completed}/50</small><progress max=50 value="${m.completed}"></progress><button class=stripe onclick="openPage('Syllabus')">Syllabus <span>${m.percent}% ↗</span></button>${btn('Roadmap','Study roadmap')}</div>
<div class="sky"><div class="caption" id="phase"></div></div>
<div><div class="eyebrow">— &nbsp; Daily focus</div><button class="lunar" onclick="openPage('Timer')"><small>Today</small><div class="stat">${focus}m</div>of ${Math.round(budget52()*60)} min ↗</button><div class="eyebrow">— &nbsp; Review queue</div><div class="quick">${btn('Flashcards',m.due+' cards due')}${btn('Mistakes',Object.keys(state.mistakes).length+' mistakes')}${btn('Revision',bank.filter(q=>due(q.i)).length+' retests')}${btn('Planner','Study planner')}</div></div>
<div><div class=eyebrow>— Guided study</div><button class=neb onclick="lesson52(nextLesson().i)">${nextLesson().title} ↗</button><small>${bank[nextLesson().i].subject}</small></div>
<div><div class=eyebrow>— Performance</div><div class=pairs>${[['Focus',state.minutes+'m'],['Accuracy',m.accuracy],['Streak',m.streak+'d'],['Study days',state.days.length]].map(([l,v])=>`<small>${l}<strong>${v}</strong></small>`).join('')}</div>${chart()}${btn('Analytics','View analytics')}</div>
<div class=quick><div class=eyebrow>— Quick access</div>${['Formulas','Quick Recap','Mock Tests','Notes'].map(p=>btn(p)).join('')}</div></div>`;sky()}
function sky(){let d=new Date(),h=d.getHours()+d.getMinutes()/60;
document.body.style.setProperty('--light',`brightness(${.71+.32*Math.sin((h-6)*Math.PI/12)}) sepia(${h>=5&&h<8||h>=15&&h<19?.45:.06}) hue-rotate(${h<5||h>=19?185:h>=15?-18:0}deg)`);
if($('phase'))$('phase').textContent='SATURN   /   '+(h<5||h>=19?'NIGHT':h<8?'DAWN':h<15?'DAYLIGHT':'DUSK')+'     ·     '+d.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}
function chart(){let a=Array.from({length:7},(_,i)=>state.focusLog[day(i-6)]||0);return `<div style="display:flex;align-items:end;gap:6px;height:86px;margin:13px 0">${a.map((v,i)=>`<small style="flex:1;text-align:center">${v}<div style="background:#be9e72;height:${2+42*v/Math.max(1,...a)}px"></div>${day(i-6).slice(-2)}</small>`).join('')}</div><p>Focus minutes · past 7 days</p>`}
function roadmap(){
let p=state.profile, n=0,k=0,queue=order(),backlog=state.tasks.filter(x=>!x.done).sort((a,b)=>a.date.localeCompare(b.date));
put('Roadmap',`${dailyPlan()}${result52()}<div class=card><div class=pairs><div><div class=eyebrow>CSIR NET JRF · primary</div><h3>${p.hours*p.days.length} hours a week</h3></div>${btn('Profile','Edit schedule')}</div>${exams.map((e,i)=>e+' · '+(p.dates[i]?Math.round((Date.parse(p.dates[i])-Date.parse(today()))/dayMS)+' days':'date open')).join(' &nbsp; / &nbsp; ')}</div><p>Upcoming week · missed targets roll forward one per study day. The plan updates after practice.</p><div class=tiles>${Array.from({length:7},(_,i)=>{
let date=day(i),active=p.days.includes(new Date(date+'T12:00').getDay()),task=active&&backlog[k]?.date<=date?backlog[k++]:null,q=active?queue[n++]:null,m=Math.round((i?p.hours:budget52())*60);
return `<div class=card><div class=eyebrow>${date}</div>${active?`<h3>${esc(task?.text||q.topic)}</h3>Suggested topic · ${q.topic}<p>${m} min · learning, practice and review</p><div class=row><button onclick="showTopic(${q.i})">Read</button><button onclick="drill(${q.i})">Practise</button></div>`:'Rest day'}</div>`}).join('')}</div>`)}


const lookup=id=>questions.find(q=>q.uid===id)||archivedRows.find(q=>q.uid===id);
function selectSet(list,n){
let out=[],seen=new Set(state.history.map(x=>x.uid)),used=new Set();
let ranked=shuffle(list).map(q=>({q,w:priority(q.i)-Math.abs(level(q.i)-q.level)*2-(seen.has(q.uid)?6:0)+Math.random()*1.5})).sort((a,b)=>b.w-a.w);
for(let pass=0;pass<3;pass++)for(let {q} of ranked){
let key=pass?q.i+'-'+q.level:q.i;
if(out.length>=n)break;
if(out.includes(q)||(pass<2&&used.has(key)))continue;
out.push(q);used.add(q.i);used.add(q.i+'-'+q.level)}
return out}
function diagnostic(){begin('Diagnostic',entrySet)}
function drill(i){begin('Topic practice',selectSet(questions.filter(q=>q.i===i),5))}
function setup(){
let p=currentPage;
if(state.run){if(state.run.page!==currentPage){put(currentPage,'<div class=card>Session in progress · '+esc(state.run.mode)+' '+btn(state.run.page,'Resume')+'</div>');return}paint();return}
let mock=p==='Mock Tests';
put(p,`<div class=card><div class=eyebrow>Original practice · local question bank</div><h3>${mock?'Timed rehearsal':p==='Quick Recap'?'Recall the essentials':'Choose your focus'}</h3><p>${mock?'Fixed sections and marking. Numerical variants repeat methods. Use official papers to benchmark your score.':'Sets favour unseen items. Some topics have only one recall question. Rate confidence before submitting.'}</p>
<div class=row>${selector('sub'+p)}<select id="count${p}"><option>5</option><option>10</option><option>20</option></select><button class=primary onclick="startSet()">Start ${mock?'timed set':'session'}</button></div>${mock?'2 minutes per question · +1 / −0.25':''}</div>${mock?'<div class=tiles>'+exams.map((x,i)=>`<div class=card><div class=eyebrow>180 min · structure practice</div><h3>${x}</h3><p>${['A 15/20 · B 20/25 · C 20/30. Marks 2, 3.5, 5. Wrong answers lose 25%.','10 aptitude + 55 physics. MCQ and numerical only. No MSQ in this edition. MCQ penalty ⅓.','10 single-mark and 20 three-mark MCQs with ⅓ penalty, then 10 three-mark numerical answers.'][i]}</p><button onclick="full(${i})">Begin ${[75,65,40][i]} questions →</button></div>`).join('')+'</div>':btn('Revision','View scheduled reviews')}`)}
function startSet(){
let p=currentPage,s=$('sub'+p).value,n=+$('count'+p).value,list=(p==='Quick Recap'?bank:questions).filter(q=>s==='all'||q.subject===s),mock=p==='Mock Tests';
let set=mock?shuffle(list).slice(0,n):selectSet(list,n);
begin(p,set,mock?set.length*2:0)}
function row(q,part='Practice',marks=1,loss=0,cap=999,nat=false){return {uid:q.uid,part,marks,loss,cap,nat,options:shuffle([0,1,2,3]),answer:'',conf:'Unsure',secs:0}}
function full(i){
let rows=[],apt=shuffle(original.filter(q=>q.s===9)),ph=shuffle(original.filter(q=>q.s!==9));
function take(list,n,name,m,penalty,cap=999,nat=false){for(let j=0;j<n;j++){
let pick=list.findIndex(q=>!nat||(q.level>1&&Number.isFinite(Number(q.a)))),q=list.splice(pick,1)[0];rows.push(row(q,name,m,m*penalty,cap,nat))}}
if(i===0){take(apt,20,'A',2,.25,15);take(shuffle(ph.filter(q=>q.level===2||q.level===3)),25,'B',3.5,.25,20);take(shuffle(ph.filter(q=>q.level>=4)),30,'C',5,.25,20)}
if(i===1){take(apt,5,'GA',1,1/3);take(apt,5,'GA',2,1/3);take(ph,20,'PH',1,1/3);take(ph,5,'PH',1,0,999,true);take(ph,20,'PH',2,1/3);take(ph,10,'PH',2,0,999,true)}
if(i===2){take(ph,10,'A',1,1/3);take(ph,20,'B',3,1/3);take(ph,10,'C',3,0,999,true)}
begin(exams[i],[],180,rows)}
let tickAt=Date.now();
function begin(mode,set,mins=0,rows=set.map(q=>row(q,'Practice',1,mins?.25:0))){
if(state.run){notify('Resume or finish the existing session first.');openPage(state.run.page);return}
if(!rows.length)return notify('No questions available.');
if(!mins&&!state.quiet52)notify(greet52());
state.run={mode,rows,j:0,page:mins?'Mock Tests':['Quick Recap','Study Sessions'].includes(mode)?mode:'Adaptive',end:mins?Date.now()+mins*60000:0};tickAt=Date.now();save();openPage(state.run.page)}
function tally(){let r=state.run,now=Date.now();if(r&&currentPage===r.page&&!document.hidden)r.rows[r.j].secs+=Math.min(2,(now-tickAt)/1000);tickAt=now}
function move(j){tally();state.run.j=j;save();paint();window.scrollTo(0,0)}
function answer(v){
let r=state.run,t=r.rows[r.j];if(r.end&&Date.now()>=r.end)return finish(true);
if(v!==''&&t.answer===''&&r.rows.filter(x=>x.part===t.part&&x.answer!=='').length>=t.cap){notify('Attempt limit reached. Clear another answer in this section.');paint();return}
t.answer=v;save();if(t.nat&&document.activeElement.type==='number'){let b=$('num'+r.j);b.classList.toggle('answered',v!=='')}else paint()}
function paint(){
let r=state.run;if(!r)return;
r.page=currentPage;
let {j,rows,mode,end}=r,t=rows[j],q=lookup(t.uid),opts=[q.a,...q.bad],at=rows.filter(x=>x.part===t.part&&x.answer!=='').length;
put(currentPage,`<div class=pairs><h3>${esc(mode)} · ${j+1} / ${rows.length}</h3><strong id=clock>${end?formatTime(Math.max(0,Math.ceil((end-Date.now())/1000))):'Untimed'}</strong></div>
<div class=exam><div class=card><div class=eyebrow>${esc(t.part)} · ${q.subject} · L${q.level} · +${t.marks} / −${+t.loss.toFixed(2)}</div>
<h3>${esc(q.q)}</h3>${t.nat?`<label>Numerical answer <input type=number step=any value="${esc(t.answer)}" oninput="answer(this.value)"></label>`:t.options.map(i=>`<button class="option ${t.answer===String(i)?'chosen':''}" onclick="answer('${i}')">${esc(opts[i])}</button>`).join('')}
<div class=row><button onclick="answer('')">Clear</button><button onclick="state.run.rows[${j}].flag=${!t.flag};move(${j})">${t.flag?'Unflag':'Flag for review'}</button>
${end?'':`<button onclick="state.run.rows[${j}].hint=true;move(${j})">Hint</button><select aria-label="Confidence" onchange="state.run.rows[${j}].conf=this.value;save()">${['Guess','Unsure','Certain'].map(v=>`<option ${v===t.conf?'selected':''}>${v}</option>`).join('')}</select>`}</div>
${t.hint?'<p>'+esc(q.h)+'</p>':''}<div class=pairs><button ${j?'':'disabled'} onclick="move(${j-1})">← Previous</button>${j<rows.length-1?`<button class=primary onclick="move(${j+1})">Next →</button>`:''}</div></div>
<div class=card><small>Green · answered / Violet · flagged</small><p>${esc(t.part)} · ${at} answered ${t.cap<999?'of '+t.cap+' allowed':''}</p><div class=nums>${rows.map((x,k)=>`<button id=num${k} class="${x.answer!==''?'answered':''} ${x.flag?'flag':''} ${k===j?'chosen':''}" onclick="move(${k})">${k+1}</button>`).join('')}</div><br><button class=primary onclick="finish()">Finish & review</button></div></div>`);save()}
setInterval(()=>{tally();let r=state.run;if(!r?.end)return;let left=Math.ceil((r.end-Date.now())/1000);if(left<=0)finish(true);else if($('clock'))$('clock').textContent=formatTime(left)},1000);
function finish(timeout=false){
let r=state.run;if(!r)return;
if(!timeout&&!confirm('Submit with '+r.rows.filter(t=>t.answer==='').length+' unanswered?'))return;
tally();let correct=0,wrong=0,score=0,parts={},review='',prior=bank.map(q=>level(q.i));
for(let t of r.rows){
let q=lookup(t.uid),skip=t.answer==='',ok=!skip&&(t.nat?Number(t.answer)===Number(q.a):t.answer==='0'),gain=skip?0:ok?t.marks:-t.loss;
score+=gain;parts[t.part]=(parts[t.part]||0)+gain;
if(!skip){
if(ok){correct++;if(!t.hint&&t.conf!=='Guess')delete state.mistakes[t.uid]}else{wrong++;state.mistakes[t.uid]=true}
let wait=!ok||t.hint||t.conf==='Guess'?1:t.secs>120||t.conf==='Unsure'?3:7;
state.history.push({i:q.i,level:q.level,uid:q.uid,ok,conf:t.conf,hint:!!t.hint,time:Math.round(t.secs),when:Date.now(),next:Date.now()+dayMS*wait})}
review+=`<details class=card ${!skip&&!ok?'open':''}><summary>${skip?'Skipped':ok?'✓':'✗'} · ${esc(q.q)}</summary><p>Your answer · ${skip?'—':esc(t.nat?t.answer:[q.a,...q.bad][+t.answer])} · ${Math.round(t.secs)}s</p><strong>${esc(q.a)}</strong><p>${esc(q.solution)}</p><button onclick="showTopic(${q.i})">${q.topic} ↗</button></details>`}
if(r.mode==='Diagnostic'&&r.rows.every(t=>entrySet.some(q=>q.uid===t.uid))){
 state.check52=Object.fromEntries(r.rows.map(t=>[lookup(t.uid).i,t.answer===''?'Skipped':t.answer==='0'&&!t.hint&&t.conf!=='Guess'?'Try application':'Review']));
 state.setup=true
}
let changes=bank.filter(q=>prior[q.i]!==level(q.i)).map(q=>q.topic+' → L'+level(q.i));
state.results.push({mode:r.mode,date:today(),correct,wrong,total:r.rows.length,score:+score.toFixed(4),parts});delete state.run;activity();
for(let p of ['Mock Tests','Adaptive','Study Sessions','Quick Recap'])panel(p).innerHTML='';
openPage(r.page);put(r.page,`<div class=card><div class=eyebrow>${timeout?'Time up':'Session complete'}</div><h3>${score.toFixed(3)} marks · ${correct} right · ${wrong} wrong · ${r.rows.length-correct-wrong} skipped</h3>${Object.entries(parts).map(([p,v])=>esc(p)+' '+v.toFixed(3)).join(' / ')}<p>${changes.join(' · ')}</p>${btn('Mistakes')}${btn(r.page,'New session')}${btn('Roadmap')}</div>${r.mode==='Diagnostic'?result52():''}${review}`)}
function mistakes(){
let types=['Unclassified','Concept','Calculation','Misread','Time pressure','Guess'];
put('Mistakes',Object.keys(state.mistakes).map(id=>{let q=lookup(id);if(!q)return '';return `<div class=card><small>${q.subject}</small><h3>${esc(q.q)}</h3><select onchange="state.errors['${q.uid}']=this.value;save()">${types.map(x=>`<option ${x===state.errors[id]?'selected':''}>${x}</option>`).join('')}</select><button onclick="begin('Retry',[lookup('${q.uid}')])">Retry</button><details><summary>Solution</summary>${esc(q.a)} · ${esc(q.solution)}</details></div>`}).join('')||'<div class=card>Missed questions will appear here. A correct retry without hints or guessing clears the entry.</div>')}


const refs=[
['CSIR · pattern & syllabus','https://csirhrdg.res.in/Home/Index/1/InPage/39/26'],
['CSIR · papers & keys','https://csirhrdg.res.in/Home/Index/1/Default/2745/80'],
['GATE PH · syllabus','https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/PH_GATE2027_Syllabus.pdf'],
['GATE PH · 2025 paper','https://gate2026.iitg.ac.in/doc/download/2025/PH2025.pdf'],
['JEST · syllabus','https://www.jest.org.in/sites/default/files/2025-12/JEST-Syllabus.pdf'],
['JEST · sample paper','https://www.jest.org.in/sites/default/files/2026-01/sampleqp-jest2026.pdf'],
['GATE · exam pattern','https://gate2027.iitm.ac.in/question_paper_pattern'],['JEST · FAQ','https://www.jest.org.in/faq']];
const link=(l,u)=>`<a target="_blank" rel="noopener noreferrer" href="${esc(u)}">${esc(l)} ↗</a>`;
function papers(){put('PYQs',`<p>Official external resources · internet required. The JEST sample is illustrative. Check the pattern for your sitting.</p><div class=tiles>${refs.map(([l,u])=>'<div class=card>'+link(l,u)+'</div>').join('')}</div>`)}
const beyond=['Special functions, tensors, group theory, numerical methods','Canonical transformations, rigid bodies, Poisson brackets, scattering','Perturbation theory, addition of spins, variational methods, scattering','Boundary conditions, Green functions, waveguides, radiation','Phase transitions, kinetic theory, quantum gases','Filters, detectors, data acquisition, feedback','Magnetism, dielectric response, Fermi surfaces','Fine structure, coupling schemes, Raman spectra','Shell model, symmetries, conservation laws','Graphs, logical reasoning, geometry'];
function syllabus(){
put('Syllabus','<p>50 starter topics · '+metrics().percent+'% marked complete. For full requirements use the official syllabi.</p><div class=row>'+[0,2,4].map(i=>link(...refs[i])).join(' · ')+'</div><details class=card><summary>Mathematical Physics · syllabus guide</summary><p>The five guided lessons cover vectors and flux, matrices, residues, differential equations and Fourier analysis. These are shared areas in the three linked syllabuses. The guide covers selected examples within each area.</p><p>Further reading · CSIR includes Cayley–Hamilton and special functions. GATE PH 2027 includes tensor transformations and a separate measurement section. JEST lists Sturm–Liouville theory and discrete groups.</p>'+link('CSIR Physical Sciences PDF','https://csirhrdg.res.in/SiteContent/ManagedContent/ContentFiles/20201221140202824physicalscience_syllbus.pdf')+'</details>'+subjects.map(([s],k)=>{let a=bank.filter(q=>q.s===k);return `<details class=card ${k?'':'open'}><summary>${s} · <span id="done${k}">${a.filter(q=>state.done[q.id]).length}</span>/5</summary>${a.map(q=>`<div class=pairs><button onclick="showTopic(${q.i})">${q.topic} ↗</button><select aria-label="${q.topic}" onchange="mark(${q.i},this.selectedIndex)">${['To study','In progress','Complete'].map((v,i)=>`<option ${(state.done[q.id]?2:state.seen[q.id]?1:0)===i?'selected':''}>${v}</option>`).join('')}</select></div>`).join('')}<p>Further reading · ${beyond[k]}</p></details>`}).join(''))}
function mark(i,v){let q=bank[i];state.done[q.id]=v===2;state.seen[q.id]=v>0;activity();$('done'+q.s).textContent=bank.filter(x=>x.s===q.s&&state.done[x.id]).length;panel('Syllabus').querySelector('p').textContent='50 starter topics · '+metrics().percent+'% marked complete. See official syllabi for full requirements.'}
function showTopic(i){if(course.some(l=>l.i===i))return lesson52(i);openPage('Library');catalog(bank[i].topic,false,i)}
function library(){let p=currentPage;put(p,`${p==="Library"?menu52():""}<div class=row><input class=search id="find${p}" placeholder="Search subject, topic or equation" oninput="catalog(this.value,$('stars${p}').checked)"><label><input type=checkbox id="stars${p}" onchange="catalog($('find${p}').value,this.checked)"> Bookmarks</label></div><div id="list${p}"></div>`);catalog()}
function catalog(term='',stars=false,index=-1){
let lib=currentPage==='Library';
$('list'+currentPage).innerHTML=subjects.map(([s,author],k)=>{
let a=bank.filter(q=>q.s===k&&(!stars||state.stars[q.id])&&(index>=0?q.i===index:[q.subject,q.topic,q.formula,q.note,course.find(l=>l.i===q.i)?.title,course.find(l=>l.i===q.i)?.formula].join(' ').toLowerCase().includes(term.toLowerCase())));
return a.length?`<details class=card ${k===0||term||stars?'open':''}><summary>${s} · ${a.length}</summary><p>Reference · ${author}</p><div class=tiles>${a.map(q=>{let t=encodeURIComponent(s+' '+q.topic);return `<div class=card><div class=pairs><h3>${q.topic}</h3><button aria-label="Bookmark" onclick="this.textContent=(state.stars['${q.id}']=!state.stars['${q.id}'])?'★':'☆';save()">${state.stars[q.id]?'★':'☆'}</button></div><div class=formula>${esc(q.formula)}</div><p>${q.note}</p>${lib?`<p>${q.h}</p><p>${link('NPTEL video search','https://www.youtube.com/results?search_query=NPTEL+'+t)} · ${link('MIT OCW search','https://ocw.mit.edu/search/?q='+t)}</p>`:''}<small>${questions.filter(x=>x.i===q.i).length} items · ${paths.includes(q.i)?'L1–5':course.some(l=>l.i===q.i)?'L1–2':'Recall'}</small><div class=row>${course.some(l=>l.i===q.i)?`<button onclick="lesson52(${q.i})">Guided lesson</button>`:''}<button onclick="drill(${q.i})">Practise</button><button onclick="openPage('Notes');if(!$('noteTitle').value)$('noteTitle').value='${q.topic}'">Notes</button></div></div>`}).join('')}</div></details>`:''}).join('')||'No matching entries.'}
const accuracy=a=>a.length?Math.round(100*a.filter(x=>x.ok).length/a.length)+'%':'—';
function retained(i){let a=attempt(i).filter(x=>x.ok&&!x.hint&&x.conf!=='Guess');return a.length>1&&a.at(-1).when-a[0].when>=dayMS&&attempt(i).at(-1).ok}
function analytics(){
let m=metrics();put('Analytics',`<div class=tiles>${statCard('Coverage',m.percent+'%')}${statCard('Accuracy',m.accuracy)}${statCard('Delayed recall',bank.filter(q=>retained(q.i)).length+'/50')}${statCard('Focus',state.minutes+'m')}</div><div class=card>${chart()}</div><p>Delayed recall requires two unassisted successes at least a day apart and a correct latest attempt. Repeated variants can raise a practice level. They give limited evidence of mastery.</p>
${subjects.map(([s],k)=>{let a=state.history.filter(x=>bank[x.i].s===k);return `<details class=card><summary>${s} · ${accuracy(a)} (${a.length} attempts)</summary>${bank.filter(q=>q.s===k).map(q=>{let b=attempt(q.i);return `<div class=pairs><button onclick="drill(${q.i})">${q.topic}</button><small>${paths.includes(q.i)?'L'+level(q.i):'Recall'} · ${accuracy(b)} · ${b.slice(-6).map(x=>x.ok?'✓':'✗').join(' ')} · ${b.length?Math.round(b.reduce((v,x)=>v+x.time,0)/b.length)+'s avg':'untried'}</small></div>`}).join('')}</details>`}).join('')}<h3>Recent sessions</h3>${state.results.slice(-15).reverse().map(r=>`<p>${esc(r.date)} · ${esc(r.mode||'Legacy')} · ${r.correct}/${r.total} right · ${r.score} marks</p>`).join('')}`)}
function readiness(){put('Readiness','<p>Practice evidence only. Use a fresh official paper under timed conditions to assess exam readiness.</p><div class=tiles>'+exams.map(e=>{let a=state.results.filter(x=>x.mode===e);return `<div class=card><h3>${e}</h3>${a.length?a.length+' rehearsals · last '+a.at(-1).score+' marks':'No rehearsal yet'}<p>${a.length<3?'Insufficient evidence for a trend':'Last three scores · '+a.slice(-3).map(x=>x.score).join(' → ')}</p>${btn('Mock Tests','Rehearse')}</div>`}).join('')+'</div><h3>Revisit next</h3>'+order().slice(0,4).map(q=>`<button onclick="drill(${q.i})">${q.topic} ↗</button>`).join('')+btn('PYQs','Official resources'))}
function revision(){let a=order().filter(q=>attempt(q.i).length).sort((x,y)=>attempt(x.i).at(-1).next-attempt(y.i).at(-1).next);put('Revision',`<p>Retest after 1, 3 or 7 days based on mistakes, hints, time and confidence.</p>${btn('Flashcards')}${a.map(q=>`<div class="card pairs">${q.topic} · ${due(q.i)?'Due':new Date(attempt(q.i).at(-1).next).toLocaleDateString()}<button onclick="drill(${q.i})">Review</button></div>`).join('')||'<p>Complete a session to schedule reviews.</p>'}`)}
function network(){put('Knowledge Map','<p>Suggested paths · select any concept to study it. ✓ indicates a completed checklist entry.</p>'+[[1,11,13,32],[3,8,13,35,39],[0,15,17,18,19],[5,6,7,14,38],[45,21,22,23,24],[26,27,25,29],[9,40,42,44],[2,4,10,12]].map(path=>'<div class="card row">'+path.map(i=>`<button onclick="showTopic(${i})">${state.done[bank[i].id]?'✓ ':''}${bank[i].topic}</button>`).join(' → ')+'</div>').join(''))}
function lab(){put('Laboratory',`<div class=card><div class=eyebrow>01 / Infinite square well</div><h3>Where is the particle most likely to be?</h3><label>Quantum number <input type=range min=1 max=8 value=2 id=qn oninput="plot()"></label><label>Width in nm <input type=range min=1 max=5 value=2 id=widthN oninput="plot()"></label><div id=wave></div><p>Gold · probability density |ψ|² = (2/L) sin²(nπx/L). The horizontal axis runs from 0 to L. Vertical scale adjusts to the peak.</p><details><summary>What happens to energy if you double the width at fixed n?</summary>Eₙ = n²π²ℏ²/(2mL²), so it falls to one quarter. The number of interior nodes stays fixed.</details></div>`);plot()}
function plot(){let n=+$('qn').value,l=+$('widthN').value;$('wave').innerHTML=`<h3>n = ${n} · L = ${l} nm · ${n-1} internal nodes</h3><svg viewBox="0 0 600 160" width="100%"><path d="M1 5 V150 H599 V5" stroke="#aaa" fill="none"/><polyline points="${Array.from({length:601},(_,i)=>i+','+(150-135*Math.sin(n*Math.PI*i/600)**2)).join(' ')}" fill="none" stroke="#d9b77f" stroke-width="2"/></svg>Electron energy · ${(.37603*n*n/l/l).toFixed(3)} eV &nbsp; Peak · ${(2/l).toFixed(2)} nm⁻¹`}
const views={Dashboard:dashboard,Profile:profile,Library:library,Formulas:library,Roadmap:roadmap,'Mock Tests':setup,'Quick Recap':setup,'Study Sessions':setup,Adaptive:setup,PYQs:papers,'Knowledge Map':network,Laboratory:lab,Readiness:readiness,Revision:revision,Content:()=>dataPage(true),Backup:()=>dataPage(false)};
function startHub(){populate();timerLeft=state.settings.focus*60;flashSetup();timerPage();notes();openPage('Dashboard');setInterval(sky,60000);start52()}
