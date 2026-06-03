/**
 * Semantic-physics bridge — pure function from narrative state +
 * character + scene metadata to a prose-level prescription.
 *
 * No I/O. Caller provides parsed YAML data via `inputs.data` (see
 * `./load.ts` for the loader). All decisions are logged into
 * `prescription.rationale` for audit-panel use.
 */

import type {
  BridgeData,
  BridgeInputs,
  Prescription,
  RuleSet,
  WhenClause,
  EntropyProfile,
  EntropyProfilesFile,
  CharacterFile,
  PassageContext,
  SceneInputs,
  ScenePrescription,
  PassagePrescription,
  SceneDerivation,
} from "./types";
import type { NarrativeStateSnapshot } from "../narrative-state/types";

// ─── Public API ─────────────────────────────────────────────────────

/**
 * Derive a scene-level prescription plus one passage-level prescription per
 * requested passage. Use this when drafting a multi-passage scene (the
 * typical case): scene constants are computed once; only the context
 * modifier and resulting effective tolerance change per passage.
 */
export function deriveScene(
  inputs: SceneInputs,
  passages: PassageContext[],
): SceneDerivation {
  if (passages.length === 0) {
    throw new Error("deriveScene requires at least one passage");
  }
  const scene = computeScene(inputs);
  const passagePrescs = passages.map((p) => computePassage(scene, p, inputs.data));
  return { scene, passages: passagePrescs };
}

/**
 * Single-passage convenience. Computes scene-level constants and one
 * passage-level prescription, then flattens them into the legacy
 * `Prescription` shape for callers that only need one passage.
 */
export function deriveSemanticPhysics(inputs: BridgeInputs): Prescription {
  const { passage, ...sceneInputs } = inputs;
  const scene = computeScene(sceneInputs);
  const pass = computePassage(scene, passage, inputs.data);
  return flattenPrescription(scene, pass);
}

// ─── Scene-level compute ────────────────────────────────────────────

function computeScene(inputs: SceneInputs): ScenePrescription {
  const { pov, character, state, sceneType, data } = inputs;
  const ctx = buildEvaluationContext(pov, state, character);
  const rationale: string[] = [];

  // 1. Stress (from narrative state)
  const stressEmit = applyRules(data.stateToStress, ctx);
  const stress = {
    label: String(stressEmit.stress),
    modifier: Number(stressEmit.modifier),
    rationale: String(stressEmit.rationale ?? ""),
  };
  rationale.push(`stress → ${stress.label} (×${stress.modifier}) — ${stress.rationale}`);

  // 2. Entropy profile (from narrative state)
  const profileEmit = applyRules(data.stateToEntropyProfile, ctx);
  const profileName = String(profileEmit.profile);
  const profileData = lookupEntropyProfile(data.entropyProfiles, profileName);
  const baseTolerance = parseToleranceScalar(profileData.cliche_tolerance);
  rationale.push(
    `profile → ${profileName} (base tolerance ${baseTolerance}) — ${profileEmit.rationale ?? ""}`,
  );

  // 3. Archetype (from character file)
  const archetypeEmit = applyRules(data.characterToArchetypeVoice.archetype, ctx);
  const archetype = {
    label: String(archetypeEmit.archetype),
    modifier: Number(archetypeEmit.modifier),
    rationale: String(archetypeEmit.rationale ?? ""),
  };
  rationale.push(
    `archetype → ${archetype.label} (×${archetype.modifier}) — ${archetype.rationale}`,
  );

  // 4. Voice profile (from character file)
  const voiceEmit = applyRules(data.characterToArchetypeVoice.voice, ctx);
  const voice = expandVoiceEmit(voiceEmit, character);
  rationale.push(`voice → ${voice.profileRef ?? "(none)"}`);

  // 5. Lenses + banned words (from scene_type and profile)
  const lensSelection =
    data.sceneTypeToLenses.scene_types[sceneType] ?? data.sceneTypeToLenses.default;
  const lenses = { primary: lensSelection.primary, secondary: lensSelection.secondary };
  const bannedWords = uniq([
    ...(lensSelection.banned_words ?? []),
    ...(profileData.banned_words ?? []),
  ]);
  rationale.push(
    `lenses → primary=${lenses.primary}, secondary=${lenses.secondary ?? "none"} (scene_type=${sceneType})`,
  );

  // 6. Voice-rigidity ceiling (character-stable; same for every passage)
  const ceiling = resolveCeiling(
    character.voice_rigidity,
    data.toleranceFormula.voice_rigidity_ceilings,
  );
  if (ceiling !== null) {
    rationale.push(`ceiling → ${ceiling} (voice_rigidity=${character.voice_rigidity})`);
  }

  return {
    entropyProfile: {
      name: profileName,
      baseTolerance,
      sentenceVariance: profileData.sentence_length_variance,
      requiredLenses: profileData.required_lenses ?? [],
      profileBannedWords: profileData.banned_words ?? [],
    },
    stress,
    archetype,
    lenses,
    bannedWords,
    voice,
    ceiling,
    rationale,
    _preContextProduct: baseTolerance * archetype.modifier * stress.modifier,
    _clamp: data.toleranceFormula.clamp,
  };
}

