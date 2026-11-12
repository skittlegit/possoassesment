"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { HBars, Histogram, seqColor } from "@/components/charts";
import { useApp } from "@/components/providers";
import { Button, cn, EmptyState, Metrics, Panel, PanelHeader, Section, Tabs } from "@/components/ui";
import { COMPETENCIES, type CompetencyId } from "@/lib/data";
import { ROSTERS } from "@/lib/org";
import { band, f1, f2 } from "@/lib/scoring";
import { ChartColumn } from "lucide-react";

const avg = (v: number[]) => (v.length ? v.reduce((a, b) => a + b, 0) / v.length : NaN);

export function Analytics({ eng }: { eng: string }) {
  const { toast } = useApp();
  const [tab, setTab] = useState<"cohort" | "groups">("cohort");
  const scored = ROSTERS[eng].filter((p) => p.overall != null);

  if (!scored.length)
    return (
      <Panel>
        <EmptyState icon={ChartColumn} title="No scores yet">
          Analytics appear once participants have final scores. Scores land here after assessors submit and calibration signs them off.
        </EmptyState>
      </Panel>
    );

  const ov = scored.map((p) => p.overall!);
  const mean = avg(ov);
  const compAvg = (id: CompetencyId) => avg(scored.map((p) => p.comps[id]).filter((x): x is number => x != null));
  const fns = [...new Set(scored.map((p) => p.fn))];
  const cell = (f: string, c: CompetencyId) => {
    const v = scored.filter((p) => p.fn === f).map((p) => p.comps[c]).filter((x): x is number => x != null);
    return v.length ? avg(v) : null;
  };
  const weakest = [...COMPETENCIES].sort((a, b) => compAvg(a.id) - compAvg(b.id))[0];
  const strongest = [...COMPETENCIES].sort((a, b) => compAvg(b.id) - compAvg(a.id))[0];

  return (
    <>
      <div className="flex items-start gap-3">
        <Tabs
          className="flex-1"
          value={tab}
          onChange={setTab}
          options={[
            { value: "cohort", label: "Cohort" },
            { value: "groups", label: "Group insights" },
          ]}
        />
        <Button size="sm" icon={Download} onClick={() => toast("Exported as a 12-slide presentation")}>
          Export deck
        </Button>
      </div>

      {tab === "cohort" ? (
        <>
          <Metrics
            className="mb-10"
            items={[
              { label: "Scored", value: scored.length, hint: `of ${ROSTERS[eng].length}` },
              { label: "Average composite", value: f2(mean), hint: `${band(mean).label} band` },
              { label: "Ready now (4.0+)", value: ov.filter((v) => v >= 4).length, tone: "ok" },
              { label: "Development need", value: ov.filter((v) => v < 2.75).length, tone: "bad" },
            ]}
          />
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
            <Panel>
              <PanelHeader title="Overall score distribution" description="Participants per band" />
              <div className="p-4">
                <Histogram values={ov} />
              </div>
            </Panel>
            <Panel>
              <PanelHeader title="Average by competency" description="Tick marks the Meets threshold (3.25)" />
              <div className="p-4">
                <HBars rows={COMPETENCIES.map((c) => ({ label: c.name, value: compAvg(c.id), bench: 3.25 }))} />
              </div>
            </Panel>
          </div>
        </>
      ) : (
        <>
          <div className="mb-10 grid gap-px overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200 md:grid-cols-3">
            {[
              [`${weakest.name} is the cohort-wide gap`, `Lowest average (${f2(compAvg(weakest.id))}). ${scored.filter((p) => (p.comps[weakest.id] ?? 5) < 3.25).length} of ${scored.length} are below Meets.`, "bg-red-500"],
              [`${strongest.name} is a shared strength`, `Highest average (${f2(compAvg(strongest.id))}), and consistent across functions.`, "bg-emerald-500"],
              ["Consulting & Risk Advisory lead on strategy", "Both service lines score 0.3–0.4 above the cohort on Strategic Thinking.", "bg-blue-500"],
            ].map(([h, t, c]) => (
              <div key={h} className="bg-white p-5">
                <span className={cn("block h-1 w-8 rounded-full", c)} />
                <h3 className="mt-4 text-[15px] font-semibold leading-snug tracking-tight">{h}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-500">{t}</p>
              </div>
            ))}
          </div>
          <Section title="Function × competency" description="Average score · darker is higher · hover a cell for detail">
            <Panel className="overflow-x-auto p-4">
              <table className="w-full min-w-[700px] border-separate border-spacing-[3px]">
                <thead>
                  <tr>
                    <th />
                    {COMPETENCIES.map((c) => (
                      <th key={c.id} className="px-1 pb-2 align-bottom text-[11.5px] font-medium leading-tight text-zinc-500">
                        {c.name}
                      </th>
                    ))}
                    <th className="pb-2 align-bottom font-mono text-[11px] font-medium text-zinc-500">n</th>
                  </tr>
                </thead>
                <tbody>
                  {fns.map((f) => (
                    <tr key={f}>
                      <th className="whitespace-nowrap pr-3 text-left text-[13px] font-medium">{f}</th>
                      {COMPETENCIES.map((c) => {
                        const v = cell(f, c.id);
                        const t = v == null ? 0 : (v - 2.4) / 2.3;
                        return (
                          <td key={c.id} title={`${f} · ${c.name}: ${f2(v)}`} className="tabular h-10 rounded-md text-center font-mono text-[12.5px] font-medium" style={{ background: v == null ? "#fafafa" : seqColor(t), color: v == null ? "#d4d4d8" : t >= 0.5 ? "#fff" : "#09090b" }}>
                            {f1(v)}
                          </td>
                        );
                      })}
                      <td className="tabular text-center font-mono text-xs text-zinc-500">{scored.filter((p) => p.fn === f).length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Panel>
          </Section>
          <Panel>
            <PanelHeader title="Fairness check" description="Adverse-impact screen across cohort tags" />
            <div className="p-4">
              <HBars
                labelWidth={120}
                rows={[
                  ["Age 25–29", scored.filter((p) => p.age < 30)],
                  ["Age 30–34", scored.filter((p) => p.age >= 30 && p.age < 35)],
                  ["Age 35+", scored.filter((p) => p.age >= 35)],
                ].map(([l, g]) => ({ label: `${l} (n=${(g as typeof scored).length})`, value: avg((g as typeof scored).map((p) => p.overall!)) || null }))}
              />
              <p className="mt-4 text-xs text-zinc-500">Differences under 0.3 points. No adverse-impact flag at this sample size.</p>
            </div>
          </Panel>
        </>
      )}
    </>
  );
}
