/**
 * YAML loader for the semantic-physics bridge.
 *
 * Reads the vendored YAML files under `./vendor/` and returns a `BridgeData`
 * bundle ready to pass to `deriveSemanticPhysics()`. Synchronous on purpose —
 * these files are small and loaded once at process start (or per request in
 * a serverless deployment). If that becomes a bottleneck, cache the parsed
 * result; do not async-ify the bridge itself.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";

import type {
  BridgeData,
  CharacterMappingFile,
  EntropyProfilesFile,
  RuleSet,
  SceneTypeLensesFile,
  ToleranceFormulaFile,
} from "./types";

/** Resolves vendor file paths relative to this source file. */
function vendor(relative: string): string {
  return join(__dirname, "vendor", relative);
}

function load<T>(relativePath: string): T {
  const raw = readFileSync(vendor(relativePath), "utf8");
  return parseYaml(raw) as T;
}

/**
 * Load all five mapping files plus `entropy_profiles.yaml` from the vendor
 * directory. Throws on missing or unparsable YAML — the engine cannot run
 * without these.
 */
export function loadBridgeData(): BridgeData {
  return {
    stateToStress: load<RuleSet>("mappings/state_to_stress.yaml"),
    stateToEntropyProfile: load<RuleSet>("mappings/state_to_entropy_profile.yaml"),
    sceneTypeToLenses: load<SceneTypeLensesFile>("mappings/scene_type_to_lenses.yaml"),
    characterToArchetypeVoice: load<CharacterMappingFile>(
      "mappings/character_to_archetype_voice.yaml",
    ),
    toleranceFormula: load<ToleranceFormulaFile>("mappings/tolerance_formula.yaml"),
    entropyProfiles: load<EntropyProfilesFile>("entropy_profiles.yaml"),
  };
}