// ─── Passage-level compute ──────────────────────────────────────────

function computePassage(
  scene: ScenePrescription,
  passage: PassageContext,
  data: BridgeData,
): PassagePrescription {
  const ctxMod =
    data.toleranceFormula.context_modifiers[passage] ??
    data.toleranceFormula.context_modifiers.default ?? {
      modifier: 1.0,
      description: "no context modifier configured",
    };

  const computed = scene._preContextProduct * ctxMod.modifier;
  const { minimum, maximum } = scene._clamp;
  const clamped = Math.min(Math.max(computed, minimum), maximum);
  const final = scene.ceiling === null ? clamped : Math.min(clamped, scene.ceiling);
  const ceilingActive = scene.ceiling !== null && clamped > scene.ceiling;

  const rationale =
    `passage(${passage}) → context ×${ctxMod.modifier}, ` +
    `computed=${computed.toFixed(3)} clamped=${clamped.toFixed(3)}` +
    (scene.ceiling === null
      ? " (no ceiling)"
      : ` ceiling=${scene.ceiling} final=${final.toFixed(3)}${ceilingActive ? " [CAPPED]" : ""}`);

  return {
    passage,
    contextModifier: { modifier: ctxMod.modifier, description: ctxMod.description },
    effectiveTolerance: {
      computed,
      clamped,
      ceiling: scene.ceiling,
      final,
      ceilingActive,
    },
    rationale,
  };
}

// ─── Flatten for legacy single-passage API ──────────────────────────

function flattenPrescription(
  scene: ScenePrescription,
  pass: PassagePrescription,
): Prescription {
  return {
    entropyProfile: scene.entropyProfile,
    stress: scene.stress,
    archetype: scene.archetype,
    contextModifier: { context: pass.passage, modifier: pass.contextModifier.modifier },
    effectiveTolerance: pass.effectiveTolerance,
    lenses: scene.lenses,
    bannedWords: scene.bannedWords,
    voice: scene.voice,
    rationale: [...scene.rationale, pass.rationale],
  };
}

// ─── Evaluation context ─────────────────────────────────────────────

function buildEvaluationContext(
  pov: string,
  state: NarrativeStateSnapshot,
  character: CharacterFile,
): Record<string, unknown> {
  const povVector = state.vectors.find((v) => v.character === pov);
  if (!povVector) {
    throw new Error(`POV character "${pov}" not present in state.vectors`);
  }
  return {
    // narrative-state — character vectors for POV
    trauma: povVector.trauma,
    mask: povVector.mask,
    desire: povVector.desire,
    agency: povVector.agency,
    // narrative-state — scene axes
    axis_internal: state.axes.internal,
    axis_relationship: state.axes.relationship,
    axis_external: state.axes.external,
    axis_temporal: state.axes.temporal,
    // character file properties
    role: character.role,
    wound: character.wound,
    truth: character.truth,
    voice_profile: character.voice_profile,
    gender_voice: character.gender_voice,
  };
}

// ─── Rule engine ────────────────────────────────────────────────────

function applyRules(set: RuleSet, ctx: Record<string, unknown>): Record<string, unknown> {
  for (const rule of set.rules) {
    if (matchesWhen(rule.when, ctx)) return rule.emit;
  }
  return set.default;
}

