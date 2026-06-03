/**
 * Knowledge-state query. Given a character and a scene index, returns the
 * subset of facts that character knows at that moment in the story.
 *
 * Used by the orchestrator before drafting each scene to constrain what the
 * character can reference. The scene-drafter never gets the full ledger —
 * only this time-and-character-scoped slice.
 *
 * Ported from `.claude/skills/world-engineer/scripts/ledger_query.py`.
 */

import { readFile } from "node:fs/promises";
import { parse as parseYaml } from "yaml";
import type { Ledger } from "./types";
import { SCENE_ID_PATTERN } from "./types";

/**
 * Convert a scene_id like 'scene_17' to an integer.
 * Throws on any malformed id. The caller must always pass a well-formed
 * scene id; treating malformed ids as 'before everything' would silently
 * leak future facts into the current scene's knowledge slice.
 */
export function sceneIndex(sceneId: unknown): number {
  if (typeof sceneId !== "string") {
    throw new TypeError(
      `scene_id must be a string, got ${typeof sceneId}`
    );
  }
  const match = SCENE_ID_PATTERN.exec(sceneId);
  if (!match) {
    throw new Error(
      `malformed scene_id ${JSON.stringify(sceneId)}; expected pattern 'scene_<int>' (e.g., 'scene_17')`
    );
  }
  return parseInt(match[1], 10);
}

export interface KnownFactsInput {
  ledgerPath: string;
  character: string;
  currentScene: string;
}

/**
 * Returns the facts known to `character` as of `currentScene`.
 * Throws if `currentScene` is malformed. Ledger entries with malformed
 * `known_since` values are silently skipped (the validator surfaces those).
 */
export async function queryKnownFacts({
  ledgerPath,
  character,
  currentScene,
}: KnownFactsInput): Promise<string[]> {
  const raw = await readFile(ledgerPath, "utf8");
  const data = (parseYaml(raw) ?? {}) as Partial<Ledger>;

  const knowledge = data.knowledge_state ?? [];
  const currentIdx = sceneIndex(currentScene);

  const known: string[] = [];
  for (const entry of knowledge) {
    if (!entry || typeof entry !== "object") continue;
    const { fact, known_to, known_since } = entry;
    if (!fact || !known_since) continue;
    if (!Array.isArray(known_to) || !known_to.includes(character)) continue;
    let sinceIdx: number;
    try {
      sinceIdx = sceneIndex(known_since);
    } catch {
      // Malformed known_since in the ledger: do not leak. Skip silently.
      // The validator is responsible for surfacing it.
      continue;
    }
    if (sinceIdx <= currentIdx) {
      known.push(fact);
    }
  }
  return known;
}
