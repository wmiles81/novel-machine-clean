# Ledger Contract Repair, Intake Reconciliation, and Garage-Blocking Stubs Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Close the knowledge-state leak in the ledger query, tighten the ledger validator to enforce its contract, reconcile the inconsistent book-order intake policy, and replace the three Garage-blocking stub skills (Style Auditor, Stewards, Pit Crew) with minimum viable specs that can actually run the pipeline end-to-end.

**Architecture:** Three independent workstreams in priority order. (1) Ledger contract: fix the `scene_index` `-1` fallback so malformed IDs hard-fail instead of leaking facts as "known from the start," then expand the validator to enforce `knowledge_state` entry shape and `scene_\d+` ID format. (2) Intake contract: pick one source of truth for "what fields must be filled before Garage runs," align book-order.md, team-principal/SKILL.md, and README.md to that one rule. (3) Stub replacement: write minimum-viable SKILL.md content for style-auditor, stewards, and pit-crew so the Race phase has the artifacts and gates it depends on. Per-project rule: file edits use the `_v#` versioning convention (no overwrites of existing project files).

**Tech Stack:** Python 3 + PyYAML for ledger scripts. pytest for regression tests. Markdown for skill specs.

---

## File Structure

**Workstream 1 — Ledger contract:**
- Modify: `.claude/skills/world-engineer/scripts/ledger_query.py` (fix `scene_index` to reject malformed IDs)
- Modify: `.claude/skills/world-engineer/scripts/ledger_validate.py` (enforce knowledge_state shape + scene-id regex)
- Create: `.claude/skills/world-engineer/scripts/tests/test_ledger_query.py` (regression for the leak)
- Create: `.claude/skills/world-engineer/scripts/tests/test_ledger_validate.py` (regression for validator coverage)
- Create: `.claude/skills/world-engineer/scripts/tests/fixtures/valid_ledger.yaml`
- Create: `.claude/skills/world-engineer/scripts/tests/fixtures/malformed_ledger.yaml`

**Workstream 2 — Intake contract:**
- Modify: `book-order.md` (per the versioning rule: write to `book-order_v2.md`)
- Modify: `.claude/skills/team-principal/SKILL.md` (write to `SKILL_v2.md` in that directory)
- Modify: `README.md` (write to `README_v2.md`)

> **Versioning rule reminder:** project files are never overwritten. Each "modify" of a project-level file produces `<name>_v<n>.md` alongside the original. New files in the test tree and new skill files are not versioned. After the plan is executed, the author decides which `_v#` becomes canonical.

**Workstream 3 — Stub replacement:**
- Modify (`_v2`): `.claude/skills/style-auditor/SKILL.md`
- Modify (`_v2`): `.claude/skills/stewards/SKILL.md`
- Modify (`_v2`): `.claude/skills/pit-crew/SKILL.md`

---

## Workstream 1: Ledger Contract Repair

### Task 1: Set up the test harness for ledger scripts

**Files:**
- Create: `.claude/skills/world-engineer/scripts/tests/__init__.py` (empty)
- Create: `.claude/skills/world-engineer/scripts/tests/conftest.py`
- Create: `.claude/skills/world-engineer/scripts/tests/fixtures/valid_ledger.yaml`
- Create: `.claude/skills/world-engineer/scripts/tests/fixtures/malformed_ledger.yaml`

- [ ] **Step 1: Verify pytest + PyYAML are available**

Run: `python3 -c "import pytest, yaml; print(pytest.__version__, yaml.__version__)"`
Expected: two version strings, no ImportError. If pytest is missing, run `pip3 install pytest pyyaml` and re-verify.

- [ ] **Step 2: Create empty `__init__.py`**

Create `.claude/skills/world-engineer/scripts/tests/__init__.py` with no content.

- [ ] **Step 3: Create `conftest.py` exposing fixture paths**

```python
# .claude/skills/world-engineer/scripts/tests/conftest.py
from pathlib import Path
import pytest

FIXTURES = Path(__file__).parent / "fixtures"


@pytest.fixture
def valid_ledger_path():
    return FIXTURES / "valid_ledger.yaml"


@pytest.fixture
def malformed_ledger_path():
    return FIXTURES / "malformed_ledger.yaml"
```

- [ ] **Step 4: Create `valid_ledger.yaml` fixture**

```yaml
# .claude/skills/world-engineer/scripts/tests/fixtures/valid_ledger.yaml
meta:
  book_title: Test Book
  generated_from: dossier.md
  schema_version: "0.1"
setting:
  era: Regency, 1813
  geography: Derbyshire, England
  primary_locations: [Pemberley]
  season_start: late autumn
rules: []
characters:
  elizabeth_bennet:
    age: 21
    physical:
      eyes: dark
      hair: dark
      build: slight
  fitzwilliam_darcy:
    age: 28
    physical:
      eyes: grey
      hair: dark
      build: tall
props: {}
knowledge_state:
  - fact: "Darcy proposed at Hunsford"
    known_to: [elizabeth_bennet, fitzwilliam_darcy]
    known_since: scene_17
  - fact: "Wickham eloped with Lydia"
    known_to: [elizabeth_bennet]
    known_since: scene_25
location_state:
  scene_01:
    location: Netherfield ballroom
    present: [elizabeth_bennet, fitzwilliam_darcy]
relationship_state: {}
prop_state: {}
timeline:
  scene_01: 1813-10-14 evening
```

- [ ] **Step 5: Create `malformed_ledger.yaml` fixture (multiple defects)**

