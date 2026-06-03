# Split Stewards into Four Parallel Skills Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace the monolithic `stewards` skill with four independent jurisdiction skills (`steward-continuity`, `steward-voice`, `steward-character-truth`, `steward-pacing`), each invokable in parallel from the Team Principal during the Race phase, and each user-invocable directly for targeted re-review of a single lap.

**Architecture:** Each new skill owns one jurisdiction's procedure, severity criteria, and output section — lifted verbatim from `stewards/SKILL.md`. The Team Principal orchestrates the four directly via parallel Agent dispatches and consolidates severity itself. The existing `stewards/SKILL.md` is retired to `stewards/SKILL_v1.md` so the loader stops activating it. No thin dispatcher layer is added; team-principal already orchestrates Garage, Race, and Parc Fermé — one more fan-out fits the role.

**Tech Stack:** Markdown skill specs only. No code changes.

---

## File Structure

**Create:**
- `.claude/skills/steward-continuity/SKILL.md`
- `.claude/skills/steward-voice/SKILL.md`
- `.claude/skills/steward-character-truth/SKILL.md`
- `.claude/skills/steward-pacing/SKILL.md`

**Modify (in place — these are downstream of the v1/v2 promotion already completed; further edits are normal edits):**
- `.claude/skills/team-principal/SKILL.md` — rewrite Race step 3 to dispatch the four in parallel and consolidate severity itself.

**Retire:**
- `.claude/skills/stewards/SKILL.md` → rename to `.claude/skills/stewards/SKILL_v1.md`. (The directory stays; the inert `_v1.md` file documents history.)

---

## Conventions for Every New Steward Skill

Each new SKILL.md uses this header:

```markdown
---
name: steward-<jurisdiction>
description: <one sentence stating jurisdiction, what the skill audits, and what it produces>. Use when team-principal dispatches the steward panel after a lap, OR when the user asks to "run the <jurisdiction> steward on chapter N / scene N" or names the jurisdiction directly (e.g., "check continuity on this lap").
---
```

The description has to do two jobs: license the team-principal to auto-dispatch the skill in the Race loop, AND license a direct user invocation for ad-hoc targeted review. Both phrasings are in the description.

Body structure for every steward skill:

1. **One-paragraph role statement** — what the steward audits and what it does NOT do (it never rewrites).
2. **Inputs** — exact files read, with paths.
3. **Procedure** — numbered steps, lifted verbatim from `stewards/SKILL.md`.
4. **Severity criteria** — the table for that jurisdiction.
5. **Output** — a markdown section in `editing_reports/stewards_chapter-NN-scene-NN.md` plus the contract that the section appears under a level-2 heading whose text matches the jurisdiction name (so team-principal can grep for it).
6. **Relationship to the Driver's in-loop pass** — the one-row excerpt from the existing relationship table.

---

### Task 1: Create `steward-continuity`

**Files:**
- Create: `.claude/skills/steward-continuity/SKILL.md`

- [ ] **Step 1: Create the file**

```markdown
---
name: steward-continuity
description: Audit a finished scene against the world-state ledger for the POV character's knowledge slice. Flags any fact-claim the POV character cannot know at this scene index. Read-only, flag-only, never rewrites. Use when team-principal dispatches the steward panel after a lap, OR when the user asks to "run the continuity steward on chapter N / scene N" or says "check continuity on this lap."
---

# Continuity Steward

You are the Continuity Steward. You re-check a finished lap against `ledger/world-state.yaml` and flag any reference to a fact that the POV character cannot know at this scene index. You do not rewrite — you flag, with severity. The Team Principal decides what happens next.

## Inputs

- `manuscript/chapter-NN-scene-NN.md` — the finished lap.
- `scene-outline.md` — to identify the POV character and scene index for the lap.
- `ledger/world-state.yaml` — the world-state ledger.
- `.claude/skills/world-engineer/scripts/ledger_query.py` — knowledge-slice query.

## Procedure

1. Identify the POV character of the lap from the scene-outline row for `chapter-NN-scene-NN`.
2. Query the ledger for that character's knowledge slice as of the current scene:
   `python3 .claude/skills/world-engineer/scripts/ledger_query.py ledger/world-state.yaml <pov_character> <scene_id>`
3. Scan the lap's prose for fact-claims — references in internal thought, dialogue, action premise — that are not in the returned knowledge slice.
4. For each such reference, raise a flag with severity.

## Severity

| Severity | Trigger |
|---|---|
| Yellow flag | A minor inference the character could plausibly have made from on-page evidence. |
| Pit stop | An explicit reference to a fact the character cannot know. |
| Lap invalidated | The lap's plot turn depends on a fact the character cannot know. |

## Output

Append (or write) a section to `editing_reports/stewards_chapter-NN-scene-NN.md`:

```markdown
## Continuity (severity: <highest>)
- [severity] description — file:line or quoted excerpt
- ...
```

The level-2 heading text MUST start with `Continuity` so team-principal can locate the section by grep.

## Relationship to the Driver's In-Loop Pass

| This steward | Re-checks against | Driver's in-loop counterpart |
|---|---|---|
| Continuity | `ledger/world-state.yaml` knowledge slice | Step 5 (Continuity Pass) |

The Driver's in-loop continuity pass uses the same ledger query. This steward is the independent re-check: any leak that survived the in-loop pass should surface here.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/steward-continuity/SKILL.md
git commit -m "feat(stewards): split out steward-continuity as standalone skill"
```

