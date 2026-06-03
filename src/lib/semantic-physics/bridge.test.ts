import { describe, expect, it, beforeAll } from "vitest";
import {
  deriveScene,
  deriveSemanticPhysics,
  loadBridgeData,
  parseToleranceScalar,
} from ".";
import type {
  BridgeData,
  BridgeInputs,
  CharacterFile,
  PassageContext,
  SceneInputs,
} from "./types";
import type { NarrativeStateSnapshot } from "../narrative-state/types";

// Shared fixture: a baseline character + scene the individual tests mutate.

let data: BridgeData;

beforeAll(() => {
  data = loadBridgeData();
});

function makeState(overrides: Partial<NarrativeStateSnapshot["axes"]> = {}, vectorOverrides: Partial<NarrativeStateSnapshot["vectors"][number]> = {}): NarrativeStateSnapshot {
  return {
    scene: "scene_01",
    pov: "elizabeth",
    vectors: [
      {
        character: "elizabeth",
        // Baseline is deliberately quiet: dormant/intact keep stress at the
        // low_arousal_baseline rule unless a test overrides. external=stirring
        // + temporal=deadline_felt falls through to breezy_dialogue (mid).
        trauma: "dormant",
        mask: "intact",
        desire: "pursuing",
        agency: "asserting",
        ...vectorOverrides,
      },
    ],
    charges: [],
    axes: {
      internal: "balanced",
      relationship: "cool",
      external: "stirring",
      temporal: "deadline_felt",
      ...overrides,
    },
    dominant: "mask",
  };
}

function makeCharacter(overrides: Partial<CharacterFile> = {}): CharacterFile {
  return {
    name: "elizabeth",
    role: "protagonist",
    voice_rigidity: "medium",
    ...overrides,
  };
}

function inputs(partial: Partial<BridgeInputs> = {}): BridgeInputs {
  return {
    pov: "elizabeth",
    character: makeCharacter(),
    state: makeState(),
    sceneType: "dialogue_heavy",
    passage: "dialogue",
    data,
    ...partial,
  };
}

describe("parseToleranceScalar", () => {
  it("parses canonical Strict (0.0) form", () => {
    expect(parseToleranceScalar("Strict (0.0)")).toBe(0.0);
    expect(parseToleranceScalar("Moderate (0.3)")).toBe(0.3);
  });
  it("throws on missing parenthesized number", () => {
    expect(() => parseToleranceScalar("Strict")).toThrow();
  });
});

describe("deriveSemanticPhysics — entropy profile selection", () => {
  it("picks high_entropy_action when external is breaking", () => {
    const p = deriveSemanticPhysics(
      inputs({ state: makeState({ external: "breaking" }) }),
    );
    expect(p.entropyProfile.name).toBe("high_entropy_action");
    expect(p.entropyProfile.baseTolerance).toBe(0.0);
  });

  it("picks high_entropy_action when temporal is last_chance", () => {
    const p = deriveSemanticPhysics(
      inputs({ state: makeState({ temporal: "last_chance" }) }),
    );
    expect(p.entropyProfile.name).toBe("high_entropy_action");
  });

  it("picks deep_pov_reflection when external and temporal are both low", () => {
    const p = deriveSemanticPhysics(
      inputs({ state: makeState({ external: "calm", temporal: "unbounded" }) }),
    );
    expect(p.entropyProfile.name).toBe("deep_pov_reflection");
  });

  it("falls back to breezy_dialogue otherwise", () => {
    const p = deriveSemanticPhysics(inputs());
    expect(p.entropyProfile.name).toBe("breezy_dialogue");
    expect(p.entropyProfile.baseTolerance).toBe(0.3);
  });
});

describe("deriveSemanticPhysics — stress selection", () => {
  it("panicked when trauma is flooded", () => {
    const p = deriveSemanticPhysics(
      inputs({ state: makeState({}, { trauma: "flooded" }) }),
    );
    expect(p.stress.label).toBe("panicked");
    expect(p.stress.modifier).toBe(2.0);
  });

  it("vulnerable when mask is off", () => {
    const p = deriveSemanticPhysics(
      inputs({ state: makeState({}, { mask: "off" }) }),
    );
    expect(p.stress.label).toBe("vulnerable");
    expect(p.stress.modifier).toBe(1.3);
  });

  it("aroused when axis_relationship is hot", () => {
    const p = deriveSemanticPhysics(
      inputs({ state: makeState({ relationship: "hot" }) }),
    );
    expect(p.stress.label).toBe("aroused");
  });

  it("falls back to calm baseline", () => {
    const p = deriveSemanticPhysics(
      inputs({
        state: makeState(
          { external: "calm" },
          { trauma: "dormant", mask: "intact" },
        ),
      }),
    );
    expect(p.stress.label).toBe("calm");
    expect(p.stress.modifier).toBe(1.0);
  });
});

