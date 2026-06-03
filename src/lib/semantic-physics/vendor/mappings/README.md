# Mappings

Translation rules from narrative state and scene/character metadata into Semantic Physics Engine constraints. Five focused files, each with one job, replacing the legacy monolithic `../npe_to_spe_mappings.yaml` (still present as a deprecation pointer).

## Files

| File | Inputs | Output |
|---|---|---|
| `state_to_stress.yaml` | narrative-state anchors: `trauma`, `mask`, `axis_external`, `axis_relationship` | stress label + modifier (feeds tolerance formula) |
| `state_to_entropy_profile.yaml` | narrative-state anchors: `axis_external`, `axis_temporal`, `agency` | entropy profile name (selects from `../entropy_profiles.yaml`) |
| `scene_type_to_lenses.yaml` | scene-outline `scene_type` field | primary lens, secondary lens, scene-specific banned words |
| `character_to_archetype_voice.yaml` | character file properties: `role`, `wound`, `truth`, `voice_profile`/`gender_voice` | archetype + base modifier, voice-mechanics profile reference |
| `tolerance_formula.yaml` | (operands only — no narrative-state) | composition rule, context modifiers, clamp + voice-rigidity ceiling |

## Composition

The bridge (not yet implemented) invokes the four input mappings, plugs their outputs into the formula in `tolerance_formula.yaml`, and emits a single per-passage prescription:

```
effective_tolerance =
    entropy_profile.cliche_tolerance
  × archetype.modifier
  × stress.modifier
  × context.modifier
  clamped to [0, 1]
  capped by voice_rigidity ceiling
```

Outputs alongside the tolerance:
- active entropy profile + sentence-variance expectation
- recommended sensory lenses + scene-specific banned words
- character voice profile reference
- recommended ban lists (`../cliche_collider.yaml`, `../cliche_collider_v2.yaml`)

## Rule syntax

Each input mapping uses an ordered `rules:` list with `when` / `emit`, plus a `default:` block. `when` supports three shapes:

- shorthand: `{ field: anchor_id }` or `{ field: [anchor_a, anchor_b] }`
- `all:` — every listed clause must hold
- `any:` — at least one listed clause must hold

Conditions match anchor IDs verbatim (no numeric coercion). For character-property rules that still read scalar values, an explicit `op` + `value` block is used (`character_to_archetype_voice.yaml` shows both forms).

## Editing rules

- Anchor IDs referenced in `when:` clauses must exist in the canonical anchor YAML for that variable. The bridge should validate this at load time.
- Adding a new rule: insert at the correct precedence position. Rules are ordered, first-match-wins; do not rely on stable ordering across edits without testing.
- Removing a rule from production: keep the default broad enough that something always matches.
- Changing the formula or clamp behavior: update `tolerance_formula.yaml` and document the change in the SPE README version history.

## Legacy

`../npe_to_spe_mappings.yaml` is the pre-split monolithic version. It is preserved at its existing path with a deprecation header so any external consumer reading that path discovers the split. New code should read this folder, not the legacy file.