```yaml
# .claude/skills/world-engineer/scripts/tests/fixtures/malformed_ledger.yaml
meta:
  book_title: Broken Book
  generated_from: dossier.md
  schema_version: "0.1"
setting:
  era: Regency, 1813
  geography: Derbyshire, England
  primary_locations: [Pemberley]
  season_start: late autumn
rules: []
characters:
  elizabeth_bennet:
    age: 21
    physical:
      eyes: dark
props: {}
knowledge_state:
  - fact: "Darcy proposed at Hunsford"
    known_to: [elizabeth_bennet]
    known_since: Scene_17   # bad casing — must reject
  - fact: "Bingley left for London"
    known_to: [elizabeth_bennet]
    known_since: chapter-03-scene-02   # wrong namespace — must reject
  - fact: "An unattributed rumour"
    known_to: []             # empty audience — warning
    known_since: scene_05
  - fact: "Entry missing known_since"
    known_to: [elizabeth_bennet]
    # known_since absent — must reject
location_state:
  scene_01:
    location: Netherfield ballroom
    present: [elizabeth_bennet]
relationship_state: {}
prop_state: {}
timeline:
  scene_01: 1813-10-14 evening
```

- [ ] **Step 6: Commit**

```bash
git add .claude/skills/world-engineer/scripts/tests/
git commit -m "test(world-engineer): add ledger script test harness and fixtures"
```

---

### Task 2: Write the failing test for the `scene_index` leak

**Files:**
- Create: `.claude/skills/world-engineer/scripts/tests/test_ledger_query.py`

- [ ] **Step 1: Write the failing test**

```python
# .claude/skills/world-engineer/scripts/tests/test_ledger_query.py
import sys
from pathlib import Path

import pytest

SCRIPTS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SCRIPTS))

import ledger_query  # noqa: E402


class TestSceneIndex:
    def test_valid_scene_id_returns_integer(self):
        assert ledger_query.scene_index("scene_17") == 17

    def test_scene_zero(self):
        assert ledger_query.scene_index("scene_0") == 0

    def test_malformed_id_raises(self):
        with pytest.raises(ValueError):
            ledger_query.scene_index("Scene_17")

    def test_wrong_namespace_raises(self):
        with pytest.raises(ValueError):
            ledger_query.scene_index("chapter-03-scene-02")

    def test_non_string_raises(self):
        with pytest.raises(ValueError):
            ledger_query.scene_index(None)


class TestQueryKnownFacts:
    def test_known_fact_visible_at_or_after_known_since(self, valid_ledger_path):
        known = ledger_query.query_known_facts(
            str(valid_ledger_path), "elizabeth_bennet", "scene_17"
        )
        assert "Darcy proposed at Hunsford" in known

    def test_fact_hidden_before_known_since(self, valid_ledger_path):
        known = ledger_query.query_known_facts(
            str(valid_ledger_path), "elizabeth_bennet", "scene_10"
        )
        assert "Darcy proposed at Hunsford" not in known

    def test_character_not_in_known_to_sees_nothing(self, valid_ledger_path):
        known = ledger_query.query_known_facts(
            str(valid_ledger_path), "fitzwilliam_darcy", "scene_30"
        )
        assert "Wickham eloped with Lydia" not in known

    def test_malformed_known_since_does_not_leak(self, malformed_ledger_path):
        # Regression: the -1 fallback used to make every malformed entry
        # visible at scene_01. Skip them silently instead.
        known = ledger_query.query_known_facts(
            str(malformed_ledger_path), "elizabeth_bennet", "scene_01"
        )
        assert known == []

    def test_malformed_current_scene_raises(self, valid_ledger_path):
        with pytest.raises(ValueError):
            ledger_query.query_known_facts(
                str(valid_ledger_path), "elizabeth_bennet", "Scene_17"
            )
```

- [ ] **Step 2: Run tests to confirm they fail**

Run: `cd .claude/skills/world-engineer/scripts && python3 -m pytest tests/test_ledger_query.py -v`
Expected: multiple failures. `test_malformed_id_raises`, `test_wrong_namespace_raises`, `test_non_string_raises`, `test_malformed_known_since_does_not_leak`, and `test_malformed_current_scene_raises` all fail because the current implementation returns `-1` instead of raising.

- [ ] **Step 3: Commit the failing tests**

```bash
git add .claude/skills/world-engineer/scripts/tests/test_ledger_query.py
git commit -m "test(world-engineer): add failing tests for scene_index leak"
```

---

### Task 3: Fix `scene_index` — reject malformed IDs

**Files:**
- Modify: `.claude/skills/world-engineer/scripts/ledger_query.py` → write to `ledger_query_v2.py`

- [ ] **Step 1: Copy current `ledger_query.py` to `ledger_query_v2.py`**

```bash
cp .claude/skills/world-engineer/scripts/ledger_query.py \
   .claude/skills/world-engineer/scripts/ledger_query_v2.py
```

- [ ] **Step 2: Replace `scene_index` and the query loop in `ledger_query_v2.py`**

Replace lines 22–32 (the `scene_index` function) with:

```python
import re

SCENE_ID_PATTERN = re.compile(r"^scene_(\d+)$")


def scene_index(scene_id):
    """
    Convert a scene_id like 'scene_17' to an integer.
    Raises ValueError for any malformed id. The Driver must always
    pass a well-formed scene id; treating malformed ids as 'before
    everything' would silently leak future facts into the current
    scene's knowledge slice.
    """
    if not isinstance(scene_id, str):
        raise ValueError(f"scene_id must be a string, got {type(scene_id).__name__}")
    match = SCENE_ID_PATTERN.match(scene_id)
    if not match:
        raise ValueError(
            f"malformed scene_id {scene_id!r}; expected pattern 'scene_<int>' "
            "(e.g., 'scene_17')"
        )
    return int(match.group(1))
```

