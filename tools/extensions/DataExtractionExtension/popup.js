'use strict';

const notOnDashboard = document.getElementById('not-on-dashboard');
const loadingState = document.getElementById('loading-state');
const waitingForLogin = document.getElementById('waiting-for-login');
const courseSelection = document.getElementById('course-selection');
const progressSection = document.getElementById('progress-section');
const completeSection = document.getElementById('complete-section');

const goToDashboard = document.getElementById('go-to-dashboard');
const selectAllCb = document.getElementById('select-all');
const courseListDiv = document.getElementById('course-list');
const courseSearch = document.getElementById('course-search');
const courseEmpty = document.getElementById('course-empty');
const startBtn = document.getElementById('start-download');
const restartBtn = document.getElementById('restart-btn');
const stopBtn = document.getElementById('stop-download');

const statusText = document.getElementById('status-text');
const progressFill = document.getElementById('progress-fill');
const currentCourse = document.getElementById('current-course');
const currentSection = document.getElementById('current-section');
const currentUnit = document.getElementById('current-unit');
const completeSummary = document.getElementById('complete-summary');
const completeIconBox = document.getElementById('complete-icon-box');

const batchSelect = document.getElementById('batch-select');
const termSelect = document.getElementById('term-select');
const selectTermBtn = document.getElementById('select-term');
const termNote = document.getElementById('term-note');

const debugPanel = document.getElementById('debug-panel');
const debugLogEl = document.getElementById('debug-log');
const debugCount = document.getElementById('debug-count');

const DASHBOARD_URL = 'https://apps.iimbx.edu.in/learner-dashboard/';

// ---- Debug log panel ----

let debugLines = 0;

function appendDebug(entry) {
  const line = document.createElement('div');
  line.className = `lvl-${entry.level}`;
  line.textContent = `${entry.time} ${entry.level === 'log' ? '' : entry.level.toUpperCase() + ' '}${entry.message}`
    + (entry.detail ? ` | ${entry.detail}` : '');
  const atBottom = debugLogEl.scrollTop + debugLogEl.clientHeight >= debugLogEl.scrollHeight - 4;
  debugLogEl.appendChild(line);
  debugCount.textContent = String(++debugLines);
  if (atBottom) debugLogEl.scrollTop = debugLogEl.scrollHeight;
  // Open the panel by itself when something goes wrong.
  if (entry.level === 'error') debugPanel.open = true;
}

/** Popup-side events go into the same panel (they never reach the background log). */
function popupLog(level, message, detail) {
  const time = new Date().toISOString().slice(11, 23);
  (console[level] || console.log)(`[Popup ${time}] ${message}`, detail ?? '');
  appendDebug({ time, level, message: `[popup] ${message}`, detail: detail ? String(detail) : '' });
}

async function loadDebugLog() {
  try {
    const response = await chrome.runtime.sendMessage({ type: 'GET_DEBUG_LOG' });
    debugLogEl.textContent = '';
    debugLines = 0;
    (response?.entries || []).forEach(appendDebug);
    debugLogEl.scrollTop = debugLogEl.scrollHeight;
  } catch (e) {
    popupLog('error', 'Could not read the background log; the service worker may have crashed', e.message);
  }
}

document.getElementById('debug-copy').addEventListener('click', async () => {
  await navigator.clipboard.writeText(debugLogEl.innerText);
  popupLog('info', 'Log copied to clipboard');
});

document.getElementById('debug-clear').addEventListener('click', async () => {
  await chrome.runtime.sendMessage({ type: 'CLEAR_DEBUG_LOG' });
  debugLogEl.textContent = '';
  debugLines = 0;
  debugCount.textContent = '0';
});

/** sendMessage that logs failures instead of hiding them. */
async function send(message) {
  try {
    const response = await chrome.runtime.sendMessage(message);
    if (response?.status === 'error') popupLog('warn', `${message.type} returned an error`, response.reason);
    return response;
  } catch (e) {
    popupLog('error', `${message.type} failed`, e.message);
    throw e;
  }
}

const COMPLETE_ICON = `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.4"/><path d="M7.5 12l3 3 6-6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const STOPPED_ICON = `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.4"/><rect x="9" y="9" width="6" height="6" stroke="currentColor" stroke-width="1.4"/></svg>`;

let courses = [];
let waitingPollTimer = null;

function showOnly(section) {
  [notOnDashboard, loadingState, waitingForLogin, courseSelection, progressSection, completeSection]
    .forEach(el => el.classList.add('hidden'));
  if (section) section.classList.remove('hidden');
}

