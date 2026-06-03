# Remaining Stub MVPs Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Body out the four still-TODO skill specs (Naming Mechanic + three Parc Fermé inspectors: Pacing Inspector, Payoff Auditor, Reader Simulator) with minimum-viable runnable specs so the full pipeline can run end-to-end without "TODO: design in a follow-up" placeholders.

**Architecture:** Each skill gets the same structure used for style-auditor in the earlier MVP pass: role statement → inputs → outputs → procedure with explicit fallbacks → confidence reporting (where applicable) → out-of-scope deferrals. No code; markdown only.

**Out of scope:** `grammar-mechanic` and `crutch-inspector` already have MVP-shaped bodies (just a trailing "TODO: sharpen heuristics in follow-up" note). They're runnable as written and don't need a rewrite. If you want them formally ratified, that's a one-line edit after this plan lands.

**Tech Stack:** Markdown skill specs only.

---

## File Structure

**Modify in-place** (these are downstream of the v1/v2 promotion — no more `_v#` needed):
- `.claude/skills/naming-mechanic/SKILL.md`
- `.claude/skills/pacing-inspector/SKILL.md`
- `.claude/skills/payoff-auditor/SKILL.md`
- `.claude/skills/reader-simulator/SKILL.md`

**Verify only:**
- `.claude/skills/grammar-mechanic/SKILL.md` (no edit; just confirm the existing body is acceptable)
- `.claude/skills/crutch-inspector/SKILL.md` (no edit; same)

---

### Task 1: Body out Naming Mechanic

**Files:**
- Modify: `.claude/skills/naming-mechanic/SKILL.md` — replace the body (everything below the frontmatter) with the spec below. Keep the existing frontmatter (`name:` and `description:`) intact.

- [ ] **Step 1: Replace the body with this MVP**

```markdown
# Naming Mechanic

Generate the cast name list for this manuscript from period-, region-, and ethnicity-appropriate pools, with explicit exclusion of AI-cluster names and cross-checking against the author's prior books. Produces `name-list.md` at project root, one row per character.

## Inputs

- `book-order.md` — fields: `genre`, `subgenre`, `setting`, `period`, `region`, optionally any ethnicity / cultural notes in the pitch fields.
- `dossier.md` (if Story Engineer has run) — character roster with roles and any name commitments the author already made.
- `scene-outline.md` (if available) — to confirm which characters appear on-page vs. are referenced only.
- The author's prior published books (if listed in book-order's `voice_reference` or stated separately) — used to avoid name reuse within the same universe.

## Output

`name-list.md` at the project root. One row per character. Markdown table with these columns:

| role | first_name | surname | rationale | confidence |
|---|---|---|---|---|

- **role**: the character's narrative role (protagonist / antagonist / love interest / mentor / sister / shopkeeper / etc.). Match the dossier's character roster.
- **first_name** and **surname**: chosen names. Surname may be blank for characters who don't need one (first-name-only minor roles).
- **rationale**: one phrase explaining the choice — usually "common in [region/period]" or "evokes [character trait]" or "family connection to [other character]." Keep it short.
- **confidence**: `high` / `medium` / `low`. Low confidence is a signal for the author to confirm or override.

Frontmatter at the top of `name-list.md`:

```yaml
---
basis: parish records / regional census / period source / author input
era: <e.g., Regency 1813>
region: <e.g., Derbyshire, England>
exclusions_checked: true
prior_works_cross_check: <list of titles checked, or "n/a">
---
```

## Procedure

1. Read `book-order.md`. Pull `genre`, `subgenre`, `period`/`era` if present, region/setting, ethnicity or cultural cues, and `voice_reference` titles (for prior-works cross-check).
2. Read `dossier.md` if present. Build the full character roster: name-required characters (POV, named on-page) vs. role-only (referenced but unnamed).
3. Select the name pool per character based on era / region / ethnicity:
   - **Period English fiction (Regency / Victorian / Georgian)**: pull from parish records and gentry name conventions of the era.
   - **Contemporary US/UK**: pull from regional census name distributions appropriate to the character's age cohort (a character born in 1985 should have a name plausible for that birth year, not 2025).
   - **International / cross-cultural cast**: pull from regional naming conventions for each character's stated background. Honor distinctive patterns (patronymics, surname-first order, naming days) where they apply.
   - **Genre-typed (fantasy, sci-fi)**: invent or adapt per the world rules in `dossier.md` and the `world-state.yaml` setting block, but flag invented names with `confidence: medium` and let the author lock them in.
4. Apply the AI-cluster exclusion list. The hard exclusions for English-language manuscripts include but are not limited to:
   - **First names**: Marcus, Sarah, Elena, Maya, Aria, Lyra, Ethan, Aiden, Jayden, Nolan, Sebastian, Hudson, Kai.
   - **Surnames**: Chen, Whitfield, Ashford, Sterling, Blackwood, Thornton, Hawthorne, Pemberton, Caldwell.
   - **Combined patterns**: any pairing of a one-syllable Anglo first name with a place-evoking surname ("Cole Sterling," "Reid Whitfield") unless the author explicitly chose it.
   Expand the exclusion list per genre as you go. When in doubt, choose a name that would not appear in a recent AI-generated novel ad.
5. Cross-check against the author's prior books in the same universe. If a name appears in a prior title and this is a new universe, mark it as a reuse candidate to flag for the author rather than auto-rejecting (the author may be deliberately re-using).
6. Write `name-list.md` with the frontmatter and table.
7. Report back to the Team Principal with: total characters named, count by confidence level, and any unresolved gaps.

## Confidence Reporting

- **high**: pulled from a verifiable period/region source; passes all exclusions; not a prior-book conflict.
- **medium**: invented (fantasy/sci-fi) or chosen by judgment when the source pool was thin; or a prior-book reuse the author may want to revisit.
- **low**: hard gaps (no source pool available, multiple candidates with no clear best, character role too vague to anchor a name). These ALWAYS surface at scrutineering for author confirmation.

## Out of Scope (Deferred)

- Automated ingestion of historical name databases — for now, the model uses its training knowledge of period naming conventions and the AI-cluster exclusion list. A future version may load curated CSV name pools.
- Phonetic distinctiveness checking across the cast (no two characters with confusable first letters or sounds) — desirable but adds complexity; deferred to a follow-up.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/naming-mechanic/SKILL.md
git commit -m "feat(naming-mechanic): MVP spec — inputs, outputs, procedure, AI-cluster exclusions, confidence levels"
```

