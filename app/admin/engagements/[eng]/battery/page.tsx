"use client";

import { ArrowUpRight, GripVertical, Lock, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/components/providers";
import { Badge, Button, cn, Field, Input, Panel, PanelHeader, Select, SettingRow, SourceBadge, Toggle, ToolIcon } from "@/components/ui";
import { comp, PHASES, TOOLS, type CompetencyId, type ToolId } from "@/lib/data";
import { MATRIX_TOOLS } from "@/lib/scoring";

function Setting({ label, initial }: { label: string; initial: boolean }) {
  const [on, setOn] = useState(initial);
  return (
    <SettingRow title={<span className="font-normal">{label}</span>}>
      <Toggle on={on} onChange={setOn} label={label} />
    </SettingRow>
  );
}

export default function Battery() {
  const { toast, weights } = useApp();
  const [sel, setSel] = useState<ToolId>("inbasket");
  const t = TOOLS.find((x) => x.id === sel)!;
  const measured = MATRIX_TOOLS.includes(sel) ? (Object.entries(weights[sel]) as [CompetencyId, number][]).filter(([, w]) => w > 0) : [];

  return (
    <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <p className="text-[13.5px] text-zinc-500">11 tools in 3 phases · about 6 hours per participant. Drag to reorder.</p>
          <div className="ml-auto flex gap-2">
            <Button size="sm" icon={Plus} onClick={() => toast("Group Discussion added to Phase 2")}>
              Add tool
            </Button>
            <Button size="sm" onClick={() => toast('Saved as template "Junior Managers AC v3"')}>
              Save as template
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          {([1, 2, 3] as const).map((ph) => {
            const list = TOOLS.filter((x) => x.phase === ph);
            return (
              <div key={ph}>
                <div className="mb-2 flex items-baseline gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Phase {ph}</span>
                  <span className="text-[13.5px] font-medium">{PHASES[ph].name}</span>
                  <span className="tabular ml-auto font-mono text-xs text-zinc-500">{list.reduce((a, b) => a + b.dur, 0)} min</span>
                </div>
                <Panel className="divide-y divide-zinc-100">
                  {list.map((x) => (
                    <button key={x.id} onClick={() => setSel(x.id)} className={cn("flex w-full items-center gap-3 px-3 py-2.5 text-left transition", sel === x.id ? "bg-accent-soft/60" : "hover:bg-zinc-50")}>
                      <GripVertical className="size-4 cursor-grab text-zinc-300" />
                      <ToolIcon name={x.icon} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className={cn("text-[13.5px] font-medium", sel === x.id && "text-accent")}>{x.name}</div>
                        <div className="text-xs text-zinc-500">
                          {x.mode} · {x.dur} min
                        </div>
                      </div>
                      {x.id === "inbasket" && (
                        <Badge tone="warn" className="max-md:hidden">
                          <Lock className="size-3" /> After case study
                        </Badge>
                      )}
                      <SourceBadge src={x.src} />
                    </button>
                  ))}
                </Panel>
              </div>
            );
          })}
        </div>
      </div>

      <Panel className="xl:sticky xl:top-36">
        <PanelHeader title={t.name} description={t.type} actions={<ToolIcon name={t.icon} size="sm" />} />
        <div key={sel} className="flex flex-col gap-4 p-4">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Time limit (min)">
              <Input defaultValue={t.dur} />
            </Field>
            <Field label="Attempts">
              <Input defaultValue={t.id === "airp" ? 2 : 1} />
            </Field>
          </div>
          <Field label="Unlock rule">
            <Select defaultValue={t.id === "inbasket" ? "case" : "start"}>
              <option value="case">After the case study is submitted</option>
              <option value="start">Available from the start</option>
              <option value="phase1">After all Phase 1 tools</option>
            </Select>
          </Field>
          <Field label="Content version">
            <Select>
              <option>{t.id === "case" ? "Everstone Cement · v2" : t.id === "inbasket" ? "Evergreen Group · v3" : "Standard · v1"}</option>
              <option>Variant B</option>
            </Select>
          </Field>
          <div className="border-t border-zinc-100">
            <Setting label="Auto-submit when time runs out" initial />
            <Setting label="Allow save and resume" initial={t.id === "sosie"} />
            <Setting label="Proctoring (camera + tab monitoring)" initial={t.id === "case"} />
            <Setting label="Randomise item order" initial={["sjt", "sosie", "ravens"].includes(t.id)} />
            <Setting label="Practice item before start" initial={["sjt", "ravens", "sim"].includes(t.id)} />
          </div>
          <div className="border-t border-zinc-100 pt-4">
            <div className="mb-2 flex items-center text-[13px]">
              <span className="text-zinc-500">Scoring</span>
              <span className="ml-auto">
                <SourceBadge src={t.src} />
              </span>
            </div>
            {measured.length ? (
              <div className="flex flex-wrap gap-1.5">
                {measured.map(([c, w]) => (
                  <Badge key={c} tone="outline">
                    {comp(c).name} · {w}%
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-xs text-zinc-500">Vendor-scored. Informs the narrative, not the composite.</p>
            )}
            <div className="mt-3 flex gap-3 text-[13px] font-medium">
              <Link href="weights" className="-my-1 inline-flex items-center gap-1 py-1 text-accent hover:underline">
                Edit weights <ArrowUpRight className="size-3.5" />
              </Link>
              <Link href={`/admin/library/tools/${t.id}`} className="-my-1 inline-flex items-center gap-1 py-1 text-zinc-600 hover:underline">
                Open template <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}