async function pollLoginOnce() {
  try {
    const response = await chrome.runtime.sendMessage({ type: 'FETCH_DASHBOARD_COURSES' });
    if (response?.status === 'fetched' && Array.isArray(response.courses) && response.courses.length > 0) {
      clearInterval(waitingPollTimer);
      renderCourseList(response.courses);
      showOnly(courseSelection);
    }
  } catch (e) {
    // Background not ready
  }
}

function renderCourseList(courseData) {
  courses = courseData;
  courseListDiv.innerHTML = '';
  courseSearch.value = '';

  chrome.storage.local.get('selectedCourseIds', data => {
    const savedIds = new Set(data.selectedCourseIds || []);

    courses.forEach(course => {
      const item = document.createElement('div');
      item.className = 'course-item';

      const label = document.createElement('label');
      label.className = 'course-row';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'course-cb';
      cb.value = course.courseId;
      cb.dataset.name = course.name;
      cb.checked = savedIds.has(course.courseId);
      cb.addEventListener('change', () => {
        updateStartButton();
        updateSelectAllState();
        saveSelectedCourses();
      });

      const checkmark = document.createElement('span');
      checkmark.className = 'checkbox';

      const name = document.createElement('span');
      name.className = 'course-name';
      name.textContent = course.name;

      const { code, batch } = parseCourseId(course.courseId);
      item.dataset.code = code;
      if (batch) item.dataset.batch = String(batch);
      const badge = document.createElement('span');
      badge.className = 'term-badge';

      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'module-toggle';
      toggle.textContent = 'All modules ▾';

      const moduleList = document.createElement('div');
      moduleList.className = 'module-list hidden';

      toggle.addEventListener('click', e => { e.preventDefault(); toggleModules(course, item, moduleList, toggle); });

      label.appendChild(cb);
      label.appendChild(checkmark);
      label.appendChild(name);
      label.appendChild(badge);
      label.appendChild(toggle);
      item.appendChild(label);
      item.appendChild(moduleList);
      courseListDiv.appendChild(item);
    });

    applyCourseFilter();
    setupTermPicker();
  });
}

// ---- Batch / Term picker ----
// COURSE_TERMS (terms.js, generated from the site's lib/subjectMapping.ts): batch -> [{ term, code, names }].
// A dashboard course matches a subject by its course code (course-v1:IIMBx+DS71x+...) or by its name.

/** course-v1:IIMBx+DS71x+BBA_DBE_B1 -> { code: 'DS71x', batch: 1 }; batch is null when the run has no _B<n>. */
function parseCourseId(courseId) {
  const m = (courseId || '').match(/^course-v1:[^+]+\+([^+]+)\+(.*)$/);
  if (!m) return { code: '', batch: null };
  const b = m[2].match(/_B(\d+)\b/i);
  return { code: m[1], batch: b ? Number(b[1]) : null };
}

/** "Supply Chain & Logistics Management " and "Inclusive Business Models" compare equal to their variants. */
function normName(name) {
  return (name || '').toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .map(w => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w))
    .join(' ');
}

const RETEST = /\s*[-–:(]?\s*re-?test\)?\s*$/i;
const PROJECT_TERMS = /\bterm\s+(\d+)(?:\s*(?:and|&|,|-)\s*(?:term\s+)?(\d+))?\b.*\bproject\b/i;

/**
 * How a course row relates to the chosen batch's subject list: { term, kind } with kind 'subject'
 * (auto-selected), 'retest' or 'project' (badged only), or null when it isn't in that list.
 * The course run's own batch (_B<n> in its id) is ignored here: you can be logged in with a Batch 1
 * account and still pick Batch 2's term list. It only seeds the default batch (guessBatch).
 */
function classify(item, batch) {
  const raw = item.querySelector('.course-cb').dataset.name || '';
  const project = raw.match(PROJECT_TERMS);
  if (project) return { term: Number(project[1]), terms: [project[1], project[2]].filter(Boolean).map(Number), kind: 'project' };
  const isRetest = RETEST.test(raw);
  const name = normName(raw.replace(RETEST, ''));
  const list = COURSE_TERMS[batch] || [];
  const entry = list.find(e => e.code && e.code === item.dataset.code)
    || list.find(e => e.names.some(n => normName(n) === name));
  if (!entry) return null;
  return { term: entry.term, kind: isRetest ? 'retest' : 'subject', entry };
}

const courseItems = () => Array.from(courseListDiv.querySelectorAll('.course-item'));
const termOf = (item, batch) => {
  const c = classify(item, batch);
  return c?.kind === 'subject' ? c.term : null;
};

