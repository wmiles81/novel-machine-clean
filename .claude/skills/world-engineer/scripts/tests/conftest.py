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
