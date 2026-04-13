// ===== STATE =====
let user = { name: '', gender: '', age: 0 };
let coins = 0;
let tasksDone = 0;
let tasksTotal = 0;

// ===== GENDER SELECT =====
function selectGender(g) {
  user.gender = g;
  document.getElementById('card-male').classList.remove('selected-male','selected-female');
  document.getElementById('card-female').classList.remove('selected-male','selected-female');
  document.getElementById(`card-${g}`).classList.add(`selected-${g}`);

  // Live theme preview on signup page
  document.body.className = `theme-${g}`;
  document.getElementById('btn-signup').disabled = false;
}

// ===== SIGNUP =====
function handleSignup(e) {
  e.preventDefault();
  user.name   = document.getElementById('inp-name').value.trim();
  user.age    = parseInt(document.getElementById('inp-age').value, 10);

  if (!user.gender) { alert('Please select a gender!'); return; }

  // Switch pages
  document.getElementById('signup-page').classList.remove('active');
  document.getElementById('dashboard-page').classList.add('active');

  initDashboard();
}

// ===== DASHBOARD INIT =====
function initDashboard() {
  const isMale   = user.gender === 'male';
  const isYouth  = user.age >= 15 && user.age <= 25;
  const title    = isMale ? 'King' : 'Queen';

  document.getElementById('topbar-greeting').textContent =
    `Hello ${title}, ${user.name}! 👑 Ready for today?`;

  loadTasks(isMale, isYouth);
  loadDiet(isMale, isYouth);
  loadExercise(isMale, isYouth);
  loadProgress();
}

// ===== TASKS DATA =====
function getTasks(isMale, isYouth) {
  if (isYouth && isMale) return [
    { title: 'Morning Hydration',      desc: 'Drink 2 glasses of water right after waking up.', icon: '💧' },
    { title: 'JEE Study Block — 2hrs', desc: 'Physics: Mechanics + 10 PYQs. No phone.', icon: '📚' },
    { title: 'Brain Food Breakfast',   desc: 'Eggs, banana, almonds + green tea.', icon: '🥚' },
    { title: 'Strength Training',      desc: '20 push-ups, 15 pull-ups, 30 squats.', icon: '🏋️' },
    { title: 'Revision Block — 1hr',   desc: 'Chemistry: Organic reactions flashcards.', icon: '🧪' },
    { title: 'Evening Walk',           desc: '30-min brisk walk. No earphones — think!', icon: '🚶' },
    { title: 'Sleep by 11 PM',         desc: 'Brain consolidates memory during sleep.', icon: '😴' },
  ];
  if (isYouth && !isMale) return [
    { title: 'Morning Hydration',      desc: 'Warm lemon water + 1 glass plain water.', icon: '🍋' },
    { title: 'JEE Study Block — 2hrs', desc: 'Maths: Calculus + 10 PYQs. Focus mode.', icon: '📐' },
    { title: 'Skin + Nutrition',       desc: 'Vitamin C fruit + walnuts for brain & skin.', icon: '🍊' },
    { title: 'Yoga & Flexibility',     desc: '20-min yoga: Sun salutation + stretches.', icon: '🧘' },
    { title: 'Revision Block — 1hr',   desc: 'Physics: Optics + formula revision.', icon: '🔭' },
    { title: 'Evening Jog',            desc: '20-min light jog or dance workout.', icon: '🏃' },
    { title: 'Sleep by 10:30 PM',      desc: 'Consistent sleep = better memory retention.', icon: '😴' },
  ];
  if (!isYouth && isMale) return [
    { title: 'Morning Walk',           desc: '30-min brisk walk before breakfast.', icon: '🚶' },
    { title: 'Heart-Healthy Breakfast',desc: 'Oats, flaxseeds, low-fat milk.', icon: '🥣' },
    { title: 'BP Check',               desc: 'Log your blood pressure reading.', icon: '🩺' },
    { title: 'Low-Sugar Lunch',        desc: 'Brown rice, dal, sabzi — no fried items.', icon: '🍱' },
    { title: 'Stretching Session',     desc: '15-min full body stretch + deep breathing.', icon: '🤸' },
    { title: 'Hydration Goal',         desc: 'Complete 8 glasses of water today.', icon: '💧' },
    { title: 'Sleep by 10 PM',         desc: 'Adequate sleep reduces heart disease risk.', icon: '😴' },
  ];
  // !isYouth && !isMale
  return [
    { title: 'Morning Walk',           desc: '25-min walk + 5-min breathing exercise.', icon: '🌅' },
    { title: 'Calcium Breakfast',      desc: 'Milk, curd, sesame seeds for bone health.', icon: '🥛' },
    { title: 'Sugar-Free Day',         desc: 'Avoid sweets, white bread, packaged juice.', icon: '🚫' },
    { title: 'Yoga Session',           desc: '20-min yoga: Warrior pose + child pose.', icon: '🧘' },
    { title: 'Iron-Rich Lunch',        desc: 'Spinach dal, beetroot salad, whole wheat roti.', icon: '🥗' },
    { title: 'Hydration Goal',         desc: 'Complete 8 glasses of water today.', icon: '💧' },
    { title: 'Sleep by 10 PM',         desc: 'Quality sleep supports hormonal balance.', icon: '😴' },
  ];
}

