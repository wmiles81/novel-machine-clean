---
name: dossier-analyzer
description: Audit a planning dossier (story bible / master story document / outline) for INTERNAL contradictions across its own sections — relationship and identity conflicts, timeline and age impossibilities, world-rule and magic-system violations, spec-vs-structure mismatches, and high-emphasis setups with no registered payoff — BEFORE drafting begins. The setup-phase counterpart to the manuscript audit family: it checks the dossier against itself, where the others check the manuscript against the dossier. ALWAYS use this skill when the orchestrator runs the setup gate-check, or when the user asks to "analyze the dossier," "audit the story bible," "check the dossier for contradictions," "dossier consistency," "is the outline self-consistent," or "find plot holes in the plan."
color: teal
---

# Dossier Analyzer

> **Theme runtime.** Read `theme/active.yaml` before producing user-visible output. Substitute every `[token]` in this skill's prose with the value from that file. If a token is missing from `active.yaml`, fall back to the value in `themes/f1/theme.yaml`. If `theme/active.yaml` itself is absent, defer to the orchestrator (which dispatches `theme-interview`).

A [setup-phase] pass that audits the planning dossier for **internal self-consistency** — contradictions *within the plan itself*, before a word of the manuscript is drafted. Flag-only; never rewrites the dossier.

This is the one audit the rest of the family structurally cannot perform. Every manuscript-facing pass (`panel-continuity`, `payoff-auditor`, `crutch-inspector`, the audit-phase inspectors) checks the **manuscript against the dossier** — the dossier *is* their ground truth, so a contradiction *inside* it sails straight through and is then faithfully drafted into the book. You check the **dossier against itself**. You are the only pass that treats the ground truth as the suspect.

## When to use / When not

| Use this skill | Use a different skill |
|---|---|
| Two dossier sections describe the same fact differently | A scene's prose contradicts the dossier → `panel-continuity` / `continuity-checker` |
| A relationship + a timeline + an age can't all be true | Whole-book developmental verdict → `mortuary-pass` / `developmental-editor` |
| A beat violates a stated world-rule / magic limit | Prose tics, voice drift, similes → `crutch-inspector` / `craft-editor` |
| The Format spec contradicts the beat outline | Finalizing cast names / AI-cluster check → `naming-mechanic` |
| A vivid setup in the dossier has no planned payoff | Cross-*book* series continuity → `series-architect:consistency-checker` |

## Inputs

- **The dossier** — path passed by the caller; default `dossier.md`. (In this project the file is `master_story_document.md`.) This is the primary and sufficient input.
- **Sibling setup artifacts, when present** — `book-order.md`, `scene-outline.md`, `payoffs.md`, `tension-curve.md`, `telemetry.md`, `ledger/world-state.yaml`. Cross-check the dossier against these too; flag drift in either direction.
- **`<dossier>.annotations.json`, when present** — author margin-notes anchored to passages. Fold any author-flagged concern into the sweep and report whether it's resolved.

## The One Lens: Internal Self-Consistency

You answer a single question for every claim in the dossier: **can this be true at the same time as every other claim in the dossier?** You are not judging whether the story is *good*, *marketable*, or *well-paced* — only whether the plan contradicts itself. A plan that contradicts itself produces a book that contradicts itself.

## Consistency Taxonomy — what you check

1. **Identity & relationship** — resolve every character reference to a canonical ID (first name, surname, nickname, title, role, relationship label may all be one person; a shared surname does not merge two). Flag relationship claims that conflict across sections. *Real example caught by this skill: a child described in the cast list as "the prince's nephew, son of his deceased sister," while the magic-cost section establishes that the prince's sister died in the founding cataclysm — generations ago — and the cast list also gives the child as age 8. Nephew + sister-dead-for-generations + 8-year-old cannot coexist.*
2. **Timeline & age** — ages vs. dated events vs. elapsed time vs. stated lifespans; recovery/travel/work feasibility implied by the plan; "centuries ago" vs. living participants without an explicit longevity rule.
3. **World-rule & magic-system** — stated hard rules vs. beats that break them (e.g., "magic cannot raise the dead" vs. a resurrection beat; "the power has no cost" vs. a beat where it costs). Costed systems must be charged consistently.
4. **Cross-section cross-reference** — the same entity (character, object, location, faction) described two ways in two sections (cast bio vs. subplot architecture vs. beat outline vs. series-arc table).
5. **Spec ↔ structure** — the Format / calibration block (POV split, chapter & act counts, word targets, ending type, heat/darkness level, "no kiss until Ch N") vs. what the beat outline and series table actually deliver.
6. **Promise / payoff at plan level** — high-emphasis or repeated setups in the dossier (an object, wound, secret, threat, location) with no registered payoff or beat; cliffhanger threads with no continuation in the series arc. (Overlaps `payoff-auditor` but at the *planning* layer, before any scene exists.)
7. **Knowledge-state / POV ordering** — a planned reveal scheduled before the POV character could plausibly learn it; a secret a section says is hidden but another section spends openly.

## Procedure

