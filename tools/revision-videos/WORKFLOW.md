# Revision videos: full workflow

Turns one subject's short notes and question bank into one narrated 1080p revision video per module, then puts them on YouTube and on AceDBE. Used for the six Term 4 subjects (36 videos, 26.3 hours). Follow the steps in order.

Everything for this lives in this folder:

| File | What it is |
|---|---|
| [PLANNER.md](PLANNER.md) | Brief for the agent that splits a subject into topics |
| [BUILDER.md](BUILDER.md) | Brief for the agent that builds one topic, including the depth rules |
| [example/](example/) | An approved topic (DS41x, Wilcoxon tests): script, page and a picture of its screens |
| [engine/](engine/) | The code: planning, voice, checks, rendering, thumbnails |
| [engine/youtube/](engine/youtube/) | Chapters, subtitles and the YouTube upload scripts |

**Setup.** Videos are not built inside the repo, because one subject makes gigabytes of files. Copy this folder to the working folder once and run everything there:
```
W=~/Desktop/"Module Revision Videos/Working"; mkdir -p "$W/DS41x/m1-t04"
rsync -a PLANNER.md BUILDER.md engine "$W/"            # from tools/revision-videos
rsync -a example/ "$W/DS41x/m1-t04/"                   # BUILDER.md points agents to it there
cd "$W/engine" && npm install && npx playwright-core install chromium-headless-shell
```
On the machine that made the first subjects this folder already exists. After changing the engine or a brief there, copy the change back here.

## 1. Inputs

| Input | Where | Must be true |
|---|---|---|
| Short notes | `public/data/Subjects/<CODE>/SHORT_NOTES.md` | Modules start with `## MODULE N: Title`, sections with `##` or `###`, questions with bold `CLA`, `PYQ` or `Q` labels, right option marked `✓` |
| Question bank | `CLA/*.json` and `Exam/*.json` beside the notes | Every question has `question_id`, `module`, options and `correct_option_label` |
| Official names | `lib/subjectMapping.ts` | Use these exact subject names in titles, file names, title cards and thumbnails. Never shorten or invent one |
| Suspect answer keys | Found by checking answers earlier | Pass them to the planner so it verifies each |
| User choices | Ask once per batch | Subjects to include, resolution and frame rate (default 1080p, 24 fps), agent model and effort |

Fix the notes first. Any edit to them after planning shifts line numbers and means planning again.

Machine needs: macOS, Node, `python3`, `uv`, `ffmpeg`, Playwright's headless Chromium, and the Kokoro voice model in `~/models/kokoro/`. `rv.mjs` and `thumbs2.mjs` point at one Chromium build (`chromium_headless_shell-1255`), so update that path after a Playwright upgrade.

## 2. Outputs

Per subject, in `~/Desktop/Module Revision Videos/`:

| Output | Path |
|---|---|
| Final video per module | `<Subject name>/<CODE> M<n> <Subject name> - <Module name>.mp4` |
| Thumbnail per module | `Thumbnails/<same name>.png` (1280x720) |
| YouTube chapters | `YouTube chapters/<same name>.txt` |
| Subtitles for upload | `Working/Subtitles/<CODE>-M<n>.srt` |
| Sources | `Working/<CODE>/`: `plan.json`, `PLAN.md`, one folder per topic |

On YouTube: videos with thumbnail, chapters and English subtitles, in one playlist per subject. On AceDBE: a Revision Playlist group for the subject.

## 3. Steps

Run all commands from `~/Desktop/Module Revision Videos/Working` unless told otherwise.

### Step 1. Outline (script)
```
python3 engine/autoplan.py draft <CODE>
```
In: notes and bank. Out: `<CODE>/draft.json` and `<CODE>/OUTLINE.md`, listing every section and question, the automatic matches between bank and notes, and the ones that need a decision.

### Step 2. Split into topics (one agent per subject)
Agent: Opus, medium effort. Prompt:
> Split the course <CODE> (<official name>) into video topics. Read "~/Desktop/Module Revision Videos/Working/PLANNER.md" first and follow it. COURSE = <CODE>. Known suspect bank keys, verify each: <list, or "none known">.

In: `OUTLINE.md`, the notes. Out: `<CODE>/split.json`. Then:
```
python3 engine/autoplan.py build <CODE>
```
Must print `PASS`. It writes `plan.json` and `PLAN.md` and checks that every notes line and every bank question is used exactly once or skipped with a reason. Voices alternate by topic: `af_heart` (female) for odd topics, `am_michael` (male) for even ones.

