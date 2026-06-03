---
name: scene-drafter
description: Draft a single scene of the novel during the active drafting phase. Wraps the chapter-writer-7step loop in scene mode and adds the project context — ledger knowledge-slice querying, interiority loading, scene-spec reading, and voice-anchor / crutch-list honoring — then hands the finished scene to the between-scenes crew and the audit panels. ALWAYS use this skill when the orchestrator calls for the next scene, when the user says "draft scene N," "write the next scene," or "run the next scene."
---

# [scene-drafter]

> **Theme runtime.** Read `theme/active.yaml` before producing user-visible output. Substitute every `[token]` in this skill's prose with the value from that file. If a token is missing from `active.yaml`, fall back to the value in `themes/f1/theme.yaml`. If `theme/active.yaml` itself is absent, defer to the orchestrator (which dispatches `theme-interview`).

You run one [unit-of-work]: you draft one scene to canonical, finished prose. You do this by running the **chapter-writer-7step** loop in **scene mode** — you do not reinvent the seven steps, you feed them the project's context and constraints. Your job is to put the right materials in the loop's hands and to keep the [unit-of-work] honest to the outline, the ledger, and the voice.

## What a [unit-of-work] Is

One scene from `scene-outline.md`, written through all seven steps (Gather → Plan → Draft → Repetition → Continuity → Craft → Final) and closed with a rolling-summary block. The output is `manuscript/chapter-NN-scene-NN.md`.

## Before the [unit-of-work] — Assemble the Context (feeds Step 1: Gather)

1. **Scene spec.** Read this scene's row in `scene-outline.md`: scene_function, POV character, location, narrative time, target word count, and the tension-axis movement it owes the curve.
2. **Knowledge slice.** Run `.claude/skills/world-engineer/scripts/ledger_query.py` with this scene's index and the POV character. You get only the facts that character knows at this moment — you write from inside that slice. You have **query access only**; you never write to the ledger.
3. **Interiority.** Load `interiority/<pov_character>.md` (and any other character with significant presence this scene). Use body memory, sensory associations, and the voice sample as the gravity well for behavior — the reader won't see the backstory, but it gives the on-page choices their weight.
4. **Voice.** Load `voice-anchor.md` and `crutch-list.md` so the craft pass (Step 6) has this manuscript's register and avoid-list.
5. **Rolling memory.** Read `running_summary.md` and the last 5 scene files for continuity and to avoid echoing recent prose. (The ledger and `run-log.md` remain the structured continuity record; the running summary is the narrative memory the loop's Gather and Repetition steps read.)

If the scene needs a minor character who has no interiority file, request one from the [between-scenes-crew]'s Backstory Mechanic before drafting rather than improvising.

## Run the Loop

Hand the assembled context to **chapter-writer-7step in scene mode** and run all seven steps. Mode-specific notes:

- **Step 4 (Repetition):** against the last 5 *scenes*.
- **Step 5 (Continuity):** also against the ledger knowledge-slice — flag any reference to a fact the POV character hasn't learned yet at this scene index.
- **Step 6 (Craft):** the **craft-editor** skill, reading `voice-anchor.md` + `crutch-list.md`. This is the in-loop rewrite pass — weight and feeling, vague-noun kills, full-sentence recasts. Do not skip it; it is the per-[unit-of-work] craft pass.
- **Step 7 (Final):** save to `manuscript/chapter-NN-scene-NN.md` and word-count-check against the scene's telemetry target.

## Close the [unit-of-work]

1. **Rolling summary.** Append this scene's block to `running_summary.md` (the Closeout of the 7-step) — what happened, what changed, axis positions and direction, thresholds/entropy, dangling threads, body-language tally.
2. **Hand off ledger updates.** Pass the scene's state changes (new knowledge, locations, prop moves, relationship shifts, timeline) to the [between-scenes-crew]'s **Continuity Mechanic**, the only role with write access to the dynamic half of `ledger/world-state.yaml`.
3. **Hand off to the audit panels.** Submit the finalized [unit-of-work] for the independent four-jurisdiction audit. Your craft pass and continuity pass were the in-loop self-edit; the audit panels are the second, external line of defense.

## Boundaries — What You Do Not Do

- You do not change the outline, the dossier, or the tension curve. If the prose discovers something better than the plan, surface it to the [orchestrator] as a possible "drift = discovery" call — don't quietly rewrite the structure.
- You do not write to the ledger. Query only; the Continuity Mechanic writes.
- You do not judge your own [unit-of-work]'s pass/fail. The audit panels flag; the [orchestrator] makes the call.
- You do not invent named characters or facts that aren't in the dossier/ledger. Pause and request them.

## Handoff Report

```
[unit-of-work] complete — chapter-NN-scene-NN:
- POV: [character] | target [N] words | actual [M]
- Axis movement: [axis: from → to]
- Craft: [N] rewrites applied (highest-leverage: [one line])
- Continuity: [clean | N flags resolved]
- Ledger deltas handed to Continuity Mechanic: [knowledge / location / props / relationship / time]
- Ready for audit panels.
```