function matchesWhen(clause: WhenClause, ctx: Record<string, unknown>): boolean {
  // Combinator: all
  if (isAllClause(clause)) {
    return clause.all.every((sub) => matchesWhen(sub, ctx));
  }
  // Combinator: any
  if (isAnyClause(clause)) {
    return clause.any.some((sub) => matchesWhen(sub, ctx));
  }
  // Explicit op: { field, op, value }
  if (isOpClause(clause)) {
    return matchOp(ctx[clause.field], clause.op, clause.value);
  }
  // Shorthand: every key in the clause is a field name; values are anchor ids
  // or arrays of anchor ids (one-of). All keys must match (implicit AND).
  for (const [field, value] of Object.entries(clause)) {
    const actual = ctx[field];
    if (Array.isArray(value)) {
      if (!value.includes(actual as never)) return false;
    } else if (actual !== value) {
      return false;
    }
  }
  return true;
}

function isAllClause(c: WhenClause): c is { all: WhenClause[] } {
  return typeof c === "object" && c !== null && Array.isArray((c as { all?: unknown }).all);
}
function isAnyClause(c: WhenClause): c is { any: WhenClause[] } {
  return typeof c === "object" && c !== null && Array.isArray((c as { any?: unknown }).any);
}
function isOpClause(c: WhenClause): c is { field: string; op: string; value?: unknown } {
  return (
    typeof c === "object" &&
    c !== null &&
    typeof (c as { field?: unknown }).field === "string" &&
    typeof (c as { op?: unknown }).op === "string"
  );
}

function matchOp(actual: unknown, op: string, expected: unknown): boolean {
  switch (op) {
    case "==":
      return actual === expected;
    case "!=":
      return actual !== expected;
    case ">=":
      return Number(actual) >= Number(expected);
    case "<=":
      return Number(actual) <= Number(expected);
    case ">":
      return Number(actual) > Number(expected);
    case "<":
      return Number(actual) < Number(expected);
    case "present":
      return actual !== undefined && actual !== null;
    default:
      throw new Error(`unknown op: ${op}`);
  }
}

// ─── Helpers ────────────────────────────────────────────────────────

function lookupEntropyProfile(
  file: BridgeInputs["data"]["entropyProfiles"],
  name: string,
): EntropyProfile {
  const profile = file.profiles[name];
  if (!profile) {
    throw new Error(
      `entropy profile "${name}" not found in entropy_profiles.yaml; available: ${Object.keys(file.profiles).join(", ")}`,
    );
  }
  return profile;
}

/**
 * Parse the tolerance scalar out of strings like "Strict (0.0)" or
 * "Moderate (0.3)" from entropy_profiles.yaml. Throws if the parenthesized
 * number is missing or unparsable — the YAML is the contract.
 */
export function parseToleranceScalar(encoded: string): number {
  const m = encoded.match(/\(([\d.]+)\)\s*$/);
  if (!m) {
    throw new Error(`cannot parse tolerance scalar from "${encoded}"`);
  }
  const n = Number(m[1]);
  if (Number.isNaN(n)) {
    throw new Error(`tolerance scalar in "${encoded}" is not a number`);
  }
  return n;
}

function resolveCeiling(
  rigidity: VoiceRigidity | undefined,
  ceilings: Record<string, number | null>,
): number | null {
  if (rigidity === undefined) return null;
  const v = ceilings[rigidity];
  return v ?? null;
}

type VoiceRigidity = NonNullable<CharacterFile["voice_rigidity"]>;

function expandVoiceEmit(
  emit: Record<string, unknown>,
  character: CharacterFile,
): Prescription["voice"] {
  // Resolve the {character.voice_profile} placeholder used by the
  // explicit_profile rule.
  let profileRef = emit.profile_ref as string | null | undefined;
  if (profileRef === "{character.voice_profile}") {
    profileRef = character.voice_profile ?? null;
  }
  return {
    profileRef: profileRef ?? null,
    primarySense: emit.primary_sense as string[] | undefined,
    interiority: emit.interiority as string | undefined,
    desireType: emit.desire_type as string | undefined,
    pacing: emit.pacing as string | undefined,
    lensBias: emit.lens_bias as string[] | undefined,
  };
}

function uniq<T>(xs: T[]): T[] {
  return Array.from(new Set(xs));
}
