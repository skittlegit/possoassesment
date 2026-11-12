import { COMPETENCIES, type CompetencyId, type ToolId } from "./data";

/* Tools that contribute to the composite. Vendor psychometrics inform the narrative only. */
export const MATRIX_TOOLS: ToolId[] = ["case", "sjt", "inbasket", "sim", "bei", "aibei", "roleplay", "airp", "f360"];

export const MATRIX_NAMES: Record<string, string> = {
  case: "Case Study",
  sjt: "SJT",
  inbasket: "In-Basket",
  sim: "Simulation",
  bei: "BEI (live)",
  aibei: "AI-Led BEI",
  roleplay: "Role Play",
  airp: "AI Role Play",
  f360: "360° Feedback",
};

export type Weights = Record<string, Record<CompetencyId, number>>;
export type ToolScores = Record<string, Partial<Record<CompetencyId, number>>>;

/* Each competency column sums to 100. */
export const DEFAULT_WEIGHTS: Weights = {
  case: { ST: 30, DM: 25, DR: 20, LP: 0, SM: 0, AC: 0 },
  sjt: { ST: 0, DM: 20, DR: 0, LP: 15, SM: 15, AC: 20 },
  inbasket: { ST: 0, DM: 20, DR: 20, LP: 0, SM: 15, AC: 0 },
  sim: { ST: 30, DM: 15, DR: 20, LP: 0, SM: 0, AC: 20 },
  bei: { ST: 20, DM: 0, DR: 20, LP: 30, SM: 0, AC: 20 },
  aibei: { ST: 0, DM: 0, DR: 0, LP: 20, SM: 20, AC: 20 },
  roleplay: { ST: 0, DM: 0, DR: 0, LP: 20, SM: 25, AC: 0 },
  airp: { ST: 0, DM: 0, DR: 0, LP: 0, SM: 25, AC: 0 },
  f360: { ST: 20, DM: 20, DR: 20, LP: 15, SM: 0, AC: 20 },
};

/* Ananya's final tool scores (1–5). */
export const ANANYA_SCORES: ToolScores = {
  case: { ST: 4.0, DM: 3.5, DR: 4.0 },
  sjt: { DM: 3.8, LP: 3.2, SM: 3.6, AC: 4.2 },
  inbasket: { DM: 3.4, DR: 4.2, SM: 3.0 },
  sim: { ST: 4.3, DM: 3.9, DR: 3.7, AC: 4.0 },
  bei: { ST: 3.5, DR: 4.0, LP: 2.8, AC: 3.5 },
  aibei: { LP: 3.0, SM: 3.4, AC: 3.8 },
  roleplay: { LP: 2.6, SM: 3.2 },
  airp: { SM: 3.8 },
  f360: { ST: 3.8, DM: 3.6, DR: 4.4, LP: 3.1, AC: 3.9 },
};

export type Composite = Record<CompetencyId, number | null> & { overall: number | null };

/* C_k = Σ w_tk · s_tk / Σ w_tk, renormalised over tools actually scored. */
export function composite(scores: ToolScores = ANANYA_SCORES, w: Weights = DEFAULT_WEIGHTS): Composite {
  const out = { overall: null } as Composite;
  for (const c of COMPETENCIES) {
    let s = 0;
    let t = 0;
    for (const tl of MATRIX_TOOLS) {
      const wt = w[tl]?.[c.id] ?? 0;
      const v = scores[tl]?.[c.id];
      if (wt > 0 && v != null) {
        s += wt * v;
        t += wt;
      }
    }
    out[c.id] = t ? s / t : null;
  }
  const vals = COMPETENCIES.map((c) => out[c.id]).filter((v): v is number => v != null);
  out.overall = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
  return out;
}

export type Band = { label: string; tone: "ok" | "info" | "warn" | "bad" | "neutral" };

export function band(v: number | null | undefined): Band {
  if (v == null) return { label: "—", tone: "neutral" };
  if (v >= 4) return { label: "Strength", tone: "ok" };
  if (v >= 3.25) return { label: "Meets", tone: "info" };
  if (v >= 2.75) return { label: "Developing", tone: "warn" };
  return { label: "Development need", tone: "bad" };
}

export const f1 = (v: number | null | undefined) => (v == null ? "—" : v.toFixed(1));
export const f2 = (v: number | null | undefined) => (v == null ? "—" : v.toFixed(2));

/* ---------------- Cohort (deterministic mock) ---------------- */

