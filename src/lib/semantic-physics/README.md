# Semantic Physics Engine (vendored)

Prose-level constraint regulator. Banned phrases, sensory lenses, entropy profiles, character entropy budgets, voice mechanics, line-editing protocol.

## Source of truth

The canonical YAMLs live in the external Semantic Physics Engine repository at:

```
/Volumes/Storage/Development/Software/Utilities/semantic_physics_engine/
```

`./vendor/` here is a **copy** — flat mirror of the canonical folder, minus the `narrative_state/` subdir (that's vendored separately under `src/lib/narrative-state/`). When the canonical files change, refresh this copy and document the version in the commit message. No sync script yet.

## Layer separation

| Layer | Lives at | Representation | Owns |
|---|---|---|---|
| Narrative state | `src/lib/narrative-state/` | Likert anchors (string-literal types) | Where the story currently is |
| Prose regulator (this folder) | `src/lib/semantic-physics/vendor/` | 0.0–1.0 floats, ban lists, lens definitions | What the prose can and cannot do |
| Bridge | `src/lib/semantic-physics/bridge.ts` (not yet built) | Lookup tables + multiplier math | Translates anchors → SPE constraints |

The bridge is what `vendor/npe_to_spe_mappings.yaml` describes today, expressed as code. Its current YAML form keys off float `tension` values; a rewrite to read narrative-state anchor IDs directly is on the docket but not yet done.

## Vendored files

See `./vendor/` for the full set. Key ones the bridge will consume:

- `entropy_profiles.yaml` — heat levels per scene type (deep_pov_reflection, breezy_dialogue, high_entropy_action) with cliché tolerance baseline.
- `character_entropy_budgets.yaml` — archetype × stress × context multipliers, with voice-rigidity ceilings.
- `sensory_lenses.yaml` — 7 description filters (Acoustics, Thermodynamics, Somatics, Proprioception-Grounded, Tactile-Micro, Tactile-Intimacy, Specific-Grounding).
- `cliche_collider.yaml` / `cliche_collider_v2.yaml` — banned phrases with penalty scores.
- `name_collider.yaml` / `place_collider.yaml` — banned AI-default names and places.
- `female_voice_mechanics.{md,yaml}` / `male_voice_mechanics.{md,yaml}` — gendered voice profiles.
- `line_editing_protocol.yaml` / `line_editing_protocol_v2.yaml` — post-draft cleanup rules.
- `npe_to_spe_mappings.yaml` — translation rules from narrative state → SPE constraints (today float-based; anchor-based rewrite pending).

## Not yet built

- **`bridge.ts`** — pure TS that takes a `SemanticPhysicsInputs` (POV character, archetype, narrative-state snapshot) and returns a `SemanticPhysicsPrescription` (active entropy profile, effective tolerance, recommended lenses, applicable ban lists, voice profile).
- **YAML loader** — read the vendored YAMLs at build time (or on first request, cached). Parallel to what's in `src/lib/ledger/` for ledger YAMLs.
- **Anchor-keyed mappings file** — replacement for `npe_to_spe_mappings.yaml` keyed off narrative-state anchor IDs.
