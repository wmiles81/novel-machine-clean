---
name: chapter-writer-7step
description: Write a novel chapter or scene using the canonical 7-step loop — gather context from the dossier and prior summaries, plan, draft, run a repetition pass against the previous 5 chapters, run a continuity pass against the dossier/ledger, run a craft pass (delegated to the craft-editor skill), then produce the final draft that applies all three reports. Closes by appending a rolling summary with narrative-physics status. Use this skill whenever the user asks to write a chapter, draft the next chapter or scene, continue the novel, or work through a story chapter-by-chapter; the scene-drafter during active drafting wraps it for scene-level units. Requires a completed story dossier in the project workspace (or a partial one sufficient for the current unit). This file is self-contained — the editing report, progress tracker, and running summary templates are inlined as Appendices A, B, and C.
---

# Chapter Writer — 7-Step Loop

> **Theme runtime.** Read `theme/active.yaml` before producing user-visible output. Substitute every `[token]` in this skill's prose with the value from that file. If a token is missing from `active.yaml`, fall back to the value in `themes/f1/theme.yaml`. If `theme/active.yaml` itself is absent, defer to the orchestrator (which dispatches `theme-interview`).

Writes novel chapters — or, in the [active-phase], individual scenes ([unit-of-work-plural]) — under a strict 7-step process: gather, plan, draft, repetition pass, continuity pass, craft pass, final draft. The final unit is then summarized into the rolling memory. Every step writes to disk. If the session is interrupted mid-unit, the next session reads `progress.md` and resumes from the first incomplete step.

All required templates (editing report, progress tracker, running summary) are inlined at the bottom of this file as Appendices A, B, and C. There are no external template files to load.

## Chapter Mode vs. Scene Mode

The seven steps are identical in both modes; only the inputs, the size of the unit, and the output path change.

- **Chapter mode (standalone / default).** The unit is a chapter. Worksheet = `worksheet.md` (or `dossier.md`). Drafts → `chapters/chapter_NN.md`. Memory = `running_summary.md` + the last 5 chapter files.
- **Scene mode ([active-phase]).** The [scene-drafter] wraps this loop to write one scene/[unit-of-work]. Worksheet = `dossier.md` + the scene's row in `scene-outline.md`. Drafts → `manuscript/chapter-NN-scene-NN.md`. Continuity reads the time-and-character-scoped slice of `ledger/world-state.yaml`; the craft pass reads `voice-anchor.md` + `crutch-list.md`; characters come from `interiority/<character>.md`. Memory = `running_summary.md` + the last 5 scene files (alongside the ledger and `run-log.md`).

Below, "chapter" means "the current unit" — chapter or scene.

## Permanent Rules (Read Before Every Use)

1. **Banned names.** Before introducing any new named character, check it against the project's name list — in the [active-phase], that is `name-list.md` plus the Naming Mechanic's exclusion list. Pick something else if the name is on either.
2. **AI-ism filter.** AI-isms and prose tells are caught in the craft pass (Step 6, the craft-editor skill, which carries the avoid-list). Keep them in mind while drafting (Step 3) so you generate less to fix later, but the systematic pass happens at Step 6.
3. **File-based state.** Every step writes its output to disk before the next step begins. Chapter drafts go to `chapters/chapter_NN.md` (scene mode: `manuscript/chapter-NN-scene-NN.md`). Editing reports go to `editing_reports/report_chNN.md`. Summaries append to `running_summary.md`. Progress ticks on `progress.md`.
4. **Dossier is authoritative.** Every decision in a chapter must be traceable to the worksheet/dossier. If a chapter needs a character fact that isn't there, pause and add it to the worksheet first. Do not improvise characters into existence.
5. **Opening hook variation.** Before drafting Chapter N, read the openings of chapters N-3, N-2, and N-1. The new chapter's opening must not echo them in structure, voice, or setting.

## Inputs the Skill Needs

At the start of every chapter (gathered in Step 1):
1. `worksheet.md` / `dossier.md` — the full story dossier (especially the outline for the unit being written).
2. `running_summary.md` — summaries of every prior chapter/scene.
3. The last 5 chapter/scene files — for repetition detection. If fewer than 5 exist, use whatever does.
4. `progress.md` — current state.
5. Scene mode also: the `ledger_query.py` knowledge slice for the POV character, the relevant `interiority/<character>.md`, `voice-anchor.md`, `crutch-list.md`.