const PEOPLE_RAW: [string, string, string, number, "complete" | "progress" | "overdue", number][] = [
  ["Ananya Rao", "Consulting", "Hyderabad", 31, "complete", 100],
  ["Rohan Mehta", "Tax", "Mumbai", 29, "complete", 100],
  ["Kavya Nair", "Audit & Assurance", "Chennai", 33, "complete", 100],
  ["Vikram Singh", "Risk Advisory", "Pune", 35, "complete", 100],
  ["Sneha Kulkarni", "Talent", "Pune", 30, "complete", 100],
  ["Arjun Reddy", "Consulting", "Hyderabad", 34, "complete", 100],
  ["Ishita Bose", "Financial Advisory", "Kolkata", 28, "complete", 100],
  ["Farhan Qureshi", "Enabling Areas", "Hyderabad", 32, "complete", 100],
  ["Meghna Das", "Tax", "Kolkata", 27, "complete", 100],
  ["Karthik Iyer", "Risk Advisory", "Chennai", 36, "complete", 100],
  ["Pooja Sharma", "Audit & Assurance", "Mumbai", 31, "complete", 100],
  ["Nikhil Joshi", "Consulting", "Pune", 30, "complete", 100],
  ["Divya Menon", "Financial Advisory", "Chennai", 29, "complete", 100],
  ["Aditya Verma", "Risk Advisory", "Hyderabad", 38, "complete", 100],
  ["Ritika Gupta", "Talent", "Mumbai", 28, "complete", 100],
  ["Sameer Khan", "Enabling Areas", "Pune", 33, "complete", 100],
  ["Lakshmi Pillai", "Consulting", "Chennai", 35, "complete", 100],
  ["Harsh Patel", "Tax", "Mumbai", 26, "complete", 100],
  ["Neha Agarwal", "Audit & Assurance", "Kolkata", 30, "complete", 100],
  ["Siddharth Rao", "Risk Advisory", "Hyderabad", 32, "complete", 100],
  ["Tanvi Deshpande", "Financial Advisory", "Pune", 29, "complete", 100],
  ["Manoj Kumar", "Consulting", "Hyderabad", 40, "progress", 82],
  ["Aisha Fernandes", "Tax", "Mumbai", 27, "progress", 64],
  ["Rahul Bhat", "Enabling Areas", "Chennai", 34, "overdue", 45],
];

export function seeded(i: number) {
  const x = Math.sin(i * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export type Person = {
  id: string;
  name: string;
  initials: string;
  fn: string;
  loc: string;
  age: number;
  status: "complete" | "progress" | "overdue" | "invited";
  prog: number;
  email: string;
  hipo: boolean;
  comps: Record<CompetencyId, number | null>;
  overall: number | null;
};

const MEAN: Record<CompetencyId, number> = { ST: 3.45, DM: 3.45, DR: 3.8, LP: 2.95, SM: 3.35, AC: 3.55 };

export const PEOPLE: Person[] = PEOPLE_RAW.map(([name, fn, loc, age, status, prog], i) => {
  const comps = {} as Record<CompetencyId, number | null>;
  if (i === 0) {
    const c = composite();
    COMPETENCIES.forEach((k) => (comps[k.id] = c[k.id] == null ? null : +c[k.id]!.toFixed(2)));
  } else {
    const ability = (seeded(i * 13) - 0.45) * 1.7;
    const fnBoost = fn === "Risk Advisory" || fn === "Consulting" ? 0.35 : 0;
    COMPETENCIES.forEach((k, j) => {
      const v = MEAN[k.id] + ability + (seeded(i * 7 + j) - 0.5) * 0.7 + (k.id === "ST" ? fnBoost : 0);
      comps[k.id] = +Math.max(1.8, Math.min(4.9, v)).toFixed(2);
    });
    if (status !== "complete") COMPETENCIES.forEach((k) => seeded(i + k.id.length) > 0.5 && (comps[k.id] = null));
  }
  const vals = Object.values(comps).filter((v): v is number => v != null);
  return {
    id: "P-" + (1241 + i),
    name,
    initials: name
      .split(" ")
      .map((s) => s[0])
      .join(""),
    fn,
    loc,
    age,
    status,
    prog,
    email: name.toLowerCase().replace(" ", ".") + "@deloitte.com",
    hipo: i % 3 === 0,
    comps,
    overall: vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null,
  };
});

export const COMPLETED = PEOPLE.filter((p) => p.status === "complete");

/* Average for one competency across a cohort. Defaults to the demo cohort; pass another roster to benchmark against it. */
export function cohortAvg(cid: CompetencyId, people: Pick<Person, "comps">[] = COMPLETED) {
  const v = people.map((p) => p.comps[cid]).filter((x): x is number => x != null);
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
}
