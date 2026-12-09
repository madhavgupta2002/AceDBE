// ============================================
// IIMBx Transcript Downloader — background.js
// MV3 Service Worker with Multi-Course Unified JSON
// ============================================

'use strict';

const FETCH_CONCURRENCY = 10;      // unit pages in flight, shared across all selected courses
const OUTLINE_CONCURRENCY = 4;     // course outlines (large responses) loaded in parallel
const FETCH_RETRIES = 3;           // attempts for throttled (429), 5xx or network-failed requests
const FETCH_TIMEOUT_MS = 45 * 1000; // a hung request becomes a logged error instead of a frozen 0%
const DEBUG_LOG_LIMIT = 1000;

let state = null;
let stateReady = null;
let activeRunPromise = null;
let accumulatedCourses = [];
const outlineCache = new Map(); // courseId -> units, filled while counting so the crawl doesn't refetch

// ---- Debug logging ----
// Every line goes to the service-worker console (chrome://extensions -> "Inspect views: service worker"),
// to the popup's Debug log panel, and to chrome.storage so it survives the popup closing.

let debugLog = [];
let debugLogLoaded = chrome.storage.local.get('debugLog').then(d => {
    debugLog = Array.isArray(d.debugLog) ? d.debugLog.concat(debugLog) : debugLog;
}).catch(() => { });
let debugLogSaveTimer = null;

function log(level, message, data) {
    const time = new Date().toISOString().slice(11, 23);
    let detail = '';
    if (data !== undefined) {
        try { detail = typeof data === 'string' ? data : JSON.stringify(data); } catch (e) { detail = String(data); }
        if (detail.length > 600) detail = detail.slice(0, 600) + '…';
    }
    const entry = { time, level, message, detail };
    (console[level] || console.log)(`[BG ${time}] ${message}`, data === undefined ? '' : data);
    debugLog.push(entry);
    if (debugLog.length > DEBUG_LOG_LIMIT) debugLog = debugLog.slice(-DEBUG_LOG_LIMIT);
    clearTimeout(debugLogSaveTimer);
    debugLogSaveTimer = setTimeout(() => {
        chrome.storage.local.set({ debugLog }).catch(() => { });
    }, 500);
    chrome.runtime.sendMessage({ type: 'DEBUG_LOG', entry }).catch(() => { });
}

self.addEventListener('error', e => log('error', 'Uncaught error', `${e.message} @ ${e.filename}:${e.lineno}`));
self.addEventListener('unhandledrejection', e => log('error', 'Unhandled promise rejection', String(e.reason?.stack || e.reason)));
log('info', 'Service worker started');

/** fetch with a timeout and a log line per request: status, duration, size. */
async function timedFetch(url, label) {
    for (let attempt = 1; ; attempt++) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
        const started = Date.now();
        const tag = attempt > 1 ? ` (attempt ${attempt}/${FETCH_RETRIES})` : '';
        let response;
        try {
            response = await fetch(url, { credentials: 'include', cache: 'no-store', signal: controller.signal });
        } catch (e) {
            const ms = Date.now() - started;
            const reason = e.name === 'AbortError' ? `timed out after ${FETCH_TIMEOUT_MS / 1000}s` : e.message;
            if (attempt < FETCH_RETRIES && !state?.stopRequested) {
                log('warn', `${label}: request failed (${reason}) after ${ms} ms${tag}; retrying`, url);
                await sleep(1000 * 2 ** (attempt - 1));
                continue;
            }
            log('error', `${label}: request failed (${reason}) after ${ms} ms${tag}`, url);
            throw e;
        } finally {
            clearTimeout(timer);
        }

        const ms = Date.now() - started;
        // Throttling and server hiccups are more likely with many requests in flight: back off and retry.
        if ((response.status === 429 || response.status >= 500) && attempt < FETCH_RETRIES && !state?.stopRequested) {
            const retryAfter = Number(response.headers.get('Retry-After'));
            const wait = Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 1000 * 2 ** (attempt - 1);
            log('warn', `${label}: HTTP ${response.status} in ${ms} ms${tag}; retrying in ${wait / 1000}s`, url);
            await sleep(wait);
            continue;
        }
        log(response.ok ? 'log' : 'warn', `${label}: HTTP ${response.status} in ${ms} ms${tag}`, response.ok ? undefined : url);
        if (response.redirected) log('warn', `${label}: redirected`, response.url);
        return response;
    }
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function createDefaultState() {
    return {
        stats: { total: 0, completed: 0, errors: 0 },
        cursor: {
            courseName: '',
            sectionName: '',
            unitTitle: ''
        },
        activeDownloads: {},
        stopRequested: false,
        isCrawling: false,
        isRunning: false,
        queueInProgress: false,
        pendingCourses: [],
        currentCourseIndex: 0,
        phase: '',      // human-readable step shown in the popup's Status row
        lastError: ''   // why a run produced nothing, shown on the final screen
    };
}

