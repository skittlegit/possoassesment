"use client";

import { Lock, RotateCcw, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { HBars, seqColor } from "@/components/charts";
import { useApp } from "@/components/providers";
import { Avatar, Badge, Button, Callout, Panel, PanelHeader, SourceBadge, Toggle } from "@/components/ui";
import { COMPETENCIES, tool } from "@/lib/data";
import { ANANYA_SCORES, band, cohortAvg, composite, f2, MATRIX_NAMES, MATRIX_TOOLS } from "@/lib/scoring";

export default function Weights() {
  const { weights, setWeight, resetWeights, toast } = useApp();
  const [psy, setPsy] = useState(false);
  const cmp = composite(ANANYA_SCORES, weights);
  const b = band(cmp.overall);
  const totals = Object.fromEntries(COMPETENCIES.map((c) => [c.id, MATRIX_TOOLS.reduce((a, t) => a + (weights[t][c.id] || 0), 0)]));
  const bad = Object.values(totals).some((v) => v !== 100);

  return (
    <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <p className="max-w-xl text-[13.5px] text-zinc-500">How much each tool counts towards each competency. Every column must total 100%.</p>
          <div className="ml-auto flex gap-2">
            <Button
              size="sm"
              icon={RotateCcw}
              onClick={() => {
                resetWeights();
                toast("Weights reset");
              }}
            >
              Reset
            </Button>
            <Button size="sm" variant="primary" disabled={bad} onClick={() => toast("Weights published. Composites recalculated for 24 participants.")}>
              Publish weights
            </Button>
          </div>
        </div>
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
                <th className="pb-2 align-bottom text-[11.5px] font-medium text-zinc-500">Method</th>
              </tr>
            </thead>
            <tbody>
              {MATRIX_TOOLS.map((t) => (
                <tr key={t}>
                  <th className="sticky left-0 z-[1] whitespace-nowrap bg-white pr-3 text-left text-[13px] font-medium">{MATRIX_NAMES[t]}</th>
                  {COMPETENCIES.map((c) => {
                    const v = weights[t][c.id] || 0;
                    const k = v / 35;
                    return (
                      <td key={c.id} className="h-10 rounded-md text-center focus-within:ring-2 focus-within:ring-accent" style={{ background: v ? seqColor(k) : "#fafafa", color: v ? (k >= 0.5 ? "#fff" : "#09090b") : "#d4d4d8" }} title={`${MATRIX_NAMES[t]} → ${c.name}: ${v}%`}>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          step={5}
                          value={v || ""}
                          placeholder="·"
                          aria-label={`${MATRIX_NAMES[t]} weight for ${c.name}`}
                          onChange={(e) => setWeight(t, c.id, +e.target.value || 0)}
                          className="tabular w-full bg-transparent text-center font-mono text-[13px] font-medium text-inherit outline-none placeholder:text-zinc-300 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                        />
                      </td>
                    );
                  })}
                  <td className="pl-2 text-center">
                    <SourceBadge src={tool(t)!.src} />
                  </td>
                </tr>
              ))}
              <tr>
                <th className="pr-3 pt-2 text-left text-[12.5px] font-medium text-zinc-500">Total</th>
                {COMPETENCIES.map((c) => (
                  <td key={c.id} className={`tabular pt-2 text-center font-mono text-[12px] ${totals[c.id] !== 100 ? "font-semibold text-red-600" : "text-zinc-500"}`}>
                    {totals[c.id]}%
                  </td>
                ))}
                <td />
              </tr>
            </tbody>
          </table>
          {bad && (
            <Callout tone="bad" icon={TriangleAlert} className="mt-4">
              Some columns don&apos;t add up to 100%. Fix them before publishing.
            </Callout>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-zinc-100 pt-4 text-xs text-zinc-500">
            <span className="flex items-center gap-1.5">
              <Lock className="size-3.5" /> SOSIE and Raven&apos;s are vendor-scored
            </span>
            <span className="ml-auto flex items-center gap-2.5">
              Include vendor psychometrics in composite
              <Toggle on={psy} onChange={setPsy} />
            </span>
          </div>
        </Panel>
      </div>

      <div className="flex flex-col gap-6 xl:sticky xl:top-36">
        <Panel>
          <PanelHeader title={<span className="flex items-center gap-2"><Avatar initials="AR" size="xs" />Live preview · Ananya Rao</span>} />
          <div className="p-4">
            <div className="flex items-end">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Overall composite</div>
                <div className="tabular mt-1 text-4xl font-semibold tracking-tight">{f2(cmp.overall)}</div>
              </div>
              <Badge tone={b.tone} className="ml-auto">
                {b.label}
              </Badge>
            </div>
            <div className="mt-5">
              <HBars labelWidth={150} rows={COMPETENCIES.map((c) => ({ label: c.name, value: cmp[c.id], bench: cohortAvg(c.id) }))} />
            </div>
            <div className="mt-4 flex gap-4 text-xs text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-sm bg-series-1" /> Ananya
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-0.5 bg-zinc-900" /> Cohort average
              </span>
            </div>
          </div>
        </Panel>
        <Panel>
          <PanelHeader title="Coverage" description="At least 3 tools of different types per competency" />
          <div className="divide-y divide-zinc-100">
            {COMPETENCIES.map((c) => {
              const n = MATRIX_TOOLS.filter((t) => weights[t][c.id] > 0).length;
              return (
                <div key={c.id} className="flex items-center px-4 py-2 text-[13px]">
                  <span className="flex-1">{c.name}</span>
                  {n >= 3 ? <Badge tone="ok">{n} tools</Badge> : <Badge tone="warn">{n} · add one</Badge>}
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </div>
  );
}
