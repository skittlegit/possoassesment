"use client";

import { ArrowRight, Check, ClipboardCheck, Database, FileLock2, History, Lock, PenLine, Settings2, ShieldCheck, UserCheck } from "lucide-react";
import Link from "next/link";
import { HBars } from "@/components/charts";
import { StageBadge, StageTrack } from "@/components/domain";
import { ClientLogo, LogoMark } from "@/components/logo";
import { SectionIntro } from "@/components/public-shell";
import { Avatar, Badge, Button, Metrics, Panel, PanelHeader, ScorePill, SourceBadge, Table, Td, Th, ToolIcon, Tr } from "@/components/ui";
import { COMPETENCIES, PHASES, TOOLS } from "@/lib/data";
import { ROSTERS } from "@/lib/org";
import { ANANYA_SCORES, cohortAvg, composite, f2 } from "@/lib/scoring";

const WORKSPACES = [
  {
    icon: Settings2,
    name: "Admin console",
    href: "/admin",
    lead: "Design the centre once, run it for every client.",
    points: ["Clients with their own branding, roles and data rules", "Battery builder with unlock rules, timing and proctoring", "Tool–competency weights with a live composite preview", "Cohort analytics, group insights and an audit log"],
  },
  {
    icon: PenLine,
    name: "Assessor workspace",
    href: "/assessor",
    lead: "Score with evidence, not impressions.",
    points: ["One queue for memos, in-tray responses and AI reviews", "Anchored rubrics beside the response, with evidence tags", "Live session room with interview guide and notes", "Panel calibration and sign-off before anything is reported"],
  },
  {
    icon: ClipboardCheck,
    name: "Participant portal",
    href: "/portal/sign-in",
    lead: "A calm, branded place to do your best work.",
    points: ["Passwordless sign-in on the client's own subdomain", "Distraction-free players with autosave and timers", "Self-scheduling for interviews and role plays", "Clear consent, AI disclosure and results release"],
  },
];

const ADAPTERS: [string, string, "vendor" | "det" | "assr" | "ai"][] = [
  ["Vendor", "Licensed psychometrics stay with the publisher. Reports are linked or uploaded and inform the narrative.", "vendor"],
  ["Auto-key", "SJTs and keyed items are scored against an admin-defined key, including partial credit.", "det"],
  ["Assessor rubric", "Memos, interviews and role plays are rated on a 1–5 anchored scale, in draft until final.", "assr"],
  ["AI + review", "AI-led interviews are scored with evidence and confidence, and never count until an assessor approves.", "ai"],
];

const TRUST = [
  [UserCheck, "Human in the loop", "No AI score becomes final without an assessor's approval. Overrides need a reason."],
  [ShieldCheck, "Consent & disclosure", "Participants consent to recording and are always told when they're speaking with an AI."],
  [History, "Append-only audit", "Every score, edit, override, sign-off and recording access is logged."],
  [Database, "Tenant isolation", "Every row carries a tenant ID; row-level security blocks cross-client reads."],
  [FileLock2, "Retention by policy", "Per-client retention with automatic deletion of recordings and responses."],
  [Lock, "Data residency", "Data stays in the client's region. DPDP Act ready, EU AI Act transparency built in."],
] as const;

