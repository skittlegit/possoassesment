"use client";

import { ArrowUpRight, Scale, Sparkles, TrendingDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/components/providers";
import { Badge, Button, Input, Panel, PanelHeader, RowLink, ScorePill, Section, Select, SettingRow, Table, Td, Th, Toggle, Tr, type Tone } from "@/components/ui";
import { comp, COMPETENCIES } from "@/lib/data";
import { FLAGS, ROSTERS } from "@/lib/org";
import { f2 } from "@/lib/scoring";

const BANDS: [string, string, Tone, number, string][] = [
  ["Development need", "< 2.75", "bad", 1.75, "#ef4444"],
  ["Developing", "2.75 – 3.24", "warn", 0.5, "#f59e0b"],
  ["Meets", "3.25 – 3.99", "info", 0.75, "#3b82f6"],
  ["Strength", "≥ 4.00", "ok", 1, "#10b981"],
];

const FLAG_ICON = { assessors: Scale, ai: Sparkles, spread: TrendingDown };

export function Scoring({ eng }: { eng: string }) {
  const { toast } = useApp();
  const [signoff, setSignoff] = useState(true);
  const rows = ROSTERS[eng].filter((p) => p.overall != null);

  return (
    <>
      <div className="mb-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <Panel>
          <PanelHeader title="Completion rules" />
          <div className="px-4">
            <SettingRow title={<span className="font-normal">Min. tools per competency</span>}>
              <Select className="w-20" aria-label="Minimum tools per competency">
                <option>2</option>
                <option>3</option>
              </Select>
            </SettingRow>
            <SettingRow title={<span className="font-normal">If a tool is missing</span>}>
              <Select className="w-40" aria-label="If a tool is missing">
                <option>Re-weight the rest</option>
                <option>Hold the score</option>
              </Select>
            </SettingRow>
            <SettingRow title={<span className="font-normal">Rating scale</span>}>
              <Select className="w-40" aria-label="Rating scale">
                <option>1–5, half points</option>
                <option>1–5, whole points</option>
              </Select>
            </SettingRow>
          </div>
        </Panel>
        <Panel>
          <PanelHeader title="Benchmark bands" />
          <div className="p-4">
            <div className="flex h-2 gap-0.5 overflow-hidden rounded-full">
              {BANDS.map(([l, , , f, c]) => (
                <span key={l} style={{ flex: f, background: c }} />
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-2">
              {[...BANDS].reverse().map(([l, r, t]) => (
                <div key={l} className="flex items-center text-[13px]">
                  <Badge tone={t}>{l}</Badge>
                  <span className="tabular ml-auto font-mono text-xs text-zinc-500">{r}</span>
                </div>
              ))}
            </div>
          </div>
        </Panel>
        <Panel>
          <PanelHeader title="Calibration triggers" />
          <div className="px-4">
            <SettingRow title={<span className="font-normal">Assessors differ by</span>}>
              <Input className="w-20 text-right font-mono" defaultValue="1.0" aria-label="Assessors differ by (points)" />
            </SettingRow>
            <SettingRow title={<span className="font-normal">Tool spread exceeds</span>}>
              <Input className="w-20 text-right font-mono" defaultValue="1.5" aria-label="Tool spread exceeds (points)" />
            </SettingRow>
            <SettingRow title={<span className="font-normal">Sign-off before reports</span>}>
              <Toggle on={signoff} onChange={setSignoff} label="Sign-off before reports" />
            </SettingRow>
          </div>
        </Panel>
      </div>

      <Section title="Calibration flags" description="Resolved by the assessor panel before scores are released" actions={<Button size="sm" variant="ghost" href="/assessor/calibration" iconRight={ArrowUpRight}>Open panel view</Button>}>
        <Panel className="divide-y divide-zinc-100">
          {FLAGS.map((f) => {
            const I = FLAG_ICON[f.kind];
            return (
              <Link key={f.id} href={`/assessor/calibration/${f.id}`} className="flex items-center gap-3 px-4 py-3 transition hover:bg-zinc-50">
                <I className="size-4 text-zinc-400" />
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-medium">
                    {f.p} · {comp(f.comp).name}
                  </div>
                  <div className="text-xs text-zinc-500">
                    {f.tool} · {f.summary}
                  </div>
                </div>
                {f.open ? <Badge tone="warn">Open</Badge> : <Badge tone="ok">Resolved</Badge>}
              </Link>
            );
          })}
        </Panel>
      </Section>

      <Section title="Composite scores" description={`${rows.length} participants with scores`} actions={<Button size="sm" onClick={() => toast("Composites recalculated")}>Recalculate</Button>}>
        <Panel>
          <Table minWidth={760} matrix>
            <thead>
              <tr>
                <Th>Participant</Th>
                {COMPETENCIES.map((c) => (
                  <Th key={c.id} className="text-center" title={c.name}>
                    {c.id}
                  </Th>
                ))}
                <Th className="text-right">Overall</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => {
                const flagged = FLAGS.some((f) => f.pid === p.id && f.open);
                return (
                  <Tr key={p.id} href={`/admin/participants/${p.id}`}>
                    <Td className="whitespace-nowrap">
                      <RowLink href={`/admin/participants/${p.id}`}>{p.name}</RowLink>
                    </Td>
                    {COMPETENCIES.map((c) => (
                      <Td key={c.id} className="text-center">
                        <ScorePill v={p.comps[c.id]} />
                      </Td>
                    ))}
                    <Td className="tabular text-right font-semibold">{f2(p.overall)}</Td>
                    <Td>{flagged ? <Badge tone="warn">Flagged</Badge> : <Badge tone="ok">Final</Badge>}</Td>
                  </Tr>
                );
              })}
            </tbody>
          </Table>
        </Panel>
      </Section>
    </>
  );
}