Then update `query_known_facts` (lines 35–60 in the original) to skip entries whose `known_since` is malformed rather than letting them through:

```python
def query_known_facts(ledger_path, character, current_scene):
    if not Path(ledger_path).exists():
        print(f"error: ledger not found at {ledger_path}", file=sys.stderr)
        sys.exit(2)

    with open(ledger_path) as f:
        data = yaml.safe_load(f) or {}

    knowledge = data.get("knowledge_state") or []
    current_idx = scene_index(current_scene)  # raises on malformed input

    known = []
    for entry in knowledge:
        if not isinstance(entry, dict):
            continue
        fact = entry.get("fact")
        known_to = entry.get("known_to", []) or []
        known_since = entry.get("known_since")
        if not fact or not known_since:
            continue
        if character not in known_to:
            continue
        try:
            since_idx = scene_index(known_since)
        except ValueError:
            # Malformed known_since in the ledger: do NOT leak. Skip silently
            # (the validator is responsible for flagging it).
            continue
        if since_idx <= current_idx:
            known.append(fact)

    return known
```

- [ ] **Step 3: Point the test harness at `ledger_query_v2`**

In `tests/test_ledger_query.py`, change `import ledger_query  # noqa: E402` to:

```python
import ledger_query_v2 as ledger_query  # noqa: E402
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `cd .claude/skills/world-engineer/scripts && python3 -m pytest tests/test_ledger_query.py -v`
Expected: all tests pass.

- [ ] **Step 5: Commit**

```bash
git add .claude/skills/world-engineer/scripts/ledger_query_v2.py \
        .claude/skills/world-engineer/scripts/tests/test_ledger_query.py
git commit -m "fix(world-engineer): reject malformed scene_id in ledger_query (v2)

Closes the knowledge-state leak where malformed known_since values mapped
to index -1 and surfaced as 'known from the start.' v2 raises ValueError
on the query's current_scene and silently skips malformed ledger entries
(the validator is responsible for surfacing the latter)."
```

---

### Task 4: Write the failing test for validator coverage

**Files:**
- Create: `.claude/skills/world-engineer/scripts/tests/test_ledger_validate.py`

- [ ] **Step 1: Write the failing test**

```python
# .claude/skills/world-engineer/scripts/tests/test_ledger_validate.py
import sys
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SCRIPTS))

import ledger_validate_v2 as ledger_validate  # noqa: E402


class TestValidateValidLedger:
    def test_valid_ledger_has_no_errors(self, valid_ledger_path):
        errors, _ = ledger_validate.validate(str(valid_ledger_path))
        assert errors == []


class TestValidateMalformedLedger:
    def test_malformed_known_since_is_an_error(self, malformed_ledger_path):
        errors, _ = ledger_validate.validate(str(malformed_ledger_path))
        joined = " | ".join(errors)
        assert "Scene_17" in joined or "scene_id" in joined.lower()

    def test_wrong_namespace_known_since_is_an_error(self, malformed_ledger_path):
        errors, _ = ledger_validate.validate(str(malformed_ledger_path))
        joined = " | ".join(errors)
        assert "chapter-03-scene-02" in joined or "scene_id" in joined.lower()

    def test_missing_known_since_is_an_error(self, malformed_ledger_path):
        errors, _ = ledger_validate.validate(str(malformed_ledger_path))
        assert any("known_since" in e for e in errors)

    def test_empty_known_to_is_a_warning(self, malformed_ledger_path):
        _, warnings = ledger_validate.validate(str(malformed_ledger_path))
        assert any("known_to" in w for w in warnings)

    def test_location_state_scene_id_format_enforced(self, tmp_path):
        bad = tmp_path / "bad_location.yaml"
        bad.write_text(
            "meta: {book_title: X, generated_from: d, schema_version: '0.1'}\n"
            "setting: {era: e, geography: g, primary_locations: [], season_start: s}\n"
            "rules: []\n"
            "characters: {p: {physical: {eyes: dark}}}\n"
            "props: {}\n"
            "knowledge_state: []\n"
            "location_state: {Chapter1: {location: X, present: []}}\n"
            "relationship_state: {}\n"
            "prop_state: {}\n"
            "timeline: {}\n"
        )
        errors, _ = ledger_validate.validate(str(bad))
        assert any("location_state" in e and "Chapter1" in e for e in errors)
```

- [ ] **Step 2: Run tests to confirm they fail**

Run: `cd .claude/skills/world-engineer/scripts && python3 -m pytest tests/test_ledger_validate.py -v`
Expected: `ModuleNotFoundError: No module named 'ledger_validate_v2'` — the v2 file does not yet exist.

- [ ] **Step 3: Commit**

```bash
git add .claude/skills/world-engineer/scripts/tests/test_ledger_validate.py
git commit -m "test(world-engineer): add failing tests for validator coverage gaps"
```

---

### Task 5: Expand the validator — write `ledger_validate_v2.py`

**Files:**
- Create: `.claude/skills/world-engineer/scripts/ledger_validate_v2.py`

- [ ] **Step 1: Write the new validator**

Create `ledger_validate_v2.py` with the full content:

```python
#!/usr/bin/env python3
"""
Ledger validator v2. Extends v1 with knowledge_state entry validation
and scene-id format enforcement across knowledge_state, location_state,
relationship_state, prop_state, and timeline.

Usage:
    python3 ledger_validate_v2.py <path-to-ledger.yaml>

Exits 0 if valid, 1 if any errors found.
"""

