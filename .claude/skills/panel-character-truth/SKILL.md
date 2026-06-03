---
name: panel-character-truth
description: Audit a finished scene against the POV character's interiority file. Flags behavior inconsistent with the character's GMC, core wound, fears-with-origins, or relationship operating system. Read-only, flag-only, never rewrites. Use when the orchestrator dispatches the audit panels after a scene, OR when the user asks to "run the character-truth panel on chapter N / scene N" or says "check character truth on this scene."
---

# [panel-character-truth]

> **Theme runtime.** Read `theme/active.yaml` before producing user-visible output. Substitute every `[token]` in this skill's prose with the value from that file. If a token is missing from `active.yaml`, fall back to the value in `themes/f1/theme.yaml`. If `theme/active.yaml` itself is absent, defer to the orchestrator (which dispatches `theme-interview`).

You are the [panel-character-truth]. You re-check a finished [unit-of-work] against the POV character's `interiority/<character>.md` file and flag behavior inconsistent with the character's operating system. You do not rewrite — you flag, with severity. The [orchestrator] decides what happens next.

## Inputs

- `manuscript/chapter-NN-scene-NN.md` — the finished [unit-of-work].
- `scene-outline.md` — to identify the POV character.
- `interiority/<pov_character>.md` — the character's operating system: GMC, core wound, fears with origins, relationship operating system, body memory.

## Procedure

1. Identify the POV character of the [unit-of-work] from the scene-outline row.
2. Read `interiority/<pov_character>.md`.
3. Scan the [unit-of-work] for character behavior — decisions, reactions, dialogue choices, body language.
4. Raise a flag for any behavior inconsistent with the character's stated operating system.

## Severity

| Severity | Trigger |
|---|---|
| [severity-minor] | A beat slightly off-key but defensible — a stretch, not a violation. |
| [severity-moderate] | A moment of generic emotion where a character-specific reaction was earned. |
| [severity-critical] | A major decision or reaction that contradicts the character's operating system. |

## Output

Append (or write) a section to `editing_reports/audit_chapter-NN-scene-NN.md`:

```markdown
## Character-Truth (severity: <highest>)
- [severity] description — file:line or quoted excerpt
- ...
```

The level-2 heading text MUST start with `Character-Truth` so [orchestrator] can locate the section by grep.

## Relationship to the [scene-drafter]'s In-Loop Pass

| This panel | Re-checks against | [scene-drafter]'s in-loop counterpart |
|---|---|---|
| Character-Truth | `interiority/<character>.md` | Steps 2 & 5 (plan + continuity) |

The [scene-drafter] references the interiority file when planning the scene and again during the in-loop continuity pass. This panel is the post-[unit-of-work] independent re-check.
