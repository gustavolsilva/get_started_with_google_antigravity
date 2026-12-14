/**
 * Modern Pastel Pomodoro Timer - Logic
 */

// Mode Configurations
const MODES = {
  focus: {
    name: 'Focus',
    duration: 25 * 60, // 25 minutes
    label: 'Stay focused',
  },
  shortBreak: {
    name: 'Short Break',
    duration: 5 * 60, // 5 minutes
    label: 'Take a breath',
  },
  longBreak: {
    name: 'Long Break',
    duration: 15 * 60, // 15 minutes
    label: 'Rest & recharge',
  },
};

// Application State
let currentMode = 'focus';
let timeLeft = MODES.focus.duration;
let totalTime = MODES.focus.duration;
let isRunning = false;
let timerInterval = null;

// DOM Elements
const body = document.body;
const timeDisplay = document.getElementById('time-display');
const sessionStatus = document.getElementById('session-status');
const progressCircle = document.getElementById('progress-ring-circle');
const toggleBtn = document.getElementById('toggle-btn');
const toggleLabel = document.getElementById('toggle-label');
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');
const resetBtn = document.getElementById('reset-btn');
const tabButtons = document.querySelectorAll('.tab-btn');

// Circular Progress Dimensions (r = 120)
const CIRCLE_RADIUS = 120;
const CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

/**
 * Initialize circular progress stroke dash properties
 */
function initProgressRing() {
  progressCircle.style.strokeDasharray = `${CIRCUMFERENCE}`;
  progressCircle.style.strokeDashoffset = '0';
}

/**
 * Format seconds into MM:SS string
 * @param {number} seconds
 * @returns {string}
 */
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Update the timer display, progress ring, and browser page title
 */
function updateDisplay() {
  const formatted = formatTime(timeLeft);
  timeDisplay.textContent = formatted;

  // Calculate remaining fraction for progress ring
  const fraction = timeLeft / totalTime;
  const offset = CIRCUMFERENCE * (1 - fraction);
  progressCircle.style.strokeDashoffset = `${offset}`;

  // Update browser document title
  document.title = `${formatted} • ${MODES[currentMode].name}`;
}

/**
 * Set the running state and update UI button visuals
 * @param {boolean} running
 */
function setRunningState(running) {
  isRunning = running;

  if (running) {
    toggleLabel.textContent = 'Pause';
    playIcon.classList.add('hidden');
    pauseIcon.classList.remove('hidden');
    toggleBtn.classList.add('is-running');
    toggleBtn.setAttribute('aria-label', 'Pause timer');
  } else {
    toggleLabel.textContent = timeLeft < totalTime ? 'Resume' : 'Start';
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
    toggleBtn.classList.remove('is-running');
    toggleBtn.setAttribute('aria-label', 'Start timer');
  }
}

/**
 * Start or resume countdown interval
 */
function startTimer() {
  if (isRunning) return;

  setRunningState(true);

  timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      handleTimerComplete();
    }
  }, 1000);
}

/**
 * Pause the active countdown
 */
function pauseTimer() {
  if (!isRunning) return;

  clearInterval(timerInterval);
  timerInterval = null;
  setRunningState(false);
}

/**
 * Toggle between Start and Pause
 */
function toggleTimer() {
  if (isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

/**
 * Reset timer back to initial duration for the current mode
 */
function resetTimer() {
  pauseTimer();
  timeLeft = totalTime;
  sessionStatus.textContent = MODES[currentMode].label;
  setRunningState(false);
  toggleLabel.textContent = 'Start';
  updateDisplay();
}

/**
 * Switch timer mode (Focus, Short Break, Long Break)
 * @param {string} modeKey
 */
function switchMode(modeKey) {
  if (!MODES[modeKey]) return;

  pauseTimer();
  currentMode = modeKey;
  totalTime = MODES[modeKey].duration;
  timeLeft = totalTime;

  // Update body theme attribute
  body.setAttribute('data-mode', modeKey);

  // Update tabs active state & accessibility attributes
  tabButtons.forEach((btn) => {
    const isSelected = btn.dataset.mode === modeKey;
    btn.classList.toggle('active', isSelected);
    btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
  });

  // Update session label
  sessionStatus.textContent = MODES[modeKey].label;

  // Reset toggle button label
  toggleLabel.textContent = 'Start';

  updateDisplay();
}

/**
 * Play a calm, soothing completion chime using the Web Audio API
 */
function playCompletionChime() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();

    // Harmonics for a gentle meditation bell / singing bowl feel
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5 major arpeggio / ambient chime

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.12);

      const startTime = ctx.currentTime + idx * 0.12;
      const duration = 2.4;

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(0.08 / (idx + 1), startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration);
    });
  } catch (e) {
    // Audio might be blocked if user hasn't interacted, fail silently
    console.debug('Audio chime unable to play:', e);
  }
}

/**
 * Handle timer reaching 00:00
 */
function handleTimerComplete() {
  pauseTimer();
  timeLeft = 0;
  updateDisplay();
  sessionStatus.textContent = 'Session complete!';
  document.title = `Finished! • ${MODES[currentMode].name}`;
  playCompletionChime();

  if (currentMode === 'focus') {
    recordCompletedFocusSession();
  }
}

