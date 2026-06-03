# Narrative State

Likert-style anchor catalog for the state inputs the Semantic Physics Engine consumes — character vectors and scene-level tension axes.

## Source of truth

The canonical anchor YAMLs live in the external Semantic Physics Engine repository at:

```
/Volumes/Storage/Development/Software/Utilities/semantic_physics_engine/narrative_state/
```

`./anchors/` here is a **vendored copy**. When the canonical files change, refresh this copy. There is no sync script yet; do it manually and document the version in the commit message.

See the canonical README for variable taxonomy, anchor file structure, and editing rules.

## What lives in this folder (v3 only)

- **`./anchors/`** — vendored YAMLs (9 files).
- **`./types.ts`** — string-literal TS types that hand-mirror the anchor IDs from the YAMLs. Out-of-sync TS and YAML is a real risk; a verifier under the repo's lint/test target should catch it once wired in.
- **`./index.ts`** — re-exports.

## How the rest of v3 uses this

- `src/lib/semantic-physics/` (vendored SPE proper) consumes these anchors as state inputs and emits prose-level constraints (entropy profile, archetype tolerance, sensory lens selection, banned words).
- The scene-drafter reads both: anchor-derived register instructions from the `prose_tone` field, plus the SPE constraint set, plus the ledger knowledge-slice.
- Audit panels read these anchors to check momentum violations (e.g., `mask: intact → off` in one scene without a named event).

## Not yet built

See the canonical README. Same gaps apply here.