import re
import sys
import yaml
from pathlib import Path


REQUIRED_TOP_KEYS = [
    "meta", "setting", "rules", "characters", "props",
    "knowledge_state", "location_state", "relationship_state",
    "prop_state", "timeline",
]

REQUIRED_META_KEYS = ["book_title", "generated_from", "schema_version"]
REQUIRED_SETTING_KEYS = ["era", "geography", "primary_locations", "season_start"]

SCENE_ID_PATTERN = re.compile(r"^scene_\d+$")

DYNAMIC_KEYED_BY_SCENE = [
    "location_state",
    "relationship_state",
    "prop_state",
    "timeline",
]


def _check_top_level(data, errors):
    for key in REQUIRED_TOP_KEYS:
        if key not in data:
            errors.append(f"missing top-level key: {key}")


def _check_meta(data, errors, warnings):
    meta = data.get("meta", {}) or {}
    for key in REQUIRED_META_KEYS:
        if key not in meta:
            errors.append(f"meta missing key: {key}")
    if meta.get("book_title") is None:
        warnings.append("meta.book_title is null — set it from book-order.md")


def _check_setting(data, warnings):
    setting = data.get("setting", {}) or {}
    for key in REQUIRED_SETTING_KEYS:
        if key not in setting:
            warnings.append(f"setting missing key: {key}")


def _check_characters(data, errors, warnings):
    chars = data.get("characters", {}) or {}
    if not chars:
        warnings.append("no characters defined yet — Garage incomplete")
    for char_name, char_data in chars.items():
        if not isinstance(char_data, dict):
            errors.append(f"character {char_name} is not a dict")
            continue
        if "physical" not in char_data:
            warnings.append(f"character {char_name} has no physical description")


def _check_knowledge_state(data, errors, warnings):
    entries = data.get("knowledge_state") or []
    if not isinstance(entries, list):
        errors.append("knowledge_state must be a list")
        return
    for i, entry in enumerate(entries):
        loc = f"knowledge_state[{i}]"
        if not isinstance(entry, dict):
            errors.append(f"{loc}: entry must be a mapping")
            continue
        if "fact" not in entry or not entry.get("fact"):
            errors.append(f"{loc}: missing or empty 'fact'")
        if "known_since" not in entry:
            errors.append(f"{loc}: missing 'known_since'")
        else:
            ks = entry.get("known_since")
            if not isinstance(ks, str) or not SCENE_ID_PATTERN.match(ks):
                errors.append(
                    f"{loc}: malformed scene_id in known_since: {ks!r} "
                    f"(expected 'scene_<int>')"
                )
        known_to = entry.get("known_to")
        if known_to is None:
            errors.append(f"{loc}: missing 'known_to' list")
        elif not isinstance(known_to, list):
            errors.append(f"{loc}: 'known_to' must be a list")
        elif len(known_to) == 0:
            warnings.append(f"{loc}: 'known_to' is empty — no character can see this fact")


def _check_scene_keyed_section(data, section_name, errors):
    section = data.get(section_name) or {}
    if not isinstance(section, dict):
        errors.append(f"{section_name} must be a mapping keyed by scene_id")
        return
    for key in section.keys():
        if not isinstance(key, str) or not SCENE_ID_PATTERN.match(key):
            errors.append(
                f"{section_name}: malformed scene_id key {key!r} "
                f"(expected 'scene_<int>')"
            )


def validate(ledger_path):
    errors = []
    warnings = []

    if not Path(ledger_path).exists():
        return [f"FATAL: ledger file not found at {ledger_path}"], []

    with open(ledger_path) as f:
        try:
            data = yaml.safe_load(f)
        except yaml.YAMLError as e:
            return [f"FATAL: YAML parse error — {e}"], []

    if data is None:
        return ["FATAL: ledger is empty"], []

    _check_top_level(data, errors)
    _check_meta(data, errors, warnings)
    _check_setting(data, warnings)
    _check_characters(data, errors, warnings)
    _check_knowledge_state(data, errors, warnings)
    for section in DYNAMIC_KEYED_BY_SCENE:
        _check_scene_keyed_section(data, section, errors)

    return errors, warnings


def main():
    if len(sys.argv) != 2:
        print("usage: ledger_validate_v2.py <path-to-ledger.yaml>")
        sys.exit(2)

    errors, warnings = validate(sys.argv[1])

    if errors:
        print(f"VALIDATION FAILED — {len(errors)} error(s):")
        for e in errors:
            print(f"  ✗ {e}")
    else:
        print("VALIDATION PASSED")

    if warnings:
        print(f"\n{len(warnings)} warning(s):")
        for w in warnings:
            print(f"  ⚠ {w}")

    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
