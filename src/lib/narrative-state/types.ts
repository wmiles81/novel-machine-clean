/**
 * Narrative state — Likert-style anchor sets for character vectors and
 * scene-level tension axes. Inputs to the Semantic Physics Engine.
 *
 * Canonical source: `semantic_physics_engine/narrative_state/anchors/` in the
 * external SPE repo. `./anchors/` here is a vendored copy. The string-literal
 * arrays below MUST stay in sync with the `anchors[].id` lists in those YAMLs.
 * When the anchor set stabilizes, replace this hand-mirroring with build-time
 * codegen from the YAML.
 *
 * Ordering of each array is significant: indices represent the Likert order
 * (low → high, or for signed scales like `charge`, negative pole → positive
 * pole with the zero crossing in the middle).
 */

export const TRAUMA_ANCHORS = [
  "dormant",
  "alert",
  "avoidant_quiet",
  "avoidant_visible",
  "flooded",
] as const;
export type Trauma = (typeof TRAUMA_ANCHORS)[number];

export const MASK_ANCHORS = [
  "intact",
  "strained",
  "cracking",
  "off",
  "reseating",
] as const;
export type Mask = (typeof MASK_ANCHORS)[number];

export const DESIRE_ANCHORS = [
  "latent",
  "naming",
  "pursuing",
  "gripping",
  "all_consuming",
] as const;
export type Desire = (typeof DESIRE_ANCHORS)[number];

/**
 * Signed scale. `neutral` is the zero crossing.
 * Anchors before it are repulsive; anchors after it are attractive.
 */
export const CHARGE_ANCHORS = [
  "open_hostility",
  "wary_repulsion",
  "neutral",
  "drawn",
  "captured",
  "irreversible",
] as const;
export type Charge = (typeof CHARGE_ANCHORS)[number];
export const CHARGE_ZERO_CROSSING: Charge = "neutral";

export const AGENCY_ANCHORS = [
  "powerless",
  "complying",
  "asserting",
  "directing",
  "commanding",
] as const;
export type Agency = (typeof AGENCY_ANCHORS)[number];

export const AXIS_INTERNAL_ANCHORS = [
  "wound_dominant",
  "wound_pulling",
  "balanced",
  "growth_pulling",
  "growth_arrived",
] as const;
export type AxisInternal = (typeof AXIS_INTERNAL_ANCHORS)[number];

export const AXIS_RELATIONSHIP_ANCHORS = [
  "iced",
  "cold",
  "cool",
  "warming",
  "hot",
  "fusing",
] as const;
export type AxisRelationship = (typeof AXIS_RELATIONSHIP_ANCHORS)[number];

export const AXIS_EXTERNAL_ANCHORS = [
  "calm",
  "stirring",
  "pressing",
  "threatening",
  "breaking",
] as const;
export type AxisExternal = (typeof AXIS_EXTERNAL_ANCHORS)[number];

export const AXIS_TEMPORAL_ANCHORS = [
  "unbounded",
  "ticking",
  "deadline_felt",
  "urgent",
  "last_chance",
] as const;
export type AxisTemporal = (typeof AXIS_TEMPORAL_ANCHORS)[number];

/**
 * Per-character vector state. One of these per (scene, character).
 * `charge` is intentionally not here — charge is per-pair (see SceneCharge).
 */
export interface CharacterVectorState {
  character: string;
  trauma: Trauma;
  mask: Mask;
  desire: Desire;
  agency: Agency;
}

/**
 * Per-pair relational charge for a scene. The pair is unordered; canonicalize
 * by sorting the two character ids alphabetically at write time.
 */
export interface SceneCharge {
  pair: [string, string];
  charge: Charge;
}

/**
 * Scene-level axis state. One of these per scene.
 */
export interface SceneAxes {
  internal: AxisInternal;
  relationship: AxisRelationship;
  external: AxisExternal;
  temporal: AxisTemporal;
}

/**
 * The name of the variable the drafter should treat as dominant for tone
 * routing in this scene. The dominant variable's `prose_tone` field in its
 * anchor file is the primary register instruction.
 */
export type DominantVariable =
  | "trauma"
  | "mask"
  | "desire"
  | "agency"
  | "charge"
  | "axis_internal"
  | "axis_relationship"
  | "axis_external"
  | "axis_temporal";

/**
 * Full per-scene narrative-state snapshot. Consumed by scene-drafter (as a
 * tone-routing input) and by audit panels (as a continuity assertion to test
 * against the prose). Feeds the semantic-physics bridge.
 */
export interface NarrativeStateSnapshot {
  scene: string;
  pov: string;
  vectors: CharacterVectorState[];
  charges: SceneCharge[];
  axes: SceneAxes;
  dominant: DominantVariable;
}

/**
 * Step distance between two anchors on an ordered scale. Used by transition
 * checkers ("did this anchor move more than one step in one scene without a
 * named event?"). Returns a signed integer: positive = moved toward the
 * higher-index pole, negative = moved toward the lower-index pole.
 *
 * Throws on unknown anchor — the caller passed a malformed state.
 */
export function anchorStep<T extends readonly string[]>(
  scale: T,
  from: T[number],
  to: T[number],
): number {
  const fromIdx = scale.indexOf(from);
  const toIdx = scale.indexOf(to);
  if (fromIdx === -1) throw new Error(`unknown anchor on scale: ${from}`);
  if (toIdx === -1) throw new Error(`unknown anchor on scale: ${to}`);
  return toIdx - fromIdx;
}