// ==========================================================================
// Task Tracker State and Management
// ==========================================================================

const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const tasksCounter = document.getElementById('tasks-counter');
const clearCompletedBtn = document.getElementById('clear-completed-btn');
const tasksEmptyState = document.getElementById('tasks-empty-state');

const STORAGE_KEY = 'pomodoro_tasks_list';

/**
 * Load tasks from localStorage
 * @returns {Array<{id: string, text: string, completed: boolean}>}
 */
function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.error('Failed to load tasks from localStorage:', e);
    return [];
  }
}

let tasks = loadTasks();

/**
 * Save current tasks to localStorage
 */
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (e) {
    console.error('Failed to save tasks to localStorage:', e);
  }
}

/**
 * Render the task list and update summary counters
 */
function renderTasks() {
  taskList.innerHTML = '';

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;

  tasksCounter.textContent = `${completed} / ${total} done`;

  if (total === 0) {
    tasksEmptyState.classList.remove('hidden');
    clearCompletedBtn.classList.add('hidden');
    return;
  }

  tasksEmptyState.classList.add('hidden');

  if (completed > 0) {
    clearCompletedBtn.classList.remove('hidden');
  } else {
    clearCompletedBtn.classList.add('hidden');
  }

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = `task-item${task.completed ? ' completed' : ''}`;
    li.dataset.id = task.id;

    const mainDiv = document.createElement('div');
    mainDiv.className = 'task-main';
    mainDiv.setAttribute('role', 'checkbox');
    mainDiv.setAttribute('aria-checked', task.completed ? 'true' : 'false');
    mainDiv.setAttribute('tabindex', '0');
    mainDiv.setAttribute('aria-label', `${task.completed ? 'Mark incomplete:' : 'Mark complete:'} ${task.text}`);

    const checkboxCustom = document.createElement('span');
    checkboxCustom.className = 'task-checkbox-custom';
    checkboxCustom.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
    `;

    const textSpan = document.createElement('span');
    textSpan.className = 'task-text';
    textSpan.textContent = task.text;

    mainDiv.appendChild(checkboxCustom);
    mainDiv.appendChild(textSpan);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'task-delete-btn';
    deleteBtn.type = 'button';
    deleteBtn.setAttribute('aria-label', `Delete task: ${task.text}`);
    deleteBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 6L6 18M6 6l12 12"></path>
      </svg>
    `;

    // Event handlers
    const toggleHandler = () => toggleTask(task.id);
    mainDiv.addEventListener('click', toggleHandler);
    mainDiv.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggleHandler();
      }
    });

    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteTask(task.id);
    });

    li.appendChild(mainDiv);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

/**
 * Add a new task
 * @param {string} text
 */
function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  const newTask = {
    id: Date.now().toString(),
    text: trimmed,
    completed: false,
  };

  tasks.unshift(newTask);
  saveTasks();
  renderTasks();
}

/**
 * Toggle task completion status
 * @param {string} id
 */
function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  task.completed = !task.completed;
  saveTasks();
  renderTasks();
}

/**
 * Delete a specific task
 * @param {string} id
 */
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

/**
 * Clear all completed tasks
 */
function clearCompletedTasks() {
  tasks = tasks.filter((t) => !t.completed);
  saveTasks();
  renderTasks();
}

// Event Listeners
toggleBtn.addEventListener('click', toggleTimer);
resetBtn.addEventListener('click', resetTimer);

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    switchMode(btn.dataset.mode);
  });
});

// Keyboard Accessibility (Space: Toggle, R: Reset)
window.addEventListener('keydown', (e) => {
  // Ignore if user is focused on interactive element that handles its own keys
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

  if (e.code === 'Space') {
    e.preventDefault();
    toggleTimer();
  } else if (e.key === 'r' || e.key === 'R') {
    resetTimer();
  }
});

// Task Event Listeners
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  addTask(taskInput.value);
  taskInput.value = '';
});

clearCompletedBtn.addEventListener('click', clearCompletedTasks);

// ==========================================================================
// Focus Analytics & Insights Management
// ==========================================================================

const kpiFocusTime = document.getElementById('kpi-focus-time');
const kpiPomodoros = document.getElementById('kpi-pomodoros');
const kpiStreak = document.getElementById('kpi-streak');
const weeklyTotalLabel = document.getElementById('weekly-total-label');
const barChartContainer = document.getElementById('bar-chart-container');
const toggleDemoStatsBtn = document.getElementById('toggle-demo-stats-btn');

const ANALYTICS_STORAGE_KEY = 'pomodoro_analytics_history';
let isShowingDemoData = false;

/**
 * Format date as YYYY-MM-DD in local time
 * @param {Date} [date]
 * @returns {string}
 */
function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format minutes into compact readable string (e.g., "1h 15m" or "45m")
 * @param {number} totalMinutes
 * @returns {string}
 */
function formatMinutes(totalMinutes) {
  if (totalMinutes === 0) return '0m';
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hours > 0 && mins > 0) return `${hours}h ${mins}m`;
  if (hours > 0) return `${hours}h`;
  return `${mins}m`;
}

