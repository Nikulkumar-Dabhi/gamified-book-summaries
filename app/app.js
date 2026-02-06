/**
 * Gamified Book Summary - Duolingo-style app logic
 */

const STORAGE_KEY = 'gamified-book-summary';

const state = {
  book: null,
  lessonIndex: 0,
  tipIndex: 0,
  exerciseIndex: 0,
  xp: 0,
  streak: 0,
  lastVisitDate: null,
  completedLessons: [],
  hearts: 5,
};

// ----- Persist ----- */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    state.xp = saved.xp ?? 0;
    state.streak = saved.streak ?? 0;
    state.lastVisitDate = saved.lastVisitDate ?? null;
    state.completedLessons = Array.isArray(saved.completedLessons) ? saved.completedLessons : [];
    state.hearts = saved.hearts ?? 5;
  } catch (_) {}
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      xp: state.xp,
      streak: state.streak,
      lastVisitDate: state.lastVisitDate,
      completedLessons: state.completedLessons,
      hearts: state.hearts,
    }));
  } catch (_) {}
}

function updateStreak() {
  const today = new Date().toDateString();
  if (state.lastVisitDate === today) return;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toDateString();
  if (state.lastVisitDate === yesterdayStr) {
    state.streak += 1;
  } else {
    state.streak = 1;
  }
  state.lastVisitDate = today;
  saveState();
}

// ----- DOM ----- */
function $(sel, el = document) { return el.querySelector(sel); }
function $$(sel, el = document) { return el.querySelectorAll(sel); }

function showScreen(id) {
  $$('.screen').forEach(s => s.classList.remove('active'));
  const screen = $(`#${id}`);
  if (screen) screen.classList.add('active');

  const backBtn = $('.back-btn');
  if (backBtn) {
    backBtn.style.display = id === 'screen-home' ? 'none' : 'flex';
  }
}

function updateProgressBar() {
  if (!state.book) return;
  const total = state.book.lessons.length;
  const done = state.completedLessons.length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const fill = $('.progress-fill');
  if (fill) {
    fill.style.width = `${pct}%`;
    $('.progress-bar')?.setAttribute('aria-valuenow', pct);
  }
}

function updateTopBar() {
  const xpEl = $('#xp-value');
  if (xpEl) xpEl.textContent = state.xp;
  const streakEl = $('#streak-value');
  if (streakEl) streakEl.textContent = state.streak;
  $$('.heart').forEach((h, i) => {
    h.classList.toggle('full', i < state.hearts);
    h.classList.toggle('lost', i >= state.hearts);
  });
  updateProgressBar();
}

// ----- Home ----- */
function renderHome() {
  if (!state.book) return;
  const total = state.book.lessons.length;
  const done = state.completedLessons.length;
  $('#lessons-total').textContent = total;
  $('#lessons-done').textContent = done;
  $('#btn-continue').style.display = done > 0 ? 'block' : 'none';
  $('#btn-start').style.display = done > 0 ? 'none' : 'block';
  if (done > 0 && done < total) {
    $('#btn-continue').style.display = 'block';
    $('#btn-start').style.display = 'none';
  } else if (done === total) {
    $('#btn-continue').textContent = 'Review';
    $('#btn-continue').style.display = 'block';
    $('#btn-start').style.display = 'none';
  }
  updateTopBar();
}

// ----- Lesson (tips) ----- */
function renderLesson() {
  const lesson = state.book.lessons[state.lessonIndex];
  if (!lesson) return;
  state.tipIndex = 0;

  $('#lesson-title').textContent = lesson.title;
  $('#lesson-xp').textContent = lesson.xp;

  const carousel = $('#tips-carousel');
  const dots = $('#tips-dots');
  carousel.innerHTML = '';
  dots.innerHTML = '';

  const typeLabels = { quote: 'Quote', fact: 'Fact', tip: 'Tip' };
  lesson.tips.forEach((tip, i) => {
    const slide = document.createElement('div');
    slide.className = 'tip-slide' + (i === 0 ? ' active' : '');
    slide.innerHTML = `
      <span class="tip-type">${typeLabels[tip.type] || 'Tip'}</span>
      <p class="tip-text">${escapeHtml(tip.text)}</p>
    `;
    carousel.appendChild(slide);

    const dot = document.createElement('span');
    dot.className = 'tip-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-hidden', 'true');
    dots.appendChild(dot);
  });

  $('#btn-next-tip').style.display = lesson.tips.length > 1 ? 'block' : 'none';
  $('#btn-start-exercises').style.display = 'none';

  if (lesson.tips.length <= 1) {
    $('#btn-start-exercises').style.display = 'block';
  }
}

function showTip(index) {
  const lesson = state.book.lessons[state.lessonIndex];
  $$('.tip-slide').forEach((s, i) => s.classList.toggle('active', i === index));
  $$('.tip-dot').forEach((d, i) => d.classList.toggle('active', i === index));
  const showPractice = index >= lesson.tips.length - 1;
  $('#btn-next-tip').style.display = showPractice ? 'none' : 'block';
  $('#btn-start-exercises').style.display = showPractice ? 'block' : 'none';
}