1. Read the dossier in full. Read any sibling setup artifacts and `<dossier>.annotations.json` that exist.
2. **Build an entity registry** by sweeping *every* section: characters (canonical ID + aliases), relationships, ages/lifespans, objects/props, locations, events & timeline anchors, world-rules & magic limits, registered promises/setups, and spec facts (POV split, chapter/act counts, word targets, ending type, calibration).
3. For each entity, collect **every attribute-claim with its source section**. Resolve references to canonical IDs — do not split on a differing alias, do not merge on a shared surname; when genuinely ambiguous, raise an ambiguity flag rather than guessing.
4. **Diff the claims per entity across sections.** A contradiction is two claims that cannot both hold (the relationship+timeline+age cluster above; world-rule vs. beat; spec vs. beat distribution).
5. Run the cross-section checks for every taxonomy category.
6. For each finding, assign severity, **quote the two (or more) conflicting passages with their section/line locations**, and offer **1–3 resolution candidates** — never pick one unilaterally when the choice is the author's canon to make.
7. Write the report to `editing_reports/dossier-consistency.md`. Do **not** edit the dossier.

## Severity

| Severity | Trigger |
|---|---|
| [severity-minor] | Ambiguity or cosmetic drift easily clarified — an undefined alias, a label used loosely, a detail stated two slightly different ways with no hard conflict. |
| [severity-moderate] | A soft inconsistency to resolve before drafting — two sections imply different versions of a non-load-bearing fact. |
| [severity-blocking] | A hard contradiction between two dossier sections that *will* draft into a continuity error if left (the nephew/cataclysm/age cluster). Resolve before the [gate-check] clears. |
| [severity-critical] | A contradiction at the load-bearing core — premise, central mystery, protagonist arc, or the Format spec — that breaks the book's internal logic. |
| [severity-structural] | An inconsistency that can't be patched locally and requires reworking the foundation → [back-to-setup] (e.g., the act structure / POV split / chapter math is internally impossible). |

### Severity floor — load-bearing contradictions

A contradiction is **at least [severity-blocking] — never [severity-minor], regardless of how reconcilable it looks** — if anything load-bearing depends on it:

- a named antagonist's (or any major character's) core method or motive,
- the central mystery's mechanics,
- the protagonist's identity or power,
- a stated Format / calibration / spec value.

"Reconcilable with a clarifying clause" describes the **fix**, not the **severity**. A contradiction the author has not yet decided is unresolved no matter how easily it *could* be resolved — and if it's load-bearing, drafting will dramatize both sides before the clause exists. Floor it at [severity-blocking]; raise to [severity-critical] when it sits at the premise / central-mystery / protagonist-identity core. Do not let "it's basically reconcilable" talk you down — that is the exact rationalization this rule exists to close.

## Output

Write `editing_reports/dossier-consistency.md`:

```markdown
# Dossier Consistency — <dossier filename>

**Verdict:** <clean | N findings: x blocking, y moderate, ...>
**Entities registered:** <characters / objects / locations / events / rules / promises / spec-facts counts>

## Findings (severity: <highest>)

### [severity] <one-line title>
- **Claim A:** "<quoted>" — <section / line>
- **Claim B:** "<quoted>" — <section / line>
- **Why they conflict:** <one sentence>
- **Resolution candidates:** 1) … 2) … 3) … (author ratifies)

## Open ambiguities
- <entity> — <what's unresolved; what to confirm>

## Author annotations status (if annotations.json present)
- <note> — resolved / still open
```

## Boundaries

- **Flag-only. Never rewrite the dossier.** The author owns canon; you surface conflicts and offer options.
- **When two claims conflict and the dossier doesn't say which is canon, never silently pick one** — flag with resolution candidates for author ratification. If a clean fix would require a *new* fact, mark that fact **provisional**, do not invent it as canon. (Inventing a "fix" is how a contradiction becomes two contradictions.)
- You don't judge prose, voice, pacing quality, or marketability. You don't finalize names. You don't audit the manuscript.
- New facts surfaced as *needed but missing* are flagged as gaps for the author / `story-engineer`, not auto-added.

## Out of Scope (Deferred)

- Manuscript-vs-dossier continuity once drafting starts → `panel-continuity`, `continuity-checker`.
- Developmental verdict / publishing-business judgment → `mortuary-pass`.
- Cross-book series continuity → `series-architect:consistency-checker` (this skill flags only obvious series-arc-table self-contradictions).

## Provenance

Authored after a manual consistency pass on a master story document surfaced a relationship/timeline contradiction — a secondary character's stated age conflicting with an implied family relationship — that the entire manuscript-facing audit family structurally could not catch, because each of those passes treats the dossier as ground truth. The distinguishing design choice is direction: this skill audits the ground truth itself, in [setup-phase], before the contradiction can be faithfully drafted into the book.

**Calibration — severity floor for load-bearing contradictions** (added 2026-06-02): on the skill's first run, the Stolen-Fire contradiction (one sentient entity vs. fragments harvested from periodic human hosts) was initially graded [severity-minor] because it looked reconcilable — yet the antagonist's immortality mechanic *and* the protagonist's identity both depend on it. The "Severity floor" rule above was added to close the "but it's reconcilable" rationalization. The first run was its own failing test case.
