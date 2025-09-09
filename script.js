// Sample questions (English)
const DEFAULT_QUESTIONS = [
  {
    "q": "Choose the correct form: 'He ____ football every Sunday.'",
    "choices": ["play", "plays", "played", "playing"],
    "correct": 1
  },
  {
    "q": "Select the synonym of 'fast'",
    "choices": ["slow", "quick", "late", "weak"],
    "correct": 1
  },
  {
    "q": "Which is a noun?",
    "choices": ["sing", "book", "slowly", "happy"],
    "correct": 1
  },
  {
    "q": "Pick the correct article: 'I saw ___ eagle in the sky.'",
    "choices": ["a", "an", "the", "no article"],
    "correct": 1
  },
  {
    "q": "Choose the correct plural of 'man'",
    "choices": ["mans", "men", "manses", "mens"],
    "correct": 1
  },
  {
    "q": "Fill in the blank: 'We ____ to the park yesterday.'",
    "choices": ["go", "goes", "went", "gone"],
    "correct": 2
  },
  {
    "q": "Select the antonym of 'light'",
    "choices": ["bright", "heavy", "soft", "thin"],
    "correct": 1
  },
  {
    "q": "Which is an adjective?",
    "choices": ["running", "beauty", "tall", "quickly"],
    "correct": 2
  },
  {
    "q": "Choose the correct preposition: 'The cat is ____ the chair.'",
    "choices": ["on", "to", "at", "by"],
    "correct": 0
  },
  {
    "q": "Identify the pronoun: 'They are playing cricket.'",
    "choices": ["They", "playing", "cricket", "are"],
    "correct": 0
  },
  {
    "q": "Choose the correct comparative: 'This road is ____ than that one.'",
    "choices": ["wide", "wider", "widest", "more wide"],
    "correct": 1
  },
  {
    "q": "Select the synonym of 'angry'",
    "choices": ["happy", "mad", "calm", "joyful"],
    "correct": 1
  },
  {
    "q": "Which is a verb?",
    "choices": ["run", "table", "blue", "sad"],
    "correct": 0
  },
  {
    "q": "Pick the correct article: 'He found ___ old coin.'",
    "choices": ["a", "an", "the", "no article"],
    "correct": 1
  },
  {
    "q": "Choose the correct plural of 'tooth'",
    "choices": ["tooths", "teeth", "toothes", "teeths"],
    "correct": 1
  },
  {
    "q": "Choose the past tense: 'She ____ her homework last night.'",
    "choices": ["do", "does", "did", "doing"],
    "correct": 2
  },
  {
    "q": "Select the antonym of 'hot'",
    "choices": ["cold", "warm", "boiling", "heat"],
    "correct": 0
  },
  {
    "q": "Which is an adverb?",
    "choices": ["slow", "slowly", "slowness", "slower"],
    "correct": 1
  },
  {
    "q": "Pick the correct preposition: 'The ball is ____ the box.'",
    "choices": ["in", "on", "to", "by"],
    "correct": 0
  },
  {
    "q": "Identify the pronoun: 'This is mine.'",
    "choices": ["This", "is", "mine", "none"],
    "correct": 2
  },
  {
    "q": "Choose the correct superlative: 'This is the ____ building in town.'",
    "choices": ["tall", "taller", "tallest", "more tall"],
    "correct": 2
  },
  {
    "q": "Select the synonym of 'smart'",
    "choices": ["dull", "clever", "slow", "weak"],
    "correct": 1
  },
  {
    "q": "Which is a conjunction?",
    "choices": ["but", "run", "blue", "happy"],
    "correct": 0
  },
  {
    "q": "Pick the correct article: 'He met ___ honest man.'",
    "choices": ["a", "an", "the", "no article"],
    "correct": 1
  },
  {
    "q": "Choose the correct plural of 'leaf'",
    "choices": ["leafs", "leaves", "leafes", "leaf"],
    "correct": 1
  },
  {
    "q": "Fill in the blank: 'I ____ TV every evening.'",
    "choices": ["watch", "watches", "watched", "watching"],
    "correct": 0
  },
  {
    "q": "Select the antonym of 'rich'",
    "choices": ["wealthy", "poor", "great", "famous"],
    "correct": 1
  },
  {
    "q": "Which is a noun?",
    "choices": ["sing", "beauty", "happy", "go"],
    "correct": 1
  },
  {
    "q": "Pick the correct preposition: 'The dog ran ____ the road.'",
    "choices": ["on", "across", "to", "in"],
    "correct": 1
  },
  {
    "q": "Identify the pronoun: 'We are going to the park.'",
    "choices": ["We", "going", "park", "are"],
    "correct": 0
  },
  {
    "q": "Choose the correct comparative: 'My house is ____ than yours.'",
    "choices": ["big", "bigger", "biggest", "more big"],
    "correct": 1
  },
  {
    "q": "Select the synonym of 'cold'",
    "choices": ["chilly", "hot", "warm", "burning"],
    "correct": 0
  },
  {
    "q": "Which is a verb?",
    "choices": ["eat", "food", "tall", "happy"],
    "correct": 0
  },
  {
    "q": "Pick the correct article: 'She bought ___ apple.'",
    "choices": ["a", "an", "the", "no article"],
    "correct": 1
  },
  {
    "q": "Choose the correct plural of 'woman'",
    "choices": ["womans", "women", "woman", "womens"],
    "correct": 1
  },
  {
    "q": "Fill in the blank: 'We ____ in Kolkata.'",
    "choices": ["live", "lives", "living", "lived"],
    "correct": 0
  },
  {
    "q": "Select the antonym of 'happy'",
    "choices": ["sad", "joyful", "glad", "excited"],
    "correct": 0
  },
  {
    "q": "Which is an adjective?",
    "choices": ["quick", "quickly", "quicker", "run"],
    "correct": 0
  },
  {
    "q": "Pick the correct preposition: 'He is good ____ cricket.'",
    "choices": ["on", "in", "at", "by"],
    "correct": 2
  },
  {
    "q": "Identify the pronoun: 'That is my pen.'",
    "choices": ["That", "is", "my", "pen"],
    "correct": 0
  },
  {
    "q": "Choose the correct superlative: 'This is the ____ book of all.'",
    "choices": ["good", "better", "best", "more good"],
    "correct": 2
  },
  {
    "q": "Select the synonym of 'big'",
    "choices": ["large", "small", "tiny", "short"],
    "correct": 0
  },
  {
    "q": "Which is a conjunction?",
    "choices": ["and", "happy", "run", "blue"],
    "correct": 0
  },
  {
    "q": "Pick the correct article: '___ moon looks bright.'",
    "choices": ["A", "An", "The", "No article"],
    "correct": 2
  },
  {
    "q": "Choose the correct plural of 'foot'",
    "choices": ["foots", "feet", "footes", "feets"],
    "correct": 1
  },
  {
    "q": "Fill in the blank: 'He is ____ to the market now.'",
    "choices": ["go", "goes", "going", "gone"],
    "correct": 2
  },
  {
    "q": "Select the antonym of 'high'",
    "choices": ["tall", "low", "short", "small"],
    "correct": 1
  },
  {
    "q": "Which is an adverb?",
    "choices": ["soft", "softly", "softer", "softness"],
    "correct": 1
  },
  {
    "q": "Pick the correct preposition: 'We are waiting ____ the bus.'",
    "choices": ["in", "on", "for", "at"],
    "correct": 2
  },
  {
    "q": "Identify the pronoun: 'This is yours.'",
    "choices": ["This", "is", "yours", "none"],
    "correct": 2
  }
];

