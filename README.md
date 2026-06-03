# Novel Writing Machine

A generic, theme-aware agentic pipeline for AI-assisted novel writing, built as a reusable template — start a fresh copy per book. The pipeline is neutral by default; you pick a world (F1 Racing, Restaurant Kitchen, Mafia Family, Pride & Prejudice household, or your own) and the skills wear that costume.

## Requirements

- **Claude Code** (Anthropic's agentic CLI) — the skills in `.claude/skills/` are what power the machine.
- **Python 3 with PyYAML** — used by the world-engineer's ledger helper scripts (`ledger_query.py`, `ledger_validate.py`).

## Themes

The pipeline is neutral. Skills like `orchestrator`, `scene-drafter`, `panel-continuity` are the canonical names; their author-facing prose is themed at runtime by `theme/active.yaml`. Pick one of four starter packs or describe your own world — the `theme-interview` skill walks you through it.

| Generic Name        | F1 Racing       | Restaurant Kitchen | Mafia Family       | Pride & Prejudice  |
|---------------------|-----------------|--------------------|--------------------|--------------------|
| Setup Phase         | Garage          | Mise en Place      | The Sit-Down       | The Drawing Room   |
| Active Phase        | Race            | Service            | The Job            | The Season         |
| Audit Phase         | Parc Fermé      | Post-Service       | The Reckoning      | The Morning After  |
| Orchestrator role   | Team Principal  | Chef de Cuisine    | The Don            | Lady of the House  |

## How to Use

This repo is a template. Start each new book from a fresh copy so its artifacts stay clean.

1. **Pick a theme.** Run the `theme-interview` skill (or tell Claude "pick a theme" / "set up the world"). This writes `theme/active.yaml`. If you skip this, the orchestrator will dispatch it for you on first run. You can accept the F1 default verbatim, accept any of the other three starter packs, or build your own.
2. Copy this template and rename it for your book (e.g., `witch-comes-to-pemberley/`).
3. Open `book-order.md` and fill it in. Five fields are hard-required (working_title, genre, length_target, hook, audience) — the machine refuses to start without them. The optional `world:` field gives the theme-interview a starting hint. Every other bracketed field is proposed by the setup skills and confirmed at the gate-check.
4. Open Claude Code in that directory.
5. Tell Claude: "Run the machine on this book order."
6. The `orchestrator` skill orchestrates the rest, pausing for your confirmation at each phase gate.

You can also invoke skills on their own without the full pipeline — ask for a "craft pass" on a draft to run `craft-editor`, or "plan my novel" to run the dossier cascade.

## The Three Phases

**Setup Phase (F1: Garage / Kitchen: Mise en Place / Mafia: The Sit-Down / P&P: The Drawing Room)** — everything before a single word of prose is written.
- `story-engineer` (wraps `story-dossier-cascade`) → produces the 17-section dossier, scene-by-scene outline, payoff architecture, tension curve, telemetry baselines.
- `character-lead` → produces interiority files for major characters (off-screen backstories, micro-histories, fears with origins).
- `world-engineer` → initializes the world-state ledger (static facts + dynamic state schema).
- `naming-mechanic` → pulls cast names from period/region-appropriate pools, anti-AI-cluster filtered.
- `style-auditor` → extracts voice anchor from prior works + builds manuscript-specific crutch lexicon.

Exit gate: the gate-check checklist passes.

**Active Drafting Phase (F1: Race / Kitchen: Service / Mafia: The Job / P&P: The Season)** — drafting, scene by scene.
- `scene-drafter` (wraps `chapter-writer-7step` in scene mode) → writes the scene through the 7 steps: Gather → Plan → Draft → Repetition → Continuity → Craft → Final.
- `craft-editor` → the per-scene craft pass (Step 6): not a checklist, but the question of whether every word earns its weight and every sentence lands its feeling — rewrites freely.
- `between-scenes-crew` → parallel prep ops (next scene's backstory, ledger updates, sidethought capture).
- `panel-continuity` / `panel-voice` / `panel-character-truth` / `panel-pacing` → four audit panels watching every scene.
- `orchestrator` → makes the call on every flag.

Severity gradient: minor → moderate → blocking → critical → structural.

**Audit Phase (F1: Parc Fermé / Kitchen: Post-Service / Mafia: The Reckoning / P&P: The Morning After)** — post-draft inspection of the finished manuscript.
- `craft-editor` (manuscript scope) → the same craft skill the scene-drafter runs at Step 6, now swept book-wide; flags candidate rewrites for ratification (no auto-edits).
- `grammar-mechanic` → a separate pass, subordinate to craft-editor, for sentence rhythm and opener variety across chapters.
- `crutch-inspector` → a separate pass, subordinate to craft-editor, for global frequency of avoid-patterns.
- `pacing-inspector` → energy curve audit, drag zones.
- `reader-simulator` → engagement state pass.
- `payoff-auditor` → setup-payoff completeness.

All flags surface to the author with reframes. The author ratifies before edits apply.

## Skill Status

The machine is runnable end-to-end. Two tiers of finish:

- **Built out (full spec + procedure):** `orchestrator`, `theme-interview`, the four setup skills (`story-engineer`, `character-lead`, `world-engineer`, `style-auditor`), the four audit panels (`panel-continuity`, `panel-voice`, `panel-character-truth`, `panel-pacing`), `craft-editor`, `scene-drafter`, plus the engines they wrap (`story-dossier-cascade`, `chapter-writer-7step`, `chapter-word-counter`).
- **MVP-bodied (working spec, designed to be deepened against a real book):** `naming-mechanic`, `between-scenes-crew`, and the audit-phase inspectors (`grammar-mechanic`, `crutch-inspector`, `pacing-inspector`, `reader-simulator`, `payoff-auditor`).

Every skill is runnable today; the MVP-bodied ones will produce sharper output as you iterate on them in a real project.

## Color Conventions

- **Purple** skills do creative/generative work (`story-engineer`, `character-lead`, `world-engineer`, `naming-mechanic`, `scene-drafter`, `between-scenes-crew`).
- **Amber** skills do judgment/inspection work (`style-auditor`, `craft-editor`, the four audit panels, all audit-phase inspectors, `orchestrator`).

## Files Produced Per Book

- `theme/active.yaml` — the chosen world and its 22 substitution labels
- `dossier.md` — 17-section EAW output
- `scene-outline.md` — scene-by-scene plan
- `payoffs.md` — setup/payoff pairs
- `tension-curve.md` — target tension per scene
- `telemetry.md` — word count and pacing targets
- `interiority/<character_name>.md` — one per major character
- `ledger/world-state.yaml` — the world-state ledger
- `voice-anchor.md` — style samples and rules
- `crutch-list.md` — patterns to avoid
- `name-list.md` — cast roster
- `manuscript/chapter-NN-scene-NN.md` — one per scene
- `running_summary.md` — rolling memory; one block per finished scene (narrative-physics status, dangling threads, body-language tally), read by the loop's Gather and Repetition steps
- `editing_reports/report_*.md` — per-scene editing reports (repetition / continuity / craft)
- `editing_reports/audit_chapter-NN-scene-NN.md` — per-scene audit-panel results
- `run-log.md` — running log of scenes, breaks, calls
- `gate-check.md` — Setup-phase checklist outcomes
- `final-pass-flags.md` — Audit-phase inspection results

## Disclosure

Per the author's standing practice, the front matter of any book produced with this machine carries: "This book was written with author-directed AI tools."
