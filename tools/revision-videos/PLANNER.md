# Splitting one subject into video topics

You decide how a subject is split into narrated revision videos. One video per module, made of topics joined in order; each topic is built later by one agent working alone. A script has already parsed the notes, listed every section and question, and matched the question bank to the notes. You only make the judgement calls.

Do this yourself; start no subagents. Write only in `~/Desktop/Module Revision Videos/Working/<COURSE>/`. The AceDBE repo is a live site's source: read only.

## Read
1. `<COURSE>/OUTLINE.md` (made by the script, may be long: read all of it).
2. The notes: `~/Desktop/Side Projects/AceDBE/AceDBE/public/data/Subjects/<COURSE>/SHORT_NOTES.md`, all of it. Bank files sit beside it in `CLA/` and `Exam/`.

## Write `<COURSE>/split.json`
```
{ "course": "XX41x", "title": "full subject name",
  "modules": [ { "module": 1, "topics": [
     { "title": "short viewer-facing title, no LaTeX", "sections": ["m1.s1","m1.s2","m1.s4:120-151"],
       "model": "opus" | "sonnet", "visual": "1-3 lines: the concrete diagrams or animations that explain this",
       "boundary": "optional: what the neighbour topic covers", "watch_out": ["P01"] } ] } ],
  "bank": { "CLA/File.json#ID": "m1.s2.q3" | "add:m1-t02" | "skip:reason" },
  "keys": { "Exam/File.json#ID": "B" },
  "pron": { "VRIN": "vrin" },
  "problems": [ { "id":"P01","where":"","problem":"","handling":"" } ] }
```
- **sections**: every section goes to exactly one topic, in note order. `id:from-to` takes only those note lines of a section (split between questions, never inside one). Topics are numbered `m1-t01`, `m1-t02`… in the order you list them.
- **Size**: about 350-750 note words and at most about 18 questions per topic. Merge thin sections that belong together; split oversized ones. Fewer, well-filled topics are better than many thin ones: each costs a whole agent. All RECAP TABLE sections of a module go into one last topic called "Module N recap".
- **model**: `sonnet` for recaps and mainly verbal topics; `opus` for calculations, statistics, dense theory, or anything needing an unusual diagram.
- **visual**: be specific (what moves, what is compared), not "show bullets".
- **bank**: only corrections. Assign every bank question the outline lists as unmatched: to the notes question it repeats (same idea and same answer, any wording), or `add:<topicId>` when the notes truly lack it. Use `skip:` only for a broken or empty entry. Also fix wrong weak matches. Leave good matches out of the file. For a big list, judge from the outline text; open the bank only when unsure.
- **keys**: only where the bank key is wrong and you have verified the right answer (recompute, or the notes plainly say otherwise). The video then teaches the right one. Known suspects are in your task message.
- **pron**: spoken respellings for names or terms the voice would get wrong, keyed by the exact on-screen text (foreign names, acronyms read as words). All-caps acronyms are spelled out letter by letter automatically unless listed here. Plain English respelling, e.g. "Durkheim": "Durk-hime".
- **problems**: errors or contradictions in the notes or bank that a builder must handle (recompute numbers; do not list style issues). Reference them with `watch_out`.

## Check
Run `python3 engine/autoplan.py build <COURSE>` from `~/Desktop/Module Revision Videos/Working` until it prints PASS. It writes `plan.json` and `PLAN.md`. Never edit those or the script.

## Report (under 120 words)
The PASS line, topics per module, keys you changed and why, anything skipped, real problems found, anything unsure.
