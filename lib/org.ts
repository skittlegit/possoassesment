/* Tenant-level mock data: clients, engagements, rosters, staff, flags and activity. */

import { COMPETENCIES, type CompetencyId } from "./data";
import { PEOPLE, type Person } from "./scoring";

export type Client = {
  id: string;
  name: string;
  short: string;
  industry: string;
  hq: string;
  color: string;
  initial: string;
  domain: string;
  since: string;
  contact: string;
  contactRole: string;
  region: string;
  status: "Active" | "Onboarding" | "Dormant";
  framework: string;
};

export const CLIENTS: Client[] = [
  { id: "deloitte", name: "Deloitte India", short: "Deloitte", industry: "Professional services", hq: "Mumbai", color: "#26890D", initial: "D", domain: "deloitte.assess.possobuild.ai", since: "Mar 2025", contact: "Sunita Rao", contactRole: "Head of Talent", region: "India · Mumbai", status: "Active", framework: "PossoBuild Core Leadership" },
  { id: "northwind", name: "Northwind Pharma", short: "Northwind", industry: "Pharmaceuticals", hq: "Mumbai", color: "#1D4E89", initial: "N", domain: "northwind.assess.possobuild.ai", since: "Jan 2026", contact: "Rhea Kapoor", contactRole: "L&D Director", region: "India · Mumbai", status: "Active", framework: "Northwind Leadership Model" },
  { id: "kestrel", name: "Kestrel Bank", short: "Kestrel", industry: "Banking & financial services", hq: "Bengaluru", color: "#8A5A12", initial: "K", domain: "kestrel.assess.possobuild.ai", since: "Jul 2025", contact: "Arvind Menon", contactRole: "Campus Hiring Lead", region: "India · Mumbai", status: "Active", framework: "Graduate Potential (5)" },
  { id: "sagar", name: "Sagar Logistics", short: "Sagar", industry: "Logistics", hq: "Chennai", color: "#3B4B66", initial: "S", domain: "sagar.assess.possobuild.ai", since: "Sep 2026", contact: "Deepa Iyer", contactRole: "HR Business Partner", region: "India · Mumbai", status: "Onboarding", framework: "PossoBuild Core Leadership" },
  { id: "trident", name: "Trident Hospitals", short: "Trident", industry: "Healthcare", hq: "New Delhi", color: "#7A2E3B", initial: "T", domain: "trident.assess.possobuild.ai", since: "Nov 2024", contact: "Dr. Kabir Sethi", contactRole: "CHRO", region: "India · Mumbai", status: "Active", framework: "Trident Clinical Leadership" },
];

export const client = (id: string) => CLIENTS.find((c) => c.id === id);

export type Stage = "setup" | "live" | "scoring" | "reporting" | "closed";

export const STAGES: { id: Stage; label: string }[] = [
  { id: "setup", label: "Set-up" },
  { id: "live", label: "Live" },
  { id: "scoring", label: "Scoring & calibration" },
  { id: "reporting", label: "Reporting" },
  { id: "closed", label: "Closed" },
];

export const STAGE_TONE: Record<Stage, "neutral" | "info" | "warn" | "accent" | "ok"> = { setup: "neutral", live: "info", scoring: "warn", reporting: "accent", closed: "ok" };
export const stageLabel = (s: Stage) => STAGES.find((x) => x.id === s)!.label;

export type Engagement = {
  id: string;
  client: string;
  name: string;
  cohort: string;
  level: string;
  stage: Stage;
  opens: string;
  closes: string;
  reportsDue: string;
  n: number;
  done: number;
  risk: number;
  lead: string;
  tools: number;
};