Check here that `title` in `split.json` and the module names match the site. The opening title card is drawn from the plan, so a wrong name found later means rendering again.

### Step 3. Draft every topic (script)
```
node engine/rv.mjs draft <CODE>/m1-t01     # repeat for each topic
```
Out: a starter `script.json` with every question and an `index.html` for each topic. It never overwrites an existing one.

### Step 4. Start the shared voice service
```
uv run -q --with kokoro-onnx --with soundfile python engine/voiced.py 3 5
```
Keep it running in the background (3 workers, 5 threads each). `voice` jobs wait forever without it.

### Step 5. Build topics (one agent per topic, in parallel)
Use the model named in the plan: Opus medium for calculations and dense theory, Sonnet high for recaps and verbal topics. Prompt:
> Build topic <CODE>/<topicId> of a narrated revision video. Working folder: "~/Desktop/Module Revision Videos/Working". Read BUILDER.md there first and follow it. [First topic of Module N, so it also introduces the module.] Finish only when `check <CODE>/<topicId>` passes and you have looked at every sheet.

Commands the agent uses:

| Command | Does |
|---|---|
| `node engine/rv.mjs brief <CODE>/<topic>` | Prints notes, checklist, questions, keys, visual idea and warnings |
| `... voice <CODE>/<topic>` | Voices only the beats that changed |
| `... check <CODE>/<topic>` | Fails on overlap, overflow, an uncovered concept or question, or symbols the voice cannot say |
| `... sheets <CODE>/<topic>` | Contact sheets of every beat, to look at |
| `... stills <CODE>/<topic> 12.5,40` | Frames at exact times |

**What the viewer asked for** (also in BUILDER.md, so agents get it):
- Introduce each concept properly: what it is, why it is needed, a simple example. Do not brush past it.
- Every calculation step on screen, in concepts and in questions, with formulas and graphs where they apply. Calculation questions leave the question screen for full working (`QA.qNN.work`) and come back for the answer.
- Related data, working and result stay together on one screen that builds up. Not one near-empty screen per step.
- 1 to 1.5 seconds of pause after each concept.
- Never talk about the teaching itself ("step by step", "we will write out everything").

Expect this depth to make a calculation-heavy module about twice as long as a quick version. Tell the user the length before rendering everything.

If an agent stops on a server error, resume it. First check which of its files were saved, and tell it.

In: `plan.json`, notes, bank. Out per topic: `script.json`, `index.html`, `audio/`, `timeline.json`.

For a new style or a new kind of subject, build one topic, show the user, and wait for approval before starting the rest.

### Step 6. Look for misread letters
```
uv run --with kokoro-onnx python engine/scan.py <CODE>
python3 engine/seta.py <CODE>/<topic> <beat> "text before A"
```
The first lists places where a lone letter A would be read as "uh". The second fixes one.

### Step 7. Render and join
```
engine/finish.sh <CODE>              # everything is built: check, render, join
python3 engine/auto.py <CODE> ...    # builders still running: each module is rendered once its topics pass and are quiet for 8 minutes
```
Out: `<CODE>/<CODE> Module <n> - <name>.mp4`, plus an `.srt` and a chapter list. At most three topics render at once. A changed topic length moves the module's progress bar, so the whole module renders again.

### Step 8. Name and file the videos
Copy each joined video to `<Subject name>/<CODE> M<n> <Subject name> - <Module name>.mp4`, using the names in `lib/subjectMapping.ts`. Replace `/` and `:` with ` - `.

Confirm with `ffprobe` that each is 1920x1080 and as long as its topics together. Play a few minutes of each subject with sound: no script can hear a bad pronunciation.

### Step 9. Thumbnails
```
node engine/thumbs2.mjs
```
Add the subject first: a background colour in `BG` and one row per module in `T` (short headline, topic line, drawing). One colour per subject, headline readable at small size, a drawing about that module. It prints a line for any text that does not fit.

### Step 10. Chapters
```
python3 engine/youtube/chapters.py
```
Needs the final videos from step 8. Each topic gets a chapter, and so does the start of its questions. YouTube needs the first at 0:00, at least three, each 10 seconds or longer. The script prints `CHECK` for any video that breaks this.

### Step 11. Subtitles
```
mkdir -p /tmp/srtsrv/files
python3 engine/youtube/prep.py       # collects the .srt files, compares them with the video lengths
python3 engine/youtube/split.py      # splits long captions into two lines of up to 42 characters
mkdir -p Subtitles && cp /tmp/srtsrv/files/*.srt Subtitles/
```
Do not upload the raw `.srt` files: each caption holds up to about 300 characters and covers the picture. `prep.py` only looks for codes ending in `41x` or `42x`, so extend its pattern for other terms. Run `split.py` once per `prep.py`.