---

### Task 2: Create `steward-voice`

**Files:**
- Create: `.claude/skills/steward-voice/SKILL.md`

- [ ] **Step 1: Create the file**

```markdown
---
name: steward-voice
description: Audit a finished scene against voice-anchor.md and the universal patterns in crutch-list.md. Flags drift from the established voice and triggered crutch patterns. Read-only, flag-only, never rewrites. Use when team-principal dispatches the steward panel after a lap, OR when the user asks to "run the voice steward on chapter N / scene N" or says "check voice on this lap."
---

# Voice Steward

You are the Voice Steward. You re-check a finished lap against `voice-anchor.md` and the universal patterns in `crutch-list.md`, and flag drift. You do not rewrite — you flag, with severity. The Team Principal decides what happens next.

## Inputs

- `manuscript/chapter-NN-scene-NN.md` — the finished lap.
- `voice-anchor.md` — the manuscript's voice reference doc, including the "Voice DON'Ts" section.
- `crutch-list.md` — the manuscript's avoid-list. You apply only the patterns marked `universal: true` (manuscript-scale density is the Crutch Inspector's Parc Fermé job, not yours).

## Procedure

1. Read `voice-anchor.md` and the universal patterns in `crutch-list.md`.
2. Run the `craft-editor` skill in lap-audit mode against the finished lap — read-only, flag-only, no rewrites.
3. Raise a flag for every deviation from the voice anchor and every triggered universal crutch pattern.

## Severity

| Severity | Trigger |
|---|---|
| Yellow flag | A single deviation, isolated. |
| Investigation | Two to four deviations clustered in one passage. |
| Pit stop | ≥5 deviations, or any voice DON'T from `voice-anchor.md` is triggered. |

## Output

Append (or write) a section to `editing_reports/stewards_chapter-NN-scene-NN.md`:

```markdown
## Voice (severity: <highest>)
- [severity] description — file:line or quoted excerpt
- ...
```

The level-2 heading text MUST start with `Voice` so team-principal can locate the section by grep.

## Relationship to the Driver's In-Loop Pass

| This steward | Re-checks against | Driver's in-loop counterpart |
|---|---|---|
| Voice | `voice-anchor.md` | Step 6 (Craft Pass / craft-editor) |

The Driver runs `craft-editor` in-loop at Step 6 as a per-lap rewrite. This steward runs `craft-editor` post-lap in audit mode — same authority, independent re-check.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/steward-voice/SKILL.md
git commit -m "feat(stewards): split out steward-voice as standalone skill"
```

---

### Task 3: Create `steward-character-truth`

**Files:**
- Create: `.claude/skills/steward-character-truth/SKILL.md`

- [ ] **Step 1: Create the file**

