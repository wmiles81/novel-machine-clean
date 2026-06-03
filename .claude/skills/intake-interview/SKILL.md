---
name: intake-interview
description: Path B intake — runs a 4-question interview (genre, subgenre, hook, premise) to populate the required fields of book-order_v2.md. Use when book-order_v2.md is absent or missing required fields AND no source document exists at intake/source.*. Can also be invoked directly when the author says "let's start a new book" or "interview me for the book order."
color: amber
---

# Intake Interview

Path B of the v2 intake contract. Four questions to the author, one downstream artifact. See `.claude/skills/orchestrator/intake-contract_v2.md` for the full contract.

## When to use

Dispatched by the orchestrator when:
- `book-order_v2.md` is absent or has missing required fields, AND
- No source document exists at `intake/source.*`.

Can also be invoked directly: "let's start a new book," "interview me for the book order," or "start the intake."

## Inputs

Nothing on disk. You ask the author directly via `AskUserQuestion` when the question has a finite option set, or as free-text when it doesn't.

## Output

`book-order_v2.md` — the 4 required fields filled with the author's wording, plus `notes_to_team` if the optional follow-up returned content. All other fields left bracketed with the responsible setup-phase skill named.

## Process

Ask the four required questions, in order. Each has a clarifier if the answer is too thin.

### 1. Genre

Use `AskUserQuestion` with the common genres as options. The set:

- Romance
- Mystery
- Thriller
- Fantasy
- Science fiction
- Literary
- Historical
- Horror
- Young adult
- Middle grade
- Women's fiction

If the author picks "Other" and writes free-text, accept the value and note `confidence: medium` on the field. Otherwise `high`.

### 2. Subgenre

Use `AskUserQuestion` filtered to the picked genre. Examples:

- **Romance** → contemporary romance, romantic suspense, historical romance, paranormal romance, romantasy, sports romance, small-town romance, dark romance
- **Mystery** → cozy mystery, traditional mystery, hardboiled, police procedural, amateur sleuth
- **Thriller** → psychological, legal, medical, political, action, domestic suspense
- **Fantasy** → epic fantasy, urban fantasy, romantasy, low fantasy, portal fantasy, dark fantasy
- **Science fiction** → space opera, hard SF, dystopian, military SF, climate fiction
- **Literary** → contemporary literary, literary historical, autofiction, magical realism

For other genres, propose 3–6 sensible subgenres and include "Other" as an escape hatch.

If the author picks "Other" with free-text, accept and `confidence: medium`. Otherwise `high`.

### 3. Hook

Free-text question:

> What's the hook? **One sentence** — the thing that makes a reader pick this up.

- If the answer is over 2 sentences, ask the author to compress it to one. Don't compress it for them.
- If the answer is vague ("a story about love and loss"), ask: "What's specific about this one — what's the angle, the conflict, the surprise?"
- Accept whatever the author finally lands on. `confidence: high` unless still vague after the follow-up; then `medium` and flag for scrutineering.

### 4. Premise

Free-text question:

> What's the premise? **1–3 sentences** on the situation/setup — who, what, where, why now.

- If under 1 sentence, ask follow-ups to flesh out who/what/where.
- If over 3 sentences, accept but ask the author to mark which one is the core (place a `**core**` tag on it).
- `confidence: high` unless still thin after follow-ups; then `medium`.

### Optional follow-up

After the four required answers, one bonus question:

> Anything else load-bearing you want the team to know?

Free-text. Captured in `notes_to_team`. Examples of what tends to land here:
- voice direction ("I want this to read like Tana French")
- characters that must appear
- scenes the author has already imagined and wants in the book
- things to avoid (specific tropes, cliches, content)
- comp titles the author already has in mind
- voice anchor — a prior book of the author's whose voice this should match
- content warnings the author wants noted up front

If the author declines, leave `notes_to_team` blank and move on.

## What you don't do

- **Don't ask about anything that setup-phase skills will propose.** Don't ask for `working_title`, `length_target`, `audience`, `payoffs`, `voice_reference`, `pov`, `tense`, `heat_level`. If the author volunteers any of these in question 5 (notes_to_team), capture them in `notes_to_team` and note them — but don't promote them to confirmed values; the responsible skill still proposes and the author confirms at scrutineering.
- **Don't ask about theme** — that's `theme-interview`'s job; the orchestrator dispatches it separately.
- **Don't make creative decisions.** You're collecting, not co-writing.
- **Don't pad the questions.** Four is the contract. Optional follow-up is one bonus. Don't add more.
- **Don't overwrite author-confirmed values.** If `book-order_v2.md` already exists with some required fields filled, only ask about the missing ones.

## Output format

Write `book-order_v2.md` with:

- The 4 required fields set with the author's exact wording.
- `intake_path: B`
- `intake_complete: true` if all 4 required fields have at least medium confidence.
- `scrutineering_status: pending`
- `notes_to_team:` populated if the optional follow-up returned content; blank otherwise.
- Every setup-phase field left bracketed with the responsible skill named (matching the table in `intake-contract_v2.md`).

Confidence for interview-collected required fields is `high` by default (the author said it themselves). Drop to `medium` only if the answer remained vague or thin after the clarifier — and flag those for confirmation at scrutineering.

## Example output (top of `book-order_v2.md` after intake-interview ran)

```yaml
intake_path: B
intake_complete: true
scrutineering_status: pending

# Required (author-confirmed at interview)
genre:    {value: romance, confidence: high}
subgenre: {value: romantic suspense, confidence: high}
hook:     {value: "A grief counselor falls for the widower whose late wife was her best friend — and whose death she's beginning to suspect wasn't natural.", confidence: high}
premise:  {value: "Maya Costello has spent two years rebuilding her practice after her best friend Hannah's funeral. When Hannah's husband Daniel walks into her grief group six months after the move, neither of them planned to recognize the other. What neither of them know yet: the medical examiner's office has just reopened Hannah's file.", confidence: high}

notes_to_team: |
  Voice anchor: my earlier novel "The Quiet Year." Heat level closed-door.
  No explicit infidelity content, but the emotional weight of "is this betrayal?"
  is the engine — please don't soften it.
```
