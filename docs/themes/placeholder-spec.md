# Placeholder Specification — Theme Token Contract

## Context

This document is the contract between skill bodies and theme packs. Skill prose throughout the novel-writing machine uses `[token]` placeholders (e.g., `[orchestrator]`, `[scene-drafter]`, `[setup-phase]`) wherever flavor vocabulary would otherwise appear. Theme packs (`themes/<name>/theme.yaml`) define the customer-facing values for those tokens. The orchestrator — and every skill it dispatches — substitutes tokens at runtime so the same mechanical machinery can present itself as an F1 team, a restaurant kitchen, a mafia family, a Regency household, or any other world the customer invents.

The mechanical layer (skill `name:` fields, dispatch wiring, canonical filenames like `run-log.md` / `gate-check.md` / `final-pass-flags.md`, the canonical 5-tier severity ladder `minor / moderate / blocking / critical / structural`) stays constant. Only the prose layer follows the chosen theme.

## Runtime Contract

Every skill, before producing any author-facing output, reads `theme/active.yaml` at project root. The orchestrator reads it first on session start and inherits the substituted vocabulary into the context it passes down to every dispatched skill.

If `theme/active.yaml` is absent, the orchestrator does not start. It dispatches the `theme-interview` skill and stops. The customer completes the interview; `theme/active.yaml` is written; the orchestrator resumes.

## Fallback Rule

If a specific token is missing from `theme/active.yaml` (a partial or hand-edited file, for example), the skill falls back to the corresponding value in `themes/f1/theme.yaml`. F1 is the canonical default because it is the historical wording the machine was originally built around; falling back to F1 always yields a coherent, working manuscript even if the customer's theme file is incomplete.

## Placeholder Table

The full set of tokens, what each represents, and example values across the four starter themes:

| Token | Role / concept | F1 | Kitchen | Mafia | P&P |
|---|---|---|---|---|---|
| `[orchestrator]` | top-level coordinator | Team Principal | Executive Chef | Don | Lady of the House |
| `[scene-drafter]` | per-scene writer | Driver | Line Cook | Soldato | Lady's Companion |
| `[between-scenes-crew]` | between-scene prep ops | Pit Crew | Prep Cooks / Garde-Manger | Capo's crew | Footmen |
| `[panel-continuity]` | per-scene continuity audit | Continuity Steward | Pass Inspector — Continuity | Consigliere — Loyalty | Housekeeper — Records |
| `[panel-voice]` | per-scene voice audit | Voice Steward | Pass Inspector — Plating | Consigliere — Style | Drawing-Room Critic |
| `[panel-character-truth]` | per-scene character audit | Character-Truth Steward | Pass Inspector — Seasoning | Consigliere — Honor | Companion — Character |
| `[panel-pacing]` | per-scene pacing audit | Pacing Steward | Pass Inspector — Timing | Consigliere — Tempo | Steward — Pacing |
| `[setup-phase]` | pre-drafting | Garage | Mise en Place | The Sit-Down | The Drawing Room |
| `[active-phase]` | drafting | Race | Service | The Job | The Season |
| `[audit-phase]` | post-drafting inspection | Parc Fermé | Family Meal Critique | The After-Action | The Season's End |
| `[unit-of-work]` | one scene draft | lap | course | run | call |
| `[unit-of-work-plural]` | scenes | laps | courses | runs | calls |
| `[gate-check]` | end-of-setup checklist | scrutineering | mise check | the count | the introduction |
| `[optional-pilot]` | pre-drafting pilot scene | qualifying lap | tasting menu | a small earner | a morning call |
| `[back-to-setup]` | structural redo | back to garage | back to recipe development | family meeting | back to the Drawing Room |
| `[severity-minor]` | note and continue | yellow flag | tasting note | raised eyebrow | a small remark |
| `[severity-moderate]` | review at next gate | investigation | chef's table call | sit-down | a private word |
| `[severity-blocking]` | stop and fix now | pit stop | re-fire | make it right | the matter must be settled |
| `[severity-critical]` | discard and redo | lap invalidated | 86 and start over | take the trip upstate | the call must be made again |
| `[severity-structural]` | back to setup | back to garage | back to recipe development | family meeting | back to the Drawing Room |
| `[run-log-noun]` | the running activity log | race log | service log | the books | the household journal |
| `[final-pass-noun]` | the post-drafting flag report | parc-ferme flags | family-meal notes | after-action review | the season's reckoning |

## Schema Specimen

Every theme pack YAML follows this shape:

```yaml
world:
  name: <human-readable world name>
  description: <one-sentence elevator pitch>
  voice_hint: <a few words about register/voice — informs orchestrator's tone>

roles:
  orchestrator: <label>
  scene-drafter: <label>
  between-scenes-crew: <label>
  panel-continuity: <label>
  panel-voice: <label>
  panel-character-truth: <label>
  panel-pacing: <label>

phases:
  setup-phase: <label>
  active-phase: <label>
  audit-phase: <label>

units:
  unit-of-work: <label>
  unit-of-work-plural: <label>

gates:
  gate-check: <label>
  optional-pilot: <label>
  back-to-setup: <label>

severity:
  minor: <label>
  moderate: <label>
  blocking: <label>
  critical: <label>
  structural: <label>

nouns:
  run-log-noun: <label>
  final-pass-noun: <label>
```