## 4. YouTube

The user uploads the videos and makes one playlist per subject, ordered Module 1 to the last. The rest is done in YouTube Studio through Browser Bridge, in the user's own signed-in Chrome.

Rules for every step here:
- Open your own tabs. Never navigate or close the user's, and close yours at the end.
- Match videos by subject code and module number. If one does not match, report it and do not guess.
- Do one video fully and confirm it saved, then do the rest in parallel.
- Change only the field you came for. Never touch title, visibility or audience.

| Item | Page | How | Confirm by |
|---|---|---|---|
| Chapters | `/video/<id>/edit` | Add the chapter text below the existing description | Reloading and reading the description |
| Thumbnail | `/video/<id>/edit` | Set the file on `ytcp-thumbnail-uploader input#file-loader`, then Save | Reloading and comparing the image |
| Subtitles | `/video/<id>/translations` | `upload_srt.js`, then `verify.js` | Full text in the editor equals the file |

**Local file server.** Pages get files from `engine/youtube/serve.py`, which listens on 127.0.0.1:8791 only and serves `/tmp/srtsrv/files`. Copy what is needed there, and stop the server afterwards.

**Subtitle scripts.** Both are bodies to wrap and run with `bbridge_execute_js` in a tab opened on the translations page. The result appears in `window.__r`:
```
(()=>{const K='OM41x-M1',V=0; <contents of upload_srt.js> })()     // PUBLISHED or a reason
(()=>{const K='OM41x-M1';     <contents of verify.js> })()          // VERIFIED or BAD
```
Always verify in a fresh tab: `PUBLISHED` only means the button was clicked.

**Known traps**
- Chrome slows timers in background tabs to as little as one a minute. The scripts run their timers from the local server's `/tick` to avoid it.
- A video needs a language before it takes subtitles. The script picks English and unticks "Make this the default for my channel".
- YouTube can load its automatic captions late, over the uploaded file. The script uploads again until the text stays.
- Six to nine tabs at a time worked. Several thumbnail editors inside one page crashed it.
- Use a new tab for each retry. Rerunning in a used tab stalled.
- A new upload shows as "Deleted video" in its playlist and "Pending" in Studio until it is processed. Thumbnails and chapters can be added while it waits.
- "Tabs cannot be edited right now" means the user is dragging a tab. Open the missing ones again.

## 5. Add to AceDBE

1. Add the subject to `lib/revisionPlaylists.ts`: `playlistId` and `videos` in module order. Subjects without an entry show nothing.
2. Run `npx tsc --noEmit -p .`, `npm test` and `npm run build`.
3. Commit and push only when the user asks. Pushing `main` deploys the site.

If planning proved a bank key wrong, tell the user. The video teaches the corrected answer, so the site disagrees with it until the bank is fixed (then run `npm run build:index`).

## 6. Done when

- [ ] `autoplan.py build` printed PASS
- [ ] Every topic passes `check` and its sheets were looked at
- [ ] One video per module, 1080p, right length, official names in file name and title card
- [ ] Some of each subject was listened to
- [ ] Thumbnail, chapters and subtitles confirmed on YouTube for every video
- [ ] Playlist runs from Module 1 upwards and carries the right subject code
- [ ] Subject added to `lib/revisionPlaylists.ts` and checked locally
- [ ] Wrong answer keys reported to the user

## 7. Size guide

| Subject | Modules | Topics (agents) | Questions |
|---|---|---|---|
| DS41x | 4 | 18 | 173 |
| MD42x | 4 | 17 | 134 |
| MK41x | 8 | 34 | 210 |
| OB41x | 8 | 39 | 451 |
| OM41x | 4 | 38 | 194 |
| ST41x | 8 | 28 | 142 |

Working files for all six take most of about 18 GB. To save space later, delete only the per-topic `video.mp4`, `audio/` and `stills/`. Keep `script.json`, `index.html`, `plan.json`, `split.json` and `engine/`, which are enough to make everything again.

To change a finished video: edit the topic's `script.json` or `index.html`, run `voice`, `check`, `sheets`, then step 7 for that module. A new topic length changes every later timing in the module, so make its chapters and subtitles again. YouTube cannot swap a video file, so a new upload gets a new id: redo section 4 for it (thumbnail, chapters, subtitles) and update `lib/revisionPlaylists.ts`. Back up the old topic folders first.