```

- [ ] **Step 2: Run validator tests**

Run: `cd .claude/skills/world-engineer/scripts && python3 -m pytest tests/test_ledger_validate.py -v`
Expected: all 6 tests pass.

- [ ] **Step 3: Run the entire test suite**

Run: `cd .claude/skills/world-engineer/scripts && python3 -m pytest tests/ -v`
Expected: all tests pass (ledger_query + ledger_validate).

- [ ] **Step 4: Manually run the v2 validator against the valid fixture**

Run: `python3 .claude/skills/world-engineer/scripts/ledger_validate_v2.py .claude/skills/world-engineer/scripts/tests/fixtures/valid_ledger.yaml`
Expected: `VALIDATION PASSED` (possibly with no warnings).

- [ ] **Step 5: Manually run the v2 validator against the malformed fixture**

Run: `python3 .claude/skills/world-engineer/scripts/ledger_validate_v2.py .claude/skills/world-engineer/scripts/tests/fixtures/malformed_ledger.yaml`
Expected: `VALIDATION FAILED` with at least three errors mentioning `Scene_17`, `chapter-03-scene-02`, and a missing `known_since`.

- [ ] **Step 6: Commit**

```bash
git add .claude/skills/world-engineer/scripts/ledger_validate_v2.py
git commit -m "feat(world-engineer): add ledger_validate_v2 with knowledge_state + scene_id checks

v2 enforces:
- knowledge_state entries must have fact, known_to (list), known_since
- known_since must match scene_<int>
- location/relationship/prop/timeline keys must match scene_<int>
- warns on empty known_to (unseeable fact)"
```

---

### Task 6: Update the world-engineer SKILL.md to point at v2 scripts

**Files:**
- Modify: `.claude/skills/world-engineer/SKILL.md` → write to `SKILL_v2.md`

- [ ] **Step 1: Read the current SKILL.md to confirm the script references**

Run: `grep -n "ledger_query\|ledger_validate" .claude/skills/world-engineer/SKILL.md`
Expected: at least the `ledger_query.py` reference at line 48; possibly a `ledger_validate.py` reference too.

- [ ] **Step 2: Copy SKILL.md to SKILL_v2.md**

```bash
cp .claude/skills/world-engineer/SKILL.md .claude/skills/world-engineer/SKILL_v2.md
```

- [ ] **Step 3: In SKILL_v2.md, replace every `scripts/ledger_query.py` reference with `scripts/ledger_query_v2.py` and every `scripts/ledger_validate.py` reference with `scripts/ledger_validate_v2.py`**

Use Edit with `replace_all: true` on the SKILL_v2.md file for each rename.

- [ ] **Step 4: Add a one-paragraph note near the top of SKILL_v2.md under a `## Versioning` heading**

```markdown
## Versioning

The ledger helper scripts use the project's `_v#` convention. The active versions
are `ledger_query_v2.py` and `ledger_validate_v2.py`. v1 is retained for history
and must not be invoked — it has a knowledge-state leak (malformed scene IDs
mapped to index -1) and a shallow validator that does not enforce the
`knowledge_state` entry contract.
```

- [ ] **Step 5: Commit**

```bash
git add .claude/skills/world-engineer/SKILL_v2.md
git commit -m "docs(world-engineer): SKILL_v2 points at ledger_query_v2 / ledger_validate_v2"
```

---

## Workstream 2: Intake Contract Reconciliation

The current state has three documents disagreeing:
- `book-order.md:3` — "Anything you leave bracketed will be flagged at scrutineering and either filled by the Garage skills or kicked back to you." (Soft intake.)
- `team-principal/SKILL.md:13` — "If any required field is still bracketed (unfilled), list them to the user and ask them to fill them before you start. Do not proceed with bracketed fields." (Hard intake — but doesn't define which fields are "required.")
- `README.md` — "You don't have to complete every field — anything you leave bracketed is flagged at scrutineering and either filled by the Garage skills or kicked back to you." (Soft intake, matches book-order.md.)

### Task 7: Define the canonical "required to start Garage" field list

**Files:**
- Create: `.claude/skills/team-principal/intake-contract.md`

- [ ] **Step 1: Read book-order.md end-to-end to enumerate every bracketed field**

Run: `grep -nE '\[(your|optional|one-|who is|word|two-three|primary|standalone|[A-Z]).*\]' book-order.md`
Expected: a list of bracketed placeholders by line number. Capture them.

- [ ] **Step 2: Create the intake contract document**

```markdown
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
```

- [ ] **Step 3: Commit**

```bash
git add .claude/skills/team-principal/intake-contract.md
git commit -m "docs(team-principal): define the canonical book-order intake contract"
```

---

### Task 8: Align `book-order.md`, `team-principal/SKILL.md`, and `README.md` to the intake contract

**Files:**
- Modify: `book-order.md` → write to `book-order_v2.md`
- Modify: `.claude/skills/team-principal/SKILL.md` → write to `SKILL_v2.md` in that directory
- Modify: `README.md` → write to `README_v2.md`

- [ ] **Step 1: Copy book-order.md to book-order_v2.md and rewrite the intake paragraph**

```bash
cp book-order.md book-order_v2.md
```

In `book-order_v2.md`, replace the line 3 sentence:

```markdown
> Fill this in before running the machine. Anything you leave bracketed will be flagged at scrutineering and either filled by the Garage skills or kicked back to you.
```

with:

```markdown
> Fill this in before running the machine. Five fields are hard-required and the Team Principal will refuse to start without them: **working_title, genre, length_target, hook, audience**. Anything else you leave bracketed will be proposed by the Garage skills and confirmed at scrutineering, or kicked back if confidence is low. See `.claude/skills/team-principal/intake-contract.md`.
```

Then, mark each hard-required field with `**(required)**` after the field label, and each soft-optional field with `**(optional)**` if it isn't already labeled.

- [ ] **Step 2: Copy team-principal/SKILL.md to SKILL_v2.md and rewrite the bracketed-field rule**

```bash
cp .claude/skills/team-principal/SKILL.md .claude/skills/team-principal/SKILL_v2.md
```

In `SKILL_v2.md`, replace line 13:

```markdown
2. Read `book-order.md` end to end. If any required field is still bracketed (unfilled), list them to the user and ask them to fill them before you start. Do not proceed with bracketed fields.
```

with:

```markdown
2. Read `book-order.md` end to end. Apply the intake contract (`.claude/skills/team-principal/intake-contract.md`):
   - **Hard-required** (working_title, genre, length_target, hook, audience): if any is still bracketed, list them and stop. Do not proceed.
   - **Soft-optional** (every other bracketed field): note them in `scrutineering.md` as "Garage to propose"; do not stop. The relevant Garage skill will produce a proposed value with a confidence note (high / medium / low) and surface it at scrutineering.