function refreshBadges(batch) {
  courseItems().forEach(item => {
    const c = classify(item, batch);
    const badge = item.querySelector('.term-badge');
    badge.textContent = !c ? '' : c.kind === 'project' ? `T${c.terms.join('–')} project`
      : c.kind === 'retest' ? `T${c.term} retest` : `T${c.term}`;
    badge.title = !c ? `Not in Batch ${batch}'s subject list`
      : c.kind === 'subject' ? 'Selected with its term' : 'Not selected automatically; tick it yourself if you need it';
  });
}

function fillTermOptions(batch, preferred) {
  const terms = [...new Set((COURSE_TERMS[batch] || []).map(e => e.term))].sort((a, b) => a - b);
  const enrolled = t => courseItems().filter(item => termOf(item, batch) === t).length;
  termSelect.innerHTML = '';
  terms.forEach(t => termSelect.add(new Option(`Term ${t} (${enrolled(t)})`, String(t))));
  // Default to the saved term, else the latest term you are enrolled in.
  const withCourses = terms.filter(t => enrolled(t) > 0);
  const pick = terms.includes(preferred) ? preferred : withCourses.at(-1) ?? terms[0];
  if (pick !== undefined) termSelect.value = String(pick);
}

/** Batch from the course runs' _B<n> suffix, else the batch whose subject list matches most of your courses. */
function guessBatch(batches) {
  const suffix = {};
  courseItems().forEach(i => { if (i.dataset.batch) suffix[i.dataset.batch] = (suffix[i.dataset.batch] || 0) + 1; });
  const bySuffix = Number(Object.entries(suffix).sort((a, b) => b[1] - a[1])[0]?.[0]);
  if (batches.includes(bySuffix)) return { batch: bySuffix, how: `course ids (${JSON.stringify(suffix)})` };
  const scores = batches.map(b => [b, courseItems().filter(i => classify(i, b)).length]);
  scores.sort((a, b) => b[1] - a[1]);
  return { batch: scores[0]?.[1] ? scores[0][0] : batches[0], how: `name matches ${JSON.stringify(Object.fromEntries(scores))}` };
}

function setupTermPicker() {
  if (typeof COURSE_TERMS === 'undefined') {
    termNote.textContent = 'terms.js is missing; run npm run build:extension-terms';
    popupLog('error', 'COURSE_TERMS not loaded (terms.js missing)');
    return;
  }
  chrome.storage.local.get('termPicker', ({ termPicker }) => {
    const batches = Object.keys(COURSE_TERMS).map(Number).sort((a, b) => a - b);
    const guess = guessBatch(batches);
    const batch = batches.includes(termPicker?.batch) ? termPicker.batch : guess.batch;

    batchSelect.innerHTML = '';
    batches.forEach(b => batchSelect.add(new Option(`Batch ${b}`, String(b))));
    batchSelect.value = String(batch);
    fillTermOptions(batch, termPicker?.term);
    refreshBadges(batch);
    const unmatched = courseItems().filter(i => !classify(i, batch)).map(i => i.querySelector('.course-cb').dataset.name);
    popupLog('info', `Term picker: batch ${batch}${termPicker?.batch ? ' (saved)' : ''}; guess ${guess.batch} from ${guess.how}`,
      unmatched.length ? `not matched to any subject: ${unmatched.join('; ')}` : '');
  });
}

/** Ticks every enrolled subject of the chosen batch + term and unticks the rest. */
function selectTerm() {
  const batch = Number(batchSelect.value);
  const term = Number(termSelect.value);
  if (!batch || !term) return;
  courseSearch.value = '';
  let picked = 0;
  const matched = new Set();
  courseItems().forEach(item => {
    const c = classify(item, batch);
    const cb = item.querySelector('.course-cb');
    cb.checked = c?.kind === 'subject' && c.term === term;
    if (cb.checked) {
      picked++;
      matched.add(c.entry);
    }
  });
  applyCourseFilter();
  saveSelectedCourses();
  chrome.storage.local.set({ termPicker: { batch, term } });

  // Subjects of this term that aren't on your dashboard (not released yet, or named differently on IIMBx).
  const missing = (COURSE_TERMS[batch] || []).filter(e => e.term === term && !matched.has(e)).map(e => e.names[0]);
  termNote.textContent = `Selected ${picked} Term ${term} course${picked === 1 ? '' : 's'} for Batch ${batch}.`
    + (missing.length ? ` Not on your dashboard: ${missing.join(', ')}.` : '');
  popupLog('info', `Selected batch ${batch} term ${term}: ${picked} course(s)`, missing.length ? `missing: ${missing.join('; ')}` : '');
}