function loadTasks(isMale, isYouth) {
  const data = getTasks(isMale, isYouth);
  tasksTotal = data.length;
  tasksDone  = 0;
  updateTaskProgress();

  const grid = document.getElementById('tasks-grid');
  grid.innerHTML = '';
  data.forEach((t, idx) => {
    const card = document.createElement('div');
    card.className = 'task-card';
    card.id = `task-${idx}`;
    card.innerHTML = `
      <input type="checkbox" class="task-check-box" id="chk-${idx}"
        onchange="completeTask(${idx}, this)"/>
      <div class="task-card-body">
        <div class="task-card-title">${t.icon} ${t.title}</div>
        <div class="task-card-desc">${t.desc}</div>
        <div class="task-card-reward">+10 🪙 on completion</div>
      </div>`;
    grid.appendChild(card);
  });
}

function completeTask(idx, checkbox) {
  const card = document.getElementById(`task-${idx}`);
  if (checkbox.checked) {
    card.classList.add('done');
    addCoins(10, checkbox);
    tasksDone++;
  } else {
    card.classList.remove('done');
    coins = Math.max(0, coins - 10);
    updateCoinDisplay();
    tasksDone--;
  }
  updateTaskProgress();
  if (tasksDone === tasksTotal) launchConfetti(150);
}

function updateTaskProgress() {
  const pct = tasksTotal === 0 ? 0 : Math.round((tasksDone / tasksTotal) * 100);
  document.getElementById('tasks-done-count').textContent = `${tasksDone}/${tasksTotal} done`;
  document.getElementById('mini-progress-fill').style.width = pct + '%';
  updateProgressTab();
}

// ===== COINS =====
function addCoins(amount, triggerEl) {
  coins += amount;
  updateCoinDisplay();
  spawnCoinBurst(triggerEl, amount);
}

function updateCoinDisplay() {
  const el = document.getElementById('coin-value');
  el.textContent = coins;
  el.classList.remove('pop');
  void el.offsetWidth; // reflow
  el.classList.add('pop');
}

function spawnCoinBurst(triggerEl, amount) {
  const layer = document.getElementById('coin-burst-layer');
  const rect  = triggerEl
    ? triggerEl.getBoundingClientRect()
    : { left: window.innerWidth / 2, top: window.innerHeight / 2 };

  for (let i = 0; i < 5; i++) {
    const el = document.createElement('div');
    el.className = 'coin-float';
    el.textContent = `+${amount} 🪙`;
    el.style.left = (rect.left + Math.random() * 60 - 20) + 'px';
    el.style.top  = (rect.top  + Math.random() * 20) + 'px';
    el.style.animationDelay = (i * 0.08) + 's';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1600);
  }
}

// ===== DIET DATA =====
function loadDiet(isMale, isYouth) {
  const plans = isYouth ? youthDiet(isMale) : parentDiet(isMale);
  const grid = document.getElementById('diet-grid');
  grid.innerHTML = '';
  plans.forEach(p => {
    const card = document.createElement('div');
    card.className = 'diet-card glass';
    card.innerHTML = `
      <div class="diet-meal">${p.meal}</div>
      <div class="diet-title">${p.title}</div>
      <ul class="diet-items">${p.items.map(i => `<li>${i}</li>`).join('')}</ul>
      ${p.note ? `<div class="diet-note">💡 ${p.note}</div>` : ''}`;
    grid.appendChild(card);
  });
}

function youthDiet(isMale) {
  return [
    { meal: 'Early Morning', title: 'Brain Activation', items: ['Warm water + lemon', 'Soaked almonds (5-6)', 'Walnuts (2)'], note: 'Omega-3 boosts memory & focus.' },
    { meal: 'Breakfast', title: isMale ? 'Protein Power' : 'Glow & Focus', items: isMale ? ['3 boiled eggs / paneer bhurji', 'Whole wheat toast', 'Banana + green tea'] : ['Oats with milk & berries', 'Boiled egg / paneer', 'Orange juice (fresh)'], note: 'Fuel for 4-hour JEE study block.' },
    { meal: 'Mid-Morning', title: 'Study Snack', items: ['Mixed dry fruits', 'Dark chocolate (2 squares)', 'Coconut water'], note: 'Glucose for sustained brain energy.' },
    { meal: 'Lunch', title: 'Power Lunch', items: ['Brown rice / 2 rotis', 'Dal + sabzi', 'Curd / raita', 'Salad (cucumber, tomato)'], note: 'Avoid heavy fried food — causes brain fog.' },
    { meal: 'Evening', title: 'Revision Fuel', items: ['Sprouts chaat', 'Green tea / black coffee', 'Fruit (apple / pomegranate)'], note: 'Antioxidants reduce study stress.' },
    { meal: 'Dinner', title: 'Light & Nutritious', items: ['2 rotis + dal', 'Sautéed veggies', 'Warm turmeric milk'], note: 'Turmeric milk improves sleep quality.' },
  ];
}

