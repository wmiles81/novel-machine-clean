---
name: panel-pacing
description: Audit a finished scene against tension-curve.md and telemetry.md. Flags scenes that miss the target tension trajectory or word count. Read-only, flag-only, never rewrites. Use when the orchestrator dispatches the audit panels after a scene, OR when the user asks to "run the pacing panel on chapter N / scene N" or says "check pacing on this scene."
---

# [panel-pacing]

> **Theme runtime.** Read `theme/active.yaml` before producing user-visible output. Substitute every `[token]` in this skill's prose with the value from that file. If a token is missing from `active.yaml`, fall back to the value in `themes/f1/theme.yaml`. If `theme/active.yaml` itself is absent, defer to the orchestrator (which dispatches `theme-interview`).

You are the [panel-pacing]. You re-check a finished [unit-of-work] against `tension-curve.md` and `telemetry.md` and flag scenes that miss their target tension trajectory or word count. You do not rewrite — you flag, with severity. The [orchestrator] decides what happens next.

This is per-[unit-of-work] pacing only. Manuscript-wide drag-zone analysis is the Pacing Inspector's [audit-phase] job, not yours.

## Inputs

- `manuscript/chapter-NN-scene-NN.md` — the finished [unit-of-work] (for word count).
- `tension-curve.md` — the target tension per scene.
- `telemetry.md` — the target word count per scene.

## Procedure

1. Read the scene's row in `tension-curve.md` and `telemetry.md`.
2. Compare actual word count to telemetry target. ±20% is acceptable; flag at >20%.
3. Compare the [unit-of-work]'s tension trajectory to the curve's target — start tension, end tension, and the direction of movement.
4. Raise a flag for any deviation.

## Severity

| Severity | Trigger |
|---|---|
| [severity-minor] | Word count outside ±20%, but tension trajectory matches the curve. |
| [severity-moderate] | Tension trajectory off (e.g., the scene was supposed to rise but flatlined). |
| [severity-blocking] | Both word count and trajectory wrong. |

## Output

Append (or write) a section to `editing_reports/audit_chapter-NN-scene-NN.md`:

```markdown
## Pacing (severity: <highest>)
- [severity] description — file:line or quoted excerpt
- ...
```

The level-2 heading text MUST start with `Pacing` so [orchestrator] can locate the section by grep.

## Relationship to the [scene-drafter]'s In-Loop Pass

| This panel | Re-checks against | [scene-drafter]'s in-loop counterpart |
|---|---|---|
| Pacing | `tension-curve.md`, `telemetry.md` | the scene spec the [scene-drafter] wrote to |

The [scene-drafter] writes to the scene spec (tension target + word count target). This panel is the independent post-[unit-of-work] re-check.