## The 7 Steps

### Step 1 — Gather

Assemble everything needed to write the next unit before planning. Read:
- The dossier/worksheet outline for this specific chapter (Sections 12–16), or this scene's row in `scene-outline.md` (function, POV, location, narrative time, target words, tension-axis movement).
- The full `running_summary.md`.
- The **narrative physics status** line from the most recent summary (tension-axis positions).
- The most recent 2–3 chapters/scenes in full, to feel the voice.
- **Scene mode:** query `scripts/ledger_query.py` with the current scene index and POV character to get the facts that character knows at this moment; load the relevant `interiority/<character>.md`; load `voice-anchor.md` and `crutch-list.md`.

Update `progress.md` — Step 1 complete.

### Step 2 — Plan

Produce a chapter plan with:
- **POV character(s)** and scene count (1–3 scenes for a chapter; one beat-set for a scene).
- **Scene breakdown** — location, who's present, what happens, emotional beat per scene.
- **Opening strategy** — the specific first image, line of dialogue, or action. Must not echo recent openings.
- **Chapter-end hook** — what pulls the reader on. Rotate type (question / revelation / decision / image / interruption / shift).
- **Axis movement** — which tension axes move, in what direction, by how much.
- **Payload** — the one or two non-negotiable things this unit must deliver to the overall arc.
- **Vibe notes** — sensory palette, subtext level of dialogue, and the dominant *feeling* the unit is reaching for (which beats are comedy, which are tragedy, where the tension peaks).
- **Risks** — what could go wrong (echo, saggy middle, on-the-nose dialogue) and how to avoid it.