function parentDiet(isMale) {
  return [
    { meal: 'Early Morning', title: 'Heart Start', items: ['Warm water + methi seeds', 'Soaked raisins (8-10)', '1 tsp flaxseed powder'], note: 'Flaxseeds lower bad cholesterol.' },
    { meal: 'Breakfast', title: isMale ? 'Heart-Healthy' : 'Bone & Iron', items: isMale ? ['Oats porridge', 'Low-fat milk', 'Banana'] : ['Ragi dosa / idli', 'Curd', 'Seasonal fruit'], note: isMale ? 'Oats reduce LDL cholesterol.' : 'Ragi is rich in calcium & iron.' },
    { meal: 'Mid-Morning', title: 'Light Snack', items: ['Roasted chana', 'Buttermilk (no salt)', 'Amla / gooseberry'], note: 'Amla is a natural immunity booster.' },
    { meal: 'Lunch', title: 'Balanced Plate', items: ['Brown rice / 2 rotis', 'Moong dal', 'Palak / lauki sabzi', 'Salad'], note: 'Avoid white rice & maida products.' },
    { meal: 'Evening', title: 'Light Snack', items: ['Roasted makhana', 'Herbal tea (tulsi/ginger)', 'Cucumber slices'], note: 'Makhana is low-calorie & heart-friendly.' },
    { meal: 'Dinner', title: 'Easy Digest', items: ['Khichdi / 1-2 rotis', 'Vegetable soup', 'Warm milk with turmeric'], note: 'Eat dinner before 8 PM for better digestion.' },
  ];
}

// ===== EXERCISE DATA =====
function loadExercise(isMale, isYouth) {
  const steps = isYouth ? youthExercise(isMale) : parentExercise(isMale);
  const list = document.getElementById('exercise-list');
  list.innerHTML = '';
  steps.forEach((s, i) => {
    const el = document.createElement('div');
    el.className = 'exercise-step glass';
    el.innerHTML = `
      <div class="step-num">${String(i+1).padStart(2,'0')}</div>
      <div class="step-body">
        <div class="step-name">${s.name}</div>
        <div class="step-detail">${s.detail}</div>
        <div class="step-duration">⏱ ${s.duration}</div>
      </div>`;
    list.appendChild(el);
  });
}

function youthExercise(isMale) {
  if (isMale) return [
    { name: 'Warm-Up Jog',       detail: 'Light jog in place or around the room. Get the blood flowing.', duration: '5 mins' },
    { name: 'Push-Ups',          detail: '3 sets × 15 reps. Keep core tight, full range of motion.', duration: '8 mins' },
    { name: 'Pull-Ups / Rows',   detail: '3 sets × 8-10 reps. Great for back & biceps.', duration: '8 mins' },
    { name: 'Squats',            detail: '3 sets × 20 reps. Builds leg strength & testosterone.', duration: '7 mins' },
    { name: 'Plank Hold',        detail: '3 sets × 45 seconds. Builds core for long study sessions.', duration: '5 mins' },
    { name: 'Breathing & Stretch', detail: 'Deep belly breathing + full body stretch. Reduces cortisol.', duration: '7 mins' },
  ];
  return [
    { name: 'Warm-Up Walk',      detail: 'Brisk walk or light jog. Energize the body.', duration: '5 mins' },
    { name: 'Sun Salutation',    detail: '5 rounds of Surya Namaskar. Full body activation.', duration: '10 mins' },
    { name: 'Yoga — Warrior',    detail: 'Warrior I & II poses. Builds strength & focus.', duration: '8 mins' },
    { name: 'Core — Crunches',   detail: '3 sets × 15 reps. Strengthens core & posture.', duration: '6 mins' },
    { name: 'Hip Flexibility',   detail: 'Butterfly pose + pigeon pose. Reduces sitting stiffness.', duration: '6 mins' },
    { name: 'Meditation',        detail: '5-min mindfulness. Reduces exam anxiety significantly.', duration: '5 mins' },
  ];
}