function ProductPreview() {
  const roster = ROSTERS["deloitte-jmac-c3"].slice(0, 5);
  const cmp = composite(ANANYA_SCORES);
  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#fafafa] shadow-[0_32px_64px_-24px_rgba(0,0,0,0.22)]">
      <div className="flex items-center gap-1.5 border-b border-zinc-200 bg-white px-4 py-2">
        <span className="size-2.5 rounded-full bg-zinc-200" />
        <span className="size-2.5 rounded-full bg-zinc-200" />
        <span className="size-2.5 rounded-full bg-zinc-200" />
        <span className="mx-auto hidden rounded-md bg-zinc-50 px-3 py-0.5 font-mono text-[11px] text-zinc-500 ring-1 ring-zinc-200 sm:block">app.possobuild.ai/admin/engagements/deloitte-jmac-c3</span>
      </div>
      <div className="border-b border-zinc-200 bg-white">
        <div className="flex h-11 items-center gap-2.5 px-5 text-[13px]">
          <LogoMark className="size-5" />
          <span className="text-zinc-300">/</span>
          <span className="font-medium">PossoBuild Consulting</span>
        </div>
        <div className="flex gap-4 overflow-hidden px-5 text-[12.5px] text-zinc-500">
          {["Overview", "Clients", "Engagements", "Participants", "Library"].map((n) => (
            <span key={n} className={n === "Engagements" ? "border-b-2 border-zinc-950 pb-2 font-medium text-zinc-950" : "pb-2"}>
              {n}
            </span>
          ))}
        </div>
      </div>
      <div className="grid gap-5 p-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <ClientLogo className="text-[15px]" />
            <span className="text-[17px] font-semibold tracking-tight">Junior Managers AC</span>
            <span className="text-zinc-500">Cohort 3</span>
            <StageBadge stage="scoring" />
          </div>
          <Panel className="p-4">
            <StageTrack stage="scoring" />
          </Panel>
          <Metrics
            items={[
              { label: "Completed", value: "21/24" },
              { label: "Scores final", value: 18 },
              { label: "Open flags", value: 2, tone: "warn" },
            ]}
          />
          <Panel className="hidden sm:block">
            <Table>
              <thead>
                <tr>
                  <Th>Participant</Th>
                  <Th>Service line</Th>
                  <Th className="text-right">Overall</Th>
                </tr>
              </thead>
              <tbody>
                {roster.map((p) => (
                  <Tr key={p.id}>
                    <Td>
                      <div className="flex items-center gap-2">
                        <Avatar initials={p.initials} size="xs" />
                        <span className="font-medium">{p.name}</span>
                      </div>
                    </Td>
                    <Td className="text-zinc-500">{p.fn}</Td>
                    <Td className="text-right">
                      <ScorePill v={p.overall} digits={2} />
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          </Panel>
        </div>
        <Panel className="hidden lg:block">
          <PanelHeader title="Ananya Rao · composite" description="Tick marks the cohort average" />
          <div className="p-4">
            <HBars labelWidth={120} rows={COMPETENCIES.map((c) => ({ label: c.name, value: cmp[c.id], bench: cohortAvg(c.id) ?? undefined }))} />
          </div>
        </Panel>
      </div>
    </div>
  );
}

export default function Landing() {
  const cmp = composite(ANANYA_SCORES);
  return (
    <>
      <section className="mx-auto max-w-[1320px] px-5 pb-10 pt-8 lg:px-8">
        <Badge tone="outline" className="h-6 px-2.5 font-mono text-[11px] uppercase tracking-[0.08em]">
          <span className="size-1.5 rounded-full bg-accent" /> Assessment centre platform
        </Badge>
        <h1 className="mt-5 max-w-3xl text-[38px] font-semibold leading-[1.08] tracking-[-0.03em] md:text-[48px]">Run assessment centres end to end, and score them with evidence.</h1>
        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-zinc-500">
          Case studies, in-trays, simulations, live and AI-led interviews and 360° feedback in one branded platform, feeding a single scoring engine your assessors can calibrate and defend.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button variant="primary" size="lg" href="/login" iconRight={ArrowRight}>
            Explore the demo
          </Button>
          <Button size="lg" href="#platform">
            See how it works
          </Button>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-zinc-500">
          {["11 tool types", "4 scoring methods", "Human review on every AI score", "Client-branded portals"].map((x) => (
            <li key={x} className="flex items-center gap-1.5">
              <Check className="size-3.5 text-accent" /> {x}
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <ProductPreview />
        </div>
      </section>

      <section id="platform" className="scroll-mt-16">
        <div className="mx-auto max-w-[1320px] px-5 pb-10 lg:px-8">
          <SectionIntro eyebrow="Platform" title="Three workspaces on one multi-tenant core.">
            Each role gets an interface built for its job. Everything they do lands in the same tenant-isolated data layer.
          </SectionIntro>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {WORKSPACES.map((w) => (
              <Panel key={w.name} className="flex flex-col">
                <div className="flex items-start gap-3 border-b border-zinc-100 px-4 py-3.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-md bg-zinc-900 text-white">
                    <w.icon className="size-4" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="text-[14px] font-semibold">{w.name}</h3>
                    <p className="text-[12.5px] text-zinc-500">{w.lead}</p>
                  </div>
                </div>
                <ul className="flex flex-1 flex-col divide-y divide-zinc-100 text-[13px] text-zinc-700">
                  {w.points.map((p) => (
                    <li key={p} className="flex gap-2.5 px-4 py-2.5">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-zinc-400" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link href={w.href} className="group flex items-center gap-1.5 border-t border-zinc-100 px-4 py-3 text-[13px] font-medium hover:bg-zinc-50">
                  Open {w.name.toLowerCase()}
                  <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                </Link>
              </Panel>
            ))}
          </div>
        </div>
      </section>

      <section id="tools" className="scroll-mt-16">
        <div className="mx-auto max-w-[1320px] px-5 pb-10 lg:px-8">
          <SectionIntro eyebrow="Tools" title="Every tool is a plugin.">
            Each tool brings its own content, participant player and scoring adapter, and writes one score per competency it measures. Adding a tool never touches batteries, scheduling or reports.
          </SectionIntro>
          <Panel className="mt-6">
            <Table minWidth={680}>
              <thead>
                <tr>
                  <Th>Tool</Th>
                  <Th>Phase</Th>
                  <Th>Delivery</Th>
                  <Th>Scoring</Th>
                </tr>
              </thead>
              <tbody>
                {TOOLS.map((t) => (
                  <Tr key={t.id}>
                    <Td>
                      <div className="flex items-center gap-2.5">
                        <ToolIcon name={t.icon} size="sm" />
                        <span className="font-medium">{t.type}</span>
                      </div>
                    </Td>
                    <Td className="text-zinc-500">{PHASES[t.phase].name}</Td>
                    <Td className="text-zinc-500">{t.mode}</Td>
                    <Td>
                      <SourceBadge src={t.src} />
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          </Panel>
        </div>
      </section>

      <section id="scoring" className="scroll-mt-16">
        <div className="mx-auto max-w-[1320px] px-5 pb-10 lg:px-8">
          <SectionIntro eyebrow="Scoring" title="One engine. Four ways in. A score you can defend.">
            The composite only reads final per-competency scores, weighted by the battery&apos;s matrix and renormalised over the tools a participant actually completed. Disagreements are flagged for calibration before anything reaches a report.
          </SectionIntro>
          <div className="mt-6 grid grid-cols-1 items-start gap-4 lg:grid-cols-[1fr_1.2fr]">
            <Panel>
              <PanelHeader title="Composite per competency" description="Weighted average of final tool scores" />
              <div className="p-4">
                <div className="rounded-md bg-zinc-50 px-4 py-3 font-mono text-[13px] text-zinc-700 ring-1 ring-inset ring-zinc-200">
                  C<sub>k</sub> = Σ<sub>t</sub> w<sub>t,k</sub> · s<sub>t,k</sub> ÷ Σ<sub>t</sub> w<sub>t,k</sub>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Example overall</span>
                  <span className="tabular ml-auto text-2xl font-semibold tracking-tight">{f2(cmp.overall)}</span>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-zinc-500">Flags are raised when assessors differ by 1 point or more, one tool sits far from the rest, or AI confidence is low.</p>
              </div>
            </Panel>
            <Panel className="divide-y divide-zinc-100">
              {ADAPTERS.map(([n, d, src], i) => (
                <div key={n} className="grid grid-cols-[28px_1fr_auto] gap-x-3 px-4 py-3.5">
                  <span className="font-mono text-xs text-zinc-500">0{i + 1}</span>
                  <div>
                    <div className="text-[13.5px] font-medium">{n}</div>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-zinc-500">{d}</p>
                  </div>
                  <SourceBadge src={src} />
                </div>
              ))}
            </Panel>
          </div>
        </div>
      </section>

      <section id="trust" className="scroll-mt-16">
        <div className="mx-auto max-w-[1320px] px-5 pb-10 lg:px-8">
          <SectionIntro eyebrow="Trust" title="Built for regulated hiring decisions.">
            AI scoring of candidates is high-risk employment AI. Human review, consent and audit are core features, not add-ons.
          </SectionIntro>
          <div className="mt-6 grid gap-px overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-3">
            {TRUST.map(([I, t, d]) => (
              <div key={t} className="bg-white p-5">
                <I className="size-4 text-accent" />
                <div className="mt-3 text-[14px] font-medium">{t}</div>
                <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1320px] px-5 pb-20 lg:px-8">
          <Panel className="flex flex-wrap items-center gap-6 p-6">
            <div className="flex-1">
              <h2 className="text-[20px] font-semibold tracking-tight">Walk through a live cohort</h2>
              <p className="mt-1 text-[14px] text-zinc-500">The demo follows Deloitte&apos;s Junior Managers Assessment Centre, Cohort 3, mid-scoring.</p>
            </div>
            <div className="flex gap-2">
              <Button href="/portal/sign-in">Participant view</Button>
              <Button variant="primary" href="/login" iconRight={ArrowRight}>
                Explore the demo
              </Button>
            </div>
          </Panel>
        </div>
      </section>
    </>
  );
}
