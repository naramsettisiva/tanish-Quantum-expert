// ── Quantum Prep App ──
const allWeeksCache = [];

function init() {
  document.getElementById('nav').innerHTML = [
    {id:'schedule',label:'🗺️ Quest Map'},
    {id:'quiz',label:'⚔️ Boss Battle'},
    {id:'certification',label:'🏆 Achievements'},
    {id:'resources',label:'🎒 Inventory'},
    {id:'tracker',label:'📊 Stats'}
  ].map(t => `<button onclick="showTab('${t.id}')" id="btn-${t.id}">${t.label}</button>`).join('');
  renderPaceTracker();
  showTab('schedule');
}

function renderPaceTracker() {
  const el = document.getElementById('pace-tracker');
  if (!el) return;
  const START = new Date('2026-04-01');
  const now = new Date();
  if (now < START) { el.innerHTML = '<span style="color:var(--accent)">🚀 Starting Apr 1!</span>'; return; }

  const data = JSON.parse(localStorage.getItem('q-complete')||'{}');
  const allWeeks = [
    ...(typeof MONTH1!=='undefined'?MONTH1:[]),
    ...(typeof MONTH2!=='undefined'?MONTH2:[]),
    ...(typeof MONTH3!=='undefined'?MONTH3:[]),
    ...(typeof MONTH4!=='undefined'?MONTH4:[]),
    ...(typeof MONTH5!=='undefined'?MONTH5:[]),
    ...(typeof MONTH6!=='undefined'?MONTH6:[])
  ];

  // Expected: 1 week per week since start
  const weeksSinceStart = Math.min(36, Math.floor((now - START) / (7*86400000)));
  const expectedWeeks = weeksSinceStart;

  // Actual: count fully completed weeks
  let completedWeeks = 0;
  for (const w of allWeeks) {
    const dk = w.date.replace(/[^a-zA-Z0-9]/g,'');
    const blocks = w.blocks||[];
    if (blocks.length > 0 && blocks.every((_,i) => data[dk+'_'+i])) completedWeeks++;
    else break; // Stop at first incomplete week
  }

  const diff = expectedWeeks - completedWeeks;
  const ORIG_END = new Date('2026-12-23');
  const newEnd = new Date(ORIG_END.getTime() + diff * 7 * 86400000);

  let status, color;
  if (diff <= 0) {
    status = `🎯 On track! ${completedWeeks}/${expectedWeeks} weeks completed`;
    color = 'var(--accent3)';
  } else if (diff <= 1) {
    status = `⚡ Slightly behind — ${diff} week behind schedule. New completion: ${newEnd.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}`;
    color = '#fbbf24';
  } else {
    status = `⚠️ ${diff} weeks behind schedule! Expected: Week ${expectedWeeks}, Actual: Week ${completedWeeks}. New completion: ${newEnd.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}`;
    color = '#ef4444';
  }

  el.innerHTML = `<span style="color:${color};font-weight:600">${status}</span>
    <br><span style="color:var(--muted);font-size:.8rem">Tanish has completed ${completedWeeks} of 36 weeks</span>`;
}

function showTab(id) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.getElementById('btn-'+id).classList.add('active');
  if (id==='schedule') renderSchedule();
  if (id==='quiz') renderQuiz();
  if (id==='certification') renderCert();
  if (id==='resources') renderResources();
  if (id==='tracker') renderTracker();
}

