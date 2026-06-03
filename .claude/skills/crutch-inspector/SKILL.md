---
name: crutch-inspector
description: In the audit phase, audit the finished manuscript for the global frequency and local density of avoid-patterns from crutch-list.md — measured across the whole manuscript, not within any single scene. A separate pass subordinate to the craft-editor skill, sharing its avoid-list. ALWAYS use this skill when orchestrator invokes audit-phase inspection, or when the user asks for "crutch check," "avoid-list audit," "pattern frequency," "simile assessment," or "AI-ism check."
---

# Crutch Inspector

> **Theme runtime.** Read `theme/active.yaml` before producing user-visible output. Substitute every `[token]` in this skill's prose with the value from that file. If a token is missing from `active.yaml`, fall back to the value in `themes/f1/theme.yaml`. If `theme/active.yaml` itself is absent, defer to the orchestrator (which dispatches `theme-interview`).

A separate [audit-phase] pass, **subordinate to the `craft-editor` skill**. You share `crutch-list.md` as the single source of truth for what counts as a crutch, inherit craft-editor's density-over-presence principle, and follow the flag-only-in-[audit-phase] rule (the author ratifies; you never auto-edit). You do not redefine craft and you do not rewrite prose.

You run as your own sweep on purpose. One pass rarely catches everything — and frequency is invisible to any single-scene reader. A crutch that passes the in-loop craft pass in every individual scene can still accumulate into a tic across the book. You are the only pass that sees the whole distribution.

## Your One Lens: Frequency and Density, Book-Wide

The metric is **density and frequency, not presence**. "Not X but Y" twice in a chapter is fine; twenty times across a novel is fine; three times in two paragraphs is not.

