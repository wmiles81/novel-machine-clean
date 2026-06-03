# Book-Order Intake Contract

The Team Principal honors a two-tier intake: HARD-REQUIRED fields must be filled before
Garage runs; SOFT-OPTIONAL fields can be left bracketed and either inferred by the Garage
skills or kicked back at scrutineering.

## Hard-required (Team Principal stops if bracketed)

- `working_title`
- `genre`
- `length_target`
- `hook`
- `audience`

Rationale: these five drive every Garage skill's first prompt. Without them the
Story Engineer cannot select a beat sheet, the Style Auditor cannot scope the
voice anchor, and the Naming Mechanic cannot pick a period/region pool.

## Soft-optional (Garage will fill or scrutineering will kick back)

- `subgenre`
- `series_position`
- `deadline`
- `comp_titles`
- `voice_reference`
- Every "Required Payoffs" entry
- Every other bracketed field not listed as hard-required

Rationale: these can be inferred from the hard-required five with author confirmation,
or surfaced as gaps at scrutineering.

## Scrutineering disposition for soft-optional gaps

For each soft-optional gap, Garage skills produce a proposed value with a confidence
note (high / medium / low). The author confirms at scrutineering. Low-confidence
gaps that the author declines to confirm are kicked back for manual fill before Race.