// ── Schedule ──
function renderSchedule() {
  const el = document.getElementById('schedule');
  allWeeksCache.length = 0;
  const months = [
    {n:"Chapter 1",t:"🌱 The Quantum Awakening",data:MONTH1},
    {n:"Chapter 2",t:"🌊 Waves, States & Spooky Math",data:MONTH2},
    {n:"Chapter 3",t:"⚔️ Algorithm Arena",data:MONTH3},
    {n:"Chapter 4",t:"🔧 Building Quantum Machines",data:MONTH4},
    {n:"Chapter 5",t:"🧪 The Quantum Lab",data:MONTH5},
    {n:"Chapter 6",t:"📜 Certification Trials",data:MONTH6},
    {n:"Chapter 7",t:"🚀 Deep Quantum Computing",data:typeof MONTH7!=='undefined'?MONTH7:[]},
    {n:"Chapter 8",t:"🔬 Advanced Physics Unlocked",data:typeof MONTH8!=='undefined'?MONTH8:[]},
    {n:"Chapter 9",t:"👑 The Final Boss & Beyond",data:typeof MONTH9!=='undefined'?MONTH9:[]}
  ];
  months.forEach(m => m.data.forEach(d => allWeeksCache.push(d)));
  el.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
    <h2 style="margin:0">📅 Schedule</h2>
    <span id="progress-summary" style="color:var(--accent3);font-weight:600;font-size:.95rem"></span>
  </div>` + months.map(m => `
    <details class="week-collapse" style="margin-bottom:8px">
      <summary class="section-title" style="cursor:pointer;user-select:none">
        <span style="transition:transform .2s;display:inline-block" class="collapse-arrow">▶</span>
        ${m.n}: ${m.t} <span style="font-size:.8rem;color:var(--muted);font-weight:400">(${m.data.length} weeks)</span>
      </summary>
      <div class="week-grid" style="margin-top:12px">${m.data.map(d => renderWeekCard(d)).join('')}</div>
    </details>`).join('');
  el.querySelectorAll('details.week-collapse').forEach(det => {
    det.addEventListener('toggle', () => { det.querySelector('.collapse-arrow').style.transform = det.open?'rotate(90deg)':''; });
  });
  updateProgress();
}

function isDone(key) { return JSON.parse(localStorage.getItem('q-complete')||'{}')[key]||false; }
function toggleDone(key,cb) {
  const d = JSON.parse(localStorage.getItem('q-complete')||'{}');
  d[key]=!d[key]; localStorage.setItem('q-complete',JSON.stringify(d));
  if(cb) cb.checked=d[key]; updateProgress(); renderPaceTracker();
}
function updateProgress() {
  const d = JSON.parse(localStorage.getItem('q-complete')||'{}');
  let total=0,done=0;
  allWeeksCache.forEach(w => { const k=w.date.replace(/[^a-zA-Z0-9]/g,''); (w.blocks||[]).forEach((_,i)=>{total++;if(d[k+'_'+i])done++;}); });
  const el=document.getElementById('progress-summary');
  if(el) el.textContent=`${done}/${total} topics (${total?Math.round(done/total*100):0}%)`;
  // XP bar
  renderXP(done, total);
}

const LEVELS = [
  {name:"🌱 Quantum Newbie",min:0},
  {name:"⚡ Photon Apprentice",min:10},
  {name:"🌊 Wave Rider",min:25},
  {name:"⚛️ Atom Smasher",min:45},
  {name:"🔮 Superposition Master",min:65},
  {name:"🌀 Entanglement Wizard",min:85},
  {name:"🧠 Quantum Architect",min:105},
  {name:"🚀 Qubit Commander",min:125},
  {name:"👑 Quantum Legend",min:140}
];

function renderXP(done, total) {
  const el = document.getElementById('xp-bar');
  if (!el) return;
  const xp = done * 10;
  const level = [...LEVELS].reverse().find(l => done >= l.min) || LEVELS[0];
  const nextLevel = LEVELS[LEVELS.indexOf(level)+1];
  const pct = nextLevel ? Math.round((done-level.min)/(nextLevel.min-level.min)*100) : 100;
  el.innerHTML = `<div style="display:flex;align-items:center;gap:8px;justify-content:center">
    <span style="font-size:.85rem;font-weight:700;color:var(--accent2)">${level.name}</span>
    <span style="font-size:.8rem;color:var(--muted)">${xp} XP</span>
  </div>
  <div style="height:8px;background:var(--border);border-radius:4px;margin-top:4px;max-width:300px;margin-left:auto;margin-right:auto;overflow:hidden">
    <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,var(--accent2),var(--accent3));border-radius:4px;transition:width .5s"></div>
  </div>
  ${nextLevel?`<span style="font-size:.75rem;color:var(--muted)">Next: ${nextLevel.name} (${nextLevel.min*10} XP)</span>`:'<span style="font-size:.75rem;color:var(--accent3)">🎉 MAX LEVEL!</span>'}`;
}

function renderWeekCard(d) {
  const dayKey = d.date.replace(/[^a-zA-Z0-9]/g,'');
  const blocks = d.blocks||[];
  const cc = blocks.filter((_,i)=>isDone(dayKey+'_'+i)).length;
  const allDone = cc===blocks.length&&blocks.length>0;
  return `<details class="card">
    <summary style="cursor:pointer;display:flex;align-items:center;gap:8px">
      <div style="min-width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:700;flex-shrink:0;
        background:${allDone?'var(--accent3)':cc>0?'rgba(139,92,246,.2)':'var(--border)'};
        color:${allDone?'#fff':cc>0?'var(--accent2)':'var(--muted)'}">${cc}/${blocks.length}</div>
      <div>
        <h3 style="display:inline;${allDone?'text-decoration:line-through;opacity:.6':''}">${d.date}</h3>
        <h4 style="color:var(--accent2);margin-top:4px;${allDone?'opacity:.6':''}">${d.title}</h4>
      </div>
    </summary>
    <div style="margin-top:12px">
    ${blocks.map((b,i) => {
      const bk=dayKey+'_'+i, dn=isDone(bk);
      return `<div class="time-block" style="${dn?'opacity:.5':''}">
        <input type="checkbox" ${dn?'checked':''} onclick="toggleDone('${bk}',this)"
          style="accent-color:var(--accent3);width:18px;height:18px;cursor:pointer;flex-shrink:0">
        <span class="time-label">${b.t}</span>
        <div style="${dn?'text-decoration:line-through':''}">
          <strong>${b.type} ${b.content}</strong>
          ${b.links?b.links.map(l=>`<br><a href="${l.url}" target="_blank" style="color:var(--accent);font-size:.85rem">→ ${l.name}</a>`).join(''):''}
        </div></div>`;
    }).join('')}
    ${d.questions?`<details style="margin-top:12px">
      <summary style="cursor:pointer;color:var(--accent2);font-weight:600">🧪 Review Questions (${d.questions.length})</summary>
      <ol style="margin-top:8px;padding-left:20px;color:var(--muted);font-size:.9rem">
        ${d.questions.map(q=>`<li style="padding:4px 0">${q}</li>`).join('')}
      </ol></details>`:''}
    </div></details>`;
}

// ── Certification Path ──
function renderCert() {
  document.getElementById('certification').innerHTML = `
    <h2 class="section-title">🎓 Certification Path</h2>
    <p style="color:var(--muted);margin-bottom:20px">Earn credentials as you progress. Start with free badges, work toward formal certificates.</p>
    <div class="week-grid">
      <div class="card" style="border-color:var(--accent3)">
        <h3>🥉 Month 2: IBM Quantum Basics Badge</h3>
        <ul>
          <li>Complete "Basics of Quantum Information" on IBM Quantum Learning</li>
          <li>Free, self-paced, earns a digital badge</li>
          <li>Covers: qubits, gates, circuits, entanglement</li>
        </ul>
        <a href="https://learning.quantum.ibm.com/course/basics-of-quantum-information" target="_blank"
          style="display:inline-block;margin-top:12px;padding:8px 16px;background:var(--accent3);border-radius:6px;color:#fff;text-decoration:none;font-size:.9rem">Start Course →</a>
      </div>
      <div class="card" style="border-color:var(--accent)">
        <h3>🥈 Month 4: IBM Quantum Algorithms Badge</h3>
        <ul>
          <li>Complete "Fundamentals of Quantum Algorithms" on IBM Quantum Learning</li>
          <li>Free, covers Deutsch-Jozsa, Grover's, Shor's, QFT</li>
          <li>Hands-on Qiskit coding exercises</li>
        </ul>
        <a href="https://learning.quantum.ibm.com/course/fundamentals-of-quantum-algorithms" target="_blank"
          style="display:inline-block;margin-top:12px;padding:8px 16px;background:var(--accent);border-radius:6px;color:#fff;text-decoration:none;font-size:.9rem">Start Course →</a>
      </div>
      <div class="card" style="border-color:var(--accent2)">
        <h3>🥇 Month 5: Brilliant.org Quantum Computing</h3>
        <ul>
          <li>Complete the Quantum Computing course on Brilliant</li>
          <li>Interactive problems, visual explanations</li>
          <li>Covers: quantum circuits, algorithms, error correction</li>
        </ul>
        <a href="https://brilliant.org/courses/quantum-computing/" target="_blank"
          style="display:inline-block;margin-top:12px;padding:8px 16px;background:var(--accent2);border-radius:6px;color:#fff;text-decoration:none;font-size:.9rem">Start Course →</a>
      </div>
      <div class="card" style="border-color:#fbbf24">
        <h3>🏆 Month 6: Formal Certificate (Choose One)</h3>
        <ul>
          <li><strong>Coursera:</strong> Intro to Quantum Computing (University of Toronto) — certificate</li>
          <li><strong>edX:</strong> Quantum Computing Fundamentals (MITx) — verified certificate</li>
          <li><strong>Microsoft:</strong> Azure Quantum Katas completion badge</li>
          <li><strong>IBM:</strong> All IBM Quantum Learning badges collected</li>
        </ul>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
          <a href="https://www.coursera.org/learn/quantum-computing-algorithms" target="_blank" style="padding:8px 14px;background:var(--accent);border-radius:6px;color:#fff;text-decoration:none;font-size:.85rem">Coursera →</a>
          <a href="https://www.edx.org/learn/quantum-computing/massachusetts-institute-of-technology-quantum-computing-fundamentals" target="_blank" style="padding:8px 14px;background:var(--accent2);border-radius:6px;color:#fff;text-decoration:none;font-size:.85rem">edX MITx →</a>
          <a href="https://quantum.microsoft.com/en-us/experience/quantum-katas" target="_blank" style="padding:8px 14px;background:var(--accent3);border-radius:6px;color:#fff;text-decoration:none;font-size:.85rem">MS Katas →</a>
        </div>
      </div>
    </div>
    <h2 class="section-title" style="margin-top:30px">🚀 After 6 Months: What's Next?</h2>
    <div class="week-grid">
      <div class="card"><h3>🏫 Competitions</h3><ul>
        <li>Qiskit Global Summer School (annual, free)</li>
        <li>IBM Quantum Challenge (annual)</li>
        <li>Science Olympiad quantum events</li>
        <li>QOSF Mentorship Program</li>
      </ul></div>
      <div class="card"><h3>📖 Advanced Courses</h3><ul>
        <li>MIT OCW: Quantum Physics I, II, III (free)</li>
        <li>Coursera: Quantum Mechanics for Engineers</li>
        <li>edX: Quantum Information Science (MITx)</li>
        <li>PennyLane: Quantum Machine Learning</li>
      </ul></div>
      <div class="card"><h3>🔬 Research & Community</h3><ul>
        <li>Contribute to Qiskit open source</li>
        <li>Join r/QuantumComputing, Qiskit Slack</li>
        <li>Read arXiv quantum papers (start with reviews)</li>
        <li>Local university quantum labs (summer programs)</li>
      </ul></div>
    </div>`;
}

// ── Resources ──
function renderResources() {
  const R = [
    {cat:"Video Courses (Free)",items:[
      {name:"Khan Academy: Quantum Physics",type:"Free",url:"https://www.khanacademy.org/science/physics/quantum-physics"},
      {name:"3Blue1Brown: Linear Algebra (YouTube)",type:"YouTube",url:"https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab"},
      {name:"3Blue1Brown: Quantum (YouTube)",type:"YouTube",url:"https://www.youtube.com/results?search_query=3blue1brown+quantum"},
      {name:"Veritasium: Quantum Playlist",type:"YouTube",url:"https://www.youtube.com/results?search_query=veritasium+quantum+mechanics"},
      {name:"PBS Space Time: Quantum",type:"YouTube",url:"https://www.youtube.com/results?search_query=pbs+space+time+quantum"},
      {name:"Kurzgesagt: Quantum Videos",type:"YouTube",url:"https://www.youtube.com/results?search_query=kurzgesagt+quantum"},
      {name:"Looking Glass Universe",type:"YouTube",url:"https://www.youtube.com/@LookingGlassUniverse"},
      {name:"MinutePhysics",type:"YouTube",url:"https://www.youtube.com/@MinutePhysics"},
      {name:"Professor Dave Explains: Quantum",type:"YouTube",url:"https://www.youtube.com/results?search_query=professor+dave+quantum+mechanics"}
    ]},
    {cat:"Interactive Learning",items:[
      {name:"Brilliant.org: Quantum Mechanics",type:"Interactive",url:"https://brilliant.org/courses/quantum-mechanics/"},
      {name:"Brilliant.org: Quantum Computing",type:"Interactive",url:"https://brilliant.org/courses/quantum-computing/"},
      {name:"PhET: Quantum Simulations (free)",type:"Simulation",url:"https://phet.colorado.edu/en/simulations/filter?subjects=quantum-phenomena"},
      {name:"Quirk: Quantum Circuit Simulator",type:"Free",url:"https://algassert.com/quirk"},
      {name:"IBM Quantum Composer (drag & drop)",type:"Free",url:"https://quantum.ibm.com/composer"}
    ]},
    {cat:"Quantum Computing Platforms",items:[
      {name:"IBM Quantum Learning (free courses + badges)",type:"Free",url:"https://learning.quantum.ibm.com/"},
      {name:"IBM Quantum Lab (run on real hardware)",type:"Free",url:"https://quantum.ibm.com/"},
      {name:"Qiskit Documentation",type:"Docs",url:"https://docs.quantum.ibm.com/"},
      {name:"PennyLane: QML Tutorials",type:"Free",url:"https://pennylane.ai/qml/"},
      {name:"Microsoft Quantum Katas",type:"Free",url:"https://quantum.microsoft.com/en-us/experience/quantum-katas"},
      {name:"Google Cirq Documentation",type:"Docs",url:"https://quantumai.google/cirq"}
    ]},
    {cat:"Certification Courses",items:[
      {name:"Coursera: Intro to Quantum Computing (U of Toronto)",type:"Certificate",url:"https://www.coursera.org/learn/quantum-computing-algorithms"},
      {name:"edX: Quantum Computing Fundamentals (MITx)",type:"Certificate",url:"https://www.edx.org/learn/quantum-computing/massachusetts-institute-of-technology-quantum-computing-fundamentals"},
      {name:"Coursera: Quantum Mechanics for Engineers",type:"Certificate",url:"https://www.coursera.org/learn/quantum-mechanics-for-engineers"},
      {name:"MIT OCW: Quantum Physics I (free)",type:"Free",url:"https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/"}
    ]},
    {cat:"Python & Math",items:[
      {name:"W3Schools: Python Tutorial",type:"Free",url:"https://www.w3schools.com/python/"},
      {name:"NumPy Quickstart",type:"Free",url:"https://numpy.org/doc/stable/user/quickstart.html"},
      {name:"Matplotlib Tutorial",type:"Free",url:"https://matplotlib.org/stable/tutorials/introductory/pyplot.html"},
      {name:"Khan Academy: Linear Algebra",type:"Free",url:"https://www.khanacademy.org/math/linear-algebra"},
      {name:"Khan Academy: Complex Numbers",type:"Free",url:"https://www.khanacademy.org/math/precalculus/x9e81a4f98389efdf:complex"}
    ]}
  ];
  document.getElementById('resources').innerHTML = '<h2 class="section-title">📚 Resources</h2>' +
    R.map(r => `<h3 style="margin:20px 0 10px;color:var(--accent)">${r.cat}</h3>
      <table><thead><tr><th>Resource</th><th>Type</th><th>Link</th></tr></thead>
      <tbody>${r.items.map(i=>`<tr><td>${i.name}</td><td><span class="badge badge-blue">${i.type}</span></td>
        <td><a href="${i.url}" target="_blank" style="color:var(--accent)">Open →</a></td></tr>`).join('')}</tbody></table>`).join('');
}

// ── Tracker ──
function renderTracker() {
  const topics = [
    "Wave-Particle Duality","Double-Slit Experiment","Bohr Model & Photons","Heisenberg Uncertainty",
    "Wave Functions","Superposition","Entanglement","Quantum Gates & Circuits",
    "Linear Algebra Basics","Complex Numbers","Bra-Ket Notation","Bloch Sphere",
    "Deutsch-Jozsa Algorithm","Grover's Algorithm","Quantum Teleportation","Shor's Algorithm (Conceptual)",
    "Quantum Error Correction","Quantum Machine Learning Intro","Quantum Hardware","Mid-Point Project",
    "Quantum Chemistry","Quantum Information Theory","QAOA","Certification Earned"
  ];
  const saved = JSON.parse(localStorage.getItem('q-tracker')||'{}');
  const checked = Object.values(saved).filter(Boolean).length;
  const pct = Math.round(checked/topics.length*100);
  document.getElementById('tracker').innerHTML = `
    <h2 class="section-title">✅ Milestone Tracker</h2>
    <div class="card" style="margin-bottom:20px">
      <h3>Overall: ${pct}% (${checked}/${topics.length})</h3>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:linear-gradient(90deg,var(--accent),var(--accent2))"></div></div>
    </div>
    <div class="grid-2">
      <div class="card checklist"><h3>⚛️ Physics & Math</h3>
        ${topics.slice(0,12).map((t,i)=>`<label><input type="checkbox" ${saved[i]?'checked':''} onchange="toggleTrack(${i})"> ${t}</label>`).join('')}
      </div>
      <div class="card checklist"><h3>💻 Computing & Certification</h3>
        ${topics.slice(12).map((t,i)=>`<label><input type="checkbox" ${saved[i+12]?'checked':''} onchange="toggleTrack(${i+12})"> ${t}</label>`).join('')}
      </div>
    </div>`;
}
function toggleTrack(i) {
  const s=JSON.parse(localStorage.getItem('q-tracker')||'{}');
  s[i]=!s[i]; localStorage.setItem('q-tracker',JSON.stringify(s)); renderTracker();
}

// ── Quiz Tab ──
let quizState = {week:1, answers:{}, submitted:false};

function renderQuiz() {
  const el = document.getElementById('quiz');
  const history = JSON.parse(localStorage.getItem('q-quiz-history')||'{}');
  const weekButtons = Array.from({length:24},(_,i)=>i+1).map(w => {
    const score = history[w];
    const color = score===undefined?'var(--border)':score>=80?'var(--accent3)':score>=60?'#fbbf24':'#ef4444';
    return `<button onclick="startQuiz(${w})" style="padding:8px 12px;background:${score!==undefined?color:'var(--card)'};
      border:1px solid ${color};border-radius:6px;color:${score!==undefined?'#fff':'var(--text)'};cursor:pointer;font-size:.82rem;min-width:44px">
      W${w}${score!==undefined?' '+score+'%':''}</button>`;
  }).join('');

  el.innerHTML = `
    <h2 class="section-title">⚔️ Boss Battles — Weekly Quiz</h2>
    <p style="color:var(--muted);margin-bottom:16px">Defeat each week's boss by scoring 80%+. Green = defeated ✅, Yellow = wounded, Red = try again!</p>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:20px">${weekButtons}</div>
    <div id="quiz-area"></div>
    <div class="card" style="margin-top:20px">
      <h3>📧 Send Battle Report to Dad</h3>
      <p style="color:var(--muted);font-size:.9rem;margin:8px 0">Email your quest progress (quiz scores + XP + topics) to Dad.</p>
      <button onclick="sendProgressEmail()" style="padding:10px 20px;background:var(--accent);border:none;border-radius:8px;color:#fff;cursor:pointer;font-size:.9rem">
        📧 Send Report to venkatasivakumar@yahoo.com
      </button>
      <span id="email-status" style="margin-left:12px;color:var(--muted);font-size:.85rem"></span>
    </div>`;
}

function startQuiz(week) {
  quizState = {week, answers:{}, submitted:false};
  const quiz = QUIZZES[week];
  if (!quiz) return;
  const area = document.getElementById('quiz-area');
  area.innerHTML = `
    <div class="card" style="border-color:var(--accent2);margin-bottom:16px">
      <h3>Week ${week}: ${quiz.title}</h3>
      <p style="color:var(--muted);font-size:.9rem">Answer all 10 questions, then submit to see your score.</p>
    </div>
    ${quiz.questions.map((q,i) => `
      <div class="card" style="margin-bottom:10px" id="qq-${i}">
        <p style="font-weight:600;margin-bottom:10px">${i+1}. ${q.q}</p>
        ${q.opts.map((o,j) => `
          <label style="display:block;padding:8px 12px;margin:4px 0;border:1px solid var(--border);border-radius:6px;cursor:pointer;font-size:.9rem;transition:.2s"
            onmouseover="this.style.borderColor='var(--accent2)'" onmouseout="this.style.borderColor=quizState.answers[${i}]===${j}?'var(--accent)':'var(--border)'"
            onclick="selectAnswer(${i},${j},this)">
            <input type="radio" name="q${i}" value="${j}" style="margin-right:8px;accent-color:var(--accent)"> ${o}
          </label>`).join('')}
      </div>`).join('')}
    <button onclick="submitQuiz()" style="padding:12px 24px;background:var(--accent2);border:none;border-radius:8px;color:#fff;cursor:pointer;font-size:1rem;margin-top:12px">
      ✅ Submit Quiz
    </button>`;
}

function selectAnswer(qi, ai, label) {
  quizState.answers[qi] = ai;
  // Highlight selected
  const card = document.getElementById('qq-'+qi);
  card.querySelectorAll('label').forEach(l => l.style.borderColor='var(--border)');
  label.style.borderColor = 'var(--accent)';
}

function submitQuiz() {
  const quiz = QUIZZES[quizState.week];
  if (!quiz) return;
  let correct = 0;
  const wrong = [];
  quiz.questions.forEach((q,i) => {
    const card = document.getElementById('qq-'+i);
    const userAns = quizState.answers[i];
    if (userAns === q.ans) {
      correct++;
      card.style.borderColor = 'var(--accent3)';
    } else {
      wrong.push({i, q:q.q, yourAns: q.opts[userAns]||'No answer', correctAns: q.opts[q.ans]});
      card.style.borderColor = '#ef4444';
      // Show correct answer
      const labels = card.querySelectorAll('label');
      if (userAns !== undefined) labels[userAns].style.background = 'rgba(239,68,68,.15)';
      labels[q.ans].style.background = 'rgba(16,185,129,.15)';
      labels[q.ans].style.borderColor = 'var(--accent3)';
    }
  });

  const score = Math.round(correct/quiz.questions.length*100);
  // Save score
  const history = JSON.parse(localStorage.getItem('q-quiz-history')||'{}');
  history[quizState.week] = Math.max(history[quizState.week]||0, score);
  localStorage.setItem('q-quiz-history', JSON.stringify(history));

  // Show results
  const area = document.getElementById('quiz-area');
  const resultCard = document.createElement('div');
  resultCard.className = 'card';
  resultCard.style.borderColor = score>=80?'var(--accent3)':score>=60?'#fbbf24':'#ef4444';
  resultCard.style.marginBottom = '16px';

  let reviewHTML = '';
  if (wrong.length > 0) {
    reviewHTML = `<h4 style="margin:16px 0 8px;color:#ef4444">📖 Topics to Review:</h4>
      <ul>${wrong.map(w => `<li style="margin:4px 0"><strong>Q${w.i+1}:</strong> ${w.q}<br>
        <span style="color:#ef4444">Your answer: ${w.yourAns}</span> → <span style="color:var(--accent3)">Correct: ${w.correctAns}</span></li>`).join('')}</ul>`;
  }

  resultCard.innerHTML = `
    <h3>📊 Week ${quizState.week} Results: ${score}%</h3>
    <div style="display:flex;gap:20px;margin:16px 0;align-items:center">
      <div style="font-size:3rem;font-weight:700;color:${score>=80?'var(--accent3)':score>=60?'#fbbf24':'#ef4444'}">${score}%</div>
      <div>
        <p>✅ Correct: ${correct}/${quiz.questions.length}</p>
        <p>❌ Wrong: ${wrong.length}/${quiz.questions.length}</p>
        <p style="margin-top:8px;font-weight:600;color:${score>=80?'var(--accent3)':score>=60?'#fbbf24':'#ef4444'}">
          ${score>=90?'🌟 LEGENDARY! Boss defeated! You earned a rare quantum crystal! 💎':score>=80?'⚔️ Boss defeated! Nice moves, Gamer Tanish! Review the missed hits.':score>=60?'🛡️ Boss wounded but survived! Study the missed topics and try again.':'💀 Boss wins this round. Re-read the chapter materials and challenge again!'}
        </p>
      </div>
    </div>
    ${reviewHTML}
    <button onclick="startQuiz(${quizState.week})" style="margin-top:12px;padding:8px 16px;background:var(--accent2);border:none;border-radius:6px;color:#fff;cursor:pointer">🔄 Retake Quiz</button>
    <button onclick="sendProgressEmail()" style="margin-top:12px;margin-left:8px;padding:8px 16px;background:var(--accent);border:none;border-radius:6px;color:#fff;cursor:pointer">📧 Email Results to Dad</button>`;
  area.insertBefore(resultCard, area.firstChild);
}

function sendProgressEmail() {
  const history = JSON.parse(localStorage.getItem('q-quiz-history')||'{}');
  const topicData = JSON.parse(localStorage.getItem('q-complete')||'{}');
  const trackerData = JSON.parse(localStorage.getItem('q-tracker')||'{}');

  let quizSummary = '';
  for (let w = 1; w <= 36; w++) {
    if (history[w]!==undefined) quizSummary += `Week ${w}: ${history[w]}%${history[w]<70?' ⚠️ NEEDS REVIEW':''}\n`;
  }
  if (!quizSummary) quizSummary = 'No quizzes taken yet.\n';

  const completedTopics = Object.values(topicData).filter(Boolean).length;
  const milestones = Object.values(trackerData).filter(Boolean).length;

  const weakWeeks = [];
  for (let w = 1; w <= 36; w++) {
    if (history[w]!==undefined && history[w]<70) weakWeeks.push(`Week ${w} (${history[w]}%)`);
  }

  // Pace info
  const START = new Date('2026-04-01');
  const now = new Date();
  const weeksSinceStart = Math.min(36, Math.max(0, Math.floor((now-START)/(7*86400000))));
  const allW = [...(MONTH1||[]),...(MONTH2||[]),...(MONTH3||[]),...(MONTH4||[]),...(MONTH5||[]),...(MONTH6||[]),...(typeof MONTH7!=='undefined'?MONTH7:[]),...(typeof MONTH8!=='undefined'?MONTH8:[]),...(typeof MONTH9!=='undefined'?MONTH9:[])];
  let completedWeeks = 0;
  for (const w of allW) {
    const dk=w.date.replace(/[^a-zA-Z0-9]/g,'');
    if ((w.blocks||[]).length>0 && (w.blocks||[]).every((_,i)=>topicData[dk+'_'+i])) completedWeeks++;
    else break;
  }
  const diff = weeksSinceStart - completedWeeks;
  const paceStatus = diff<=0?'ON TRACK':''+diff+' WEEK(S) BEHIND SCHEDULE';

  const subject = encodeURIComponent("Gamer Tanish's Quantum Quest — Progress Report 🎮⚛️");
  const body = encodeURIComponent(
`GAMER TANISH'S QUANTUM QUEST — PROGRESS REPORT 🎮⚛️
=====================================================
Player: Tanish Venkata Naramsetti
Date: ${now.toLocaleDateString()}
XP: ${completedTopics*10}