// --- State ---
let questions = [];
let teams = [];
let teamScores = [];
let currentTeamIndex = 0;
let qPointer = 0;
let timePerQ = 20;
let timerInterval = null;
let timeLeft = 0;

// --- DOM ---
const numTeamsEl = document.getElementById('numTeams');
const teamNamesArea = document.getElementById('teamNamesArea');
const startBtn = document.getElementById('startBtn');
const editQsBtn = document.getElementById('editQsBtn');
const resetLbBtn = document.getElementById('resetLbBtn');
const quizCard = document.getElementById('quizCard');
const setupCard = document.getElementById('setupCard');
const editCard = document.getElementById('editCard');
const qText = document.getElementById('qText');
const choicesEl = document.getElementById('choices');
const qIndex = document.getElementById('qIndex');
const qTotal = document.getElementById('qTotal');
const currentTeamName = document.getElementById('currentTeamName');
const timerEl = document.getElementById('timer');
const teamsList = document.getElementById('teamsList');
const leaderboardBody = document.getElementById('leaderboardBody');
// const totalQsSpan = document.getElementById('totalQsSpan');

// Edit DOM
const editQsList = document.getElementById('questionsList');
const addQBtn = document.getElementById('addQBtn');
const newQText = document.getElementById('newQText');
const newChoices = document.getElementById('newChoices');
const newCorrect = document.getElementById('newCorrect');
const doneEditBtn = document.getElementById('doneEditBtn');
const editBtn = document.getElementById('editQsBtn');