function parentExercise(isMale) {
  if (isMale) return [
    { name: 'Morning Walk',      detail: 'Brisk walk at moderate pace. Best cardio for heart health.', duration: '30 mins' },
    { name: 'Light Stretching',  detail: 'Neck, shoulder, back stretches. Reduces stiffness.', duration: '10 mins' },
    { name: 'Chair Squats',      detail: '3 sets × 10 reps. Sit-to-stand exercise. Safe for knees.', duration: '8 mins' },
    { name: 'Deep Breathing',    detail: 'Anulom Vilom pranayama. Lowers blood pressure naturally.', duration: '10 mins' },
    { name: 'Evening Stroll',    detail: 'Gentle 20-min walk after dinner. Aids digestion & sleep.', duration: '20 mins' },
  ];
  return [
    { name: 'Morning Walk',      detail: 'Gentle 25-min walk. Improves bone density & mood.', duration: '25 mins' },
    { name: 'Yoga — Gentle',     detail: 'Cat-cow, child pose, seated forward bend. Joint-friendly.', duration: '15 mins' },
    { name: 'Wall Push-Ups',     detail: '3 sets × 10 reps. Upper body strength without strain.', duration: '6 mins' },
    { name: 'Pranayama',         detail: 'Bhramari + Anulom Vilom. Reduces stress hormones.', duration: '10 mins' },
    { name: 'Evening Stroll',    detail: '20-min walk after dinner. Regulates blood sugar.', duration: '20 mins' },
  ];
}

// ===== PROGRESS TAB =====
function loadProgress() { updateProgressTab(); }

function updateProgressTab() {
  const pct = tasksTotal === 0 ? 0 : Math.round((tasksDone / tasksTotal) * 100);
  const cards = [
    { icon: '🪙', val: coins,      label: 'Total Coins' },
    { icon: '✅', val: tasksDone,  label: 'Tasks Done' },
    { icon: '📈', val: pct + '%',  label: 'Completion' },
    { icon: '🔥', val: tasksDone > 0 ? '1' : '0', label: 'Day Streak' },
  ];
  const wrap = document.getElementById('progress-cards');
  wrap.innerHTML = '';
  cards.forEach(c => {
    const el = document.createElement('div');
    el.className = 'prog-card glass';
    el.innerHTML = `
      <div class="prog-card-icon">${c.icon}</div>
      <div class="prog-card-val">${c.val}</div>
      <div class="prog-card-label">${c.label}</div>`;
    wrap.appendChild(el);
  });
}

// ===== NAV TABS =====
function switchDashTab(name, el) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById(`tab-${name}`).classList.add('active');
  if (name === 'progress') updateProgressTab();
}

// ===== LOGOUT =====
function logout() {
  coins = 0; tasksDone = 0; tasksTotal = 0;
  user = { name: '', gender: '', age: 0 };
  document.body.className = 'theme-default';
  document.getElementById('dashboard-page').classList.remove('active');
  document.getElementById('signup-page').classList.add('active');
  document.getElementById('signup-form').reset();
  document.getElementById('card-male').classList.remove('selected-male','selected-female');
  document.getElementById('card-female').classList.remove('selected-male','selected-female');
  document.getElementById('btn-signup').disabled = true;
  document.getElementById('coin-value').textContent = '0';
  // reset nav
  document.querySelectorAll('.nav-tab').forEach((t,i) => t.classList.toggle('active', i===0));
  document.querySelectorAll('.dash-tab').forEach((t,i) => t.classList.toggle('active', i===0));
}

// ===== CONFETTI ENGINE =====
const canvas = document.getElementById('confetti-canvas');
const ctx    = canvas.getContext('2d');
let particles = [], animFrame = null;

function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const COLORS = ['#ffd60a','#a855f7','#00ff88','#e879f9','#06b6d4','#ff4d6d','#f97316','#fff'];

function launchConfetti(count = 100) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.3,
      vx: (Math.random() - 0.5) * 7,
      vy: Math.random() * -9 - 2,
      size: Math.random() * 9 + 4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 9,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
      alpha: 1,
      gravity: 0.28 + Math.random() * 0.14,
    });
  }
  if (!animFrame) animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter(p => p.alpha > 0.02);
  particles.forEach(p => {
    p.x += p.vx; p.vy += p.gravity; p.y += p.vy;
    p.rotation += p.rotSpeed; p.alpha -= 0.011;
    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI / 180);
    ctx.fillStyle = p.color;
    if (p.shape === 'rect') ctx.fillRect(-p.size/2, -p.size/4, p.size, p.size/2);
    else { ctx.beginPath(); ctx.arc(0,0,p.size/2,0,Math.PI*2); ctx.fill(); }
    ctx.restore();
  });
  if (particles.length > 0) animFrame = requestAnimationFrame(animateConfetti);
  else { animFrame = null; ctx.clearRect(0,0,canvas.width,canvas.height); }
}