describe("deriveSemanticPhysics — archetype + voice rigidity", () => {
  it("comic_sidekick with dialogue context gets high effective tolerance, capped by medium ceiling", () => {
    const p = deriveSemanticPhysics(
      inputs({
        character: makeCharacter({ role: "comic_relief", voice_rigidity: "medium" }),
      }),
    );
    // breezy_dialogue (0.3) × comic_sidekick (2.5) × calm (1.0) × dialogue (1.3) = 0.975
    // medium ceiling = 0.75
    expect(p.archetype.label).toBe("comic_sidekick");
    expect(p.effectiveTolerance.computed).toBeCloseTo(0.975, 3);
    expect(p.effectiveTolerance.clamped).toBeCloseTo(0.975, 3);
    expect(p.effectiveTolerance.ceiling).toBe(0.75);
    expect(p.effectiveTolerance.final).toBeCloseTo(0.75, 3);
    expect(p.effectiveTolerance.ceilingActive).toBe(true);
  });

  it("high rigidity caps at 0.5", () => {
    const p = deriveSemanticPhysics(
      inputs({ character: makeCharacter({ role: "comic_relief", voice_rigidity: "high" }) }),
    );
    expect(p.effectiveTolerance.final).toBeCloseTo(0.5, 3);
  });

  it("no rigidity field means no ceiling", () => {
    const p = deriveSemanticPhysics(
      inputs({ character: makeCharacter({ voice_rigidity: undefined }) }),
    );
    expect(p.effectiveTolerance.ceiling).toBeNull();
    expect(p.effectiveTolerance.ceilingActive).toBe(false);
  });
});

describe("deriveSemanticPhysics — lenses and banned words", () => {
  it("dialogue_heavy scene → acoustics primary", () => {
    const p = deriveSemanticPhysics(inputs({ sceneType: "dialogue_heavy" }));
    expect(p.lenses.primary).toBe("acoustics");
    expect(p.lenses.secondary).toBeNull();
  });

  it("intimate_moment scene unions scene + profile banned words", () => {
    const p = deriveSemanticPhysics(inputs({ sceneType: "intimate_moment" }));
    expect(p.lenses.primary).toBe("tactile_intimacy");
    expect(p.bannedWords).toEqual(
      expect.arrayContaining(["electricity", "spark", "shiver", "tingle", "coil"]),
    );
  });

  it("unknown scene type falls back to default", () => {
    const p = deriveSemanticPhysics(inputs({ sceneType: "made_up_scene_type" }));
    expect(p.lenses.primary).toBe("acoustics");
  });
});

describe("deriveSemanticPhysics — error cases", () => {
  it("throws when POV not present in state.vectors", () => {
    expect(() =>
      deriveSemanticPhysics(inputs({ pov: "ghost" })),
    ).toThrow(/not present in state\.vectors/);
  });
});

// ─── deriveScene (multi-passage) ────────────────────────────────────

function sceneInputs(partial: Partial<SceneInputs> = {}): SceneInputs {
  return {
    pov: "elizabeth",
    character: makeCharacter(),
    state: makeState(),
    sceneType: "dialogue_heavy",
    data,
    ...partial,
  };
}

describe("deriveScene — multi-passage", () => {
  const passages: PassageContext[] = ["internal_monologue", "dialogue", "action_sequence"];

  it("emits one passage prescription per requested passage", () => {
    const d = deriveScene(sceneInputs(), passages);
    expect(d.passages).toHaveLength(3);
    expect(d.passages.map((p) => p.passage)).toEqual(passages);
  });

  it("scene-level constants stay identical across passages", () => {
    const d = deriveScene(sceneInputs(), passages);
    expect(d.scene.entropyProfile.name).toBe("breezy_dialogue");
    expect(d.scene.stress.label).toBe("calm");
    expect(d.scene.archetype.label).toBe("protagonist");
    expect(d.scene.lenses.primary).toBe("acoustics");
    // No per-passage drift on the scene fields themselves.
    expect(d.scene.bannedWords).toEqual([]);
  });

  it("context modifier and effective tolerance differ per passage", () => {
    const d = deriveScene(
      sceneInputs({ character: makeCharacter({ role: "comic_relief" }) }),
      passages,
    );
    // base 0.3 × archetype 2.5 × stress 1.0 = 0.75 pre-context
    // internal_monologue ×0.8 → 0.6;  dialogue ×1.3 → 0.975 (medium ceiling caps to 0.75);
    // action_sequence ×0.7 → 0.525
    const byPassage = Object.fromEntries(d.passages.map((p) => [p.passage, p]));
    expect(byPassage.internal_monologue.contextModifier.modifier).toBe(0.8);
    expect(byPassage.internal_monologue.effectiveTolerance.computed).toBeCloseTo(0.6, 3);
    expect(byPassage.internal_monologue.effectiveTolerance.final).toBeCloseTo(0.6, 3);
    expect(byPassage.internal_monologue.effectiveTolerance.ceilingActive).toBe(false);

    expect(byPassage.dialogue.effectiveTolerance.computed).toBeCloseTo(0.975, 3);
    expect(byPassage.dialogue.effectiveTolerance.final).toBeCloseTo(0.75, 3);
    expect(byPassage.dialogue.effectiveTolerance.ceilingActive).toBe(true);

    expect(byPassage.action_sequence.effectiveTolerance.computed).toBeCloseTo(0.525, 3);
    expect(byPassage.action_sequence.effectiveTolerance.final).toBeCloseTo(0.525, 3);
  });

  it("ceiling is reported on every passage even when inactive", () => {
    const d = deriveScene(
      sceneInputs({ character: makeCharacter({ voice_rigidity: "high" }) }),
      passages,
    );
    for (const p of d.passages) {
      expect(p.effectiveTolerance.ceiling).toBe(0.5);
    }
  });

  it("matches deriveSemanticPhysics for a single passage", () => {
    const single = deriveSemanticPhysics(inputs({ passage: "action_sequence" }));
    const multi = deriveScene(sceneInputs(), ["action_sequence"]);
    expect(multi.passages[0].effectiveTolerance.final).toBeCloseTo(
      single.effectiveTolerance.final,
      6,
    );
    expect(multi.scene.entropyProfile.name).toBe(single.entropyProfile.name);
  });

  it("throws when called with an empty passage list", () => {
    expect(() => deriveScene(sceneInputs(), [])).toThrow(/at least one passage/);
  });
});