PACE: ${paceStatus}
Expected: Week ${weeksSinceStart} | Actual: Week ${completedWeeks}
${diff>0?'New estimated completion: '+new Date(new Date('2026-12-23').getTime()+diff*7*86400000).toLocaleDateString():'On track for Dec 23, 2026 completion! 🎯'}

BOSS BATTLES (Quiz Scores):
${quizSummary}
TOPICS COMPLETED: ${completedTopics}
MILESTONES: ${milestones}/36

${weakWeeks.length>0?'⚠️ BOSSES TO RE-FIGHT:\n'+weakWeeks.join('\n')+'\n':'✅ ALL BOSSES DEFEATED! 🏆\n'}
---
Sent from Gamer Tanish's Quantum Quest`);

  window.open(`mailto:venkatasivakumar@yahoo.com?subject=${subject}&body=${body}`);
  document.getElementById('email-status').textContent = '✅ Email client opened!';
}

// ── Search ──
function globalSearch(query) {
  const el=document.getElementById('search-results'), ct=document.getElementById('search-count');
  if(!query||query.length<2){el.style.display='none';ct.textContent='';return;}
  const q=query.toLowerCase(), results=[];
  [MONTH1,MONTH2,MONTH3,MONTH4,MONTH5,MONTH6].forEach((m,mi)=>m.forEach(d=>{
    const text=`${d.title} ${d.blocks.map(b=>b.content).join(' ')} ${(d.questions||[]).join(' ')}`.toLowerCase();
    if(text.includes(q)) results.push({type:'📅',title:d.date+' — '+d.title,detail:d.blocks.map(b=>b.content).join(' | ')});
  }));
  if(typeof TIPS!=='undefined') TIPS.forEach(t=>{if(t.toLowerCase().includes(q)) results.push({type:'💡',title:t.substring(0,120),detail:''});});
  ct.textContent=results.length+' results';
  el.style.display='block';
  el.innerHTML=results.length?results.slice(0,20).map(r=>`<div style="padding:10px;border-bottom:1px solid var(--border)">
    <span class="badge badge-blue">${r.type}</span> <strong>${hl(r.title,q)}</strong>
    ${r.detail?`<br><span style="color:var(--muted);font-size:.82rem">${hl(r.detail,q)}</span>`:''}</div>`).join('')
    :'<p style="color:var(--muted);text-align:center">No results.</p>';
}
function hl(t,q){return t.replace(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`,'gi'),'<mark style="background:rgba(139,92,246,.3);color:var(--text);padding:0 2px;border-radius:2px">$1</mark>');}

document.addEventListener('DOMContentLoaded', init);
