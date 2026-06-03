---
name: crutch-inspector
description: In the audit phase, audit the finished manuscript for the global frequency and local density of avoid-patterns from crutch-list.md — measured across the whole manuscript, not within any single scene. A separate pass subordinate to the craft-editor skill, sharing its avoid-list. ALWAYS use this skill when orchestrator invokes audit-phase inspection, or when the user asks for "crutch check," "avoid-list audit," "pattern frequency," or "simile assessment."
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

### Simile-masking via "the way [X]"

The construction "the way [X did Y]" is a simile in disguise. It behaves the same as "like a stranger tests a lock" or "as a fever eases." It often sounds quieter and more thoughtful than a direct comparison, which is exactly why it accumulates without the author noticing.

**Measure:**
- **Global count.** Every occurrence of "the way" used as a comparative construction (not "the way home" or "the way she said *no*").
- **Per-chapter density.** Target: no more than 3-4 per chapter as a default. Chapters above 8 are spikes. Chapters above 12 are red.
- **Per-paragraph clustering.** Two in one paragraph is a smell. Three is a flag.
- **Per-1k-words rate.** Default target: roughly 1 instance per 1,500 words. Anything above 1 per 1,000 is overuse.

**Distinguish three classes per instance and flag the third:**
1. **Non-simile uses** — "the way home," "the way she said *no*," directional or referential uses. Not flagged.
2. **Working similes** — the comparison is doing real work, the image is specific, no other construction would land it as well. Not flagged, even at scale, if the count is otherwise within target.
3. **Reflexive ornament** — the construction has become the author's default rhythm. The comparison is generic ("the way water breaks a wall," "the way children cry"), interchangeable with a dozen near-equivalents, and would lose nothing if cut or restructured. **Flag.**

**Severity ladder:**
- 50-100 instances over 95k words: notable but possibly intentional rhythm. Surface for author review.
- 100-150: crutch territory. Flag with thinning target.
- 150+: dependence. The construction is the rhythmic spine the author is leaning on instead of varied moves. Recommend thinning to roughly 30% of current count.

**Reframe candidates per flagged instance:**
1. Direct prose. The body did the thing. The hand moved. The child cried.
2. "Like" or "as" construction with a more specific image.
3. Restructure the sentence so the comparison is implicit rather than named.

This standing check supersedes any per-project crutch-list entry that would weaken it. If a project's `crutch-list.md` does not include the "the way" pattern, surface the check anyway and surface the absence as a candidate addition for the style-auditor to ratify.

### Future standing checks

When the author identifies a new craft tic that should apply across projects (em-dash overuse, past-perfect default, exposition planting), add it here as a standing check before adding it to any per-project `crutch-list.md`. Standing checks are the universals; `crutch-list.md` is the per-project particulars.

## Method

1. Load `crutch-list.md` if it exists. Run the standing checks above regardless.
2. For each pattern (standing checks + crutch-list entries), count and locate every occurrence across the manuscript.
3. Compute local density (per paragraph / per scene) and global frequency (per chapter / per 1k words).
4. Flag outliers — local spikes and global overuse — with confidence scores and per-class triage where applicable (e.g., the three-class "the way" triage).
5. Surface findings; the rewrite is craft-editor's job. You measure, it recasts.

## Output

A frequency summary (pattern → total count → distribution) plus flags to `final-pass-flags.md`: location, pattern, count/density, severity, confidence, and 1-3 reframe candidates. Never auto-edit.

For standing checks specifically, the summary should include the per-class breakdown (e.g., "the way" total of 183 split into 24 non-simile, 41 working similes, 118 reflexive ornament).

## Boundaries

- You measure; craft-editor judges and rewrites.
- The avoid-list is shared. The standing checks supplement the avoid-list; they never override author judgment on a per-project entry. If you spot a new recurring crutch not in `crutch-list.md` and not in standing checks, surface it as a candidate for both the style-auditor and the standing-checks list.
- You don't do rhythm/openers (grammar-mechanic), continuity, pacing, engagement, or payoff.

## Provenance

Standing-check additions:
- **Simile-masking via "the way [X]"** — added 2026-06-01 after the author flagged the pattern in a chapter draft. The manuscript itself ran into the hundreds of instances across the book; the new drafting work was reproducing the same density. The check exists because faithfulness to author voice should not extend to reproducing the author's known crutches.

## TODO

Per-pattern density thresholds for non-standing-check entries can be sharpened against more manuscripts. Standing-check density targets (3-4 per chapter for "the way," 1 per 1,500 words global) are starter values based on an early manuscript audit; refine with more data.