batchSelect.addEventListener('change', () => {
  const batch = Number(batchSelect.value);
  fillTermOptions(batch);
  refreshBadges(batch);
  selectTerm();
});
termSelect.addEventListener('change', selectTerm);
selectTermBtn.addEventListener('click', selectTerm);

// Modules (chapters) are fetched lazily the first time a course's dropdown is opened.
// Until then, or while every module is ticked, the course compiles in full.
async function toggleModules(course, item, moduleList, toggle) {
  const opening = moduleList.classList.contains('hidden');
  moduleList.classList.toggle('hidden', !opening);
  if (!opening || item.dataset.loaded) return;

  moduleList.textContent = 'Loading modules…';
  const response = await chrome.runtime.sendMessage({ type: 'GET_COURSE_CHAPTERS', courseId: course.courseId });
  moduleList.textContent = '';
  if (response?.status !== 'fetched' || !response.chapters.length) {
    moduleList.textContent = 'Could not load modules.';
    return;
  }
  item.dataset.loaded = '1';

  const makeRow = (text, cls) => {
    const row = document.createElement('label');
    row.className = 'course-row module-row';
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.className = cls;
    box.checked = true;
    const mark = document.createElement('span');
    mark.className = 'checkbox';
    const span = document.createElement('span');
    span.className = 'course-name';
    span.textContent = text;
    row.append(box, mark, span);
    moduleList.appendChild(row);
    return box;
  };

  const allBox = makeRow('All modules', 'module-all');
  const boxes = response.chapters.map(ch => {
    const box = makeRow(ch, 'module-cb');
    box.value = ch;
    return box;
  });

  const refresh = () => {
    const n = boxes.filter(b => b.checked).length;
    allBox.checked = n === boxes.length;
    toggle.textContent = (n === boxes.length ? 'All modules' : `${n}/${boxes.length} modules`) + ' ▾';
    // Picking a module implies the course; un-ticking every module drops it.
    item.querySelector('.course-cb').checked = n > 0;
    updateStartButton();
    updateSelectAllState();
  };
  allBox.addEventListener('change', () => { boxes.forEach(b => b.checked = allBox.checked); refresh(); });
  boxes.forEach(b => b.addEventListener('change', refresh));
}

function selectedChapters(item) {
  if (!item.dataset.loaded) return null;
  const boxes = Array.from(item.querySelectorAll('input.module-cb'));
  const picked = boxes.filter(b => b.checked).map(b => b.value);
  // Course ticked again after clearing every module means "whole course".
  return picked.length === boxes.length || !picked.length ? null : picked;
}

function updateStartButton() {
  const checked = courseListDiv.querySelectorAll('input.course-cb:checked');
  startBtn.disabled = checked.length === 0;
}

function applyCourseFilter() {
  const query = courseSearch.value.trim().toLowerCase();
  const rows = courseListDiv.querySelectorAll('.course-item');
  let visible = 0;
  rows.forEach(row => {
    const name = row.querySelector('.course-cb')?.dataset.name.toLowerCase() || '';
    const match = !query || name.includes(query);
    row.classList.toggle('hidden', !match);
    if (match) visible++;
  });
  courseEmpty.classList.toggle('hidden', visible > 0 || rows.length === 0);
  updateSelectAllState();
  updateStartButton();
}

function updateSelectAllState() {
  const visibleBoxes = Array.from(courseListDiv.querySelectorAll('.course-item:not(.hidden) input.course-cb'));
  const allChecked = visibleBoxes.length > 0 && visibleBoxes.every(cb => cb.checked);
  selectAllCb.checked = allChecked;
}

function saveSelectedCourses() {
  const selected = Array.from(courseListDiv.querySelectorAll('input.course-cb:checked'))
    .map(cb => cb.value);
  chrome.storage.local.set({ selectedCourseIds: selected });
}

function renderProgress(data) {
  const percent = data.percent || 0;
  progressFill.style.width = `${percent}%`;
  currentCourse.textContent = data.courseName || '—';
  currentSection.textContent = data.sectionName || '—';
  currentUnit.textContent = data.unitTitle || '—';
  const counts = data.total ? ` · ${data.completed}/${data.total} units` : '';
  const errors = data.errors ? ` · ${data.errors} errors` : '';
  statusText.textContent = `${percent}% Compiled${counts}${errors}${data.phase ? ` · ${data.phase}` : ''}`;
}