function hydrateState(savedState) {
    const defaults = createDefaultState();
    return {
        ...defaults,
        ...savedState,
        stats: { ...defaults.stats, ...(savedState?.stats || {}) },
        cursor: { ...defaults.cursor, ...(savedState?.cursor || {}) },
        activeDownloads: savedState?.activeDownloads ? { ...savedState.activeDownloads } : {},
        pendingCourses: Array.isArray(savedState?.pendingCourses) ? [...savedState.pendingCourses] : []
    };
}

async function loadState() {
    const data = await chrome.storage.local.get('downloadState');
    state = hydrateState(data.downloadState);
    log('info', 'State loaded', {
        queueInProgress: state.queueInProgress, isRunning: state.isRunning,
        pending: state.pendingCourses.length, stats: state.stats, phase: state.phase
    });

    if (state.queueInProgress && state.pendingCourses.length > 0) {
        // Chrome stops idle MV3 service workers. Crawled data lived in memory, so the run restarts from the
        // first course (resuming mid-way used to produce a download.json missing the earlier courses).
        log('warn', `Service worker was restarted mid-run; restarting the ${state.pendingCourses.length}-course run from the beginning`);
        state.stopRequested = false;
        startRun(state.pendingCourses);
    }
}

async function ensureStateLoaded() {
    if (state === null) await stateReady;
}

let writeQueue = Promise.resolve();
function saveState() {
    writeQueue = writeQueue.then(async () => {
        await chrome.storage.local.set({ downloadState: state });
    });
    return writeQueue;
}

stateReady = loadState();

// ---- Helpers and Sanitisers ----

