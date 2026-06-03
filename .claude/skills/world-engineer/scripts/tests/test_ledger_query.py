import sys
from pathlib import Path

import pytest

SCRIPTS = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SCRIPTS))

import ledger_query as ledger_query  # noqa: E402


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