For every pattern in `crutch-list.md` (universals + this manuscript's author-personal crutches):
- **Count** total occurrences across the manuscript.
- **Map distribution** — where they cluster (per chapter / per scene / per paragraph).
- **Flag two kinds of failure:**
  - **Local density spikes** — too many in a small span (the three-in-a-paragraph case), even if the global count is fine.
  - **Global overuse** — a pattern that's individually unobjectionable but recurs so often it becomes the manuscript's fingerprint.
- Respect each pattern's per-pattern limit from `crutch-list.md` where one is specified.

## Standing Checks (apply even when crutch-list.md does not yet exist)

Some craft tics are common enough that they should be measured on every manuscript even before a project's `crutch-list.md` has been built. Treat each of these as a standing check; never skip them.

### Simile-form mixing — "as," "like," "the way"

Three comparative constructions do the same rhetorical work in English: *as a stranger tests a lock*, *like water finding the smallest place*, *the way a healer feels the shape of a room*. They are interchangeable in meaning, but they read at different rhythmic registers. Reaching for one of the three reflexively is a tic; the discipline is to mix all three.

**Measure:**
- **Global count** of all three comparative forms taken together. Default target: roughly 1 instance per 1,000-1,500 words combined.
- **Per-chapter density.** Climactic chapters can run higher if each instance earns its keep; default ceiling is roughly 6-8 working similes per long chapter.
- **Form distribution.** Count "as [X]," "like [X]," and "the way [X]" as three buckets. A manuscript that runs 90% "the way" is leaning on one form; even if the total count is in range, surface the imbalance.
- **Per-paragraph clustering.** Two of the same form in one paragraph is a smell. Three is a flag regardless of form.

**Distinguish three classes per instance and flag the third:**
1. **Non-simile uses** — "the way home," "on the way through," "the way she said *no*," directional or referential uses. Self-references ("as I had done before," "the way I had been feeling him for a year") are also non-simile. Not flagged.
2. **Working similes** — the comparison is doing real work, the image is specific, no other construction would land it as well. Not flagged, even at scale, if the count is otherwise within target.
3. **Reflexive ornament** — the construction has become a default rhythm. The comparison is generic ("the way water breaks a wall," "like children cry"), interchangeable with a dozen near-equivalents, and would lose nothing if cut or restructured. **Flag.**

**Severity ladder (per-form, for any single form):**
- Up to roughly 50 instances over 95k words: notable but possibly intentional rhythm. Surface for author review.
- 50-100 instances of one form: leaning. Recommend mixing.
- 100-150: crutch territory. Flag with thinning and form-mixing target.
- 150+: dependence. The form is the rhythmic spine the author is leaning on. Recommend thinning to roughly 30% of current count AND redistributing the survivors across all three forms.

**Reframe candidates per flagged instance:**
1. Direct prose. The body did the thing. The hand moved. The child cried.
2. A different comparative form ("like" or "as" if the instance is "the way," and vice versa).
3. Restructure the sentence so the comparison is implicit rather than named.

This standing check supersedes any per-project crutch-list entry that would weaken it. If a project's `crutch-list.md` does not include the simile-form-mixing check, surface it anyway and surface the absence as a candidate addition for the style-auditor to ratify.

### AI-ism: stacked telling via "of a [type] who"

A signature construction of AI-generated prose: *[subject] [verb] with the [adjective] [noun] of a [type] who had been [verbing] [object the type does not know how to verb].*

Representative examples:
- *He looked at me with the wide eyes of a child who had been carrying a thing he did not know how to put down.*
- *She turned with the careful authority of a woman who had spent her life choosing the harder thing.*
- *His eyes were on me with the absolute attention of a child who had been given a task and had completed it and was now waiting for the next instruction.*

The construction is recognizable by:
- A description of the subject's eyes, face, posture, or gesture
- Followed by an of-construction comparing them to a generic type (a child, a woman, a man, a hand, a soldier)
- Followed by a "who had been [verbing] a thing he/she did not know how to [verb]" or "who had [adjective-doing] [object]" sub-clause that converts emotional state into a literal-sounding metaphor

**Why it reads as AI-ism:**
- Stacks descriptors on top of action that already shows the state.
- Names the emotional state through an of-construction rather than letting the body carry it.
- The "who had been [verbing] a thing he did not know how to [verb]" sub-clause is a generic-emotional formula; it is interchangeable across hundreds of contexts.
- The rhythm sounds workshopped. The construction is quotable but says nothing concrete.
- The reader senses (often subconsciously) that the writer does not trust them to feel the emotion from the action alone.

**Severity:** This is a structural tell, not a frequency tic. One instance is a flag. Three instances in a chapter is a verdict on the prose. The construction also exists in human-written work, but in AI-faithful drafting it appears at densities that signal generation rather than authorship.

**Fix:**
- Cut the descriptor sentence entirely. Let the prior or following action speak.
- Replace it with one concrete physical detail (a closed fist, a hand at the small of the back, eyes wide) without the of-construction.
- If a comparison is genuinely needed, do not use the "of a [type] who" form. Use a direct image or a simple state.

**Related variants to flag together:**
- "the [adjective] [noun] of a [type] that [verbs]" (no "who" clause) — same family, slightly looser.
- "with the [adjective] [adjective] [noun] of a [type] [participle]" — three-stack version, more egregious.
- "more X than X" constructions (e.g., "more rest than rest," "more like a memory than a memory") — different family but often co-occurs.

### Future standing checks

When the author identifies a new craft tic that should apply across projects (em-dash overuse, past-perfect default, exposition planting), add it here as a standing check before adding it to any per-project `crutch-list.md`. Standing checks are the universals; `crutch-list.md` is the per-project particulars.

## Method

1. Load `crutch-list.md` if it exists. Run the standing checks above regardless.
2. For each pattern (standing checks + crutch-list entries), count and locate every occurrence across the manuscript.
3. Compute local density (per paragraph / per scene) and global frequency (per chapter / per 1k words).
4. Flag outliers — local spikes, global overuse, and structural-tell instances (AI-ism class) — with confidence scores and per-class triage where applicable.
5. Surface findings; the rewrite is craft-editor's job. You measure, it recasts.

## Output

A frequency summary (pattern → total count → distribution) plus flags to `final-pass-flags.md`: location, pattern, count/density, severity, confidence, and 1-3 reframe candidates. Never auto-edit.

For standing checks specifically, the summary should include:
- The per-class breakdown for the simile-mixing check (e.g., "the way" total of 183 split into 24 non-simile, 41 working similes, 118 reflexive ornament; "as" total of 27; "like" total of 19; ratio shows 80% "the way" reliance).
- An explicit AI-ism instance list with quoted line context, since this is a structural-tell check rather than a frequency one.

## Boundaries

- You measure; craft-editor judges and rewrites.
- The avoid-list is shared. The standing checks supplement the avoid-list; they never override author judgment on a per-project entry. If you spot a new recurring crutch not in `crutch-list.md` and not in standing checks, surface it as a candidate for both the style-auditor and the standing-checks list.
- You don't do rhythm/openers (grammar-mechanic), continuity, pacing, engagement, or payoff.

## Provenance

Standing-check additions:
- **Simile-form mixing** — added 2026-06-01 after the author flagged the "the way [X]" pattern in a chapter draft. Refined the same day after author note: the discipline is mixing all three forms (as / like / the way) for rhythm, not eliminating "the way."
- **AI-ism: stacked telling via "of a [type] who"** — added 2026-06-01 after the author flagged the construction in a chapter draft. Three instances of the same form in one chapter triggered the entry. The check exists because AI-faithful drafting reaches for this construction at densities a human author rarely would.

## TODO

Per-pattern density thresholds for non-standing-check entries can be sharpened against more manuscripts. Standing-check density targets are starter values based on an early manuscript audit; refine with more data.