```

- [ ] **Step 3: Copy README.md to README_v2.md and rewrite the intake paragraph**

```bash
cp README.md README_v2.md
```

In `README_v2.md`, replace the step-2 sentence in the "How to Use" section:

```markdown
2. Open `book-order.md` and fill it in. You don't have to complete every field — anything you leave bracketed is flagged at scrutineering and either filled by the Garage skills or kicked back to you.
```

with:

```markdown
2. Open `book-order.md` and fill it in. Five fields are hard-required (working_title, genre, length_target, hook, audience) — the machine refuses to start without them. Every other bracketed field is proposed by the Garage skills and confirmed at scrutineering. See `.claude/skills/team-principal/intake-contract.md` for the full contract.
```

- [ ] **Step 4: Commit**

```bash
git add book-order_v2.md \
        .claude/skills/team-principal/SKILL_v2.md \
        README_v2.md
git commit -m "docs: align book-order/team-principal/README with intake contract

Two-tier intake: five hard-required fields stop Garage; soft-optional
fields propose-and-confirm at scrutineering. Written as _v2 files per
the project's no-overwrite versioning rule."
```

---

## Workstream 3: Garage-Blocking Stub Replacement

Three stubs block the Race phase: style-auditor (the craft pass needs `voice-anchor.md`), stewards (the Race gate), pit-crew (the Continuity Mechanic is the only writer on `knowledge_state`). The goal is minimum viable specs that can run, not the deluxe versions.

### Task 9: Write the minimum viable Style Auditor

**Files:**
- Modify: `.claude/skills/style-auditor/SKILL.md` → write to `SKILL_v2.md` in that directory

- [ ] **Step 1: Copy the stub to SKILL_v2.md**

```bash
cp .claude/skills/style-auditor/SKILL.md .claude/skills/style-auditor/SKILL_v2.md
```

- [ ] **Step 2: Replace the body of SKILL_v2.md (everything after the frontmatter) with the minimum viable spec**

```markdown
# Style Auditor

Extracts the voice anchor for this manuscript from the author's `voice_reference` titles (or, if none are listed, from the genre + comp_titles fields of `book-order.md`) and builds the manuscript-specific crutch lexicon — the patterns to avoid this book.

## Inputs

- `book-order.md` — fields: `genre`, `subgenre`, `voice_reference`, `comp_titles`
- Any author-supplied reference text files in `voice-samples/` (optional; if present, they take priority over generic genre extraction)

## Outputs

### `voice-anchor.md`

A reference doc the Driver and Craft Editor consult at every lap. Five sections:

1. **Sentence-rhythm samples.** 5–10 representative passages from the voice_reference titles (or genre-typical passages if none), each annotated with: average sentence length, sentence-length variance, opener variety, and one note on what makes the rhythm feel like *this voice* and not generic.
2. **Vocabulary register.** Plain-language description: formality level (1–5), Latinate vs. Anglo-Saxon lean, technical/period vocabulary tolerance, contraction frequency, profanity tolerance.
3. **Sensory texture.** Which senses dominate, how much interiority vs. exterior action, how often the prose stays in the body vs. drifts into abstraction.
4. **Voice DON'Ts.** Three to five things this voice does *not* do — even when they would be grammatically fine. (Example: "no rhetorical questions in narration," "no em-dash interruptions inside dialogue tags.")
5. **One-sentence north star.** A single sentence the Driver can hold in mind: "This book sounds like X writing about Y, with Z restraint."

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
- **Author-personal** (`universal: false`, `source: prior_works`) — extracted from the author's own prior books at the rate of >2× the corpus baseline. (Skip this category if no prior works are available; the audit phase backfills it after Parc Fermé.)

## Procedure

1. Read `book-order.md`. Pull `genre`, `subgenre`, `voice_reference`, `comp_titles`.
2. If `voice-samples/` exists and is non-empty: ingest the samples directly. Otherwise, use the `voice_reference` titles as the canonical voice source. If those are also empty, fall back to genre + comp_titles and mark `voice-anchor.md` as `confidence: low` in its frontmatter.
3. Write `voice-anchor.md` per the structure above.
4. Build `crutch-list.md` starting from the universal list (always included), adding genre-specific patterns for the book's genre, and — if prior author works are available — author-personal patterns.
5. Report back to the Team Principal with: number of universal patterns, number of genre patterns, number of author-personal patterns, and the `voice-anchor.md` confidence level.

## Confidence Reporting

Always declare confidence at the top of `voice-anchor.md` as a frontmatter field:

```yaml
---
confidence: high | medium | low
basis: voice-samples/ | voice_reference titles | comp_titles + genre
---
```

Low confidence is not a failure — it surfaces at scrutineering as a soft-optional gap for the author to confirm or expand.

## Out of Scope (Deferred)

