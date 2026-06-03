# Book-Order Intake Contract (v2)

The earlier `intake-contract.md` is retained at its original path for history. This v2 governs how `book-order_v2.md` is populated and what must be present before Garage runs.

## Two intake paths, one downstream artifact

```
PATH A: intake/source.{md,txt,docx,pdf}  →  intake-analyzer skill  ──┐
                                                                      │
PATH B: intake-interview skill (4-question)  ──────────────────────-──┼──→  book-order_v2.md  →  Garage
                                                                      │
PATH C: author fills book-order_v2.md directly  ─────────────────────-┘
```

`book-order_v2.md` is the OUTPUT of intake when Path A or B was used, or the INPUT when the author authored it directly. All three paths converge on the same artifact shape.

## Required (4 fields)

- `genre`
- `subgenre`
- `hook` — one-sentence elevator pitch
- `premise` — situation/setup, 1–3 sentences

These four are the minimum that lets every Garage skill take its first step:

- **Story Engineer** cannot select a beat sheet without genre + subgenre.
- **Style Auditor** cannot scope the voice anchor without genre.
- **Character Lead** cannot build the cast without hook + premise.
- **Naming Mechanic** cannot pick a period/region pool without genre + subgenre + premise.

## Not required at intake

Everything previously "soft-optional" is now explicitly the responsibility of a named setup-phase skill:

| Field | Proposed by | When |
|---|---|---|
| `working_title` | story-architect | when there's enough material; placeholder OK until then |
| `length_target` | story-engineer | from genre conventions + comp titles |
| `audience` | story-engineer | from genre + subgenre + comps |
| `comp_titles` | author-supplied; otherwise market-research or comp-title-analyst | at first scrutineering |
| `voice_reference` | style-auditor | asks if not supplied |
| `pov`, `tense`, `heat_level`, `content_warnings` | story-engineer | at first scrutineering |
| Required payoffs (×3+) | story-dossier-cascade | names them as part of the 17-section dossier; intake-analyzer may have proposed from source |
| `series_position` | story-architect | at first scrutineering |
| `brand_notes` | story-architect | at first scrutineering |

## Orchestrator behavior

On first invocation:

1. Look for `book-order_v2.md` (preferred) or `book-order.md` (legacy).
   - Present with the 4 required fields filled → proceed to Garage.
   - Present but required fields missing → source detection (step 2).
   - Absent → source detection (step 2).

2. Source detection:
   - File at `intake/source.{md,txt,docx,pdf}` exists → dispatch `intake-analyzer`.
   - No source file → dispatch `intake-interview`.

3. Either intake skill writes or updates `book-order_v2.md`.

4. Re-check required fields. If still incomplete, surface to author and stop.

5. Note in `gate-check.md` which setup-phase fields will be proposed by which skill, with the skill name as the responsible party.

## What still kicks the run back

- Any of the 4 required fields still bracketed after intake.
- `theme/active.yaml` absent — orchestrator dispatches `theme-interview` first (unchanged from v1).
- Source document exists at `intake/source.*` but is empty or unparseable (Path A failure).

## Scrutineering for now-deferred fields

At scrutineering, setup-phase skills present their proposed values with confidence (high / medium / low). The author confirms or edits. Low-confidence proposals the author declines to confirm get kicked back for explicit fill before Race.

The mechanism is unchanged from v1; what changes is the population of which fields go through this loop. The 4 required fields skip scrutineering (they're already author-confirmed at intake); everything else passes through.

## What v2 retires

- Required payoffs at intake — moved to dossier-cascade ownership.
- Required `audience` at intake — moved to story-engineer ownership.
- Required `length_target` at intake — moved to story-engineer ownership.
- Required `working_title` at intake — moved to story-architect ownership.
- The "fill bracketed fields by inference" disposition for required intake fields — there's nothing to infer at intake now; required fields come from the author (Path B/C) or the source document (Path A) only.
