/**
 * Bridge types — inputs, outputs, and shape descriptors for the loaded
 * mapping YAMLs. The bridge itself is pure: caller passes parsed data,
 * gets back a prescription. YAML reading is in `./load.ts`.
 */

import type {
  NarrativeStateSnapshot,
} from "../narrative-state/types";

// ─── Character file ─────────────────────────────────────────────────

export type CharacterRole =
  | "protagonist"
  | "love_interest"
  | "antagonist"
  | "comic_relief"
  | "authority"
  | "minor";

export type VoiceRigidity = "high" | "medium" | "low";

export interface CharacterFile {
  name: string;
  role?: CharacterRole;
  /** 0..1 scalar on the character file today; will be Likert-ized later. */
  wound?: number;
  /** 0..1 scalar; pairs with `wound` for the naive_newcomer / mentor split. */
  truth?: number;
  /** Direct override; takes precedence over gender_voice. */
  voice_profile?: string;
  /** Legacy field used when `voice_profile` is absent. */
  gender_voice?: "female" | "male";
  voice_rigidity?: VoiceRigidity;
}

// ─── Bridge inputs ──────────────────────────────────────────────────

export type PassageContext =
  | "dialogue"
  | "internal_monologue"
  | "action_sequence"
  | "romantic_beat"
  | "exposition"
  | "default";

export interface BridgeInputs {
  /** Canonical id of the POV character; must appear in `state.vectors`. */
  pov: string;
  character: CharacterFile;
  state: NarrativeStateSnapshot;
  /** Key into `scene_type_to_lenses.yaml#scene_types`. */
  sceneType: string;
  /** Per-passage modifier from `tolerance_formula.yaml#context_modifiers`. */
  passage: PassageContext;
  /** Parsed YAML rule sets + entropy profiles. */
  data: BridgeData;
}

// ─── Loaded YAML shapes (loose; the bridge only touches what it needs) ──

export interface BridgeData {
  stateToStress: RuleSet;
  stateToEntropyProfile: RuleSet;
  sceneTypeToLenses: SceneTypeLensesFile;
  characterToArchetypeVoice: CharacterMappingFile;
  toleranceFormula: ToleranceFormulaFile;
  entropyProfiles: EntropyProfilesFile;
}

export interface RuleSet {
  inputs?: string[];
  rules: Rule[];
  default: Record<string, unknown>;
}

export interface Rule {
  id?: string;
  when: WhenClause;
  emit: Record<string, unknown>;
}

export type WhenClause =
  | { all: WhenClause[] }
  | { any: WhenClause[] }
  | { field: string; op: string; value?: unknown }
  | Record<string, unknown>; // shorthand: { field: value } or { field: [v1, v2] }

export interface SceneTypeLensesFile {
  scene_types: Record<string, LensSelection>;
  default: LensSelection;
}

export interface LensSelection {
  primary: string;
  secondary: string | null;
  banned_words?: string[];
  notes?: string;
}

export interface CharacterMappingFile {
  archetype: RuleSet;
  voice: RuleSet;
}

export interface ToleranceFormulaFile {
  formula: {
    base: string;
    multipliers: string[];
    operation: string;
  };
  context_modifiers: Record<string, { modifier: number; description: string }>;
  clamp: { minimum: number; maximum: number };
  voice_rigidity_ceilings: Record<string, number | null>;
}

export interface EntropyProfilesFile {
  profiles: Record<string, EntropyProfile>;
}

export interface EntropyProfile {
  description?: string;
  sentence_length_variance?: string;
  /** Encoded as e.g. "Strict (0.0)"; parse the parenthesized number. */
  cliche_tolerance: string;
  required_lenses?: string[];
  banned_words?: string[];
}

// ─── Prescription (bridge output) ───────────────────────────────────

export interface Prescription {
  entropyProfile: {
    name: string;
    baseTolerance: number;
    sentenceVariance: string | undefined;
    requiredLenses: string[];
    profileBannedWords: string[];
  };
  stress: { label: string; modifier: number; rationale: string };
  archetype: { label: string; modifier: number; rationale: string };
  contextModifier: { context: PassageContext; modifier: number };
  effectiveTolerance: {
    /** base × archetype × stress × context, pre-clamp, pre-ceiling */
    computed: number;
    /** after clamp to [min, max] */
    clamped: number;
    /** voice-rigidity ceiling applied, if any */
    ceiling: number | null;
    /** ceiling-capped value; what the caller should actually use */
    final: number;
    /** true if the ceiling reduced the value */
    ceilingActive: boolean;
  };
  lenses: { primary: string; secondary: string | null };
  /** Union of scene-type and profile banned words, deduplicated. */
  bannedWords: string[];
  voice: {
    profileRef: string | null;
    primarySense?: string[];
    interiority?: string;
    desireType?: string;
    pacing?: string;
    lensBias?: string[];
  };
  /** Step-by-step decision log for debugging and audit-panel use. */
  rationale: string[];
}

// ─── Scene / passage split (multi-passage drafting) ─────────────────
//
// A scene normally contains multiple passages (dialogue, action, internal
// monologue). The scene-level constants — entropy profile, stress, archetype,
// lenses, banned words, voice, ceiling — do not change passage to passage.
// Only the context modifier and the resulting effective tolerance change.
//
// `deriveScene(inputs, passages)` computes the constants once and emits one
// `PassagePrescription` per requested passage. `deriveSemanticPhysics()`
// remains for single-passage callers; internally it shares the same
// scene-level compute path.

/** `BridgeInputs` without `passage`. */
export type SceneInputs = Omit<BridgeInputs, "passage">;

export interface ScenePrescription {
  entropyProfile: Prescription["entropyProfile"];
  stress: Prescription["stress"];
  archetype: Prescription["archetype"];
  lenses: Prescription["lenses"];
  bannedWords: string[];
  voice: Prescription["voice"];
  /** Voice-rigidity cap; null when the character has no rigidity field or rigidity is "low". */
  ceiling: number | null;
  /** Scene-level decision log. Per-passage rationale lives on `PassagePrescription`. */
  rationale: string[];
  /**
   * Internal: base × archetype × stress. Carried so `computePassage` can multiply
   * by the context modifier without re-walking the rule sets. Consumers can ignore.
   */
  _preContextProduct: number;
  /** Internal: clamp config from `tolerance_formula.yaml`. Consumers can ignore. */
  _clamp: { minimum: number; maximum: number };
}

export interface PassagePrescription {
  passage: PassageContext;
  contextModifier: { modifier: number; description: string };
  effectiveTolerance: Prescription["effectiveTolerance"];
  rationale: string;
}

export interface SceneDerivation {
  scene: ScenePrescription;
  passages: PassagePrescription[];
}
