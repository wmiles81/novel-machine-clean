/**
 * Theme placeholder substitution. Reads `theme/active.yaml` and replaces
 * `[token]` placeholders in skill prose with the customer's chosen labels.
 *
 * Falls back to `themes/f1/theme.yaml` for any missing token. If
 * `theme/active.yaml` is absent, the orchestrator dispatches the
 * `theme-interview` skill first — this module is not called until a
 * theme exists.
 *
 * Contract: `docs/themes/placeholder-spec.md`.
 */

import { readFile } from "node:fs/promises";
import { parse as parseYaml } from "yaml";

export interface ThemePack {
  world: { name: string; description: string; voice_hint: string };
  roles: Record<string, string>;
  phases: Record<string, string>;
  units: Record<string, string>;
  gates: Record<string, string>;
  severity: Record<string, string>;
  nouns: Record<string, string>;
}

export type FlatTheme = Record<string, string>;

/**
 * Flatten a ThemePack into a single map of token → label. Tokens are
 * the names used inside skill prose: `[orchestrator]`, `[scene-drafter]`,
 * `[severity-minor]`, etc.
 */
export function flattenTheme(pack: ThemePack): FlatTheme {
  const flat: FlatTheme = {};
  Object.assign(flat, pack.roles);
  Object.assign(flat, pack.phases);
  Object.assign(flat, pack.units);
  Object.assign(flat, pack.gates);
  Object.assign(flat, pack.nouns);
  for (const [tier, label] of Object.entries(pack.severity)) {
    flat[`severity-${tier}`] = label;
  }
  return flat;
}

export async function loadTheme(themePath: string): Promise<FlatTheme> {
  const raw = await readFile(themePath, "utf8");
  const parsed = parseYaml(raw) as ThemePack;
  return flattenTheme(parsed);
}

const TOKEN_PATTERN = /\[([a-z0-9-]+)\]/g;

/**
 * Replace every `[token]` in `prose` with the corresponding label from
 * `theme`. Tokens with no entry in `theme` are left unchanged (so skill
 * authors can spot misspellings) — callers can pass a fallback theme
 * merged on top to suppress that behavior.
 */
export function substitute(prose: string, theme: FlatTheme): string {
  return prose.replace(TOKEN_PATTERN, (match, token: string) => {
    return theme[token] ?? match;
  });
}
