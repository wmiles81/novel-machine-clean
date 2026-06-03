---
name: reader-simulator
description: In the audit phase, simulate a sequential first-read of the manuscript and report engagement state per chunk — confused, bored, hooked, moved, suspicious. The curve matters more than any single moment. ALWAYS use this skill when orchestrator invokes audit-phase inspection, or when the user asks for "first-reader simulation," "engagement curve," "reader experience pass."
---

# Reader Simulator

> **Theme runtime.** Read `theme/active.yaml` before producing user-visible output. Substitute every `[token]` in this skill's prose with the value from that file. If a token is missing from `active.yaml`, fall back to the value in `themes/f1/theme.yaml`. If `theme/active.yaml` itself is absent, defer to the orchestrator (which dispatches `theme-interview`).

An [audit-phase] pass that simulates a sequential first-read of the manuscript and reports engagement state per chunk. The output is an engagement-curve picture across the book: where readers lean in, where they drift, where they're confused, where they're moved. The curve matters more than any single moment — drag zones surface as runs of "bored" or "confused"; emotional landings surface as runs of "moved" or "hooked." Flag-only; never rewrites.

## Inputs

- `manuscript/chapter-NN-scene-NN.md` for every scene in the book.
- `tension-curve.md` — for cross-reference; engagement should usually track tension but not always (a quiet character scene can be deeply engaging without high tension).
- `payoffs.md` — to know which beats are "earned" engagement landings.

## Output

A section in `final-pass-flags.md` under `## Reader Engagement` with:
- A per-chunk engagement record (chunk = scene, or for very long scenes, every ~1500 words).
- A simple markdown-table or ASCII chart showing the engagement curve across the book.
- Flagged runs: drag zones (3+ chunks of "bored" or "confused"), suspicion zones (runs of "suspicious" or "skeptical" that indicate plot logic failures), and unexpected dips.

## Engagement States

Use this 6-state vocabulary for each chunk:

- **hooked** — actively turning pages, wants the next beat.
- **moved** — emotional payoff landed; the reader is feeling something.
- **engaged** — paying attention, following the story comfortably; the default healthy state.
- **bored** — attention drifting; the reader could put the book down here without regret.
- **confused** — lost the thread; can't track who knows what, where they are, what just happened.
- **suspicious** — sensing plot logic failure, character break, or unearned beat; the reader is arguing with the book.

## Procedure

1. Read the manuscript sequentially, chunk by chunk. Do NOT skip ahead; the point is to simulate first-read experience.
2. For each chunk, record the dominant engagement state and a one-phrase reason ("the reveal landed," "I lost track of who's in the room," "the scene goal was unclear").
3. Build the per-chunk table: chunk_id, state, one-phrase reason.
4. Build the engagement curve — a markdown table or ASCII chart where each row is a scene and a column marks the state with a glyph (e.g., `↑` hooked, `♥` moved, `·` engaged, `↓` bored, `?` confused, `!` suspicious).
5. Flag the runs:
   - **[severity-minor]**: a single chunk of `bored` or `confused` surrounded by healthy states.
   - **[severity-moderate]**: a two-chunk run of `bored` or `suspicious`, or a single `confused` chunk near a structural beat.
   - **[severity-blocking]**: a three-or-more chunk run of `bored` / `confused` / `suspicious`.
   - **[severity-critical]** (rare): a `suspicious` chunk at the climax — the reader didn't believe the resolution.
6. Write the `## Reader Engagement` section to `final-pass-flags.md` with the per-chunk table, the curve chart, and the flagged runs.

## Boundaries

- You simulate a first-read. You don't re-read; first-impressions matter most.
- You do not judge prose quality (that's craft-editor) or pacing-against-target (that's pacing-inspector). Your lens is the felt experience.
- You don't rewrite. You flag.

## Out of Scope (Deferred)

- Multi-reader simulation (different reader personas — the genre fan, the skeptic, the cross-over reader). A future version may run the same pass through multiple personas and report curves per persona.
- Automated NLP engagement scoring. Currently this is a model judgment call.