Write the plan to `chapters/chapter_NN_plan.md` (scene mode: the scene's plan file). Update `progress.md` — Step 2 complete.

### Step 3 — Draft

Write the full chapter to `chapters/chapter_NN_draft.md` (scene mode: the scene's draft file). Target the word count from the dossier/telemetry.

Mark scene breaks with the POV character's name on its own line at the top of the scene (per the user's preference). Example:

```
## Sienna

[scene content]

## Keane

[scene content]
```

Do not self-edit during drafting. Get the full unit down. If you hit a character or fact gap mid-draft, leave a `[FLAG: need X]` note and continue. Address flags before Step 7.

Update `progress.md` — Step 3 complete.

### Step 4 — Repetition Pass

Open `editing_reports/report_chNN.md` and begin the report using the structure in **Appendix A**. Flag only — do not rewrite yet.

Read the draft alongside the previous 5 chapters/scenes. For every repetition found:
- Quote the current line.
- Quote the matching line from the prior chapter/scene (with its number).
- Categorize: body language echo, gesture repeat, descriptive echo, dialogue tic, metaphor recycle, scene-opening echo, sensory default.
- Propose a replacement specific to this character/moment.

Section: `## Step 4: Repetition`. (LLM-default tells and forbidden constructions are NOT this step's job — they belong to the craft pass at Step 6. This step is purely echoes against your own prior chapters.)

Update `progress.md` — Step 4 complete.

### Step 5 — Continuity Pass

Add `## Step 5: Continuity Issues` to `report_chNN.md`. Cross-reference the draft against:
- `worksheet.md` / `dossier.md` (every named character, world rule, axis position, planned event).
- `running_summary.md` (every prior chapter's established facts).
- `chapters/chapter_NN_plan.md` (did the draft deliver what the plan promised?).
- **Scene mode:** the `ledger_query.py` knowledge slice — flag any reference to a fact the POV character does not yet know at this scene index. This is the system's defense against knowledge-state leaks.

Flag: character behavior that contradicts the operating system; timeline errors; world-rule violations; axis movement that differs from the plan without justification; missing payload items; banned names; new characters not in the dossier (must be added to the worksheet before Step 7).

Each flag: quote the passage, cite the conflicting source (worksheet section, chapter/scene number, ledger fact, or plan item), propose a fix.

Update `progress.md` — Step 5 complete.

### Step 6 — Craft Pass

Invoke the **craft-editor** skill on the draft. This is not a checklist pass; it is the judgment of whether every word earns its weight and every sentence delivers its intended feeling. The craft-editor appends `## Step 6: Craft` to `report_chNN.md` and **proposes rewrites — including full-sentence and full-passage recasts** where a line is over-long, vague, or misses its comedic or tragic mark. It works from `voice-anchor.md` (or the dossier's Section 8 writing-style rules in standalone mode) and `crutch-list.md`. Each proposed rewrite carries the reasoning — what feeling or economy it serves. Step 7 applies the accepted rewrites.

Update `progress.md` — Step 6 complete.

### Step 7 — Final Draft

Read all three report sections (Steps 4, 5, 6). Apply every fix and rewrite you accept; low-confidence craft proposals may be skipped, but bias toward the craft-editor's recasts when they land the feeling better. Write the final chapter to `chapters/chapter_NN.md` (scene mode: `manuscript/chapter-NN-scene-NN.md`) — no `_draft` or `_plan` suffix; this is the canonical file.

Before saving, run a word-count check against the target (see the `chapter-word-counter` skill). If off by more than ±200 words, expand or trim.

Delete the `_draft` file once the final is written. Keep the `_plan` file for reference. Append a short `## Step 7: Final Draft Notes` section to the report summarizing the most important changes and why.

Update `progress.md` — Step 7 complete.

### Closeout — Summary and Narrative Physics Status

Append a new block to `running_summary.md` using the format in **Appendix C**. This is the rolling memory the next unit's Step 1 reads. The block must include:
- Word count, POV, scene count.
- A 3–6 sentence summary covering what happened, what changed, what's now true that wasn't before.
- Narrative Physics Status at unit end (internal / relationship / external / temporal axis positions and the direction each moved).
- Thresholds crossed this unit (or "none").
- Entropy spikes this unit (or "none").
- Dangling threads (anything introduced but not resolved).
- Character body-language tally (so the next unit avoids overusing the same tells).

Mark the chapter fully done in `progress.md`. In the [active-phase], hand off to the [between-scenes-crew] (ledger update, sidethought capture) and the audit panels (independent audit of the finalized [unit-of-work]).

## Dual-POV Scene Formatting

Per user preference, scenes within a chapter are marked with the POV character's name as a header at the top of each scene. POV can stay with one character for multiple scenes or switch mid-chapter. The header signals to the reader whose head we're in.

## Chapter Opening Discipline

Before committing any chapter opening, check:
1. Is it a banned opening? (Waking up, weather, mirror, driving, "three things were true," etc.)
2. Does it echo the last three chapter openings in structure?
3. Does it start in a moment of specific, physical, concrete action/dialogue/image — not in abstract setup?
4. Would a reader who just closed the book after the previous chapter be pulled in within two sentences?

If any answer fails, rewrite the opening before continuing.

## Dialogue Discipline

During Step 3 (draft) and Step 6 (craft pass):
- Characters must not use each other's names in dialogue more than once per scene unless there's a reason (calling someone, warning, etc.).
- No two consecutive pieces of dialogue should have body-language tags; alternate tags with action beats with nothing at all.
- Subtext required when emotional stakes are high — the most important thing in a scene should rarely be said out loud.
- Cross-check: would this line sound different if another character in the cast said it? If not, the line is generic.

## Recovery from Interruption

If a session dies mid-chapter:
1. Read `progress.md` for the current chapter.
2. Find the last completed step.
3. Read the relevant partial artifact (plan, draft, or report).
4. Resume at the next step. Do not restart.

## Quality Gate

A chapter is not done until:
- The Closeout is complete in `progress.md`.
- `running_summary.md` has the new chapter's summary appended.
- Word count is within tolerance.
- The editing report has proposed fixes for every flag and the accepted fixes/rewrites are in the final draft.
- No banned names appear.
- The opening does not echo the last three chapters.

---

# Appendix A — Editing Report Template

*Create this file at `editing_reports/report_chNN.md` at the start of Step 4. Fill in sections as Steps 4, 5, 6, and 7 progress.*

```markdown
# Editing Report — Chapter [NN]: [Title]

**Draft file:** chapters/chapter_NN_draft.md
**Target word count:** [range]
**Actual draft word count:** [count]
**POV:** [character(s)]

---

## Step 4: Repetition

*(Against the previous 5 chapters. If fewer than 5 exist, check what does. If none found, write "None found — no echoes against prior chapters.")*

### Flag 1
- **Current chapter:** "[quoted line]"
- **Echo from:** Chapter [N], "[quoted prior line]"
- **Category:** [body language echo | gesture repeat | descriptive echo | dialogue tic | metaphor recycle | scene-opening echo | sensory default]
- **Proposed fix:** [alternative specific to this character/moment]

### Flag 2
- **Current chapter:** "[...]"
- **Echo from:** [...]
- **Category:** [...]
- **Proposed fix:** [...]

*(Continue for all flags.)*

---

## Step 5: Continuity Issues

*(Cross-referenced against worksheet.md/dossier.md, running_summary.md, the chapter plan, and — in scene mode — the ledger knowledge slice. If clean, write "No continuity issues found.")*

### Flag 1
- **Issue type:** [character OS violation | timeline error | world rule violation | axis deviation | missing payload | banned name | undocumented new character | knowledge-state leak]
- **Quoted passage:** "[from draft]"
- **Conflicting source:** [worksheet section, chapter number, ledger fact, or plan item]
- **Proposed fix:** [either change the draft, or update the worksheet if the chapter is correct and the worksheet is wrong]

### Flag 2
- **Issue type:** [...]
- **Quoted passage:** "[...]"
- **Conflicting source:** [...]
- **Proposed fix:** [...]

*(Continue for all flags.)*

---

## Step 6: Craft

*(Produced by the craft-editor skill. Not a checklist: first name the beat — what this scene must make the reader feel — then measure every line against it. Rewrites may be full-sentence or full-passage recasts; where a fix can't be landed confidently, leave a [bracketed note] for the author instead of guessing.)*

**Beat:** [what this scene must make the reader feel]

### Entry 1
- **Original:** "[quoted passage]"
- **Question / principle:** [every-word | information-vs-experience | strongest-version | vague-noun | character-voice | simultaneity | written-vs-lived | cut | dominant-sense | punctuation | POV | human-logic | continuity | structure]
- **Rewrite:** "[the recast passage]"  — or —  "[bracketed note: the question for the author to resolve]"
- **Reasoning:** [the feeling, economy, or specificity it restores]
- **Confidence:** [high | medium | low]

### Entry 2
- **Original:** "[...]"
- **Question / principle:** [...]
- **Rewrite:** "[...]"
- **Reasoning:** [...]
- **Confidence:** [...]

*(Continue for all entries. If the prose is genuinely clean, don't pad — say so.)*

**Craft summary:** [1–2 sentences on the draft's overall prose health and the highest-leverage rewrites.]

---

## Step 7: Final Draft Notes

*(Summary of the most significant changes made in the final draft.)*

- [Change 1: what was fixed and why it mattered]
- [Change 2: ...]
- [Change 3: ...]

**Final word count:** [count]
**Tolerance:** [within ±200 of target | expanded by N | trimmed by N]

---

## Meta

- **Report started:** [timestamp]
- **Final draft saved:** [timestamp]
- **Total flags:** Repetition: [N] / Continuity: [N] / Craft: [N]
```

---

# Appendix B — Progress Tracker Template

*Create or maintain this file at `progress.md` in the project root. Update at the end of every step.*

```markdown
# Project Progress Tracker

**Project:** [Project name]
**Created:** [Date]
**Last Updated:** [Date]
**Current Phase:** [dossier_cascade | chapter_writing | revision]

---

## Phase 1: Dossier Cascade

| Section | Status | Completed | Notes |
|---|---|---|---|
| 1 — Required Data Layer | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 2 — Story Concept | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 3 — Protagonist Operating Systems | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 4 — Supporting Cast | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 5 — Story World | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 6 — NPE Axes and Vectors | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 7 — Thresholds and Entropy | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 8 — Writing Style Rules | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 9 — Genre Lens | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 10 — Story Summary | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 11 — Structure Breakdown | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 12 — Chapter Outlines: Setup | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 13 — Chapter Outlines: Rising Action | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 14 — Chapter Outlines: Complications | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 15 — Chapter Outlines: Climax | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 16 — Chapter Outlines: Resolution | ☐ pending / ☐ in_progress / ☐ complete | — | — |
| 17 — Continuity Check | ☐ pending / ☐ in_progress / ☐ complete | — | — |

**Sections with user-locked content that must not be overwritten:**
- [List any section where the user pre-wrote content]

**Open questions (waiting on user):**
- [List any fields the user said "decide for me" on, or any questions raised]

---

## Phase 2: Chapter Writing

**Total chapters planned:** [N]
**Target word count per chapter:** [range]

| # | Title | Gather | Plan | Draft | Repetition | Continuity | Craft | Final | Summary |
|---|---|---|---|---|---|---|---|---|---|
| 1 | [title] | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |
| 2 | [title] | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |
| 3 | [title] | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ | ☐ |

*(Expand rows as chapters are planned. In scene mode, use one row per scene: `chapter-NN-scene-NN`.)*

**Legend:** Gather = Step 1. Plan = Step 2. Draft = Step 3. Repetition = Step 4. Continuity = Step 5. Craft = Step 6. Final = Step 7. Summary = Closeout.

---

## Recovery Instructions

If a session is interrupted:
1. Read this file first.
2. Find the last section marked `in_progress` or the last chapter with an incomplete step.
3. Read the relevant file in the project folder (`worksheet.md`/`dossier.md`, the draft, or the editing report) to see what was produced.
4. Resume from the first incomplete step.

---

## Change Log

| Date | Event | Notes |
|---|---|---|
| [date] | Project created | — |
```

---

# Appendix C — Running Summary Template

*Create this file at `running_summary.md` in the project root at the start of Phase 2. Append a new chapter block during the Closeout of every chapter loop. Read the whole file during Step 1 of every new chapter.*

```markdown
# Running Summary — [Project Name]

This file is the rolling memory of the novel. Every finalized chapter appends a summary block here in the Closeout of the chapter-writer-7step loop. Read this file at the start of every new chapter's Step 1 (Gather).

---

## Narrative Physics Starting Positions

*(Copied from worksheet.md Section 6 at the start of writing.)*

- **Internal axis:** Negative pole [description]; Positive pole [description]; Start [0–10]; Target end [0–10]; Weight [1–3]
- **Relationship axis:** Negative pole [description]; Positive pole [description]; Start [0–10]; Target end [0–10]; Weight [1–3]
- **External axis:** Negative pole [description]; Positive pole [description]; Start [0–10]; Target end [0–10]; Weight [1–3]
- **Temporal axis:** [if applicable]

---

## Threshold Targets

- **Inciting irreversibility:** Chapter [N]
- **Midpoint polarity flip:** Chapter [N]
- **Dark moment collapse:** Chapter [N]
- **Final transformation synthesis:** Chapter [N]

---

## Entropy Spikes

- **Spike 1:** [type] at Chapter [N]
- **Spike 2:** [type] at Chapter [N]
- **Spike 3:** [type] at Chapter [N]

---

## Chapter Summaries

*(Append one block per finalized chapter. Do not edit prior entries unless a continuity fix demands it.)*

---

## Chapter 01 — [Title]

**Word count:** [actual]
**POV:** [character(s)]
**Scene count:** [N]
**Summary:** [3–6 sentences covering what happened, what changed, what's now true that wasn't before]

**Narrative Physics Status (at chapter end):**
- Internal axis: [start] → [current] ([direction this chapter])
- Relationship axis: [start] → [current]
- External axis: [start] → [current]
- Temporal axis: [if applicable]

**Thresholds crossed this chapter:** [list or "none"]
**Entropy spikes this chapter:** [list or "none"]
**Dangling threads (tracking for later):** [anything introduced but not resolved]
**Character body-language tally:** [e.g., "Keane: jaw-clench 1x, exhale 2x. Sienna: tucked hair behind ear 1x."]

---

*(Next chapter summary appends below.)*
```
