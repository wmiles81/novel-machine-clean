/**
 * Ledger validator. Checks that a world-state YAML conforms to the schema
 * defined in `./types.ts`. Run after every edit to the ledger.
 *
 * Ported from `.claude/skills/world-engineer/scripts/ledger_validate.py`.
 */

import { readFile } from "node:fs/promises";
import { parse as parseYaml } from "yaml";
import { SCENE_ID_PATTERN } from "./types";

const REQUIRED_TOP_KEYS = [
  "meta",
  "setting",
  "rules",
  "characters",
  "props",
  "knowledge_state",
  "location_state",
  "relationship_state",
  "prop_state",
  "timeline",
] as const;

const REQUIRED_META_KEYS = ["book_title", "generated_from", "schema_version"] as const;
const REQUIRED_SETTING_KEYS = ["era", "geography", "primary_locations", "season_start"] as const;
const DYNAMIC_KEYED_BY_SCENE = [
  "location_state",
  "relationship_state",
  "prop_state",
  "timeline",
] as const;

export interface ValidationResult {
  errors: string[];
  warnings: string[];
}

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function checkTopLevel(data: Record<string, unknown>, errors: string[]) {
  for (const key of REQUIRED_TOP_KEYS) {
    if (!(key in data)) errors.push(`missing top-level key: ${key}`);
  }
}

function checkMeta(data: Record<string, unknown>, errors: string[], warnings: string[]) {
  const meta = (data.meta ?? {}) as Record<string, unknown>;
  for (const key of REQUIRED_META_KEYS) {
    if (!(key in meta)) errors.push(`meta missing key: ${key}`);
  }
  if (meta.book_title === null || meta.book_title === undefined) {
    warnings.push("meta.book_title is null — set it from book-order.md");
  }
}

function checkSetting(data: Record<string, unknown>, warnings: string[]) {
  const setting = (data.setting ?? {}) as Record<string, unknown>;
  for (const key of REQUIRED_SETTING_KEYS) {
    if (!(key in setting)) warnings.push(`setting missing key: ${key}`);
  }
}

function checkCharacters(data: Record<string, unknown>, errors: string[], warnings: string[]) {
  const chars = (data.characters ?? {}) as Record<string, unknown>;
  if (Object.keys(chars).length === 0) {
    warnings.push("no characters defined yet — setup incomplete");
  }
  for (const [name, value] of Object.entries(chars)) {
    if (!isObject(value)) {
      errors.push(`character ${name} is not a mapping`);
      continue;
    }
    if (!("physical" in value)) {
      warnings.push(`character ${name} has no physical description`);
    }
  }
}

function checkKnowledgeState(data: Record<string, unknown>, errors: string[], warnings: string[]) {
  const entries = data.knowledge_state;
  if (entries === undefined) return; // top-level missing already flagged
  if (!Array.isArray(entries)) {
    errors.push("knowledge_state must be a list");
    return;
  }
  entries.forEach((entry, i) => {
    const loc = `knowledge_state[${i}]`;
    if (!isObject(entry)) {
      errors.push(`${loc}: entry must be a mapping`);
      return;
    }
    if (!entry.fact) errors.push(`${loc}: missing or empty 'fact'`);
    if (!("known_since" in entry)) {
      errors.push(`${loc}: missing 'known_since'`);
    } else {
      const ks = entry.known_since;
      if (typeof ks !== "string" || !SCENE_ID_PATTERN.test(ks)) {
        errors.push(
          `${loc}: malformed scene_id in known_since: ${JSON.stringify(ks)} (expected 'scene_<int>')`
        );
      }
    }
    const knownTo = entry.known_to;
    if (knownTo === undefined) {
      errors.push(`${loc}: missing 'known_to' list`);
    } else if (!Array.isArray(knownTo)) {
      errors.push(`${loc}: 'known_to' must be a list`);
    } else if (knownTo.length === 0) {
      warnings.push(`${loc}: 'known_to' is empty — no character can see this fact`);
    }
  });
}

function checkSceneKeyedSection(
  data: Record<string, unknown>,
  section: string,
  errors: string[]
) {
  const value = data[section];
  if (value === undefined) return;
  if (!isObject(value)) {
    errors.push(`${section} must be a mapping keyed by scene_id`);
    return;
  }
  for (const key of Object.keys(value)) {
    if (!SCENE_ID_PATTERN.test(key)) {
      errors.push(
        `${section}: malformed scene_id key ${JSON.stringify(key)} (expected 'scene_<int>')`
      );
    }
  }
}

export async function validateLedger(ledgerPath: string): Promise<ValidationResult> {
  const errors: string[] = [];
  const warnings: string[] = [];

  let raw: string;
  try {
    raw = await readFile(ledgerPath, "utf8");
  } catch {
    return { errors: [`FATAL: ledger file not found at ${ledgerPath}`], warnings };
  }

  let parsed: unknown;
  try {
    parsed = parseYaml(raw);
  } catch (e) {
    return { errors: [`FATAL: YAML parse error — ${(e as Error).message}`], warnings };
  }

  if (parsed === null || parsed === undefined) {
    return { errors: ["FATAL: ledger is empty"], warnings };
  }
  if (!isObject(parsed)) {
    return { errors: ["FATAL: ledger root must be a mapping"], warnings };
  }

  checkTopLevel(parsed, errors);
  checkMeta(parsed, errors, warnings);
  checkSetting(parsed, warnings);
  checkCharacters(parsed, errors, warnings);
  checkKnowledgeState(parsed, errors, warnings);
  for (const section of DYNAMIC_KEYED_BY_SCENE) {
    checkSceneKeyedSection(parsed, section, errors);
  }

  return { errors, warnings };
}