// Import / export
// const exportBtn = document.getElementById('exportBtn');
// const importBtn = document.getElementById('importBtn');

// Buttons
const skipBtn = document.getElementById('skipBtn');
const nextBtn = document.getElementById('nextBtn');

// Utils: localStorage keys
const Q_KEY = 'english_quiz_questions_v1';
const LB_KEY = 'english_quiz_leaderboard_v1';

function loadFromStorage(){
  const q = localStorage.getItem(Q_KEY);
  questions = q ? JSON.parse(q) : DEFAULT_QUESTIONS.slice();
  const lb = localStorage.getItem(LB_KEY);
  if(lb){
    teamScores = JSON.parse(lb).scores || [];
    teams = JSON.parse(lb).teams || [];
  }
}

function saveQuestions(){ localStorage.setItem(Q_KEY, JSON.stringify(questions)); renderEditList(); }
function saveLeaderboard(){ localStorage.setItem(LB_KEY, JSON.stringify({teams, scores: teamScores})); renderLeaderboard(); }

function renderTeamInputs(){
  teamNamesArea.innerHTML = '';
  const n = +numTeamsEl.value;
  for(let i=0;i<n;i++){
    const wrapper = document.createElement('div');
    wrapper.style.marginTop='8px'
    wrapper.innerHTML = `<label>Team ${i+1} name</label><input type="text" class="teamName" value="Team ${i+1}">`;
    teamNamesArea.appendChild(wrapper);
  }
}

function renderTeamsList(){
  teamsList.innerHTML='';
  teams.forEach((t,idx)=>{
    const el = document.createElement('div'); el.className='team-pill'; el.textContent = `${t} — ${teamScores[idx]||0}`;
    teamsList.appendChild(el);
  });
}

function renderLeaderboard(){
  leaderboardBody.innerHTML='';
  const rows = teams.map((t,idx)=>({t,score:teamScores[idx]||0})).sort((a,b)=>b.score-a.score);
  rows.forEach(r=>{
    const tr = document.createElement('tr'); tr.innerHTML = `<td>${r.t}</td><td>${r.score}</td>`; leaderboardBody.appendChild(tr);
  })
}

function renderEditList(){
  editQsList.innerHTML='';
  questions.forEach((item,idx)=>{
    const div = document.createElement('div'); div.style.padding='8px'; div.style.borderRadius='8px'; div.style.background='rgba(255,255,255,0.02)'; div.style.cursor='pointer';
    div.textContent = `${idx+1}. ${item.q}`;
    div.title = 'Click to remove this question';
    div.onclick = ()=>{ if(confirm('Remove this question?')){ questions.splice(idx,1); saveQuestions(); /* totalQsSpan.textContent = questions.length; */ }};
    editQsList.appendChild(div);
  })
}

function startQuiz(){
  // read team names
  teams = Array.from(document.querySelectorAll('.teamName')).map(i=>i.value.trim()||'Team');
  teamScores = teams.map(()=>0);
  currentTeamIndex = 0; qPointer = 0;
  timePerQ = Math.max(5, parseInt(document.getElementById('timePerQ').value) || 20);
  document.getElementById('qTotal').textContent = questions.length;
  document.getElementById('qIndex').textContent = 1;
  updateUIForStart();
  loadQuestion();
  saveLeaderboard();
}

function updateUIForStart(){
  setupCard.style.display='none'; quizCard.style.display='block'; editCard.style.display='none';
  renderTeamsList(); renderLeaderboard();
}

function loadQuestion(){
  if(qPointer >= questions.length){ endQuiz(); return; }
  const q = questions[qPointer];
  qText.textContent = q.q;
  choicesEl.innerHTML='';
  q.choices.forEach((c,idx)=>{
    const d = document.createElement('div'); d.className='choice'; d.textContent = c; d.dataset.index = idx;
    d.onclick = ()=>selectAnswer(idx, d);
    choicesEl.appendChild(d);
  });
  qIndex.textContent = qPointer+1;
  currentTeamName.textContent = teams[currentTeamIndex] || `Team ${currentTeamIndex+1}`;
  startTimer();
}

