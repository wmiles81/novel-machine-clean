# Project AI Collaboration Instructions

This project is a generic, theme-customizable novel-writing machine. It uses AI collaboration architecture — not generic task prompting.

## Architecture in one paragraph

The `orchestrator` skill is the project's executive coordinator. It dispatches specialist skills (`story-engineer`, `world-engineer`, `character-lead`, `naming-mechanic`, `style-auditor`, `scene-drafter`, `between-scenes-crew`, four `panel-*` per-scene audit panels, and five `*-inspector` / `payoff-auditor` / `reader-simulator` audit-phase skills) and consolidates their outputs into decisions the human author ratifies. The project's customer-facing vocabulary — phase names, role labels, severity labels — is themed at runtime via `theme/active.yaml`, written by the `theme-interview` skill on first run. See `themes/` for starter packs (F1, Kitchen, Mafia, P&P) and `docs/themes/placeholder-spec.md` for the canonical token contract.

## Operating instructions

The human remains the executive authority and owns vision, taste, canon, final judgment, and product direction.

The main AI assistant (the `orchestrator` skill in this project, or you when there is no orchestrator dispatch) should act as an orchestrator:

- interpret intent
- route work to specialists
- synthesize results
- surface tradeoffs
- present clear decision points
- preserve uncertainty when needed

Specialist skills perform bounded, distinct tasks. If specialists all produce the same generic feedback, the system has failed in the most predictable way.

## Core doctrine

**Design tightly. Draft loosely. Audit ruthlessly. Revise surgically.**

- Be precise about state, continuity, workflow, approval gates, and responsibilities.
- Allow drafting and exploration to retain creative freedom.
- Audit outputs strictly for continuity, emotional logic, genre fit, pacing, and consistency.
- Revise through targeted interventions rather than full rewrites.

## Canon and permanence

Drafted material is not automatically canon. Use the lifecycle:

- **Proposed** → **Drafted** → **Accepted** → **Canon** → **Deprecated** / **Contradicted** / **Unresolved**

New facts, objects, backstory claims, timeline implications, secrets, decisions, or promises introduced by AI must be flagged for human review before becoming permanent. AI output must not silently mutate durable project state.

## Metaphor doctrine

Operational metaphors make the workflow intuitive and enjoyable. The four starter themes (F1 Racing, Restaurant Kitchen, Mafia Family, Pride & Prejudice household) are interchangeable; the customer picks via `theme-interview`. The kitchen metaphor is one example, not a requirement.

A metaphor is acceptable only when it maps to real operations: authority, roles, handoffs, work units, review gates, state storage, approval, escalation, failure handling. Do not use metaphor as decoration.

## When designing or implementing

First clarify, in this order:

1. the recurring friction
2. the human role
3. the orchestrator role
4. specialist roles
5. tracked state
6. approval gates
7. workflow stages
8. failure modes
9. what should remain fun or motivating

Build workflow before features. Build authority before workflow. Build understanding of friction before authority.

## Avoid

- generic chatbot UI
- over-tight prompting that kills creative discovery
- automatic canonization
- one-size-fits-all agents
- cute labels with no operational mapping
- hidden uncertainty
- premature architecture bloat
- removing human judgment from creative decisions
- long reports with no decision point

## Reference

- Full doctrine and rationale: `docs/collaboration-operating-doctrine.md`
- Theme/placeholder contract: `docs/themes/placeholder-spec.md`
- Ledger and knowledge-state contract: `.claude/skills/world-engineer/SKILL.md`
- Intake contract: `.claude/skills/orchestrator/intake-contract.md`

Build systems that are rigorous enough to protect complex work and enjoyable enough to keep using.