export const ENGAGEMENTS: Engagement[] = [
  { id: "deloitte-jmac-c3", client: "deloitte", name: "Junior Managers Assessment Centre", cohort: "Cohort 3", level: "Junior Managers", stage: "scoring", opens: "28 Sep 2026", closes: "10 Oct 2026", reportsDue: "16 Oct 2026", n: 24, done: 21, risk: 1, lead: "Meera Iyer", tools: 11 },
  { id: "northwind-sldc", client: "northwind", name: "Senior Leadership Development Centre", cohort: "2026", level: "Senior leaders", stage: "live", opens: "5 Oct 2026", closes: "23 Oct 2026", reportsDue: "6 Nov 2026", n: 12, done: 7, risk: 2, lead: "Rahul Khanna", tools: 8 },
  { id: "kestrel-grad-26", client: "kestrel", name: "Graduate Campus Assessment", cohort: "2026 intake", level: "Graduates", stage: "live", opens: "1 Oct 2026", closes: "20 Oct 2026", reportsDue: "30 Oct 2026", n: 180, done: 146, risk: 8, lead: "Farah Siddiqui", tools: 4 },
  { id: "sagar-mmpc", client: "sagar", name: "Mid-Manager Promotion Centre", cohort: "Wave 1", level: "Mid-managers", stage: "setup", opens: "15 Oct 2026", closes: "31 Oct 2026", reportsDue: "14 Nov 2026", n: 40, done: 0, risk: 0, lead: "Meera Iyer", tools: 9 },
  { id: "trident-ftm", client: "trident", name: "First-Time Managers Programme", cohort: "Batch 4", level: "First-time managers", stage: "closed", opens: "1 Sep 2026", closes: "14 Sep 2026", reportsDue: "26 Sep 2026", n: 18, done: 18, risk: 0, lead: "Karan Bedi", tools: 7 },
  { id: "deloitte-jmac-c2", client: "deloitte", name: "Junior Managers Assessment Centre", cohort: "Cohort 2", level: "Junior Managers", stage: "closed", opens: "2 Jun 2026", closes: "14 Jun 2026", reportsDue: "26 Jun 2026", n: 22, done: 22, risk: 0, lead: "Meera Iyer", tools: 11 },
];

export const engagement = (id: string) => ENGAGEMENTS.find((e) => e.id === id);
export const PRIMARY_ENG = "deloitte-jmac-c3";

/* ---------------- Rosters ---------------- */

export type Member = Person & { eng: string; client: string };

const FIRST = ["Leena", "Omar", "Priyanka", "Sanjay", "Tara", "Vivek", "Zoya", "Aman", "Bhavna", "Chirag", "Diya", "Eshan", "Gauri", "Hemant", "Irfan", "Jaya", "Kunal", "Lavanya", "Mohit", "Naina"];
const LAST = ["Joshi", "Siddiqui", "Menon", "Bhat", "Kapoor", "Rao", "Shaikh", "Malhotra", "Iyer", "Sethi", "Pillai", "Ghosh", "Nair", "Chopra", "Kulkarni", "Reddy"];
const FNS = ["Operations", "Sales", "Finance", "Projects", "HR", "Supply Chain", "Quality"];
const LOCS = ["Mumbai", "Pune", "Chennai", "Bengaluru", "Delhi", "Hyderabad"];
const PREFIX: Record<string, string> = { northwind: "NW", kestrel: "KB", sagar: "SL", trident: "TH", deloitte: "DI" };

