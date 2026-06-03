---
name: naming-mechanic
description: Generate the cast name list for a novel from period/region-appropriate pools, with explicit exclusion of AI-cluster names (no Marcus Chen, no Whitfield, no Ashford). ALWAYS use this skill in the setup phase when invoked by orchestrator, or when the user says "name the characters," "pick names," "give me a cast list."
---

# Naming Mechanic

> **Theme runtime.** Read `theme/active.yaml` before producing user-visible output. Substitute every `[token]` in this skill's prose with the value from that file. If a token is missing from `active.yaml`, fall back to the value in `themes/f1/theme.yaml`. If `theme/active.yaml` itself is absent, defer to the orchestrator (which dispatches `theme-interview`).

Generate the cast name list for this manuscript from period-, region-, and ethnicity-appropriate pools, with explicit exclusion of AI-cluster names and cross-checking against the author's prior books. Produces `name-list.md` at project root, one row per character.

## Inputs

- `book-order.md` — fields: `genre`, `subgenre`, `setting`, `period`, `region`, optionally any ethnicity / cultural notes in the pitch fields.
- `dossier.md` (if Story Engineer has run) — character roster with roles and any name commitments the author already made.
- `scene-outline.md` (if available) — to confirm which characters appear on-page vs. are referenced only.
- The author's prior published books (if listed in book-order's `voice_reference` or stated separately) — used to avoid name reuse within the same universe.

## Output

`name-list.md` at the project root. One row per character. Markdown table with these columns:

| role | first_name | surname | rationale | confidence |
|---|---|---|---|---|

- **role**: the character's narrative role (protagonist / antagonist / love interest / mentor / sister / shopkeeper / etc.). Match the dossier's character roster.
- **first_name** and **surname**: chosen names. Surname may be blank for characters who don't need one (first-name-only minor roles).
- **rationale**: one phrase explaining the choice — usually "common in [region/period]" or "evokes [character trait]" or "family connection to [other character]." Keep it short.
- **confidence**: `high` / `medium` / `low`. Low confidence is a signal for the author to confirm or override.

Frontmatter at the top of `name-list.md`:

```yaml
---
basis: parish records / regional census / period source / author input
era: <e.g., Regency 1813>
region: <e.g., Derbyshire, England>
exclusions_checked: true
prior_works_cross_check: <list of titles checked, or "n/a">
---
```

## Procedure

1. Read `book-order.md`. Pull `genre`, `subgenre`, `period`/`era` if present, region/setting, ethnicity or cultural cues, and `voice_reference` titles (for prior-works cross-check).
2. Read `dossier.md` if present. Build the full character roster: name-required characters (POV, named on-page) vs. role-only (referenced but unnamed).
3. Select the name pool per character based on era / region / ethnicity:
   - **Period English fiction (Regency / Victorian / Georgian)**: pull from parish records and gentry name conventions of the era.
   - **Contemporary US/UK**: pull from regional census name distributions appropriate to the character's age cohort (a character born in 1985 should have a name plausible for that birth year, not 2025).
   - **International / cross-cultural cast**: pull from regional naming conventions for each character's stated background. Honor distinctive patterns (patronymics, surname-first order, naming days) where they apply.
   - **Genre-typed (fantasy, sci-fi)**: invent or adapt per the world rules in `dossier.md` and the `world-state.yaml` setting block, but flag invented names with `confidence: medium` and let the author lock them in.
4. Apply the AI-cluster exclusion list. The hard exclusions for English-language manuscripts include but are not limited to:
   - **First names**: Marcus, Sarah, Elena, Maya, Aria, Lyra, Ethan, Aiden, Jayden, Nolan, Sebastian, Hudson, Kai.
   - **Surnames**: Chen, Whitfield, Ashford, Sterling, Blackwood, Thornton, Hawthorne, Pemberton, Caldwell.
   - **Combined patterns**: any pairing of a one-syllable Anglo first name with a place-evoking surname ("Cole Sterling," "Reid Whitfield") unless the author explicitly chose it.
   Expand the exclusion list per genre as you go. When in doubt, choose a name that would not appear in a recent AI-generated novel ad.
5. Cross-check against the author's prior books in the same universe. If a name appears in a prior title and this is a new universe, mark it as a reuse candidate to flag for the author rather than auto-rejecting (the author may be deliberately re-using).
6. Write `name-list.md` with the frontmatter and table.
7. Report back to the [orchestrator] with: total characters named, count by confidence level, and any unresolved gaps.

## Confidence Reporting

- **high**: pulled from a verifiable period/region source; passes all exclusions; not a prior-book conflict.
- **medium**: invented (fantasy/sci-fi) or chosen by judgment when the source pool was thin; or a prior-book reuse the author may want to revisit.
- **low**: hard gaps (no source pool available, multiple candidates with no clear best, character role too vague to anchor a name). These ALWAYS surface at [gate-check] for author confirmation.

## Out of Scope (Deferred)

- Automated ingestion of historical name databases — for now, the model uses its training knowledge of period naming conventions and the AI-cluster exclusion list. A future version may load curated CSV name pools.
- Phonetic distinctiveness checking across the cast (no two characters with confusable first letters or sounds) — desirable but adds complexity; deferred to a follow-up.
