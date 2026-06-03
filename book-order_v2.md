# Book Order (v2)

> Populated by `intake-analyzer` from `intake/source.md`. Required fields filled with high confidence; setup-phase fields the author named in the source are also populated (with `author_supplied: true`). Setup-phase fields the author did not address are left for the responsible skill to propose at scrutineering.

## Status

```yaml
intake_path: A
intake_complete: true
scrutineering_status: pending
```

## Source

```yaml
source_type: treatment
source_path: intake/source.md
source_summary: |
  A one-page treatment for a Pacific Northwest literary thriller with a load-bearing
  romance in the back third. Protagonist Sarah Kowalski returns to her hometown of
  Coldwater after losing her FBI career to a bad-shoot review; the first wildfire of
  the season starts the night she arrives. The fire chief — Daniel Reyes, a man she
  knew once at Quantico — needs an investigator. So does the FBI: their best arson
  lead is Sarah's former mentor Marcus Anders. Three set-pieces are sketched: the
  interview at Marcus's cabin, the night the fire reaches Daniel's road, and the
  staging-area confrontation where Marcus knows exactly what Sarah will and won't
  do because he taught her. The author specifies fire-as-character, closed-door
  heat, no "mentor was secretly evil" reveal, and that Daniel's past lands without
  redemption-arc cliché.
```

## Required (intake-filled)

```yaml
genre:
  value: literary thriller
  confidence: high
  evidence: "Audience section: 'people who buy literary thrillers with a romance load-bearing in the back third'; comp titles Tana French + Lisa Unger"
  note: |
    The author markets this as literary thriller rather than romantic suspense.
    The romance is structurally load-bearing but not the genre label.

subgenre:
  value: small-town / Pacific Northwest noir
  confidence: high
  evidence: "Setup: Coldwater, Washington; fire motif; comps include Tana French ('rural noir' implied)"

hook:
  value: |
    When her former mentor turns out to be the arsonist she's been hunting, a
    disgraced ex-FBI investigator must choose between justice and the fire chief
    who's hiding his own past.
  confidence: high
  evidence: "Pitch section: explicit one-line pitch as written by the author"

premise:
  value: |
    Sarah Kowalski returns to Coldwater, Washington, after losing her FBI career
    to a bad-shoot review board. She intends to finalize the sale of her grandmother's
    house and disappear into private security work in Seattle. She arrives the night
    the first wildfire of the season starts above the ridge. The fire chief — Daniel
    Reyes, a man she knew briefly at Quantico ten years ago before he washed out —
    needs an investigator. So does the FBI: their best arson lead is Marcus Anders,
    the man who trained her.
  confidence: high
  evidence: "Setup section, paragraphs 1-3"
```

## Notes to the Team (from source)

```yaml
notes_to_team: |
  Hard mandates from the author (preserve verbatim, do not soften):

  1. The fire is a character; please preserve that. The town's relationship with
     the fires is older than either protagonist.
  2. No "mentor was secretly evil the whole time" reveal. Marcus's slide into
     arson has a specific origin that the investigation surfaces; the tragedy is
     that he is, in some way still, the man Sarah loved.
  3. Daniel's past must land without redemption-arc cliché. He's not absolved;
     he's seen.
  4. Sarah's professional shame is real. The bad-shoot wasn't a frame-up. She's
     not innocent; she's recovered.
  5. The romance should earn its closing kiss by being a choice both characters
     could have refused.
  6. Closed-door heat — sex offstage. The emotional weight is the engine; do
     not soften it.
```

---

## Setup-phase fills

Author-supplied items below have `author_supplied: true` and `confidence: high` — they are not subject to setup-phase proposal, only scrutineering confirmation. Bracketed entries below remain for the named skill to propose.

### Identity (story-architect)

```yaml
working_title:
  value: Coldwater
  confidence: high
  author_supplied: true
  evidence: "source document title: 'Coldwater — Treatment'"

series_position:
  status: bracketed
  proposed_by: story-architect
  evidence: not addressed in source
```

### Scope (story-engineer)