function sanitizeFilename(name) {
    return name
        .replace(/[<>:"/\\|?*]/g, '_')
        .replace(/\s+/g, ' ')
        .replace(/\.+$/g, '')
        .trim();
}

function decodeHtmlEntities(value) {
    return (value || '')
        .replace(/&amp;/g, '&')
        .replace(/&#38;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#34;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>');
}

function stripTags(value) {
    return decodeHtmlEntities((value || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
}

function cleanHtmlToText(htmlContent) {
    return decodeHtmlEntities(htmlContent)
        .replace(/{"xmodule-type": "HTMLModule"}/g, '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n\n')
        .replace(/<\/li>/gi, '\n')
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/\n\s*\n+/g, '\n\n')
        .trim();
}

// ---- Progress Broadcasting ----

function buildProgressSnapshot(status) {
    const effectiveStatus = status || (
        state.stopRequested && !state.isRunning && !state.isCrawling ? 'stopped' : null
    );
    const activeLength = Object.keys(state.activeDownloads).length;
    const isComplete = !state.isRunning
        && !state.isCrawling
        && activeLength === 0
        && state.stats.total > 0;

    return {
        type: 'PROGRESS_UPDATE',
        status: effectiveStatus || (isComplete ? 'complete' : (state.isRunning ? 'downloading' : 'idle')),
        isRunning: state.isRunning,
        courseName: state.cursor.courseName || '',
        sectionName: state.cursor.sectionName || '',
        unitTitle: state.cursor.unitTitle || '',
        percent: state.stats.total > 0
            ? Math.min(100, Math.round((state.stats.completed / state.stats.total) * 100)) : 0,
        completed: state.stats.completed,
        total: state.stats.total,
        errors: state.stats.errors,
        phase: state.phase || '',
        lastError: state.lastError || '',
        activeDownloads: activeLength
    };
}

function broadcastProgress(status) {
    chrome.runtime.sendMessage(buildProgressSnapshot(status)).catch(() => { });
}

// ---- URL Helpers ----

function extractVerticalBlockPath(value) {
    return value?.match(/block-v1:[^/?#]+type@vertical\+block@[A-Za-z0-9]+/)?.[0] || '';
}

function buildXblockUrl(unitUrl) {
    const verticalBlockPath = extractVerticalBlockPath(unitUrl);
    if (!verticalBlockPath) return '';
    const url = new URL(`https://iimbx.edu.in/xblock/${verticalBlockPath}`);
    url.searchParams.set('exam_access', '');
    url.searchParams.set('jumpToId', '');
    url.searchParams.set('recheck_access', '1');
    url.searchParams.set('show_bookmark', '0');
    url.searchParams.set('show_title', '0');
    url.searchParams.set('view', 'student_view');
    return url.toString();
}

// ---- Single JSON Download Handler ----

function downloadDataPayload(content, filename) {
    log('info', `Packaging ${filename}: ${(content.length / 1e6).toFixed(2)} MB of JSON`);
    let dataUrl;
    try {
        const base64Data = btoa(unescape(encodeURIComponent(content)));
        dataUrl = `data:application/json;base64,${base64Data}`;
    } catch (e) {
        log('error', 'Could not encode download.json', e.message);
        state.isRunning = false;
        state.lastError = `Could not encode download.json: ${e.message}`;
        saveState();
        broadcastProgress('error');
        return;
    }

    state.stats.total = 100;
    state.stats.completed = 99;
    state.phase = 'Saving download.json';
    saveState();
    broadcastProgress('downloading');

    chrome.downloads.download({
        url: dataUrl,
        filename: filename,
        conflictAction: 'overwrite',
        saveAs: false
    }, (downloadId) => {
        if (chrome.runtime.lastError) {
            log('error', 'chrome.downloads.download failed', chrome.runtime.lastError.message);
            state.isRunning = false;
            state.lastError = `Download failed: ${chrome.runtime.lastError.message}`;
            saveState();
            broadcastProgress('error');
        } else if (downloadId) {
            log('info', `Download started (id ${downloadId})`);
            state.activeDownloads[downloadId] = { url: dataUrl, savePath: filename };
            saveState();
            broadcastProgress('downloading');
        }
    });
}

function checkAllComplete() {
    if (!state.isCrawling && Object.keys(state.activeDownloads).length === 0) {
        state.isRunning = false;
        saveState();
        broadcastProgress('complete');
    }
}

chrome.downloads.onChanged.addListener(async (delta) => {
    await ensureStateLoaded();
    const entry = state.activeDownloads[delta.id];
    if (!entry) return;
    if (delta.state) log('info', `Download ${delta.id}: ${delta.state.current}`, delta.error?.current);
    if (delta.state && delta.state.current === 'interrupted') {
        delete state.activeDownloads[delta.id];
        state.isRunning = false;
        state.lastError = `Download interrupted: ${delta.error?.current || 'unknown reason'}`;
        await saveState();
        broadcastProgress('error');
        return;
    }

    if (delta.state && delta.state.current === 'complete') {
        state.stats.completed = state.stats.total;
        delete state.activeDownloads[delta.id];
        await saveState();
        checkAllComplete();
    }
});

// ---- API Layer ----

let cachedUsername = null;

async function fetchUsername(courseId) {
    if (cachedUsername) return cachedUsername;
    try {
        const url = `https://iimbx.edu.in/api/learning_sequences/v1/course_outline/${courseId}`;
        const response = await timedFetch(url, `Username lookup (${courseId})`);
        if (!response.ok) {
            log('error', 'Username lookup failed; are you logged in to iimbx.edu.in in this browser profile?', (await response.text()).slice(0, 300));
            return null;
        }
        const data = await response.json();
        if (data.username) {
            cachedUsername = data.username;
            log('info', `Username resolved: ${cachedUsername}`);
        } else {
            log('error', 'Username lookup returned no "username" field (API may have changed)', { keys: Object.keys(data || {}) });
        }
        return cachedUsername;
    } catch (e) {
        log('error', 'Username lookup threw', e.message);
        return null;
    }
}

async function fetchCourseBlocks(courseId, username) {
    const params = new URLSearchParams({
        course_id: courseId,
        username,
        depth: 'all',
        requested_fields: 'display_name,children,type,student_view_url'
    });
    try {
        const response = await timedFetch(`https://iimbx.edu.in/api/courses/v2/blocks/?${params}`, `Course blocks (${courseId})`);
        if (!response.ok) {
            log('error', 'Course blocks request failed', (await response.text()).slice(0, 300));
            return null;
        }
        const data = await response.json();
        log('log', `Course blocks: ${Object.keys(data?.blocks || {}).length} blocks, root ${data?.root ? 'present' : 'MISSING'}`);
        return data;
    } catch (e) {
        log('error', 'Course blocks request threw', e.message);
        return null;
    }
}

function flattenBlocksToUnits(blocksResponse) {
    if (!blocksResponse?.blocks || !blocksResponse?.root) return [];
    const blocks = blocksResponse.blocks;
    const root = blocks[blocksResponse.root];
    if (!root) return [];

    const units = [];
    for (const chapterId of (root.children || [])) {
        const chapter = blocks[chapterId];
        if (!chapter || chapter.type !== 'chapter') continue;
        const chapterTitle = chapter.display_name || '';

        for (const sequentialId of (chapter.children || [])) {
            const sequential = blocks[sequentialId];
            if (!sequential || sequential.type !== 'sequential') continue;
            const sequentialTitle = sequential.display_name || '';

            for (const verticalId of (sequential.children || [])) {
                const vertical = blocks[verticalId];
                if (!vertical || vertical.type !== 'vertical') continue;
                units.push({
                    chapterTitle,
                    sequentialTitle,
                    unitTitle: vertical.display_name || '',
                    unitUrl: vertical.student_view_url || vertical.lms_web_url || vertical.id || ''
                });
            }
        }
    }
    return units;
}

async function fetchDashboardCourses() {
    try {
        const response = await timedFetch('https://iimbx.edu.in/api/learner_home/init/', 'Dashboard courses');
        if (response.status === 401 || response.status === 403) {
            log('warn', 'Dashboard says not logged in');
            return { ok: false, reason: 'not_logged_in' };
        }
        const data = await response.json();
        const entries = Array.isArray(data?.courses) ? data.courses : null;
        if (!entries) {
            log('error', 'Dashboard response has no "courses" array', { keys: Object.keys(data || {}) });
            return { ok: false, reason: 'not_logged_in' };
        }
        log('info', `Dashboard lists ${entries.length} course entries`);
        const courses = entries
            .map(entry => ({
                courseId: entry?.courseRun?.courseId || '',
                name: entry?.course?.courseName || '',
                isArchived: !!entry?.courseRun?.isArchived
            }))
            .filter(c => c.courseId && c.name);
        return { ok: true, courses };
    } catch (e) {
        log('error', 'Dashboard request threw', e.message);
        return { ok: false, reason: 'network_error' };
    }
}

// course.chapters: null/undefined = every module, otherwise the chapter titles to keep.
function filterUnitsByChapters(units, course) {
    if (!units || !Array.isArray(course.chapters)) return units;
    const keep = new Set(course.chapters);
    return units.filter(u => keep.has(u.chapterTitle));
}

async function getCourseOutline(courseId) {
    if (outlineCache.has(courseId)) return outlineCache.get(courseId);
    const username = await fetchUsername(courseId);
    if (!username) {
        log('error', `Outline for ${courseId}: no username, skipping course`);
        return null;
    }
    const blocks = await fetchCourseBlocks(courseId, username);
    if (!blocks) {
        log('error', `Outline for ${courseId}: no course blocks, skipping course`);
        return null;
    }
    const units = flattenBlocksToUnits(blocks);
    log(units.length ? 'info' : 'warn', `Outline for ${courseId}: ${units.length} units`);
    outlineCache.set(courseId, units);
    return units;
}

async function clearOutlineCache() {
    outlineCache.clear();
    log('info', 'Outline cache cleared');
}

// ---- Content Extractors ----

function collectTranscriptsFromHtml(html, baseUrl) {
    const transcripts = [];
    const seen = new Set();
    const anchorPattern = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
    let match;

    while ((match = anchorPattern.exec(html || ''))) {
        const attrs = match[1] || '';
        const hrefMatch = attrs.match(/\bhref\s*=\s*(["'])(.*?)\1/i) || attrs.match(/\bhref\s*=\s*([^\s>]+)/i);
        const rawHref = hrefMatch?.[2] || hrefMatch?.[1] || '';
        const href = decodeHtmlEntities(rawHref);
        const text = stripTags(match[2]);

        const isTranscript = /download transcript/i.test(text)
            || /\.pdf([?#]|$)/i.test(href)
            || (/asset-v1:/i.test(href) && /\.pdf/i.test(href));

        if (!href || !isTranscript) continue;

        let url;
        try { url = new URL(href, baseUrl).toString(); } catch (e) { continue; }

        if (seen.has(url)) continue;
        seen.add(url);

        let filename = '';
        try {
            const rawFilename = new URL(url).pathname.split('/').pop() || '';
            filename = decodeURIComponent(rawFilename);
        } catch (e) {
            filename = '';
        }

        transcripts.push({ url, filename });
    }

    return transcripts;
}

function extractYouTubeUrls(html) {
    const matches = [];
    const seen = new Set();
    const addUrl = (ytId) => {
        if (ytId && !seen.has(ytId)) {
            seen.add(ytId);
            matches.push(`https://youtu.be/${ytId}`);
        }
    };

    const videoWrappers = [...(html || '').matchAll(/<div[^>]*class="[^"]*video[^"]*"[^>]*data-metadata=(['"])([\s\S]*?)\1[^>]*>/gi)];
    videoWrappers.forEach(match => {
        const rawJson = decodeHtmlEntities(match[2]);
        try {
            const parsed = JSON.parse(rawJson);
            const streamStr = parsed.streams || "";
            const ytIdMatch = streamStr.match(/1\.00:([A-Za-z0-9_-]+)/);
            if (ytIdMatch) {
                addUrl(ytIdMatch[1]);
            } else if (parsed.youtube_id_1_0) {
                addUrl(parsed.youtube_id_1_0);
            }
        } catch (e) {
            // Unparsed
        }
    });

    if (matches.length === 0) {
        const iframeMatches = [...(html || '').matchAll(/(?:youtube\.com\/(?:embed\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/gi)];
        iframeMatches.forEach(m => addUrl(m[1]));
    }

    return matches;
}

// ---- Multi-Block Crawl Orchestration ----

async function processUnit(course, unit, localDataStore) {
    if (state.stopRequested) return;

    const sectionName = unit.chapterTitle || unit.sequentialTitle || course.name;
    state.cursor = {
        courseName: course.name,
        sectionName,
        unitTitle: unit.unitTitle || ''
    };

    const xblockUrl = buildXblockUrl(unit.unitUrl);
    if (!xblockUrl) {
        state.stats.errors++;
        log('warn', `Unit "${unit.unitTitle}": no vertical block id in URL, skipped`, unit.unitUrl);
        return;
    }

    try {
        const response = await timedFetch(xblockUrl, `Unit "${unit.unitTitle}"`);
        if (!response.ok) {
            state.stats.errors++;
            return;
        }
        const html = await response.text();
        if (/login|sign in/i.test(response.url) && !/xblock/.test(response.url)) {
            log('error', `Unit "${unit.unitTitle}": redirected to a login page; session expired?`, response.url);
        }

        // 1. Accumulate Text content
        const textBlocks = [...html.matchAll(/<div[^>]*class="[^"]*xblock-student_view-html[^"]*"[^>]*>([\s\S]*?)<\/div>/gi)];
        if (textBlocks.length > 0) {
            textBlocks.forEach(block => {
                const cleanedText = cleanHtmlToText(block[1]);
                if (cleanedText.trim().length > 0) {
                    localDataStore.texts.push({
                        title: unit.unitTitle,
                        body: cleanedText
                    });
                }
            });
        }

        // 2. Accumulate Transcripts (Original PDFs)
        const transcripts = collectTranscriptsFromHtml(html, xblockUrl);
        transcripts.forEach(t => {
            localDataStore.transcripts.push({
                url: t.url,
                filename: t.filename,
                unitTitle: unit.unitTitle
            });
        });

        // 3. Accumulate Video Streams
        const ytUrls = extractYouTubeUrls(html);
        ytUrls.forEach(url => {
            if (!localDataStore.videos.includes(url)) {
                localDataStore.videos.push(url);
            }
        });

        // 4. Accumulate Quiz / Question Links
        const hasQuiz = html.includes('xblock-student_view-problem') ||
            /Practice Activity|Assessment|Quiz/i.test(unit.unitTitle);
        if (hasQuiz) {
            const verticalBlockPath = extractVerticalBlockPath(unit.unitUrl);
            const directJumpUrl = `https://iimbx.edu.in/courses/${course.courseId}/jump_to/${verticalBlockPath}`;
            localDataStore.questions.push({
                title: unit.unitTitle,
                url: directJumpUrl
            });
        }

        log('log', `Unit "${unit.unitTitle}": ${(html.length / 1024).toFixed(0)} KB, `
            + `${localDataStore.texts.length} text, ${localDataStore.transcripts.length} transcripts, `
            + `${localDataStore.videos.length} videos${hasQuiz ? ', quiz' : ''}`);
    } catch (e) {
        state.stats.errors++;
        log('error', `Unit "${unit.unitTitle}" failed`, e.message);
    }
}

/** Runs fn over items with at most `limit` in flight; results keep the input order. */
async function runPool(items, limit, fn) {
    const results = new Array(items.length);
    let next = 0;
    const worker = async () => {
        while (next < items.length && !state.stopRequested) {
            const i = next++;
            results[i] = await fn(items[i], i);
        }
    };
    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
    return results;
}

/** Groups one course's unit results by chapter, in exact course outline order. */
function assembleCourse(course, units, unitResults) {
    const chaptersData = {};
    for (let i = 0; i < units.length; i++) {
        const data = unitResults[i];
        if (!data) continue;

        const chapKey = units[i].chapterTitle || "General Core";
        const chapStore = chaptersData[chapKey] ??= { texts: [], transcripts: [], videos: [], questions: [] };

        chapStore.texts.push(...data.texts);
        for (const t of data.transcripts) {
            if (!chapStore.transcripts.some(existing => existing.url === t.url)) chapStore.transcripts.push(t);
        }
        for (const url of data.videos) {
            if (!chapStore.videos.includes(url)) chapStore.videos.push(url);
        }
        chapStore.questions.push(...data.questions);
    }
    return { courseName: course.name, courseId: course.courseId, chapters: chaptersData };
}

async function runDownload(courses) {
    log('info', `Run started: ${courses.length} course(s)`, courses.map(c => ({
        name: c.name, id: c.courseId, modules: Array.isArray(c.chapters) ? c.chapters.length : 'all'
    })));
    state.queueInProgress = true;
    state.isRunning = true;
    state.isCrawling = true;
    state.pendingCourses = courses;
    state.currentCourseIndex = 0;
    state.stopRequested = false;
    state.lastError = '';
    state.stats.total = 0;
    state.stats.completed = 0;
    state.stats.errors = 0;
    accumulatedCourses = [];

    try {
        // 1. Outlines for every course, OUTLINE_CONCURRENCY at a time (the username is looked up once and cached).
        state.phase = `Loading ${courses.length} course outline(s)`;
        broadcastProgress('downloading');
        await fetchUsername(courses[0]?.courseId);
        let outlinesDone = 0;
        const unitsPerCourse = await runPool(courses, OUTLINE_CONCURRENCY, async course => {
            const outline = await getCourseOutline(course.courseId);
            const units = filterUnitsByChapters(outline, course) || [];
            if (!units.length) {
                log('error', `Course "${course.name}": nothing to crawl`, outline
                    ? `outline has ${outline.length} units but none match the ticked modules ${JSON.stringify(course.chapters)}`
                    : 'outline could not be loaded (see the errors above)');
            }
            state.stats.total += units.length;
            state.phase = `Loaded outlines ${++outlinesDone}/${courses.length}`;
            broadcastProgress('downloading');
            return units;
        });
        log(state.stats.total ? 'info' : 'error', `Total units to crawl: ${state.stats.total}`);
        await saveState();

        // 2. Every unit of every course in one pool of FETCH_CONCURRENCY requests.
        const tasks = [];
        unitsPerCourse.forEach((units, c) => (units || []).forEach((unit, u) => tasks.push({ c, u, unit })));
        const unitResults = courses.map((_, c) => new Array((unitsPerCourse[c] || []).length));
        state.phase = `Crawling ${tasks.length} units, ${FETCH_CONCURRENCY} at a time`;
        log('info', state.phase);
        const started = Date.now();
        await runPool(tasks, FETCH_CONCURRENCY, async ({ c, u, unit }) => {
            const store = { texts: [], transcripts: [], videos: [], questions: [] };
            await processUnit(courses[c], unit, store);
            unitResults[c][u] = store;
            state.stats.completed++;
            if (state.stats.completed % 10 === 0) saveState(); // progress is broadcast every unit; persisted every 10
            broadcastProgress('downloading');
        });
        if (!state.stopRequested) {
            const secs = (Date.now() - started) / 1000;
            log('info', `Crawled ${state.stats.completed} units in ${secs.toFixed(1)}s (${(state.stats.completed / Math.max(secs, 0.1)).toFixed(1)} units/s)`);
        }

        // 3. Assemble in the order the courses were selected.
        if (!state.stopRequested) {
            courses.forEach((course, c) => {
                if ((unitsPerCourse[c] || []).length) accumulatedCourses.push(assembleCourse(course, unitsPerCourse[c], unitResults[c]));
            });
        }
    } catch (e) {
        log('error', 'Run failed', e.stack || e.message);
    } finally {
        state.queueInProgress = false;
        state.isCrawling = false;
        state.pendingCourses = [];
        await saveState();
        log('info', `Run finished: ${accumulatedCourses.length}/${courses.length} course(s) compiled, `
            + `${state.stats.completed}/${state.stats.total} units, ${state.stats.errors} unit errors`);

        if (state.stopRequested) {
            broadcastProgress('stopped');
        } else if (accumulatedCourses.length > 0) {
            // Package everything into one single, master download.json
            const masterPayload = {
                generator: "IIMBx Master Course Compiler",
                courses: accumulatedCourses
            };
            downloadDataPayload(JSON.stringify(masterPayload, null, 4), "download.json");
        } else {
            // Previously this reported "complete" with no file; say why instead.
            state.isRunning = false;
            state.lastError = 'No course data was compiled, so download.json was not created. See the Debug log.';
            await saveState();
            broadcastProgress('error');
        }
    }
}

function startRun(courses) {
    if (activeRunPromise) {
        return activeRunPromise;
    }
    activeRunPromise = runDownload(courses).finally(() => {
        activeRunPromise = null;
    });
    return activeRunPromise;
}

// ---- Message Handler ----

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message?.type === 'PROGRESS_UPDATE' || message?.type === 'DEBUG_LOG') return false; // our own broadcasts
    (async () => {
        await ensureStateLoaded();
        if (!['GET_PROGRESS', 'GET_DEBUG_LOG'].includes(message.type)) log('log', `Message from popup: ${message.type}`);

        if (message.type === 'GET_DEBUG_LOG') {
            await debugLogLoaded;
            sendResponse({ status: 'ok', entries: debugLog });
            return;
        }

        if (message.type === 'CLEAR_DEBUG_LOG') {
            debugLog = [];
            await chrome.storage.local.set({ debugLog });
            sendResponse({ status: 'cleared' });
            return;
        }

        if (message.type === 'FETCH_DASHBOARD_COURSES') {
            const result = await fetchDashboardCourses();
            if (result.ok) {
                sendResponse({ status: 'fetched', courses: result.courses });
            } else {
                sendResponse({ status: 'error', reason: result.reason });
            }
            return;
        }

        if (message.type === 'GET_COURSE_CHAPTERS') {
            const units = await getCourseOutline(message.courseId);
            if (!units) {
                sendResponse({ status: 'error' });
            } else {
                sendResponse({ status: 'fetched', chapters: [...new Set(units.map(u => u.chapterTitle).filter(Boolean))] });
            }
            return;
        }

        if (message.type === 'START_DOWNLOAD') {
            const courses = Array.isArray(message.courses) ? message.courses : [];
            state = createDefaultState();
            cachedUsername = null;
            await saveState();
            startRun(courses);
            sendResponse({ status: 'started' });
            return;
        }

        if (message.type === 'STOP_DOWNLOAD') {
            state.stopRequested = true;
            state.isCrawling = false;
            state.isRunning = false;
            state.queueInProgress = false;
            state.pendingCourses = [];
            state.cursor = { courseName: '', sectionName: '', unitTitle: '' };
            const activeDownloadIds = Object.keys(state.activeDownloads).map(id => Number(id));
            state.activeDownloads = {};
            await saveState();
            for (const downloadId of activeDownloadIds) {
                chrome.downloads.cancel(downloadId, () => { });
            }
            broadcastProgress('stopped');
            sendResponse({ status: 'stopped' });
            return;
        }

        if (message.type === 'GET_PROGRESS') {
            sendResponse(buildProgressSnapshot());
            return;
        }

        if (message.type === 'RESET_STATE') {
            state = createDefaultState();
            cachedUsername = null;
            await saveState();
            sendResponse({ status: 'reset' });
            return;
        }

        if (message.type === 'CLEAR_OUTLINE_CACHE') {
            await clearOutlineCache();
            sendResponse({ status: 'cleared' });
            return;
        }

        sendResponse({ status: 'unknown_message' });
    })().catch(e => {
        log('error', `Handling ${message?.type} failed`, e.stack || e.message);
        sendResponse({ status: 'error', reason: e.message });
    });

    return true;
});