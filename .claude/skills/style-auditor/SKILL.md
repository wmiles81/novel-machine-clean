---
name: style-auditor
description: Extract the voice anchor from the author's prior books in the same genre and build the manuscript-specific crutch lexicon (the avoid list). ALWAYS use this skill in the setup phase when invoked by orchestrator, or when the user says "set the voice," "build the avoid list," "define the style."
---

# Style Auditor

> **Theme runtime.** Read `theme/active.yaml` before producing user-visible output. Substitute every `[token]` in this skill's prose with the value from that file. If a token is missing from `active.yaml`, fall back to the value in `themes/f1/theme.yaml`. If `theme/active.yaml` itself is absent, defer to the orchestrator (which dispatches `theme-interview`).

Extracts the voice anchor for this manuscript from the author's `voice_reference` titles (or, if none are listed, from the genre + comp_titles fields of `book-order.md`) and builds the manuscript-specific crutch lexicon — the patterns to avoid this book.

## Inputs

- `book-order.md` — fields: `genre`, `subgenre`, `voice_reference`, `comp_titles`
- Any author-supplied reference text files in `voice-samples/` (optional; if present, they take priority over generic genre extraction)

## Outputs

### `voice-anchor.md`

A reference doc the [scene-drafter] and Craft Editor consult at every [unit-of-work]. Five sections:

1. **Sentence-rhythm samples.** 5–10 representative passages from the voice_reference titles (or genre-typical passages if none), each annotated with: average sentence length, sentence-length variance, opener variety, and one note on what makes the rhythm feel like *this voice* and not generic.
2. **Vocabulary register.** Plain-language description: formality level (1–5), Latinate vs. Anglo-Saxon lean, technical/period vocabulary tolerance, contraction frequency, profanity tolerance.
3. **Sensory texture.** Which senses dominate, how much interiority vs. exterior action, how often the prose stays in the body vs. drifts into abstraction.
4. **Voice DON'Ts.** Three to five things this voice does *not* do — even when they would be grammatically fine. (Example: "no rhetorical questions in narration," "no em-dash interruptions inside dialogue tags.")
5. **One-sentence north star.** A single sentence the [scene-drafter] can hold in mind: "This book sounds like X writing about Y, with Z restraint."

### `crutch-list.md`

A YAML-fronted markdown doc listing patterns to avoid:

```yaml
patterns:
  - id: not_x_but_y
    description: "It wasn't X, it was Y." / "Not X but Y."
    universal: true
    density_limit: 0
    reframes:
      - "Just say Y. Drop the negation."
      - "If contrast is the point, give X and Y separate sentences."
  - id: the_air_shifted
    description: "The air shifted." / "Something shifted in the air."
    universal: true
    density_limit: 0
    reframes:
      - "Name the specific thing that changed (smell, sound, temperature)."
  - id: filter_verbs
    description: "She felt / She heard / She saw / She noticed / She watched"
    universal: false
    density_limit_per_chapter: 3
    reframes:
      - "Drop the filter; let the perception happen on the page."
```

Three categories:
- **Universal** (`universal: true`, `density_limit: 0`) — AI-prose tics that never earn their place.
- **Genre-specific** (`universal: false`, with a `genre:` tag) — clichés that read fine elsewhere but are overused in this book's genre.
- **Author-personal** (`universal: false`, `source: prior_works`) — extracted from the author's own prior books at the rate of >2× the corpus baseline. (Skip this category if no prior works are available; the [audit-phase] backfills it.)

## Procedure

1. Read `book-order.md`. Pull `genre`, `subgenre`, `voice_reference`, `comp_titles`.
2. If `voice-samples/` exists and is non-empty: ingest the samples directly. Otherwise, use the `voice_reference` titles as the canonical voice source. If those are also empty, fall back to genre + comp_titles and mark `voice-anchor.md` as `confidence: low` in its frontmatter.
3. Write `voice-anchor.md` per the structure above.
4. Build `crutch-list.md` starting from the universal list (always included), adding genre-specific patterns for the book's genre, and — if prior author works are available — author-personal patterns.
5. Report back to the [orchestrator] with: number of universal patterns, number of genre patterns, number of author-personal patterns, and the `voice-anchor.md` confidence level.

## Confidence Reporting

Always declare confidence at the top of `voice-anchor.md` as a frontmatter field:

```yaml
---
confidence: high | medium | low
basis: voice-samples/ | voice_reference titles | comp_titles + genre
---
```

Low confidence is not a failure — it surfaces at [gate-check] as a soft-optional gap for the author to confirm or expand.

## Out of Scope (Deferred)

- Automated extraction from prior published books (requires text ingestion infra).
- Statistical comparison of prose against the voice anchor (the Craft Editor and [panel-voice] handle that in-loop).
- Author-personal pattern discovery without prior works.
