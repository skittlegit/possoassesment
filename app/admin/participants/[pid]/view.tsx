"use client";

import { Check, Circle, Clock, Lock } from "lucide-react";
import Link from "next/link";
import { HBars } from "@/components/charts";
import { useApp } from "@/components/providers";
import { Badge, DescriptionList, EmptyState, Panel, PanelHeader, ScorePill, Section, SourceBadge, Table, Td, Th, ToolIcon, Tr } from "@/components/ui";
import { COMPETENCIES, TOOLS, type ToolStatus } from "@/lib/data";
import { client, engagement, member } from "@/lib/org";
import { ANANYA_SCORES, band, cohortAvg, composite, f2, MATRIX_NAMES, MATRIX_TOOLS } from "@/lib/scoring";
import { ChartColumn } from "lucide-react";

const ST: Record<ToolStatus, [string, React.ReactNode]> = {
  done: ["Completed", <Check key="d" className="size-3.5 text-emerald-600" />],
  progress: ["In progress", <Clock key="p" className="size-3.5 text-blue-600" />],
  todo: ["Not started", <Circle key="t" className="size-3.5 text-zinc-300" />],
  locked: ["Locked", <Lock key="l" className="size-3.5 text-zinc-300" />],
  scheduled: ["Scheduled", <Clock key="s" className="size-3.5 text-zinc-500" />],
  book: ["Not booked", <Circle key="b" className="size-3.5 text-amber-500" />],
};

export function ParticipantOverview({ pid }: { pid: string }) {
  const m = member(pid)!;
  const e = engagement(m.eng)!;
  const { tools, weights } = useApp();
  const isAnanya = pid === "P-1241";
  const cmp = isAnanya ? composite(ANANYA_SCORES, weights) : { ...m.comps, overall: m.overall };
  const b = band(cmp.overall);
  const doneCount = Math.round((m.prog / 100) * TOOLS.length);
  const statusOf = (i: number, id: (typeof TOOLS)[number]["id"]): ToolStatus => (isAnanya ? tools[id].status : m.status === "complete" ? "done" : m.status === "invited" ? "todo" : i < doneCount ? "done" : i === doneCount ? "progress" : "todo");
  const hasScores = cmp.overall != null;

  return (
    <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div>
        <Section title="Battery progress" description={`${m.prog}% complete · window closes ${e.closes}`}>
          <Panel>
            <Table minWidth={560}>
              <thead>
                <tr>
                  <Th>Tool</Th>
                  <Th>Status</Th>
                  <Th>Scoring</Th>
                  <Th className="text-right">Duration</Th>
                </tr>
              </thead>
              <tbody>
                {TOOLS.map((t, i) => {
                  const s = statusOf(i, t.id);
                  return (
                    <Tr key={t.id}>
                      <Td>
                        <div className="flex items-center gap-2.5">
                          <ToolIcon name={t.icon} size="sm" />
                          <span className="font-medium">{t.name}</span>
                        </div>
                      </Td>
                      <Td>
                        <span className="flex flex-wrap items-center gap-x-1.5 text-[13px]">
                          {ST[s][1]}
                          <span className="whitespace-nowrap">{ST[s][0]}</span>
                          {isAnanya && s !== "done" && <span className="text-zinc-500">· {tools[t.id].when}</span>}
                        </span>
                      </Td>
                      <Td>
                        <SourceBadge src={t.src} />
                      </Td>
                      <Td className="tabular text-right font-mono text-xs text-zinc-500">{t.dur} min</Td>
                    </Tr>
                  );
                })}
              </tbody>
            </Table>
          </Panel>
        </Section>

        {isAnanya && (
          <Section title="Scores by tool" description="Final scores that feed the composite" actions={<Link href={`/admin/engagements/${e.id}/weights`} className="-my-1 inline-block py-1 text-[13px] font-medium text-accent hover:underline">Weights</Link>}>
            <Panel>
              <Table minWidth={820} matrix>
                <thead>
                  <tr>
                    <Th>Competency</Th>
                    {MATRIX_TOOLS.map((t) => (
                      <Th key={t} className="text-center">
                        {MATRIX_NAMES[t]}
                      </Th>
                    ))}
                    <Th className="text-right">Composite</Th>
                  </tr>
                </thead>
                <tbody>
                  {COMPETENCIES.map((c) => (
                    <Tr key={c.id}>
                      <Td className="whitespace-nowrap font-medium">{c.name}</Td>
                      {MATRIX_TOOLS.map((t) => (
                        <Td key={t} className="text-center">
                          {ANANYA_SCORES[t]?.[c.id] != null ? <ScorePill v={ANANYA_SCORES[t]![c.id]} /> : <span className="text-zinc-200">·</span>}
                        </Td>
                      ))}
                      <Td className="tabular text-right font-semibold">{f2(cmp[c.id])}</Td>
                    </Tr>
                  ))}
                </tbody>
              </Table>
            </Panel>
          </Section>
        )}
      </div>

      <div className="flex flex-col gap-6">
        <Panel>
          <PanelHeader title="Competency profile" description="Composite vs cohort average" />
          {hasScores ? (
            <div className="p-4">
              <div className="mb-5 flex items-end">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Overall</div>
                  <div className="tabular mt-1 text-4xl font-semibold tracking-tight">{f2(cmp.overall)}</div>
                </div>
                <Badge tone={b.tone} className="ml-auto">
                  {b.label}
                </Badge>
              </div>
              <HBars labelWidth={140} rows={COMPETENCIES.map((c) => ({ label: c.name, value: cmp[c.id] ?? null, bench: cohortAvg(c.id) ?? undefined }))} />
            </div>
          ) : (
            <EmptyState icon={ChartColumn} title="No scores yet">
              Scores appear once tools are scored and calibrated.
            </EmptyState>
          )}
        </Panel>
        <Panel>
          <PanelHeader title="Details" />
          <div className="px-4 py-1">
            <DescriptionList
              items={[
                ["Client", client(m.client)!.name],
                ["Engagement", <Link key="e" href={`/admin/engagements/${e.id}`} className="hover:underline">{`${e.name} · ${e.cohort}`}</Link>],
                ["Function", m.fn],
                ["Location", m.loc],
                ["Nominated as", m.hipo ? "High-potential list" : "BU nomination"],
                ["Consent", <Badge key="c" tone="ok">Recorded 28 Sep</Badge>],
                ["Accommodations", "None requested"],
              ]}
            />
          </div>
        </Panel>
      </div>
    </div>
  );
}
