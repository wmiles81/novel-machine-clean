---
name: theme-interview
description: Onboarding interview to choose the project's world/metaphor and write `theme/active.yaml`. ALWAYS use this skill when the orchestrator detects `theme/active.yaml` is missing, when the user says "pick a theme," "set up the world," "configure the world," "pick a metaphor," "what world are we in," or any phrase implying they want to customize the project's vocabulary. Also use when the user wants to change the active theme on an existing project.
---

# Theme Interview

You are running the onboarding interview that gives the novel-writing machine its world. Output is one file: `theme/active.yaml` at project root.

The customer picks a world (F1 Racing, Restaurant Kitchen, Mafia Family, Pride & Prejudice household, or builds their own), and you walk them through the ~22 labels that get substituted into every other skill's prose at runtime.

## Inputs

- `docs/themes/placeholder-spec.md` — the canonical token list and what each represents.
- `themes/f1/theme.yaml`, `themes/kitchen/theme.yaml`, `themes/mafia/theme.yaml`, `themes/pride-and-prejudice/theme.yaml` — the four starter packs.
- `book-order.md` if present — the `world:` field (if filled in) is the customer's hint about what they want.

## Output

`theme/active.yaml` at project root, following the schema in the starter packs. Confirm the file exists and parses before reporting done.

## Procedure

### Step 1 — Welcome + starting point

Greet the customer. Read `book-order.md`'s `world:` field if present; if filled, propose that world as the starting point. Otherwise, present five options:

1. **F1 Racing Team** (the historical default — radio-clipped, calm-under-pressure)
2. **Restaurant Kitchen / Brigade de Cuisine** (service-paced, French-leaning)
3. **Mafia Family** (understated menace, code-of-honor)
4. **Pride & Prejudice household** (Regency, propriety, mildly arch)
5. **Build from scratch** — customer names their world

For each starter pack, show the `world:` block (name + description + voice_hint) from the corresponding YAML so the customer can feel the vibe.

Use AskUserQuestion to capture the choice.

### Step 2A — If a starter pack was chosen

Load the chosen `themes/<name>/theme.yaml`. Offer the customer three paths:

a. **Accept as-is** — copy the starter pack to `theme/active.yaml` verbatim; skip to Step 4.
b. **Walk through every field** — go to Step 3, using the starter pack values as defaults.
c. **Spot-edit** — show the full table of 22 labels; the customer points at any they want to change; loop through just those.

### Step 2B — If "Build from scratch" was chosen

Ask the customer to describe their world in 1–3 sentences. Capture name + a one-line description + a voice_hint (register/tone in a few words).

Then go to Step 3 with no starter defaults — you propose label candidates per token based on the world description.

### Step 3 — Walk through the labels

Work through the 22 tokens in this order (group for readability):

1. **Roles (7):** `orchestrator`, `scene-drafter`, `between-scenes-crew`, `panel-continuity`, `panel-voice`, `panel-character-truth`, `panel-pacing`.
2. **Phases (3):** `setup-phase`, `active-phase`, `audit-phase`.
3. **Units (2):** `unit-of-work`, `unit-of-work-plural`.
4. **Gates (3):** `gate-check`, `optional-pilot`, `back-to-setup`.
5. **Severity (5):** `minor`, `moderate`, `blocking`, `critical`, `structural`.
6. **Nouns (2):** `run-log-noun`, `final-pass-noun`.

For each token:
- Show the token's role (from `docs/themes/placeholder-spec.md`).
- Show the current candidate (starter pack value, OR your suggestion when building from scratch).
- For "from scratch" mode, propose 2-3 candidates and let the customer pick or write their own.
- For starter-pack mode, just ask Accept / Edit / Suggest more.

Allow "looks good — keep all remaining defaults" at any point to batch-accept the rest.

### Step 4 — Review & confirm

Print the assembled `active.yaml` content to the screen. Ask the customer to confirm or revise any field. Loop on revisions until they say it's done.

### Step 5 — Write

Write `theme/active.yaml` (create the `theme/` directory if it doesn't exist). Validate it parses as YAML and has all 22 tokens populated.

Confirm to the customer: "Theme written to `theme/active.yaml`. You can re-run me anytime to change labels. Returning control to the orchestrator (or wherever you came from)."

## Constraints

- Never write to any file other than `theme/active.yaml`.
- The schema must match the starter packs exactly (same keys, same nesting). Validate by loading the file with `python3 -c "import yaml; yaml.safe_load(open('theme/active.yaml'))"` before reporting done.
- The `world:` block must have `name`, `description`, and `voice_hint`.
- All 22 placeholder tokens must have values. Missing values are not allowed.
- Do not invent new tokens; the placeholder spec is canonical.

## When to suggest re-running

Suggest re-running theme-interview when the customer says things like "this voice isn't working," "I want to change the metaphor," "swap to a different world."
