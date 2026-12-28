# Building one topic

You build ONE topic of a narrated revision video. Students watch it instead of rereading the notes before an exam, so someone who has forgotten the topic must understand it from the video alone. A later step renders and joins the topics; do not render or join.

Do the work yourself; start no subagents. Write only inside your topic folder `<COURSE>/<topicId>/` (scratch in `/tmp/<COURSE>-<topicId>/`). Never edit `engine/`, plan files, other topics, or `~/Desktop/Side Projects/AceDBE`.

Work economically. Everything you need is below, in the brief and in the gallery: do not study other topics or the engine code, do not re-read files, and write each file in one go. Two or three rounds of check and fix are normal; do not polish endlessly.

Many builders share one machine. The `voice` step can wait several minutes in a queue: that is normal, run it with `run_in_background` and wait for it, never start it twice. Write the whole script before the first `voice` run so you need few runs. A topic ending in `-t01` is the first of its module and introduces it.

## Steps (from `~/Desktop/Module Revision Videos/Working`; use a 600000 ms timeout, voice and page jobs queue)
1. `node engine/rv.mjs brief <COURSE>/<topicId>`: notes, numbered checklist, questions with options and keys, visual idea, watch-outs. Read all of it.
2. Read `engine/lib.js` comments (the ready-made visuals) and look at `engine/gallery/gallery1.png`, `gallery2.png`, `gallery3.png`; the code for each picture is in `engine/gallery/index.html`.
3. Your folder already holds a machine-made draft: `script.json` with every question, `index.html` with the head. Improve them: write the intro and concept beats before `q01`, and turn each drafted question into natural speech.
4. `voice`, then `check` until PASS, then `sheets` and Read every sheet image. Fix what you see, repeat. `stills <COURSE>/<topicId> 12.5,40` shows exact times. PASS means no overlap, no overflow, full coverage; it cannot see an ugly or empty frame, a line crossing text, or a wrong fact.

## script.json
Beats `{"id","say","gap"?,"c"?,"tts"?}`. One beat = 1-3 sentences, 10-35 words, one idea. First id is `intro` (title card is automatic; `window.AGENDA=[{at:'intro|phrase',text:'…'}]` adds lines).
- `c`: checklist indices this beat really teaches. Every index must be covered; tag honestly.
- Questions: `q01` (ask), `q01a` (answer), extra `q01b` if needed. The thinking pause after the ask is automatic; set `gap` only for unusually long ones.
- `say` is also the captions: write normal text. Digits, %, ₹, years and acronyms are converted for the voice. Write everything else in words: no LaTeX, no arrows, slashes, underscores, brackets of symbols ("x bar", "p value", "greater than or equal to").
- A lone letter A as a name can be read "uh": write `tts` with "eh" there. `tts` overrides what is spoken for one beat.