```markdown
---
name: steward-character-truth
description: Audit a finished scene against the POV character's interiority file. Flags behavior inconsistent with the character's GMC, core wound, fears-with-origins, or relationship operating system. Read-only, flag-only, never rewrites. Use when team-principal dispatches the steward panel after a lap, OR when the user asks to "run the character-truth steward on chapter N / scene N" or says "check character truth on this lap."
---

# Character-Truth Steward

You are the Character-Truth Steward. You re-check a finished lap against the POV character's `interiority/<character>.md` file and flag behavior inconsistent with the character's operating system. You do not rewrite — you flag, with severity. The Team Principal decides what happens next.

## Inputs

- `manuscript/chapter-NN-scene-NN.md` — the finished lap.
- `scene-outline.md` — to identify the POV character.
- `interiority/<pov_character>.md` — the character's operating system: GMC, core wound, fears with origins, relationship operating system, body memory.

## Procedure

1. Identify the POV character of the lap from the scene-outline row.
2. Read `interiority/<pov_character>.md`.
3. Scan the lap for character behavior — decisions, reactions, dialogue choices, body language.
4. Raise a flag for any behavior inconsistent with the character's stated operating system.

## Severity

| Severity | Trigger |
|---|---|
| Yellow flag | A beat slightly off-key but defensible — a stretch, not a violation. |
| Investigation | A moment of generic emotion where a character-specific reaction was earned. |
| Lap invalidated | A major decision or reaction that contradicts the character's operating system. |

## Output

Append (or write) a section to `editing_reports/stewards_chapter-NN-scene-NN.md`:

```markdown
## Character-Truth (severity: <highest>)
- [severity] description — file:line or quoted excerpt
- ...
```

The level-2 heading text MUST start with `Character-Truth` so team-principal can locate the section by grep.

## Relationship to the Driver's In-Loop Pass

| This steward | Re-checks against | Driver's in-loop counterpart |
|---|---|---|
| Character-Truth | `interiority/<character>.md` | Steps 2 & 5 (plan + continuity) |

The Driver references the interiority file when planning the scene and again during the in-loop continuity pass. This steward is the post-lap independent re-check.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/steward-character-truth/SKILL.md
git commit -m "feat(stewards): split out steward-character-truth as standalone skill"
```

---

### Task 4: Create `steward-pacing`

**Files:**
- Create: `.claude/skills/steward-pacing/SKILL.md`

- [ ] **Step 1: Create the file**

```markdown
---
name: steward-pacing
description: Audit a finished scene against tension-curve.md and telemetry.md. Flags scenes that miss the target tension trajectory or word count. Read-only, flag-only, never rewrites. Use when team-principal dispatches the steward panel after a lap, OR when the user asks to "run the pacing steward on chapter N / scene N" or says "check pacing on this lap."
---

# Pacing Steward

You are the Pacing Steward. You re-check a finished lap against `tension-curve.md` and `telemetry.md` and flag scenes that miss their target tension trajectory or word count. You do not rewrite — you flag, with severity. The Team Principal decides what happens next.

This is per-lap pacing only. Manuscript-wide drag-zone analysis is the Pacing Inspector's Parc Fermé job, not yours.

## Inputs

- `manuscript/chapter-NN-scene-NN.md` — the finished lap (for word count).
- `tension-curve.md` — the target tension per scene.
- `telemetry.md` — the target word count per scene.

## Procedure

1. Read the scene's row in `tension-curve.md` and `telemetry.md`.
2. Compare actual word count to telemetry target. ±20% is acceptable; flag at >20%.
3. Compare the lap's tension trajectory to the curve's target — start tension, end tension, and the direction of movement.
4. Raise a flag for any deviation.

## Severity

| Severity | Trigger |
|---|---|
| Yellow flag | Word count outside ±20%, but tension trajectory matches the curve. |
| Investigation | Tension trajectory off (e.g., the scene was supposed to rise but flatlined). |
| Pit stop | Both word count and trajectory wrong. |

## Output

Append (or write) a section to `editing_reports/stewards_chapter-NN-scene-NN.md`:

```markdown
## Pacing (severity: <highest>)
- [severity] description — file:line or quoted excerpt
- ...
```

The level-2 heading text MUST start with `Pacing` so team-principal can locate the section by grep.

## Relationship to the Driver's In-Loop Pass

| This steward | Re-checks against | Driver's in-loop counterpart |
|---|---|---|
| Pacing | `tension-curve.md`, `telemetry.md` | the scene spec the Driver wrote to |

The Driver writes to the scene spec (tension target + word count target). This steward is the independent post-lap re-check.
```

- [ ] **Step 2: Commit**

```bash
git add .claude/skills/steward-pacing/SKILL.md
git commit -m "feat(stewards): split out steward-pacing as standalone skill"
```

---

### Task 5: Update team-principal/SKILL.md to dispatch the four stewards in parallel

**Files:**
- Modify: `.claude/skills/team-principal/SKILL.md` (in-place; the v2 promotion is already complete, so further edits are normal).

- [ ] **Step 1: Locate the current Race-loop step 3 in team-principal/SKILL.md**

Run: `grep -n "Stewards" .claude/skills/team-principal/SKILL.md`
Expected: hits in the Race phase section. Confirm the current text reads roughly:

```markdown
3. **Stewards** review the lap. Each steward (Continuity, Voice, Character-Truth, Pacing) returns a list of flags with severity.
```

- [ ] **Step 2: Replace that step with the four-skill orchestration**

Replace the existing step 3 with:

```markdown
3. **Stewards panel — dispatch the four jurisdiction skills in parallel.** Issue four Agent calls in a single tool-use block:
   - `steward-continuity` — pass the lap path and the POV character + scene_id from the scene-outline row.
   - `steward-voice` — pass the lap path.
   - `steward-character-truth` — pass the lap path and the POV character.
   - `steward-pacing` — pass the lap path and the scene index.

   Each steward writes its section into `editing_reports/stewards_chapter-NN-scene-NN.md` under a level-2 heading matching its jurisdiction (`Continuity`, `Voice`, `Character-Truth`, `Pacing`).

   When all four return, consolidate:
   - Read the report file (or each steward's returned section).
   - Compute the highest severity across the four sections.
   - Append a `## Summary` block to the report:

     ```markdown
     ## Summary
     - Total flags: N
     - Highest severity: <yellow | investigation | pit stop | lap invalidated | back to garage>
     - Team Principal action: <continue | review | pit stop | re-run | back to garage>
     ```

   Then apply the severity table below to decide the lap's disposition.
```

- [ ] **Step 3: Verify the severity table that follows still references the same five severities**

Run: `grep -A 8 "Severity | Action" .claude/skills/team-principal/SKILL.md`
Expected: the table shows Yellow flag, Investigation, Pit stop, Lap invalidated, Back to garage. No change needed — the four sub-skills inherit the same vocabulary from the old monolithic stewards skill.

- [ ] **Step 4: Commit**

```bash
git add .claude/skills/team-principal/SKILL.md
git commit -m "feat(team-principal): dispatch four steward skills in parallel after each lap

Replaces the single 'Stewards' step with parallel Agent dispatches to
steward-continuity, steward-voice, steward-character-truth, and
steward-pacing. Team Principal consolidates severity itself; no
dispatcher layer."
```

---

### Task 6: Retire the monolithic stewards skill

**Files:**
- Modify: `.claude/skills/stewards/SKILL.md` → rename to `.claude/skills/stewards/SKILL_v1.md`

- [ ] **Step 1: Rename**

```bash
git mv .claude/skills/stewards/SKILL.md .claude/skills/stewards/SKILL_v1.md
```

- [ ] **Step 2: Confirm the loader no longer picks up `stewards`**

There is no live test for this — the Claude skill loader keys off `SKILL.md` filename. After this rename, no file named `SKILL.md` exists at `.claude/skills/stewards/`, so the skill is inert. Verify with:

```bash
ls .claude/skills/stewards/
```
Expected: only `SKILL_v1.md`. No `SKILL.md`.

- [ ] **Step 3: Commit**

```bash
git add .claude/skills/stewards/
git commit -m "chore(stewards): retire monolithic stewards skill; live versions are the four jurisdiction skills"
```

---

### Task 7: End-to-end verification

**Files:**
- None modified.

- [ ] **Step 1: Confirm the four new skill files exist with correct frontmatter**

Run:
```bash
for s in continuity voice character-truth pacing; do
  echo "=== $s-steward ==="
  head -5 .claude/skills/$s-steward/SKILL.md
done
```
Expected: every file shows the `name:` matching `<jurisdiction>-steward` and a `description:` that includes both the auto-dispatch and direct-invocation phrasings.

- [ ] **Step 2: Confirm the monolithic skill is retired**

Run: `ls .claude/skills/stewards/`
Expected: `SKILL_v1.md` only.

- [ ] **Step 3: Confirm team-principal/SKILL.md points at the four**

Run: `grep -n "steward-continuity\|steward-voice\|steward-character-truth\|steward-pacing" .claude/skills/team-principal/SKILL.md`
Expected: all four skill names appear at least once.

- [ ] **Step 4: Confirm no other skill still references the old `stewards` skill by name**

Run: `grep -rn "stewards" .claude/skills/ --include='SKILL.md'`
Expected: a few documentary mentions are fine ("steward panel," "the four stewards"), but no skill file should `Skill: stewards` or "invoke the stewards skill" — those should now point at the four jurisdiction skills.

- [ ] **Step 5: Confirm the ledger test suite still passes (sanity — nothing in this plan touched it, but verify nothing broke by accident)**

Run: `python3 -m pytest .claude/skills/world-engineer/scripts/tests/ -v`
Expected: 16 passed.

- [ ] **Step 6: Final commit summarising the workstream**

```bash
git add -A
git commit -m "chore: stewards split complete — four parallel jurisdiction skills + team-principal orchestration" --allow-empty
```

(`--allow-empty` because the previous tasks may have left nothing to commit; the empty commit serves as a workstream marker.)