---

### Task 2: Body out Pacing Inspector

**Files:**
- Modify: `.claude/skills/pacing-inspector/SKILL.md` — replace the body. Keep frontmatter intact.

- [ ] **Step 1: Replace the body with this MVP**

```markdown
# Pacing Inspector

A Parc Fermé pass that compares the actual scene-by-scene tension trajectory and word counts of the finished manuscript against the targets set in `tension-curve.md` and `telemetry.md`. Flags drag zones, energy dips, and pacing inconsistencies at manuscript scale — the things that only show up when you look at the whole book at once. Flag-only; never rewrites.

This is the manuscript-wide pacing audit. The per-lap pacing check is the `steward-pacing` skill's job; here you look across the whole book.

## Inputs

- `manuscript/chapter-NN-scene-NN.md` for every scene in the book.
- `tension-curve.md` — target tension per scene (start tension, peak tension, end tension, direction of movement).
- `telemetry.md` — target word count per scene and per chapter.
- `payoffs.md` — to identify the structural high-tension beats (midpoint, climax) so a drag-zone flag near those beats is treated as more severe.

## Output

A section in `parc-ferme-flags.md` under `## Pacing` with:
- A summary of pacing health: total drag zones flagged, total trajectory misses, total word-count misses.
- Per-flag detail: scene location, target vs. actual, severity, 1–3 reframe candidates (cut, compress, add tension beat, swap with an adjacent scene).
- A simple ASCII or markdown-table chart showing the manuscript-wide actual-vs-target curve for visual scan.

## Procedure

1. For each scene in `manuscript/`, read the prose and compute (or estimate from the rolling summary if present):
   - Actual word count.
   - Actual start tension, end tension, peak tension on a 1–10 scale.
   - Direction of movement (rising / falling / flat / spiking).
2. Read the same row from `tension-curve.md` and `telemetry.md`. Compute the deltas.
3. Identify drag zones — three or more consecutive scenes where actual tension is ≥2 points below target, or where consecutive scenes are flat when the curve calls for rising tension.
4. Identify trajectory misses — single scenes where direction-of-movement is wrong (e.g., supposed to rise, actually flat or falling).
5. Identify word-count misses — scenes >25% off target (the per-lap `steward-pacing` flags at >20%, so this manuscript-wide pass uses a slightly looser threshold; cumulative miss across many scenes is what matters here).
6. Build the actual-vs-target curve as a markdown table or ASCII chart.
7. Severity per flag:
   - **Yellow flag**: isolated single-scene miss; the surrounding scenes compensate.
   - **Investigation**: a single scene at a structural beat (midpoint, climax) that misses; OR a two-scene cluster.
   - **Pit stop**: a three-or-more scene drag zone, or a trajectory miss that breaks the act-level shape.
8. Write the `## Pacing` section to `parc-ferme-flags.md` with the summary, the curve chart, and the per-flag detail.

## Boundaries

