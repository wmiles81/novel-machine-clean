/**
 * World-state ledger schema. Mirrors the YAML structure documented in
 * `.claude/skills/world-engineer/ledger_template.yaml`.
 *
 * Validation lives in `./validate.ts`; the query API in `./query.ts`.
 */

export interface LedgerMeta {
  book_title: string | null;
  generated_from: string;
  schema_version: string;
}

export interface LedgerSetting {
  era: string;
  geography: string;
  primary_locations: string[];
  season_start: string;
}

export interface LedgerCharacter {
  age?: number;
  physical?: Record<string, unknown>;
  residence?: string;
  family?: Record<string, unknown>;
  relationships_initial?: Record<string, string>;
  [key: string]: unknown;
}

export interface LedgerProp {
  description?: string;
  introduced_in?: string | null;
  significance?: string;
  [key: string]: unknown;
}

export interface KnowledgeEntry {
  fact: string;
  known_to: string[];
  known_since: string;
}

export interface LocationStateEntry {
  location: string;
  present: string[];
}

export interface Ledger {
  meta: LedgerMeta;
  setting: LedgerSetting;
  rules: string[];
  characters: Record<string, LedgerCharacter>;
  props: Record<string, LedgerProp>;
  knowledge_state: KnowledgeEntry[];
  location_state: Record<string, LocationStateEntry>;
  relationship_state: Record<string, unknown>;
  prop_state: Record<string, unknown>;
  timeline: Record<string, string>;
}

/**
 * Scene-id contract: lowercase 'scene_' followed by a non-negative integer.
 * Any other shape MUST be rejected (the Python v1 returned -1 as a fallback
 * and leaked malformed entries as 'known from the start' — that bug is
 * fixed here by raising instead).
 */
export const SCENE_ID_PATTERN = /^scene_(\d+)$/;
