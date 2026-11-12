import { describe, expect, it } from "vitest";
import { COMPETENCIES } from "./data";
import { ANANYA_SCORES, band, cohortAvg, composite, DEFAULT_WEIGHTS, MATRIX_TOOLS, PEOPLE, type Weights } from "./scoring";

const zero = { ST: 0, DM: 0, DR: 0, LP: 0, SM: 0, AC: 0 };

describe("default weights", () => {
  it("total 100 for every competency", () => {
    for (const c of COMPETENCIES) {
      const total = MATRIX_TOOLS.reduce((sum, t) => sum + DEFAULT_WEIGHTS[t][c.id], 0);
      expect(total, c.name).toBe(100);
    }
  });
});

describe("composite", () => {
  it("is the weighted average of the tools that scored a competency", () => {
    const w: Weights = { case: { ...zero, ST: 75 }, sim: { ...zero, ST: 25 } };
    const c = composite({ case: { ST: 4 }, sim: { ST: 2 } }, w);
    expect(c.ST).toBeCloseTo(3.5);
  });

  it("re-weights over the remaining tools when one has no score", () => {
    const w: Weights = { case: { ...zero, ST: 75 }, sim: { ...zero, ST: 25 } };
    expect(composite({ sim: { ST: 2 } }, w).ST).toBe(2);
  });

  it("ignores scores from tools with no weight for that competency", () => {
    const w: Weights = { case: { ...zero, ST: 100 }, sim: { ...zero } };
    expect(composite({ case: { ST: 3 }, sim: { ST: 5 } }, w).ST).toBe(3);
  });

  it("returns null for a competency with no scored tool, and leaves it out of the overall", () => {
    const w: Weights = { case: { ...zero, ST: 100, DM: 100 } };
    const c = composite({ case: { ST: 4 } }, w);
    expect(c.DM).toBeNull();
    expect(c.overall).toBe(4);
  });

  it("returns a null overall when nothing is scored", () => {
    expect(composite({}, DEFAULT_WEIGHTS).overall).toBeNull();
  });

  it("gives the demo participant the Decision Making score the worked example expects", () => {
    // (25×3.5 + 20×3.8 + 20×3.4 + 15×3.9 + 20×3.6) / 100
    expect(composite(ANANYA_SCORES, DEFAULT_WEIGHTS).DM).toBeCloseTo(3.62, 2);
  });
});

describe("band", () => {
  it.each([
    [4, "Strength"],
    [3.99, "Meets"],
    [3.25, "Meets"],
    [3.24, "Developing"],
    [2.75, "Developing"],
    [2.74, "Development need"],
  ])("%f is %s", (v, label) => {
    expect(band(v).label).toBe(label);
  });

  it("has no band without a score", () => {
    expect(band(null).label).toBe("—");
  });
});

describe("cohortAvg", () => {
  it("averages only the people who have a score", () => {
    const people = [{ comps: { ...zero, ST: 4 } }, { comps: { ...zero, ST: 2 } }, { comps: { ...zero, ST: null } }];
    expect(cohortAvg("ST", people)).toBe(3);
  });

  it("is null for an empty cohort", () => {
    expect(cohortAvg("ST", [])).toBeNull();
  });
});

describe("demo cohort", () => {
  it("is deterministic and keeps every score on the 1–5 scale", () => {
    expect(PEOPLE).toHaveLength(24);
    for (const p of PEOPLE) for (const v of Object.values(p.comps)) {
      if (v == null) continue;
      expect(v).toBeGreaterThanOrEqual(1);
      expect(v).toBeLessThanOrEqual(5);
    }
  });
});
