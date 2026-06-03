---
name: story-dossier-cascade
description: Build a complete 17-section novel story dossier (the EAW worksheet) by cascading intelligently through each section, using prior sections to inform later ones. Use this skill whenever the user mentions filling out a story worksheet, story dossier, novel planning document, EAW, cascade, or wants to plan a novel systematically before writing. Use even if the user doesn't say the word "dossier" — trigger for "plan my novel," "let's outline a book," "set up the story bible," or "work through the worksheet." This is the pre-writing foundation — the chapter-writer-7step skill feeds off the completed output.
---

# Story Dossier Cascade

Fill out the 17-section Every-Author-Worksheet (EAW) template by cascading — each section uses the prior sections as context to maintain coherence. This dossier is the source of truth for the chapter-writer-7step skill.

## Core Philosophy

The dossier prevents three common novel failure modes:
1. **Sagging middles** — because the tension axes, thresholds, and entropy spikes are pre-planned
2. **Inconsistent characters** — because each protagonist has a full Operating System (wound → mask → want → need → fear → contradiction)
3. **Genre disappointment** — because Section 9 designs custom genre-lens requirements upfront

The dossier is not filler. Every field earns its place by constraining later choices.

## Two Modes

### Full Cascade Mode
User provides the `required_data_layer` inputs (Section 1) plus any other non-bracket content they want locked in, and asks for the whole worksheet filled. Work sections 2 through 17 in order. Each section reads the completed prior sections before generating.

### Section-by-Section Mode
User wants to work through one section at a time, reviewing and adjusting before moving forward. Fill the requested section using all prior completed sections as context. Stop and return. Wait for user confirmation before proceeding.

Default to Section-by-Section unless the user explicitly says "full cascade," "do the whole thing," "run all the way through," or similar.

## The Prime Directive: Preserve User Content

Any content the user has already written into the worksheet — content that is NOT in brackets — is locked. Never rewrite, summarize, or "improve" user-provided content. Work around it. If user content contradicts what a later section would logically generate, the user content wins, and the cascade bends to accommodate it.

**Example**: If the user writes `**primary_genre:** dark academia` in Section 2 but their brain_dump reads like a beach romance, do not override the user. Treat "dark academia" as the fixed constraint and make Sections 3–17 serve that genre.

## The 17-Section Map

| # | Section | Purpose | Depends On |
|---|---------|---------|-----------|
| 1 | required_data_layer | User input — word count, POV, heat, etc. | — |
| 2 | story_concept | Premise, North Star, themes | 1 |
| 3 | protagonist_operating_systems | Full Character OS per POV lead | 1, 2 |
| 4 | supporting_cast | Antagonist + 3-6 supporting characters | 1, 2, 3 |
| 5 | story_world | Setting + world rules + NPE fields + sensory palette | 1, 2, 3, 4 |
| 6 | npe_axes_and_vectors | Tension axes + per-character vector registry | 2, 3, 5 |
| 7 | npe_thresholds_and_entropy | 4 thresholds + entropy spikes + momentum rules | 2, 3, 6 |
| 8 | writing_style_rules | POV, tense, voice, prose rules, pacing | 1, 2, 3 |
| 9 | genre_lens | Custom subsections for this genre (wildcard) | 2, 8 |
| 10 | story_summary | Beginning/Middle/End narrative summary | 2–9 |
| 11 | structure_breakdown | Five-part structure chapter assignment | 1, 10 |
| 12 | chapter_outlines_setup | Detailed chapter outlines for Setup | 10, 11 |
| 13 | chapter_outlines_rising_action | Detailed outlines for Rising Action | 10, 11 |
| 14 | chapter_outlines_complications | Detailed outlines for Complications | 10, 11 |
| 15 | chapter_outlines_climax | Detailed outlines for Climax | 10, 11 |
| 16 | chapter_outlines_resolution | Detailed outlines for Resolution | 10, 11 |
| 17 | continuity_check | QA pass across all prior sections | All |

## Cascade Workflow

For each section (whether in Full Cascade or Section-by-Section mode):

1. **Read backward first.** Load all prior completed sections into working memory. The cascade is only coherent if the current section honors what came before.
2. **Identify locked fields.** Scan the target section for any non-bracket content. Preserve it verbatim.
3. **Fill bracket content.** For each `[placeholder]`, generate content that fits the field description, the genre, and the prior sections.
4. **Expand where the story demands.** Some sections list `[Add more as needed]`. Add them. A 25-chapter novel needs more than 3 supporting characters. A thriller needs more than 3 entropy spikes.
5. **Stay concrete.** "Complex character" is filler. "She laminates every boarding pass and hates that she does it" is character.
6. **Write word-count-aware.** Each section specifies a target word range. Hit it. Do not pad, do not truncate.

## Section 9 — The Wildcard

Section 9 (genre_lens) has no pre-filled structure. Design 3–6 subsections specifically for this book's genre blend, driven by the `genre`, `subgenre`, and `comp_titles` fields in `book-order.md` and the example subsections listed inline in Section 9 of `assets/blank_worksheet.md`.

For blended genres (e.g., "cozy mystery with romantic subplot"), pull subsections from both genre lenses. Romantic subplot in a mystery needs `relationship_arc_beats`. Mystery with romance needs `clue_planting_schedule`. Both can coexist.

Name every subsection in snake_case. Each subsection should have 2–5 fields.

## Sections 12–16 — The Chapter Outlines

These five sections together produce a full chapter-by-chapter outline of the novel. This is the heaviest lift in the dossier. For a 25-chapter book, that's 25 outline blocks at 200–400 words each.

Never produce a generic outline. Every chapter must:
- Be assigned to a specific POV character (consistent with Section 8 rotation rules)
- Have a specific, non-interchangeable `chapter_purpose`
- Advance at least one tension axis from Section 6 (stated in `axis_movement`)
- End on a hook that makes the next chapter feel mandatory
- Open with a variety pattern different from the prior 3–5 chapters (see the chapter-writer-7step skill's Chapter Opening Discipline section)

When chapter outlines are produced in Full Cascade mode, pause between major sections (e.g., between Setup and Rising Action) to report progress so the user can catch drift early.

## The Narrative Physics Engine (NPE)

The NPE is a mental model used throughout Sections 6 and 7. Read `references/npe_reference.md` for the full concept set — tension axes, vectors, thresholds, entropy, fields, and the 11 Laws.

## Continuity Check (Section 17)

Section 17 is a QA pass, not a creative section. Read every prior section. Flag:
- Characters who behave against their established Operating System without a threshold crossing to justify the shift
- Tension axes that don't reach their target_end_position by the final chapter
- Dangling plot threads
- Genre promises made in Section 9 but not delivered in the chapter outlines
- Violations of the 11 Laws of Narrative Physics (see NPE reference)

If any issue is found, write a specific `fix_N` entry describing both the problem and the correction. If none, say so directly.

## Output Format

Deliver the dossier as a single markdown file matching the blank worksheet's structure. Preserve all section headers and field names exactly. Fill only what the bracket placeholders call for. Do not add commentary between sections inside the dossier.

Save the file to the project root as `dossier.md` (the Story Engineer wrapper and every downstream skill expect it there). Surface it to the user when complete.

## Reference Files

- `references/npe_reference.md` — Narrative Physics Engine concepts and the 11 Laws
- `assets/blank_worksheet.md` — The source template. Its per-section instructions and word-count targets ARE the cascade workflow: fill each section's bracketed fields in order, reading completed prior sections as context. Genre-lens (Section 9) examples are listed inline there; the specific lens for this book is designed from `book-order.md`'s genre fields.