- Automated extraction from prior published books (requires text ingestion infra).
- Statistical comparison of prose against the voice anchor (the Craft Editor and Voice Steward handle that in-loop).
- Author-personal pattern discovery without prior works.
```

- [ ] **Step 3: Commit**

```bash
git add .claude/skills/style-auditor/SKILL_v2.md
git commit -m "feat(style-auditor): SKILL_v2 — minimum viable style auditor spec

Defines inputs, outputs (voice-anchor.md + crutch-list.md), a procedure
with explicit fallbacks when voice_reference is absent, and a confidence
field so low-data runs surface gracefully at scrutineering rather than
silently producing weak voice anchors."
```

---

### Task 10: Write the minimum viable Stewards

**Files:**
- Modify: `.claude/skills/stewards/SKILL.md` → write to `SKILL_v2.md` in that directory

- [ ] **Step 1: Copy the stub to SKILL_v2.md**

```bash
cp .claude/skills/stewards/SKILL.md .claude/skills/stewards/SKILL_v2.md
```

- [ ] **Step 2: Replace the body of SKILL_v2.md with the minimum viable spec**

The existing stub already has the four-jurisdiction structure. Append (do not replace) the procedural detail each jurisdiction needs to actually run:

```markdown
## Procedure (per lap)

After the Driver saves `manuscript/chapter-NN-scene-NN.md` and appends to `running_summary.md`, run each jurisdiction in this order. Each writes a section to `editing_reports/stewards_chapter-NN-scene-NN.md`.

### 1. Continuity Steward

1. Identify the POV character of the lap from the scene-outline row.
2. Query the ledger for that character's knowledge slice as of the current scene:
   `python3 .claude/skills/world-engineer/scripts/ledger_query_v2.py ledger/world-state.yaml <pov_character> <scene_id>`
3. Scan the lap's prose for references to facts. For every fact-claim made by the POV character (internal thought, dialogue, action premise) that is not in the returned knowledge slice, raise a flag.
4. Severity:
   - Yellow flag: minor inference the character could plausibly have made.
   - Pit stop: explicit reference to a fact the character cannot know.
   - Lap invalidated: the lap's plot turn depends on a fact the character cannot know.

### 2. Voice Steward

1. Read `voice-anchor.md` and the universal patterns in `crutch-list.md`.
2. Run the `craft-editor` skill in lap-audit mode against the finished lap — read-only, flag-only, no rewrites.
3. Raise a flag for every deviation from the voice anchor or every triggered universal crutch pattern.
4. Severity:
   - Yellow flag: single deviation, isolated.
   - Investigation: two to four deviations clustered in one passage.
   - Pit stop: ≥5 deviations, or a voice DON'T from `voice-anchor.md` triggered.

### 3. Character-Truth Steward

1. Read `interiority/<pov_character>.md`.
2. Scan the lap for character behavior — decisions, reactions, dialogue choices, body language.
3. Raise a flag for any behavior inconsistent with the character's stated GMC, core wound, fears-with-origins, or relationship operating system.
4. Severity:
   - Yellow flag: a beat that's slightly off-key but defensible.
   - Investigation: a moment of generic emotion where a character-specific reaction was earned.
   - Lap invalidated: a major decision or reaction that contradicts the character's operating system.

### 4. Pacing Steward

1. Read the scene's row in `tension-curve.md` and `telemetry.md`.
2. Compare actual word count to telemetry target (±20% is acceptable; flag at >20%).
3. Compare the lap's tension trajectory to the curve's target — start/end tension level and the direction of movement.
4. Severity:
   - Yellow flag: word count outside ±20% but trajectory correct.
   - Investigation: trajectory off (e.g., scene was supposed to rise but flatlined).
   - Pit stop: both word count and trajectory wrong.

## Output Format

One markdown file per lap at `editing_reports/stewards_chapter-NN-scene-NN.md`:

```markdown
# Stewards Report — chapter-NN-scene-NN

## Continuity (severity: <highest>)
- [severity] description — file:line or quoted excerpt
- ...

## Voice (severity: <highest>)
- ...

## Character-Truth (severity: <highest>)
- ...

## Pacing (severity: <highest>)
- ...

## Summary
- Total flags: N
- Highest severity: <yellow | investigation | pit stop | lap invalidated | back to garage>
- Team Principal action requested: <continue | review | pit stop | re-run | back to garage>
```

The Team Principal reads this file, consolidates the four severities, and calls the action per the severity table in `team-principal/SKILL.md`.
```

- [ ] **Step 3: Commit**

```bash
git add .claude/skills/stewards/SKILL_v2.md
git commit -m "feat(stewards): SKILL_v2 — runnable four-jurisdiction procedure

Each jurisdiction now has explicit inputs, a step-by-step procedure,
severity criteria, and a defined output file (editing_reports/
stewards_chapter-NN-scene-NN.md). Continuity Steward calls the v2 ledger
query script."
```

---

### Task 11: Write the minimum viable Pit Crew

**Files:**
- Modify: `.claude/skills/pit-crew/SKILL.md` → write to `SKILL_v2.md` in that directory

- [ ] **Step 1: Copy the stub to SKILL_v2.md**

```bash
cp .claude/skills/pit-crew/SKILL.md .claude/skills/pit-crew/SKILL_v2.md
```

- [ ] **Step 2: Replace the body of SKILL_v2.md with the minimum viable spec**

```markdown
# Pit Crew

Three parallel ops invoked between laps. The Team Principal can run them sequentially in any order — they don't interact — but they must all complete before the next lap starts.

