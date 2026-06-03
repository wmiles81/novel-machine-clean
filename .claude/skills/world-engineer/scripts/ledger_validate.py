#!/usr/bin/env python3
"""
Ledger validator v2. Extends v1 with knowledge_state entry validation
and scene-id format enforcement across knowledge_state, location_state,
relationship_state, prop_state, and timeline.

Usage:
    python3 ledger_validate.py <path-to-ledger.yaml>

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
        print("usage: ledger_validate.py <path-to-ledger.yaml>")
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
