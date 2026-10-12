"use client";

import { Archive, Pencil } from "lucide-react";
import { useApp } from "@/components/providers";
import { Badge, Button, PageHeader, Panel, PanelHeader, ScorePill, Section } from "@/components/ui";
import { ANCHORS, comp, type CompetencyId } from "@/lib/data";
import { cohortAvg, f2, MATRIX_NAMES, MATRIX_TOOLS } from "@/lib/scoring";

export function CompetencyDetail({ id }: { id: CompetencyId }) {
  const c = comp(id);
  const { weights, toast } = useApp();
  const tools = MATRIX_TOOLS.filter((t) => weights[t][id] > 0);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Library", href: "/admin/library" }, { label: "Competencies", href: "/admin/library/competencies" }, { label: c.name }]}
        title={c.name}
        description={c.def}
        meta={
          <>
            <Badge tone="ok" dot>
              Active
            </Badge>
            <span>PossoBuild Core Leadership · v2</span>
            <span className="font-mono text-xs">{c.id}</span>
          </>
        }
        actions={
          <>
            <Button icon={Archive} onClick={() => toast("Retiring keeps historical reports intact")}>
              Retire
            </Button>
            <Button variant="primary" icon={Pencil}>
              Edit
            </Button>
          </>
        }
      />
      <div className="grid items-start gap-10 xl:grid-cols-[1.5fr_1fr]">
        <div>
          <Section title="Behavioural indicators">
            <Panel className="divide-y divide-zinc-100">
              {c.indicators.map((i, n) => (
                <div key={i} className="flex gap-3 px-4 py-3 text-[13.5px]">
                  <span className="font-mono text-xs text-zinc-400">0{n + 1}</span>
                  {i}
                </div>
              ))}
            </Panel>
          </Section>
          <Section title="Proficiency scale" description="Anchors shown to assessors beside every rating">
            <Panel className="divide-y divide-zinc-100">
              {[5, 4, 3, 2, 1].map((n) => (
                <div key={n} className="flex items-center gap-4 px-4 py-3 text-[13.5px]">
                  <ScorePill v={n} digits={0} />
                  <span className="text-zinc-700">{ANCHORS[n]}</span>
                </div>
              ))}
            </Panel>
          </Section>
        </div>
        <div className="flex flex-col gap-6">
          <Panel>
            <PanelHeader title="Measured by" description="Deloitte · Cohort 3 weights" />
            <div className="divide-y divide-zinc-100">
              {tools.map((t) => (
                <div key={t} className="flex items-center px-4 py-2 text-[13px]">
                  <span className="flex-1">{MATRIX_NAMES[t]}</span>
                  <span className="tabular font-mono text-xs">{weights[t][id]}%</span>
                </div>
              ))}
            </div>
          </Panel>
          <Panel className="p-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Cohort 3 average</div>
            <div className="tabular mt-1 text-3xl font-semibold tracking-tight">{f2(cohortAvg(id))}</div>
            <p className="mt-1 text-xs text-zinc-500">21 participants with final scores</p>
          </Panel>
        </div>
      </div>
    </>
  );
}