## 1. Continuity Mechanic

The only writer on the dynamic-state half of `ledger/world-state.yaml`. Reads the finished lap, the scene-outline row for the lap, and the existing ledger; produces a delta and applies it.

### Procedure

1. Read `manuscript/chapter-NN-scene-NN.md` (the lap that just finished).
2. Read `ledger/world-state.yaml`.
3. Compute the delta for this scene:
   - **knowledge_state**: any fact a character learned, with `known_to` and `known_since: scene_N`.
   - **location_state**: `scene_N: { location: ..., present: [...] }`.
   - **relationship_state**: only relationships that changed in this scene.
   - **prop_state**: only props that moved, were acquired, or were destroyed.
   - **timeline**: the scene's narrative date/time.
4. Apply the delta to `ledger/world-state.yaml`. Per the project versioning rule, write to `ledger/world-state_v<N+1>.yaml` (do not overwrite). Update the working copy reference (a symlink or a one-line `ledger/current.txt`) to point to the new version.
5. Run the v2 validator:
   `python3 .claude/skills/world-engineer/scripts/ledger_validate_v2.py ledger/world-state_v<N+1>.yaml`
6. If validation fails: do **not** advance the working-copy pointer. Surface the errors to the Team Principal. The lap is provisionally on hold until the ledger is repaired.

## 2. Backstory Mechanic

On-demand interiority for minor characters who acquire page time mid-novel.

### Procedure

1. Read the next scene's row in `scene-outline.md`.
2. For every character in that row's `present` field who does not yet have an `interiority/<character>.md` file, invoke the `character-lead` skill on that character with the scope set to "minor — backstory-on-demand."
3. Write the resulting file under `interiority/<character>.md`. (Versioning rule does not apply: this is a new file.)

## 3. Sidethought Catcher

Captures emergent ideas the Driver throws off in `running_summary.md` under a "sidethoughts" key.

### Procedure

1. Read the lap's block in `running_summary.md`. Look for a `sidethoughts:` field.
2. If present, append each entry to `race-log.md` under a `## Sidethoughts` section with the scene index and the idea, dated today.
3. If `race-log.md` does not exist, create it with a level-1 heading and the section.

## Sequencing

1. Continuity Mechanic — runs first because the Steward panel may need the updated ledger for the next lap.
2. Backstory Mechanic — runs second because the next lap's Driver may need the new interiority file.
3. Sidethought Catcher — runs last; it's a pure-append op with no downstream dependency.

## Failure Modes

- **Continuity Mechanic validation fails**: the lap is on hold. Team Principal investigates whether the lap's prose is wrong or the existing ledger is wrong.
- **Backstory Mechanic encounters an undefined character in scene-outline**: surface as a "back to garage" — the outline references someone with no character record.
- **Sidethought Catcher finds no sidethoughts**: silent success. This is the normal case for most laps.
```

- [ ] **Step 3: Commit**

```bash
git add .claude/skills/pit-crew/SKILL_v2.md
git commit -m "feat(pit-crew): SKILL_v2 — runnable Continuity / Backstory / Sidethought ops

Continuity Mechanic now has an explicit delta procedure, calls
ledger_validate_v2, and follows the project's _v# rule for ledger files.
Sequencing and failure modes defined."
```

---

## Final Integration Check

### Task 12: End-to-end dry-run of the repaired Garage path

**Files:**
- None modified; this task only verifies.

- [ ] **Step 1: Re-run all Python tests**

Run: `cd .claude/skills/world-engineer/scripts && python3 -m pytest tests/ -v`
Expected: all tests pass.

- [ ] **Step 2: Validate the production fixture ledger template against the v2 validator**

Run: `python3 .claude/skills/world-engineer/scripts/ledger_validate_v2.py .claude/skills/world-engineer/ledger_template.yaml`
Expected: PASSES or PASSES-with-warnings. If it FAILS, the template itself needs an update — write a `ledger_template_v2.yaml` that conforms.

- [ ] **Step 3: Confirm every new/v2 file exists**

Run:
```bash
ls -la .claude/skills/world-engineer/scripts/ledger_query_v2.py \
       .claude/skills/world-engineer/scripts/ledger_validate_v2.py \
       .claude/skills/world-engineer/SKILL_v2.md \
       .claude/skills/team-principal/intake-contract.md \
       .claude/skills/team-principal/SKILL_v2.md \
       .claude/skills/style-auditor/SKILL_v2.md \
       .claude/skills/stewards/SKILL_v2.md \
       .claude/skills/pit-crew/SKILL_v2.md \
       book-order_v2.md \
       README_v2.md
```
Expected: every file listed without error.

- [ ] **Step 4: Confirm no v1 file was overwritten**

Run:
```bash
git status
```
Expected: every v1 file (`ledger_query.py`, `ledger_validate.py`, `book-order.md`, `README.md`, every `SKILL.md`) is untouched in the working tree. Only `_v2` (and new) files are staged or modified.

- [ ] **Step 5: Final commit summarising the workstream**

```bash
git add -A
git commit -m "chore: complete ledger contract repair + intake reconciliation + stub MVPs

Workstream 1: ledger_query_v2 closes the scene_index -1 leak;
ledger_validate_v2 enforces knowledge_state + scene_id format.
Workstream 2: two-tier intake contract aligned across book-order,
team-principal, and README (_v2 files).
Workstream 3: style-auditor, stewards, pit-crew elevated from TODO
stubs to runnable specs (_v2 files).

No v1 file overwritten — versioning rule honored throughout."
```