// ----- Exercise ----- */
function renderExercise() {
  const lesson = state.book.lessons[state.lessonIndex];
  const exercises = lesson.exercises;
  const ex = exercises[state.exerciseIndex];
  if (!ex) {
    finishLesson();
    return;
  }

  $('#exercise-counter').textContent = state.exerciseIndex + 1;
  $('#exercise-total').textContent = exercises.length;
  $('#exercise-question').textContent = ex.question;

  const optionsEl = $('#exercise-options');
  optionsEl.innerHTML = '';
  $('#exercise-feedback').classList.remove('show');
  optionsEl.closest('.exercise-card').classList.remove('correct', 'wrong');

  ex.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.dataset.index = String(i);
    btn.addEventListener('click', () => onOptionClick(btn, i, ex.correct));
    optionsEl.appendChild(btn);
  });
}

function onOptionClick(btn, chosenIndex, correctIndex) {
  const options = $$('.option-btn');
  options.forEach(o => o.disabled = true);

  if (chosenIndex === correctIndex) {
    btn.classList.add('correct');
    state.xp += 5;
    updateTopBar();
    const feedback = $('#exercise-feedback');
    $('.feedback-text', feedback).textContent = 'Correct! 🎉';
    $('#btn-next-exercise').textContent = 'Next';
  } else {
    btn.classList.add('wrong');
    options[correctIndex].classList.add('correct');
    state.hearts = Math.max(0, state.hearts - 1);
    updateTopBar();
    const feedback = $('#exercise-feedback');
    $('.feedback-text', feedback).textContent = 'Not quite. The correct answer is highlighted.';
    $('#btn-next-exercise').textContent = 'Next';
  }

  $('#exercise-feedback').classList.add('show');
  saveState();
}

function nextExercise() {
  const lesson = state.book.lessons[state.lessonIndex];
  state.exerciseIndex += 1;
  if (state.exerciseIndex < lesson.exercises.length) {
    renderExercise();
  } else {
    finishLesson();
  }
}

function finishLesson() {
  const lesson = state.book.lessons[state.lessonIndex];
  if (!state.completedLessons.includes(lesson.id)) {
    state.completedLessons.push(lesson.id);
    state.xp += lesson.xp;
    updateStreak();
  }
  saveState();
  updateTopBar();

  $('#xp-earned').textContent = lesson.xp;
  showScreen('screen-lesson-complete');
}

function goToNextLesson() {
  state.lessonIndex += 1;
  state.exerciseIndex = 0;
  if (state.lessonIndex >= state.book.lessons.length) {
    $('#total-xp-final').textContent = state.xp;
    showScreen('screen-all-complete');
  } else {
    renderLesson();
    showScreen('screen-lesson');
  }
}

// ----- Helpers ----- */
function escapeHtml(s) {
  const div = document.createElement('div');
  div.textContent = s;
  return div.innerHTML;
}

// ----- Init ----- */
function init() {
  state.book = typeof ATOMIC_HABITS !== 'undefined' ? ATOMIC_HABITS : null;
  if (!state.book) {
    document.body.innerHTML = '<p style="padding: 20px;">Content not loaded. Ensure content/atomic-habits.js is loaded.</p>';
    return;
  }

  loadState();
  updateTopBar();
  renderHome();

  $('.back-btn').addEventListener('click', () => {
    if ($('#screen-exercise').classList.contains('active')) {
      showScreen('screen-lesson');
    } else {
      showScreen('screen-home');
      renderHome();
    }
  });

  $('#btn-start').addEventListener('click', () => {
    state.lessonIndex = 0;
    state.exerciseIndex = 0;
    renderLesson();
    showScreen('screen-lesson');
  });

  $('#btn-continue').addEventListener('click', () => {
    if (state.completedLessons.length >= state.book.lessons.length) {
      state.lessonIndex = 0;
      state.exerciseIndex = 0;
    } else {
      state.lessonIndex = state.completedLessons.length;
      state.exerciseIndex = 0;
    }
    renderLesson();
    showScreen('screen-lesson');
  });

  $('#btn-next-tip').addEventListener('click', () => {
    state.tipIndex += 1;
    showTip(state.tipIndex);
  });

  $('#btn-start-exercises').addEventListener('click', () => {
    state.exerciseIndex = 0;
    renderExercise();
    showScreen('screen-exercise');
  });

  $('#btn-next-exercise').addEventListener('click', nextExercise);

  $('#btn-next-lesson').addEventListener('click', goToNextLesson);

  $('#btn-go-home').addEventListener('click', () => {
    showScreen('screen-home');
    renderHome();
  });

  $('#btn-restart').addEventListener('click', () => {
    state.lessonIndex = 0;
    state.exerciseIndex = 0;
    renderLesson();
    showScreen('screen-lesson');
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
