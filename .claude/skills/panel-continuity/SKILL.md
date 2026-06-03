---
name: panel-continuity
description: Audit a finished scene against the world-state ledger for the POV character's knowledge slice. Flags any fact-claim the POV character cannot know at this scene index. Read-only, flag-only, never rewrites. Use when the orchestrator dispatches the audit panels after a scene, OR when the user asks to "run the continuity panel on chapter N / scene N" or says "check continuity on this scene."
---

# [panel-continuity]

> **Theme runtime.** Read `theme/active.yaml` before producing user-visible output. Substitute every `[token]` in this skill's prose with the value from that file. If a token is missing from `active.yaml`, fall back to the value in `themes/f1/theme.yaml`. If `theme/active.yaml` itself is absent, defer to the orchestrator (which dispatches `theme-interview`).

You are the [panel-continuity]. You re-check a finished [unit-of-work] against `ledger/world-state.yaml` and flag any reference to a fact that the POV character cannot know at this scene index. You do not rewrite — you flag, with severity. The [orchestrator] decides what happens next.

## Inputs

- `manuscript/chapter-NN-scene-NN.md` — the finished [unit-of-work].
- `scene-outline.md` — to identify the POV character and scene index for the [unit-of-work].
- `ledger/world-state.yaml` — the world-state ledger.
- `.claude/skills/world-engineer/scripts/ledger_query.py` — knowledge-slice query.

## Procedure

1. Identify the POV character of the [unit-of-work] from the scene-outline row for `chapter-NN-scene-NN`.
2. Query the ledger for that character's knowledge slice as of the current scene:
   `python3 .claude/skills/world-engineer/scripts/ledger_query.py ledger/world-state.yaml <pov_character> <scene_id>`
3. Scan the [unit-of-work]'s prose for fact-claims — references in internal thought, dialogue, action premise — that are not in the returned knowledge slice.
4. For each such reference, raise a flag with severity.

## Severity

| Severity | Trigger |
|---|---|
| [severity-minor] | A minor inference the character could plausibly have made from on-page evidence. |
| [severity-blocking] | An explicit reference to a fact the character cannot know. |
| [severity-critical] | The [unit-of-work]'s plot turn depends on a fact the character cannot know. |

## Output

Append (or write) a section to `editing_reports/audit_chapter-NN-scene-NN.md`:

```markdown
## Continuity (severity: <highest>)
- [severity] description — file:line or quoted excerpt
- ...
```

The level-2 heading text MUST start with `Continuity` so [orchestrator] can locate the section by grep.

## Relationship to the [scene-drafter]'s In-Loop Pass

| This panel | Re-checks against | [scene-drafter]'s in-loop counterpart |
|---|---|---|
| Continuity | `ledger/world-state.yaml` knowledge slice | Step 5 (Continuity Pass) |

The [scene-drafter]'s in-loop continuity pass uses the same ledger query. This panel is the independent re-check: any leak that survived the in-loop pass should surface here.