```yaml
length_target:
  value: 90000
  confidence: high
  author_supplied: true
  evidence: "Notes section: 'I'm imagining 90K words'"

audience:
  value: |
    Readers of Tana French and Lisa Unger — people who buy literary thrillers with
    a romance load-bearing in the back third. Not for cozy mystery readers; violence
    is on-page and moral weight is the point.
  confidence: high
  author_supplied: true
  evidence: "Audience section, verbatim"

comp_titles:
  value:
    - Tana French
    - Lisa Unger
  confidence: high
  author_supplied: true
  evidence: "Audience section: 'For readers of Tana French and Lisa Unger'"
  note: |
    Author named authors, not specific titles. story-engineer should propose 2-3
    specific titles per author at scrutineering for comp_title_analyst use.
```

### Voice (style-auditor)

```yaml
voice_reference:
  value: The Quiet Year
  confidence: high
  author_supplied: true
  evidence: "Voice anchor section: 'My earlier novel The Quiet Year'"
  note: |
    style-auditor will need to locate the author's manuscript or published copy
    of The Quiet Year to extract the voice anchor.
```

### Craft constraints (story-engineer)

```yaml
pov:
  value: third-limited, alternating Sarah and Daniel
  confidence: high
  author_supplied: true
  evidence: "Notes section: 'POV is third-limited, alternating Sarah and Daniel, past tense'"

tense:
  value: past
  confidence: high
  author_supplied: true
  evidence: "Notes section: same passage as above"

heat_level:
  value: closed-door
  confidence: high
  author_supplied: true
  evidence: "Voice anchor section: 'Closed-door heat level — sex offstage'"

content_warnings:
  value:
    - on-page violence (arson, confrontation with armed antagonist, fire injuries)
    - moral injury / professional shame (Sarah's bad-shoot backstory)
    - betrayal-by-mentor
  confidence: medium
  evidence: "Audience section: 'violence is on-page and moral weight is the point'; Setup: bad-shoot backstory; set-piece 3: armed confrontation"
```

### Required payoffs (proposed by intake-analyzer; canonical naming by story-dossier-cascade)

```yaml
proposed_payoffs:
  - id: pp_1
    value: |
      The pull of believing a mentor over evidence — and the cost of stopping.
      The reader should feel Sarah's resistance to seeing Marcus clearly, and
      the specific moment that resistance breaks.
    confidence: high
    evidence: "What I want readers to feel, item 1, verbatim"

  - id: pp_2
    value: |
      Daniel's past lands without redemption-arc cliché. He is not absolved;
      he is seen. The reader should feel the difference.
    confidence: high
    evidence: "What I want readers to feel, item 2, verbatim"

  - id: pp_3
    value: |
      Sarah's professional shame is real and earned. The bad-shoot wasn't a
      frame-up. The reader should feel her recovery as recovery, not exoneration.
    confidence: high
    evidence: "What I want readers to feel, item 3, verbatim"

  - id: pp_4
    value: |
      The romance earns its closing kiss by being a choice both characters
      could have refused. The reader should be able to imagine the version
      where they walk away — and feel the cost of that not happening.
    confidence: high
    evidence: "What I want readers to feel, item 4, verbatim"

  - id: pp_5
    value: |
      The fire as a sustained character presence — the town's relationship
      with the fires is older than either protagonist. Reader should feel
      the fire as ongoing, not as set-dressing.
    confidence: medium
    evidence: "Notes section: 'The fire is a character; please preserve that.'"
```

### Brand fit (story-architect)

```yaml
brand_notes:
  status: bracketed
  proposed_by: story-architect
  evidence: not addressed in source
```

---

## Set-pieces flagged in source (story-engineer to integrate into scene-outline)

```yaml
set_pieces:
  - id: sp_1
    summary: |
      The interview at Marcus's cabin. Sarah goes alone, intending to clear him.
      He's funny and warm, exactly the man she remembers. She leaves convinced.
      Then she finds an arson timeline taped to the inside of his pantry door.
    confidence: high
    evidence: "Three set-pieces, item 1, verbatim"

  - id: sp_2
    summary: |
      The night the fire reaches Daniel's road. They evacuate together with the dog.
      Daniel tells her about the man who died on his last fire as a smoke jumper —
      a man whose death the official report misrepresented. She tells him about Marcus.
    confidence: high
    evidence: "Three set-pieces, item 2, verbatim"

  - id: sp_3
    summary: |
      The confrontation at the staging area. Marcus, with a gas can. The fire is
      already moving. Sarah has her sidearm. Daniel is twenty yards away and unarmed.
      Marcus knows exactly what Sarah will and won't do, because he taught her.
    confidence: high
    evidence: "Three set-pieces, item 3, verbatim"
```