- You measure against the targets set in Garage. You do not redesign the curve — that's a back-to-garage call by team-principal.
- You do not rewrite scenes. You flag with reframe candidates; the author ratifies.
- Per-lap pacing audits are `steward-pacing`'s job, not yours.

## Out of Scope (Deferred)

- Automated tension scoring from prose (currently a model judgment call per scene). A future version may calibrate against author-tagged training scenes.
- Cross-book pacing comparison (e.g., does this book's curve match the author's prior books in the same series). Deferred to the series-architect skill.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/pacing-inspector/SKILL.md
git commit -m "feat(pacing-inspector): MVP spec — drag zones, trajectory misses, word-count misses, severity criteria"
```

---

### Task 3: Body out Payoff Auditor

**Files:**
- Modify: `.claude/skills/payoff-auditor/SKILL.md` — replace the body. Keep frontmatter intact.

- [ ] **Step 1: Replace the body with this MVP**

```markdown
# Payoff Auditor

A Parc Fermé pass that cross-checks the finished manuscript against `payoffs.md`. Every setup has its payoff; every payoff has its setup. Flags broken promises (setup with no payoff), orphan payoffs (payoff with no setup), and weak resolutions (payoff present but underwhelming relative to the setup's promise weight). Flag-only; never rewrites.

## Inputs

- `payoffs.md` — the Garage's setup/payoff manifest, listing each promise with its setup scene, payoff scene, and promise weight (low / medium / high / critical).
- `manuscript/chapter-NN-scene-NN.md` for every scene in the book.
- `dossier.md` — for any thematic promises and required-payoff entries from the book order.

## Output

A section in `parc-ferme-flags.md` under `## Payoff` with:
- A summary: total promises tracked, paid, subverted, orphaned, broken.
- Per-flag detail: promise description, setup location, expected payoff location, status, severity, 1–3 reframe candidates.

## Procedure

1. Read `payoffs.md`. Build the promise ledger: one row per promise, with setup scene, expected payoff scene, type, and weight.
2. For each promise:
   a. Open the setup scene and confirm the promise's seed is actually present. If the seed has been edited away or weakened, flag as "setup missing."
   b. Open the payoff scene and confirm the resolution lands. If the payoff isn't there or is too brief for the setup's emphasis, flag as "payoff missing" or "payoff weak."
   c. If the promise was retired by emphasis-reduction during revision (the setup is now small enough to no longer create reader obligation), flag as "retired — confirm" for author ratification.
3. Sweep the manuscript for orphan payoffs — high-attention resolution moments that don't map to any setup in `payoffs.md`. These are the "where did this come from?" beats; the setup is missing or implied off-page.
4. Sweep the manuscript for unregistered setups — vivid, repeated, or emotionally loaded elements not in `payoffs.md`. These are reader promises the Garage didn't track. Flag for author review and Style Auditor follow-up.
5. Severity per flag:
   - **Yellow flag**: low-weight promise that's slightly off; or an unregistered setup that's atmospheric only.
   - **Investigation**: medium-weight promise that's weak or off-timing.
   - **Pit stop**: high-weight promise broken or weak; or an orphan payoff that confuses the reader.
   - **Lap invalidated** (rare in Parc Fermé): critical-weight promise broken — e.g., the central mystery has no payoff.
6. Write the `## Payoff` section to `parc-ferme-flags.md` with the summary and per-flag detail.

## Boundaries

- You audit promise vs. payoff completeness; you do not judge whether the *content* of a payoff is satisfying — that's the author and the developmental editor.
- You don't rewrite. You flag with reframe candidates (add a beat at scene N, strengthen the setup with one image, cut the orphan).
- New promises invented during drafting that weren't registered in `payoffs.md` get surfaced for the author and Style Auditor to incorporate — not auto-added to the manifest.

## Out of Scope (Deferred)

- Thematic-payoff scoring (does the payoff actually resonate with the book's theme). The theme-architect skill handles that lens.
- Cross-book payoff tracking for series. Deferred to the series-architect skill.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/payoff-auditor/SKILL.md
git commit -m "feat(payoff-auditor): MVP spec — broken / orphan / weak / unregistered, severity criteria"
```

---

### Task 4: Body out Reader Simulator

**Files:**
- Modify: `.claude/skills/reader-simulator/SKILL.md` — replace the body. Keep frontmatter intact.

- [ ] **Step 1: Replace the body with this MVP**

```markdown
# Reader Simulator

A Parc Fermé pass that simulates a sequential first-read of the manuscript and reports engagement state per chunk. The output is an engagement-curve picture across the book: where readers lean in, where they drift, where they're confused, where they're moved. The curve matters more than any single moment — drag zones surface as runs of "bored" or "confused"; emotional landings surface as runs of "moved" or "hooked." Flag-only; never rewrites.

## Inputs

- `manuscript/chapter-NN-scene-NN.md` for every scene in the book.
- `tension-curve.md` — for cross-reference; engagement should usually track tension but not always (a quiet character scene can be deeply engaging without high tension).
- `payoffs.md` — to know which beats are "earned" engagement landings.

## Output

A section in `parc-ferme-flags.md` under `## Reader Engagement` with:
- A per-chunk engagement record (chunk = scene, or for very long scenes, every ~1500 words).
- A simple markdown-table or ASCII chart showing the engagement curve across the book.
- Flagged runs: drag zones (3+ chunks of "bored" or "confused"), suspicion zones (runs of "suspicious" or "skeptical" that indicate plot logic failures), and unexpected dips.

## Engagement States

Use this 6-state vocabulary for each chunk:

- **hooked** — actively turning pages, wants the next beat.
- **moved** — emotional payoff landed; the reader is feeling something.
- **engaged** — paying attention, following the story comfortably; the default healthy state.
- **bored** — attention drifting; the reader could put the book down here without regret.
- **confused** — lost the thread; can't track who knows what, where they are, what just happened.
- **suspicious** — sensing plot logic failure, character break, or unearned beat; the reader is arguing with the book.

## Procedure

1. Read the manuscript sequentially, chunk by chunk. Do NOT skip ahead; the point is to simulate first-read experience.
2. For each chunk, record the dominant engagement state and a one-phrase reason ("the reveal landed," "I lost track of who's in the room," "the scene goal was unclear").
3. Build the per-chunk table: chunk_id, state, one-phrase reason.
4. Build the engagement curve — a markdown table or ASCII chart where each row is a scene and a column marks the state with a glyph (e.g., `↑` hooked, `♥` moved, `·` engaged, `↓` bored, `?` confused, `!` suspicious).
5. Flag the runs:
   - **Yellow flag**: a single chunk of `bored` or `confused` surrounded by healthy states.
   - **Investigation**: a two-chunk run of `bored` or `suspicious`, or a single `confused` chunk near a structural beat.
   - **Pit stop**: a three-or-more chunk run of `bored` / `confused` / `suspicious`.
   - **Lap invalidated** (rare): a `suspicious` chunk at the climax — the reader didn't believe the resolution.
6. Write the `## Reader Engagement` section to `parc-ferme-flags.md` with the per-chunk table, the curve chart, and the flagged runs.

## Boundaries

- You simulate a first-read. You don't re-read; first-impressions matter most.
- You do not judge prose quality (that's craft-editor) or pacing-against-target (that's pacing-inspector). Your lens is the felt experience.
- You don't rewrite. You flag.

## Out of Scope (Deferred)

- Multi-reader simulation (different reader personas — the genre fan, the skeptic, the cross-over reader). A future version may run the same pass through multiple personas and report curves per persona.
- Automated NLP engagement scoring. Currently this is a model judgment call.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/reader-simulator/SKILL.md
git commit -m "feat(reader-simulator): MVP spec — 6-state engagement vocabulary, curve output, run-detection severity"
```

---

### Task 5: Verification

**Files:**
- None modified. Verify only.

- [ ] **Step 1: Confirm no `TODO: design this skill in a follow-up session` markers remain in the four MVP'd skills**

Run:
```bash
grep -l "TODO: design this skill" .claude/skills/naming-mechanic/SKILL.md .claude/skills/pacing-inspector/SKILL.md .claude/skills/payoff-auditor/SKILL.md .claude/skills/reader-simulator/SKILL.md
```
Expected: no output (every match would print a filename; zero matches means clean).

- [ ] **Step 2: Confirm grammar-mechanic and crutch-inspector are unchanged from before this plan**

Run:
```bash
git log --oneline --stat .claude/skills/grammar-mechanic/SKILL.md .claude/skills/crutch-inspector/SKILL.md | head -10
```
Expected: no commits from this workstream touching these two files.

- [ ] **Step 3: Confirm the ledger test suite still passes (sanity)**

Run: `python3 -m pytest .claude/skills/world-engineer/scripts/tests/ -v 2>&1 | tail -3`
Expected: 16 passed.

- [ ] **Step 4: Confirm Claude's skill loader still picks up all four MVP'd skills**

This is verified out-of-band by checking the next conversation's available-skills list (which lists every loaded skill by name+description). After this plan lands, the descriptions for naming-mechanic, pacing-inspector, payoff-auditor, and reader-simulator should be unchanged from before (we only edited bodies, not frontmatter) — they were already loadable, just stub-bodied.

- [ ] **Step 5: Final commit summarising the workstream**

```bash
git commit --allow-empty -m "chore: remaining stub MVPs complete — naming-mechanic + three Parc Fermé inspectors bodied out"
```
