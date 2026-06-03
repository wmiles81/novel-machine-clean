import sys
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SCRIPTS))

import ledger_validate as ledger_validate  # noqa: E402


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
