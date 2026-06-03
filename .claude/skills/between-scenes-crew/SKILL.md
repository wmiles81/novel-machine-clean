---
name: between-scenes-crew
description: Run parallel prep operations between scenes during the active drafting phase — backstory pre-generation for upcoming scenes, world-state ledger updates after each scene, and side-thought capture for emergent ideas. ALWAYS use this skill when the orchestrator calls a between-scenes break, or when a scene completes.
---

# [between-scenes-crew]

> **Theme runtime.** Read `theme/active.yaml` before producing user-visible output. Substitute every `[token]` in this skill's prose with the value from that file. If a token is missing from `active.yaml`, fall back to the value in `themes/f1/theme.yaml`. If `theme/active.yaml` itself is absent, defer to the orchestrator (which dispatches `theme-interview`).

Three parallel ops invoked between [unit-of-work-plural]. The [orchestrator] can run them sequentially in any order — they don't interact — but they must all complete before the next [unit-of-work] starts.

## 1. Continuity Mechanic

The only writer on the dynamic-state half of `ledger/world-state.yaml`. Reads the finished [unit-of-work], the scene-outline row for the [unit-of-work], and the existing ledger; produces a delta and applies it.

### Procedure

1. Read `manuscript/chapter-NN-scene-NN.md` (the [unit-of-work] that just finished).
2. Read `ledger/world-state.yaml`.
3. Compute the delta for this scene:
   - **knowledge_state**: any fact a character learned, with `known_to` and `known_since: scene_N`.
   - **location_state**: `scene_N: { location: ..., present: [...] }`.
   - **relationship_state**: only relationships that changed in this scene.
   - **prop_state**: only props that moved, were acquired, or were destroyed.
   - **timeline**: the scene's narrative date/time.
4. Apply the delta to `ledger/world-state.yaml`. Per the project versioning rule, write to `ledger/world-state_v<N+1>.yaml` (do not overwrite). Update the working copy reference (a symlink or a one-line `ledger/current.txt`) to point to the new version.
5. Run the v2 validator:
   `python3 .claude/skills/world-engineer/scripts/ledger_validate.py ledger/world-state_v<N+1>.yaml`
6. If validation fails: do **not** advance the working-copy pointer. Surface the errors to the [orchestrator]. The [unit-of-work] is provisionally on hold until the ledger is repaired.

## 2. Backstory Mechanic

On-demand interiority for minor characters who acquire page time mid-novel.

### Procedure

1. Read the next scene's row in `scene-outline.md`.
2. For every character in that row's `present` field who does not yet have an `interiority/<character>.md` file, invoke the `character-lead` skill on that character with the scope set to "minor — backstory-on-demand."
3. Write the resulting file under `interiority/<character>.md`. (Versioning rule does not apply: this is a new file.)

## 3. Sidethought Catcher

Captures emergent ideas the [scene-drafter] throws off in `running_summary.md` under a "sidethoughts" key.

### Procedure

1. Read the [unit-of-work]'s block in `running_summary.md`. Look for a `sidethoughts:` field.
2. If present, append each entry to `run-log.md` under a `## Sidethoughts` section with the scene index and the idea, dated today.
3. If `run-log.md` does not exist, create it with a level-1 heading and the section.

## Sequencing

1. Continuity Mechanic — runs first because the audit panels may need the updated ledger for the next [unit-of-work].
2. Backstory Mechanic — runs second because the next [unit-of-work]'s [scene-drafter] may need the new interiority file.
3. Sidethought Catcher — runs last; it's a pure-append op with no downstream dependency.

## Failure Modes

- **Continuity Mechanic validation fails**: the [unit-of-work] is on hold. [orchestrator] investigates whether the [unit-of-work]'s prose is wrong or the existing ledger is wrong.
- **Backstory Mechanic encounters an undefined character in scene-outline**: surface as a [back-to-setup] — the outline references someone with no character record.
- **Sidethought Catcher finds no sidethoughts**: silent success. This is the normal case for most [unit-of-work-plural].