/**
 * Load analytics data from localStorage
 * @returns {Record<string, {focusMinutes: number, pomodoros: number}>}
 */
function loadAnalyticsData() {
  try {
    const raw = localStorage.getItem(ANALYTICS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.error('Failed to load analytics data:', e);
    return {};
  }
}

/**
 * Save analytics data to localStorage
 * @param {Record<string, {focusMinutes: number, pomodoros: number}>} data
 */
function saveAnalyticsData(data) {
  try {
    localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save analytics data:', e);
  }
}

/**
 * Generate synthetic 7-day demo data
 * @returns {Record<string, {focusMinutes: number, pomodoros: number}>}
 */
function generateDemoData() {
  const demo = {};
  const demoMinutes = [50, 75, 100, 25, 125, 50, 75]; // realistic past 7 days
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = getLocalDateString(d);
    const mins = demoMinutes[6 - i];
    demo[key] = {
      focusMinutes: mins,
      pomodoros: Math.round(mins / 25),
    };
  }
  return demo;
}

/**
 * Calculate active consecutive day streak
 * @param {Record<string, {focusMinutes: number, pomodoros: number}>} data
 * @returns {number}
 */
function calculateStreak(data) {
  let streak = 0;
  const today = new Date();
  const todayKey = getLocalDateString(today);

  // If user has focused today, start check from today; otherwise start from yesterday
  const checkDate = new Date(today);
  const todayHasFocus = (data[todayKey]?.focusMinutes || 0) > 0;

  if (!todayHasFocus) {
    checkDate.setDate(checkDate.getDate() - 1);
  }

  while (true) {
    const key = getLocalDateString(checkDate);
    const minutes = data[key]?.focusMinutes || 0;
    if (minutes > 0) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

/**
 * Record a completed focus session into analytics
 */
function recordCompletedFocusSession() {
  const data = loadAnalyticsData();
  const todayKey = getLocalDateString();
  const sessionMinutes = Math.round(MODES.focus.duration / 60);

  if (!data[todayKey]) {
    data[todayKey] = { focusMinutes: 0, pomodoros: 0 };
  }

  data[todayKey].focusMinutes += sessionMinutes;
  data[todayKey].pomodoros += 1;

  saveAnalyticsData(data);

  if (!isShowingDemoData) {
    renderAnalytics();
  }
}

/**
 * Render KPI summary cards and 7-day bar chart
 */
function renderAnalytics() {
  const activeData = isShowingDemoData ? generateDemoData() : loadAnalyticsData();
  const todayKey = getLocalDateString();
  const todayStats = activeData[todayKey] || { focusMinutes: 0, pomodoros: 0 };

  // Update KPIs
  kpiFocusTime.textContent = formatMinutes(todayStats.focusMinutes);
  kpiPomodoros.textContent = String(todayStats.pomodoros);

  const streak = calculateStreak(activeData);
  kpiStreak.textContent = `${streak} ${streak === 1 ? 'day' : 'days'}`;

  // Build past 7 days array
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const past7Days = [];
  const today = new Date();
  let weeklyMinutes = 0;

  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateKey = getLocalDateString(d);
    const stats = activeData[dateKey] || { focusMinutes: 0, pomodoros: 0 };
    weeklyMinutes += stats.focusMinutes;

    past7Days.push({
      label: i === 0 ? 'Today' : days[d.getDay()],
      dateStr: dateKey,
      minutes: stats.focusMinutes,
      pomodoros: stats.pomodoros,
      isToday: i === 0,
    });
  }

  weeklyTotalLabel.textContent = `${formatMinutes(weeklyMinutes)} total`;

  // Determine chart scale (min 60 mins baseline)
  const maxMinutesInWeek = Math.max(60, ...past7Days.map((d) => d.minutes));

  // Render Bar Chart
  barChartContainer.innerHTML = '';

  past7Days.forEach((day) => {
    const col = document.createElement('div');
    col.className = `chart-day-col${day.isToday ? ' is-today' : ''}`;

    const heightPercent = Math.min(100, Math.round((day.minutes / maxMinutesInWeek) * 100));

    col.innerHTML = `
      <div class="chart-tooltip">
        ${day.minutes}m (${day.pomodoros} ${day.pomodoros === 1 ? 'session' : 'sessions'})
      </div>
      <div class="chart-bar-track">
        <div class="chart-bar-fill" style="height: ${heightPercent}%;"></div>
      </div>
      <span class="chart-day-label">${day.label}</span>
    `;

    barChartContainer.appendChild(col);
  });
}

// Toggle demo data button
toggleDemoStatsBtn.addEventListener('click', () => {
  isShowingDemoData = !isShowingDemoData;
  toggleDemoStatsBtn.classList.toggle('active', isShowingDemoData);
  toggleDemoStatsBtn.textContent = isShowingDemoData ? 'Reset to Real' : 'Load Demo Stats';
  renderAnalytics();
});

// Initialize on Load
initProgressRing();
updateDisplay();
renderTasks();
renderAnalytics();