function startTimer(){ stopTimer(); timeLeft = timePerQ; timerEl.textContent = timeLeft; timerInterval = setInterval(()=>{ timeLeft--; timerEl.textContent = timeLeft; if(timeLeft<=0){ markTimeout(); } },1000); }
function stopTimer(){ if(timerInterval){ clearInterval(timerInterval); timerInterval=null; } }
function markTimeout(){ stopTimer(); // skip - no points
  showAnswerReveal(null);
}

function selectAnswer(choiceIndex, element){ stopTimer(); const q = questions[qPointer];
  const correct = q.correct;
  if(choiceIndex === correct){ element.classList.add('correct'); teamScores[currentTeamIndex] = (teamScores[currentTeamIndex]||0) + 1; }
  else{ element.classList.add('wrong'); // highlight correct
    const correctEl = Array.from(document.querySelectorAll('.choice')).find(c=>+c.dataset.index===correct); if(correctEl) correctEl.classList.add('correct');
  }
  saveLeaderboard(); renderTeamsList(); renderLeaderboard();
}

function showAnswerReveal(chosenIndex){ // visually reveal correct
  const q = questions[qPointer];
  const correct = q.correct;
  const nodes = Array.from(document.querySelectorAll('.choice'));
  nodes.forEach(n=>{ const idx = +n.dataset.index; if(idx===correct) n.classList.add('correct'); });
}

function nextTurn(){
  // advance pointers
  qPointer++;
  currentTeamIndex = (currentTeamIndex + 1) % teams.length;
  if(qPointer >= questions.length){ endQuiz(); return; }
  loadQuestion();
}

function endQuiz(){ stopTimer(); alert('Quiz ended — displaying final leaderboard'); setupCard.style.display='block'; quizCard.style.display='none'; editCard.style.display='none'; renderLeaderboard(); }

// Edit handlers
addQBtn.addEventListener('click', ()=>{
  const txt = newQText.value.trim(); const ch = newChoices.value.split(',').map(s=>s.trim()).filter(Boolean); const corr = parseInt(newCorrect.value) || 0;
  if(!txt || ch.length<2){ alert('Enter a question and at least two choices'); return; }
  questions.push({q:txt, choices:ch, correct: Math.max(0, Math.min(ch.length-1, corr))});
  newQText.value=''; newChoices.value=''; newCorrect.value='0'; saveQuestions(); /* totalQsSpan.textContent = questions.length; */
});

editBtn.addEventListener('click', ()=>{ setupCard.style.display='none'; quizCard.style.display='none'; editCard.style.display='block'; renderEditList(); });
doneEditBtn.addEventListener('click', ()=>{ setupCard.style.display='block'; editCard.style.display='none'; });

startBtn.addEventListener('click', ()=>{ // prepare team names if needed
  // if team name inputs not rendered or changed, render them
  const tns = document.querySelectorAll('.teamName');
  if(!tns || tns.length===0){ alert('Please enter team names'); renderTeamInputs(); return; }
  // ensure we have at least one team
  startQuiz();
});

numTeamsEl.addEventListener('change', renderTeamInputs);

skipBtn.addEventListener('click', ()=>{ stopTimer(); // no score change
  showAnswerReveal(null);
});

nextBtn.addEventListener('click', ()=>{ // move to next
  stopTimer(); nextTurn();
});

resetLbBtn.addEventListener('click', ()=>{ if(confirm('Clear leaderboard and teams?')){ localStorage.removeItem(LB_KEY); teams=[]; teamScores=[]; renderTeamsList(); renderLeaderboard(); } });

// exportBtn.addEventListener('click', ()=>{
//   const data = JSON.stringify(questions, null, 2); const blob = new Blob([data], {type:'application/json'}); const url = URL.createObjectURL(blob);
//   const a = document.createElement('a'); a.href = url; a.download = 'english-questions.json'; a.click(); URL.revokeObjectURL(url);
// });

// importBtn.addEventListener('click', ()=>{
//   const txt = prompt('Paste JSON of questions array (q, choices[], correct index)');
//   if(!txt) return;
//   try{ const arr = JSON.parse(txt); if(Array.isArray(arr)){ questions = arr; saveQuestions(); totalQsSpan.textContent = questions.length; alert('Imported.'); } else alert('Invalid format.'); } catch(e){ alert('Invalid JSON'); }
// });

// on load
(function(){ loadFromStorage(); renderTeamInputs(); renderEditList(); /* totalQsSpan.textContent = questions.length; */ renderLeaderboard(); renderTeamsList(); })();

// expose for debugging (optional)
window._quiz = {questions, saveQuestions, loadFromStorage};