const ERROR_ICON = `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.4"/><path d="M12 7v6M12 16.5v.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;

function showFinalState(data, kind) {
  showOnly(completeSection);
  completeIconBox.innerHTML = kind === 'stopped' ? STOPPED_ICON : kind === 'error' ? ERROR_ICON : COMPLETE_ICON;
  completeSummary.classList.toggle('is-error', kind === 'error');
  if (kind === 'error') {
    completeSummary.textContent = data.lastError || 'Compilation failed. See the Debug log below.';
    debugPanel.open = true;
    return;
  }
  completeSummary.innerHTML = kind === 'stopped'
    ? `Compilation stopped.<br>Data gathered has not been output.`
    : `<strong>download.json</strong> successfully generated.<br>Check your downloads folder.`;
}

chrome.runtime.onMessage.addListener(message => {
  if (message.type === 'DEBUG_LOG') {
    appendDebug(message.entry);
    return;
  }
  if (message.type === 'PROGRESS_UPDATE') {
    if (message.status === 'complete') showFinalState(message, 'complete');
    else if (message.status === 'stopped') showFinalState(message, 'stopped');
    else if (message.status === 'error') showFinalState(message, 'error');
    else {
      showOnly(progressSection);
      renderProgress(message);
    }
  }
});

goToDashboard.addEventListener('click', () => {
  chrome.tabs.create({ url: DASHBOARD_URL });
  showOnly(waitingForLogin);
  waitingPollTimer = setInterval(pollLoginOnce, 3000);
});

selectAllCb.addEventListener('change', () => {
  const visibleBoxes = Array.from(courseListDiv.querySelectorAll('.course-item:not(.hidden) input.course-cb'));
  visibleBoxes.forEach(cb => cb.checked = selectAllCb.checked);
  updateStartButton();
  saveSelectedCourses();
});

courseSearch.addEventListener('input', applyCourseFilter);

startBtn.addEventListener('click', async () => {
  const selected = Array.from(courseListDiv.querySelectorAll('input.course-cb:checked'))
    .map(cb => ({ courseId: cb.value, name: cb.dataset.name, chapters: selectedChapters(cb.closest('.course-item')) }));

  showOnly(progressSection);
  renderProgress({ percent: 0, phase: 'Starting' });
  popupLog('info', `Start clicked: ${selected.length} course(s)`, selected.map(c => c.name).join('; '));

  try {
    await send({ type: 'START_DOWNLOAD', courses: selected });
  } catch (e) {
    showOnly(notOnDashboard);
  }
});

restartBtn.addEventListener('click', async () => {
  showOnly(loadingState);
  await send({ type: 'RESET_STATE' });
  init();
});

stopBtn.addEventListener('click', async () => {
  await send({ type: 'STOP_DOWNLOAD' });
});

// If the bar sits still, say so in the log: a stalled run usually means a hung request or a dead worker.
let lastProgressKey = '';
let lastProgressAt = Date.now();
let warnedNotRunning = false;
setInterval(async () => {
  if (progressSection.classList.contains('hidden')) return;
  try {
    const p = await chrome.runtime.sendMessage({ type: 'GET_PROGRESS' });
    const key = `${p?.completed}/${p?.total}/${p?.phase}`;
    if (key !== lastProgressKey) {
      lastProgressKey = key;
      lastProgressAt = Date.now();
    } else if (Date.now() - lastProgressAt > 60000) {
      popupLog('warn', `No progress for ${Math.round((Date.now() - lastProgressAt) / 1000)}s`, `isRunning=${p?.isRunning} ${key}`);
      lastProgressAt = Date.now();
    }
    // The bar is showing but the worker has no run: it was stopped or restarted and did not resume.
    if (p && !p.isRunning && !warnedNotRunning) {
      warnedNotRunning = true;
      popupLog('warn', 'Progress is showing but the background has no run in progress (worker restarted?)', JSON.stringify(p));
    } else if (p?.isRunning) {
      warnedNotRunning = false;
    }
  } catch (e) {
    popupLog('error', 'Background not responding', e.message);
  }
}, 5000);

async function init() {
  showOnly(loadingState);
  await loadDebugLog();
  try {
    const progress = await send({ type: 'GET_PROGRESS' });
    if (progress?.isRunning) {
      showOnly(progressSection);
      renderProgress(progress);
      return;
    }
    if (progress?.lastError) popupLog('warn', 'Last run ended with an error', progress.lastError);

    const response = await send({ type: 'FETCH_DASHBOARD_COURSES' });
    if (response?.status === 'fetched') {
      renderCourseList(response.courses);
      showOnly(courseSelection);
    } else {
      popupLog('warn', 'Could not list courses', response?.reason);
      showOnly(notOnDashboard);
    }
  } catch (e) {
    showOnly(notOnDashboard);
  }
}

init();