function seeded(i: number) {
  const x = Math.sin(i * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function generateRoster(e: Engagement, offset: number): Member[] {
  const count = Math.min(e.n, 16);
  return Array.from({ length: count }, (_, i) => {
    const k = offset + i;
    const name = `${FIRST[(k * 7) % FIRST.length]} ${LAST[(k * 5 + 3) % LAST.length]}`;
    const complete = e.stage === "closed" || e.stage === "scoring" || (e.stage === "live" && seeded(k) < e.done / e.n);
    const status: Person["status"] = e.stage === "setup" ? "invited" : complete ? "complete" : seeded(k + 3) < 0.2 ? "overdue" : "progress";
    const comps = {} as Record<CompetencyId, number | null>;
    const ability = (seeded(k * 13) - 0.45) * 1.6;
    COMPETENCIES.forEach((c, j) => {
      comps[c.id] = status === "complete" && e.stage !== "live" ? +Math.max(1.8, Math.min(4.9, 3.4 + ability + (seeded(k * 7 + j) - 0.5) * 0.8)).toFixed(2) : null;
    });
    const vals = Object.values(comps).filter((v): v is number => v != null);
    return {
      id: `${PREFIX[e.client]}-${1001 + i}${e.id.endsWith("c2") ? "-2" : ""}`,
      name,
      initials: name
        .split(" ")
        .map((s) => s[0])
        .join(""),
      fn: FNS[k % FNS.length],
      loc: LOCS[(k * 3) % LOCS.length],
      age: 25 + Math.floor(seeded(k + 11) * 14),
      status,
      prog: status === "complete" ? 100 : status === "invited" ? 0 : Math.round(30 + seeded(k + 5) * 60),
      email: `${name.toLowerCase().replace(" ", ".")}@${e.client}.com`,
      hipo: k % 4 === 0,
      comps,
      overall: vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null,
      eng: e.id,
      client: e.client,
    };
  });
}

export const ROSTERS: Record<string, Member[]> = Object.fromEntries(
  ENGAGEMENTS.map((e, ei) => [e.id, e.id === PRIMARY_ENG ? PEOPLE.map((p) => ({ ...p, eng: e.id, client: e.client })) : generateRoster(e, ei * 17)]),
);

export const ALL_MEMBERS: Member[] = Object.values(ROSTERS).flat();
export const member = (id: string) => ALL_MEMBERS.find((m) => m.id === id);

/* ---------------- Team ---------------- */

export type Staff = { id: string; name: string; initials: string; role: string; access: "Admin" | "Assessor" | "Role-player" | "Coordinator"; email: string; engagements: number; load: number; status: "Available" | "In session" | "On leave"; skills: string[] };

export const TEAM: Staff[] = [
  { id: "priya", name: "Priya Shah", initials: "PS", role: "Engagement Manager", access: "Admin", email: "priya.shah@possobuild.ai", engagements: 4, load: 0, status: "Available", skills: ["Battery design", "Client set-up"] },
  { id: "meera", name: "Meera Iyer", initials: "MI", role: "Lead Assessor", access: "Assessor", email: "meera.iyer@possobuild.ai", engagements: 3, load: 7, status: "In session", skills: ["BEI", "Role play", "Calibration lead"] },
  { id: "rahul", name: "Rahul Khanna", initials: "RK", role: "Assessor", access: "Assessor", email: "rahul.khanna@possobuild.ai", engagements: 2, load: 5, status: "Available", skills: ["BEI", "Case study"] },
  { id: "farah", name: "Farah Siddiqui", initials: "FS", role: "Assessor", access: "Assessor", email: "farah.siddiqui@possobuild.ai", engagements: 2, load: 9, status: "Available", skills: ["AI review", "In-basket"] },
  { id: "karan", name: "Karan Bedi", initials: "KB", role: "Assessor", access: "Assessor", email: "karan.bedi@possobuild.ai", engagements: 1, load: 2, status: "On leave", skills: ["Group discussion", "BEI"] },
  { id: "arjun", name: "Arjun Menon", initials: "AM", role: "Role-player", access: "Role-player", email: "arjun.menon@possobuild.ai", engagements: 2, load: 3, status: "Available", skills: ["Role play"] },
  { id: "nandini", name: "Nandini Rao", initials: "NR", role: "Project Coordinator", access: "Coordinator", email: "nandini.rao@possobuild.ai", engagements: 5, load: 0, status: "Available", skills: ["Scheduling", "Comms"] },
];

/* ---------------- Calibration flags ---------------- */

export type Flag = { id: string; p: string; pid: string; comp: CompetencyId; tool: string; kind: "assessors" | "ai" | "spread"; summary: string; ratings: [string, string, number][]; open: boolean };

export const FLAGS: Flag[] = [
  { id: "f-301", p: "Ananya Rao", pid: "P-1241", comp: "LP", tool: "Role Play", kind: "assessors", summary: "Meera Iyer 2.6 vs Rahul Khanna 3.6", ratings: [["Meera Iyer", "MI", 2.6], ["Rahul Khanna", "RK", 3.6]], open: true },
  { id: "f-302", p: "Kavya Nair", pid: "P-1243", comp: "SM", tool: "AI Role Play", kind: "ai", summary: "AI (Sia) 4.2 vs Farah Siddiqui 3.0", ratings: [["AI · Sia", "AI", 4.2], ["Farah Siddiqui", "FS", 3.0]], open: true },
  { id: "f-303", p: "Vikram Singh", pid: "P-1244", comp: "DM", tool: "Composite", kind: "spread", summary: "In-basket 1.4 below his mean", ratings: [["In-basket", "IB", 2.2], ["Mean of other tools", "Σ", 3.6]], open: false },
];

/* ---------------- Activity ---------------- */

export type Activity = { t: string; who: string; ini: string; type: "score" | "ai" | "recording" | "config" | "system" | "view" | "exception" | "comms"; text: string; target?: string; diff?: [string, string]; eng: string };

export const ACTIVITY: Activity[] = [
  { t: "12 Oct, 17:22", who: "Meera Iyer", ini: "MI", type: "score", text: "saved agreed rating", target: "Ananya Rao · Leading People (Role Play)", diff: ["2.6 / 3.6", "3.0"], eng: PRIMARY_ENG },
  { t: "12 Oct, 16:05", who: "Meera Iyer", ini: "MI", type: "ai", text: "overrode AI score", target: "Ananya Rao · Stakeholder Management (AI BEI)", diff: ["3.4", "3.5"], eng: PRIMARY_ENG },
  { t: "12 Oct, 11:48", who: "Rahul Khanna", ini: "RK", type: "recording", text: "played recording", target: "Manoj Kumar · BEI (04:10–09:32)", eng: PRIMARY_ENG },
  { t: "12 Oct, 09:14", who: "Meera Iyer", ini: "MI", type: "score", text: "scored", target: "Ananya Rao · Case study memo · Strategic Thinking", diff: ["", "4"], eng: PRIMARY_ENG },
  { t: "11 Oct, 18:30", who: "Priya Shah", ini: "PS", type: "config", text: "changed matrix weight", target: "Role Play → Leading People", diff: ["15%", "20%"], eng: PRIMARY_ENG },
  { t: "11 Oct, 09:00", who: "System", ini: "⚙", type: "comms", text: "sent reminder to 9 participants", target: "Northwind · 3 days before close", eng: "northwind-sldc" },
  { t: "10 Oct, 23:59", who: "System", ini: "⚙", type: "system", text: "auto-submitted In-basket on time-out", target: "Rahul Bhat", eng: PRIMARY_ENG },
  { t: "10 Oct, 14:02", who: "Sunita Rao (client)", ini: "SR", type: "view", text: "viewed cohort dashboard", eng: PRIMARY_ENG },
  { t: "9 Oct, 10:15", who: "Priya Shah", ini: "PS", type: "exception", text: "extended deadline by 48h", target: "Aisha Fernandes · connectivity issue", eng: PRIMARY_ENG },
  { t: "8 Oct, 16:40", who: "Priya Shah", ini: "PS", type: "config", text: "published battery", target: "Sagar Logistics · Mid-Manager Promotion Centre (draft)", eng: "sagar-mmpc" },
];

export const ACTIVITY_LABEL: Record<Activity["type"], string> = { score: "Score", ai: "AI override", recording: "Recording", config: "Config", system: "System", view: "View", exception: "Exception", comms: "Comms" };

/* ---------------- Integrations ---------------- */

export const INTEGRATIONS = [
  { name: "Microsoft Teams", cat: "Meetings", desc: "Create meeting links for live sessions via Microsoft Graph.", status: "Connected" },
  { name: "Zoom", cat: "Meetings", desc: "Create Zoom meetings for clients that don't use Teams.", status: "Not connected" },
  { name: "Recall.ai", cat: "Recording", desc: "Meeting bot that captures recordings and transcripts across Teams, Zoom and Meet.", status: "Connected" },
  { name: "LiveKit Agents", cat: "AI voice", desc: "Real-time voice runtime for AI-led interviews and role plays.", status: "Connected" },
  { name: "Resend", cat: "Email", desc: "Branded transactional email with delivery and open tracking.", status: "Connected" },
  { name: "Hogan Assessments", cat: "Psychometrics", desc: "Link-out to the vendor portal; reports uploaded on completion.", status: "Link-out" },
  { name: "Talent Lens (Raven's)", cat: "Psychometrics", desc: "Launch links and score sync where the vendor API allows.", status: "Link-out" },
  { name: "SAP SuccessFactors", cat: "HRIS", desc: "Push final scores and reports to the client's HRIS.", status: "Connected" },
  { name: "Copyleaks", cat: "Integrity", desc: "Plagiarism checks on written responses.", status: "Off" },
] as const;

export const TOOL_USAGE: Record<string, number> = { sosie: 4, ravens: 5, sjt: 6, case: 4, inbasket: 3, sim: 2, aibei: 3, airp: 2, roleplay: 4, bei: 5, f360: 3 };