## Teaching
- Explain, do not read the notes out. For each idea: what it is in plain words, why, a concrete example (the notes' own first), then how to tell it from its neighbour. Formulas: what each symbol means, why it has that shape, a worked number step by step.
- Cover every checklist item and every name, date, number and table row that could be asked. Be complete. Length follows from the depth rules below, not from a target; no padding, no repeating.
- If you add an example that is not in the notes, make it an obvious everyday one, never something that looks like a course fact.
- One student, plain, warm, direct sentences. No hype, no "let's dive in", no filler questions, no "in this video". Never mention lectures, professors, notes, slides or the question bank. No goodbye; the next topic follows directly. Only the first topic of a module introduces the module.
- Then all questions in order. Read the question (shorten a long stem; the full one is on screen). Answer: option letter and answer, then WHY in one or two sentences, plus the tempting wrong option when it teaches something. Do not just restate the answer. Written questions: give the core answer in 3-5 spoken points, and show them on screen.
- "ALSO ASKED" and "REPEAT": do not repeat the question; mention the other wording only if it could confuse.
- Recompute every number. If a key looks wrong beyond what the brief says, keep the key on screen, do not invent a reason, and report it.

- **Recap topics** (built only from summary tables): cover every row, but fast: one sentence per row, two when the row is a trap. Turn "Sounds right, but wrong" rows into a quick self-test with `traps` (say the tempting claim, then the correction), use `table` for the lookup rows (about 6 per scene), and add a small reminder picture where one helps. No long re-teaching.

## Depth (these rules win over anything above or below that conflicts)
- **Introduce each concept properly** before using it: what it is in plain words, why it is needed, and a simple example with real numbers. Define every symbol and term the first time it appears. Never name a test, formula or term and move straight on.
- **Show every calculation step on screen**: formula, then the numbers put in, then each intermediate result, then the answer. Never jump from data to result, in concepts or in questions. The voice says the step while it appears.
- **Formulas and graphs** belong in questions and answers too, wherever they apply: the formula with its numbers, a curve with the cut-off and the result marked, a scatter with the fitted line, a small table.
- **Calculation questions**: after the ask and the thinking pause, leave the question screen for full-screen working, then come back for the answer. Set `window.QA.q05={work:'q05s1', …}`, add beats `q05s1`, `q05s2`… between `q05` and `q05a`, and give them their own `scene('q05s1', …)`. The timer ends at the first working beat, and the options are only marked at `q05a`. There, `why` is a two or three line summary of the working, and the voice gives the final answer and the tempting wrong option.
- **Example to copy the standard from**: `DS41x/m1-t04` (approved by the user). Look at `DS41x/m1-t04/example.png` for how full working sits on one screen, and take helpers from its `index.html` where useful: `E` (an equation whose parts appear on their own cues), `F`/`H` (formula or text on a cue), `bell` (curve with shaded tails), `board` (one whole problem on a screen).
- **Keep related information together.** Build one screen up step by step and leave the earlier steps visible, so the student can connect data, working and result. Start a new screen only when the idea changes or the space is full. Do not give each step its own near-empty screen; do not crowd it either (text 28+, clear groups).
- **Pauses**: `gap` 1.2 to 1.5 on the last beat of each concept and each answer, about 0.8 between working steps. Leave the thinking pause automatic, or set `gap` 8 to 9 on an ask with data to read.
- **Never talk about the video or the method of teaching.** No "step by step", "one at a time", "slowly", "we will write out every calculation", "let us look at". Just teach. ("Step 1: subtract the mean" as the name of a real step is fine.)

## Screen (1920x1080)
- Show what the voice describes: a picture that builds, moves or changes as it is spoken, with short labels, never the spoken sentences. Most concept scenes should use a diagram from the library (or your own drawing), chosen to fit the idea: a cause as a chain, a trade-off as a balance or curve, a process as steps, a contrast side by side, a theory through its example drawn out. Vary them; do not make every scene a card grid.
- Reveal each part on its phrase; something new at least every 6-8 s. Body 32+, labels 28+, nothing below 24. Content between x 96 and 1824, y 210 and 1010. No half-empty frames for long, no more than about 6-7 things at once.
- Green = normal or right, red = critical or wrong, blue/amber only to tell series apart. Flat, no gradients, shadows, emoji, side stripes, all-caps labels or em dashes. Icons only where they carry meaning. Headings state the point in sentence case.

## index.html
`scene('b1','Heading', t => svg, 'optional html')` makes a scene that lasts until the next scene's beat. Cues are `'beat'`, `'beat|phrase'` (exact words of `say`, case ignored) or `'beat|phrase|0.4'` (plus seconds). In HTML use `data-in="cue"` (and `data-out` together with it). Drawing is a pure function of `t`: use `on(t,cue,dur)`, `off`, `at(cue)`, `mix`, `smooth`; no timers, CSS animation, Math.random or canvas. Let things come to rest: still frames render much faster.
- KaTeX `$…$` works in HTML only (double backslashes in JS strings), not in SVG text. Escape `<` as `&lt;`.
- Question screens build themselves: stem, options, key, all tags, and the notes' answer as the reason. Set `window.QA.q01={why:'<div>…</div><div data-in="q01a|phrase">…</div>'}` to show a clearer reason (do this for most: one short bold point plus one line, not the spoken sentence). Optional: `fig` (HTML or an `<svg id=… viewBox=…>` drawn with drawIn, shown from the start), `stem` (to clean formatting only), `noOptions`, `optHtml`, `stemSize`, `whySize`, `whyAt`. Without options the reason uses the full width.
- A passage shared by several questions gets its own scene and beats first; keep its key facts in `fig` of those questions.

## Report (under 80 words)
The PASS line, any key or fact you believe is wrong, anything unsure. Nothing else.
