#!/usr/bin/env python3
"""
Knowledge-state query. Given a character and a scene index, returns
the subset of facts that character knows at that moment in the story.

Used by the Driver before drafting each scene to constrain what the
character can reference. The Driver never gets the full ledger —
only this time-and-character-scoped slice.

Usage:
    python3 ledger_query.py <ledger.yaml> <character_name> <scene_id>

Prints a list of known facts, one per line. Exits 0 always (an empty
result is a valid answer).
"""

import sys
import yaml
from pathlib import Path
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


def main():
    if len(sys.argv) != 4:
        print("usage: ledger_query.py <ledger.yaml> <character_name> <scene_id>")
        sys.exit(2)

    ledger_path, character, scene_id = sys.argv[1], sys.argv[2], sys.argv[3]
    known = query_known_facts(ledger_path, character, scene_id)

    if not known:
        print(f"# {character} knows no tracked facts as of {scene_id}")
    else:
        print(f"# {character} knows as of {scene_id}:")
        for fact in known:
            print(f"- {fact}")


if __name__ == "__main__":
    main()
