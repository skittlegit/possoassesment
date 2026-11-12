"use client";

import { Archive, Pencil, Plus, X } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/components/providers";
import { Badge, Button, IconButton, Input, PageHeader, Panel, PanelHeader, ScorePill, Section, Textarea } from "@/components/ui";
import { ANCHORS, comp, type CompetencyId } from "@/lib/data";
import { cohortAvg, f2, MATRIX_NAMES, MATRIX_TOOLS } from "@/lib/scoring";

export function CompetencyDetail({ id }: { id: CompetencyId }) {
  const c = comp(id);
  const { weights, toast } = useApp();
  const tools = MATRIX_TOOLS.filter((t) => weights[t][id] > 0);
  const [editing, setEditing] = useState(false);
  const [retired, setRetired] = useState(false);
  const [def, setDef] = useState(c.def);
  const [indicators, setIndicators] = useState<string[]>(c.indicators);
  const [draft, setDraft] = useState<{ def: string; indicators: string[] }>({ def: c.def, indicators: c.indicators });
  const startEdit = () => {
    setDraft({ def, indicators });
    setEditing(true);
  };

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Library", href: "/admin/library" }, { label: "Competencies", href: "/admin/library/competencies" }, { label: c.name }]}
        title={c.name}
        description={editing ? undefined : def}
        meta={
          <>
            <Badge tone={retired ? "neutral" : "ok"} dot>
              {retired ? "Retired" : "Active"}
            </Badge>
            <span>PossoBuild Core Leadership · v2</span>
            <span className="font-mono text-xs">{c.id}</span>
          </>
        }
        actions={
          editing ? (
            <>
              <Button onClick={() => setEditing(false)}>Cancel</Button>
              <Button
                variant="primary"
                onClick={() => {
                  setDef(draft.def.trim() || def);
                  setIndicators(draft.indicators.map((x) => x.trim()).filter(Boolean));
                  setEditing(false);
                  toast("Saved as v3 draft. Live engagements keep v2 until they adopt it.");
                }}
              >
                Save draft
              </Button>
            </>
          ) : (
            <>
              <Button
                icon={Archive}
                onClick={() => {
                  setRetired(!retired);
                  toast(retired ? "Competency restored" : "Retired. New engagements can't use it; past reports are unchanged.");
                }}
              >
                {retired ? "Restore" : "Retire"}
              </Button>
              <Button variant="primary" icon={Pencil} disabled={retired} onClick={startEdit}>
                Edit
              </Button>
            </>
          )
        }
      />
      <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div>
          {editing && (
            <Section title="Definition">
              <Textarea rows={3} value={draft.def} onChange={(e) => setDraft((d) => ({ ...d, def: e.target.value }))} />
            </Section>
          )}
          <Section title="Behavioural indicators">
            {editing ? (
              <Panel className="divide-y divide-zinc-100">
                {draft.indicators.map((i, n) => (
                  <div key={n} className="flex items-center gap-3 px-4 py-2">
                    <span className="font-mono text-xs text-zinc-500">{String(n + 1).padStart(2, "0")}</span>
                    <Input value={i} onChange={(e) => setDraft((d) => ({ ...d, indicators: d.indicators.map((x, k) => (k === n ? e.target.value : x)) }))} />
                    <IconButton icon={X} label="Remove indicator" onClick={() => setDraft((d) => ({ ...d, indicators: d.indicators.filter((_, k) => k !== n) }))} />
                  </div>
                ))}
                <div className="px-4 py-2.5">
                  <Button size="sm" variant="ghost" icon={Plus} onClick={() => setDraft((d) => ({ ...d, indicators: [...d.indicators, ""] }))}>
                    Add indicator
                  </Button>
                </div>
              </Panel>
            ) : (
              <Panel className="divide-y divide-zinc-100">
                {indicators.map((i, n) => (
                  <div key={i} className="flex gap-3 px-4 py-3 text-[13.5px]">
                    <span className="font-mono text-xs text-zinc-500">{String(n + 1).padStart(2, "0")}</span>
                    {i}
                  </div>
                ))}
              </Panel>
            )}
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
