"use client";

import { Download, FileText, Send } from "lucide-react";
import { useState } from "react";
import { HBars } from "@/components/charts";
import { useApp } from "@/components/providers";
import { Button, EmptyState, Panel, ScorePill, Segmented, Select, SourceBadge } from "@/components/ui";
import { COMPETENCIES, tool, type ToolId } from "@/lib/data";
import { client, engagement, member, ROSTERS } from "@/lib/org";
import { ANANYA_SCORES, band, cohortAvg, composite, f2 } from "@/lib/scoring";

const EVIDENCE: [ToolId, string][] = [
  ["case", "Structured, data-led recovery plan; strong trade-off reasoning."],
  ["sim", "Balanced output and morale; best Q2 client score in cohort."],
  ["roleplay", "Clear on standards; limited exploration of the team member's view."],
  ["aibei", "Practical change leadership; brief stakeholder examples."],
  ["f360", "Raters rate delivery highly; want more coaching and recognition."],
  ["sosie", "Driven by achievement and independence (vendor report appended)."],
];

export function ParticipantReport({ pid }: { pid: string }) {
  const m = member(pid)!;
  const e = engagement(m.eng)!;
  const c = client(m.client)!;
  const { toast, weights } = useApp();
  const [ver, setVer] = useState<"full" | "participant" | "manager">("full");
  const cmp = pid === "P-1241" ? composite(ANANYA_SCORES, weights) : { ...m.comps, overall: m.overall };

  if (cmp.overall == null)
    return (
      <Panel>
        <EmptyState icon={FileText} title="Report not ready">
          The report is generated once {m.name.split(" ")[0]}&apos;s scores are final and signed off.
        </EmptyState>
      </Panel>
    );

  const sorted = [...COMPETENCIES].sort((a, b) => (cmp[b.id] ?? 0) - (cmp[a.id] ?? 0));
  const peers = ROSTERS[m.eng].filter((p) => p.overall != null).sort((x, y) => (y.overall ?? 0) - (x.overall ?? 0));
  const rank = peers.findIndex((p) => p.id === pid) + 1;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Segmented
          value={ver}
          onChange={setVer}
          options={[
            { value: "full", label: "Full" },
            { value: "participant", label: "Participant" },
            { value: "manager", label: "Manager" },
          ]}
        />
        <Select className="h-8 w-56">
          <option>Template · {c.short} leadership report</option>
        </Select>
        <div className="ml-auto flex gap-2">
          <Button size="sm" icon={Download} onClick={() => toast("Report downloaded (PDF)")}>
            PDF
          </Button>
          <Button size="sm" icon={Send} onClick={() => toast("Pushed to the client's HRIS")}>
            Send to HRIS
          </Button>
          <Button size="sm" variant="primary" onClick={() => toast(`Report released to ${m.name} and their manager`)}>
            Release
          </Button>
        </div>
      </div>

      <article className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.18)]">
        <header className="px-10 pb-8 pt-10" style={{ background: `linear-gradient(180deg, ${c.color}14, transparent)` }}>
          <div className="flex items-center">
            <span className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: c.color }}>
              <span className="grid size-6 place-items-center rounded-md text-[11px] font-bold text-white" style={{ background: c.color }}>
                {c.initial}
              </span>
              {c.name}
            </span>
            <span className="ml-auto font-mono text-[10.5px] uppercase tracking-[0.1em] text-zinc-400">Confidential</span>
          </div>
          <div className="mt-10 font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Assessment report</div>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">{m.name}</h1>
          <p className="mt-1 text-[13.5px] text-zinc-500">
            {e.name} · {e.cohort} · October 2026
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200">
            {[
              ["Overall", f2(cmp.overall)],
              ["Band", band(cmp.overall).label],
              ...(ver === "participant" ? [["Competencies", "6"]] : [["Cohort rank", `${rank} of ${peers.length}`]]),
            ].map(([k, v]) => (
              <div key={k} className="bg-white px-4 py-3">
                <dt className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-400">{k}</dt>
                <dd className="tabular mt-1 text-lg font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section className="border-t border-zinc-100 px-10 py-8">
          <h2 className="mb-3 font-semibold tracking-tight">Summary</h2>
          <p className="leading-[1.75] text-zinc-700">
            {m.name.split(" ")[0]} is a results-oriented leader who combines sharp analysis with a practical, hands-on style. Across the case study, simulation and 360 the evidence shows decisions linked to the bigger picture and outcomes driven under pressure. The main development area is{" "}
            {sorted[sorted.length - 1].name}.
          </p>
        </section>

        <section className="border-t border-zinc-100 px-10 py-8">
          <h2 className="mb-5 font-semibold tracking-tight">Competency profile</h2>
          <HBars labelWidth={170} rows={COMPETENCIES.map((x) => ({ label: x.name, value: cmp[x.id] ?? null, bench: ver === "participant" ? undefined : cohortAvg(x.id) }))} />
        </section>

        <section className="grid gap-8 border-t border-zinc-100 px-10 py-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 font-semibold tracking-tight">Strengths</h2>
            {sorted.slice(0, 2).map((x) => (
              <div key={x.id} className="mb-4">
                <div className="flex items-center gap-2 text-[14px] font-medium">
                  {x.name} <ScorePill v={cmp[x.id]} digits={2} />
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">{x.def}</p>
              </div>
            ))}
          </div>
          <div>
            <h2 className="mb-4 font-semibold tracking-tight">Development</h2>
            {sorted.slice(-1).map((x) => (
              <div key={x.id} className="mb-4">
                <div className="flex items-center gap-2 text-[14px] font-medium">
                  {x.name} <ScorePill v={cmp[x.id]} digits={2} />
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-zinc-500">Shift from directing to coaching: ask before telling, and agree follow-ups that build ownership.</p>
              </div>
            ))}
            <p className="rounded-md bg-zinc-50 px-3 py-2 text-[13px] text-zinc-600">Suggested: 6-month coaching programme and a stretch assignment leading a larger team.</p>
          </div>
        </section>

        {ver === "full" && (
          <section className="border-t border-zinc-100 px-10 py-8">
            <h2 className="mb-3 font-semibold tracking-tight">Evidence by tool</h2>
            <div className="divide-y divide-zinc-100">
              {EVIDENCE.map(([t, x]) => (
                <div key={t} className="grid grid-cols-[180px_1fr] gap-4 py-3 text-[13px]">
                  <div>
                    <div className="font-medium">{tool(t)!.name}</div>
                    <div className="mt-1">
                      <SourceBadge src={tool(t)!.src} />
                    </div>
                  </div>
                  <p className="text-zinc-600">{x}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        <footer className="border-t border-zinc-100 px-10 py-5 font-mono text-[10.5px] uppercase tracking-wider text-zinc-400">Prepared by {e.lead} · calibrated 12 Oct 2026 · Powered by PossoBuild</footer>
      </article>
    </>
  );
}
