"use client";

import { FileCheck2, ShieldCheck } from "lucide-react";
import { Badge, Callout, Panel, PanelHeader, Select, SettingRow, ToggleSetting } from "@/components/ui";
import { client } from "@/lib/org";

export function DataPrivacy({ id }: { id: string }) {
  const c = client(id)!;
  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
      <Panel>
        <PanelHeader title="Retention" description="Deleted automatically when the period ends" />
        <div className="px-4">
          {[
            ["Raw responses & answers", "12 months after close"],
            ["Audio & video recordings", "6 months after close"],
            ["Transcripts", "12 months after close"],
            ["Participant reports", "36 months"],
            ["Audit log", "7 years"],
          ].map(([k, v]) => (
            <SettingRow key={k} title={k}>
              <Select className="w-48">
                <option>{v}</option>
                <option>Custom…</option>
              </Select>
            </SettingRow>
          ))}
          <ToggleSetting title="Anonymise after retention" description="Keep aggregates for benchmarking" initial />
        </div>
      </Panel>
      <div className="flex flex-col gap-6">
        <Panel>
          <PanelHeader title="Access rules" />
          <div className="px-4">
            <SettingRow title="Data residency">
              <Badge tone="info">{c.region}</Badge>
            </SettingRow>
            <ToggleSetting title="Client viewers can see individual reports" initial />
            <ToggleSetting title="Client viewers can access recordings" initial={false} />
            <ToggleSetting title="Participants can download their report" initial />
            <ToggleSetting title="Allow export of raw scores" initial={false} />
          </div>
        </Panel>
        <Panel>
          <PanelHeader title="Agreements" />
          <div className="divide-y divide-zinc-100">
            {[
              ["Data processing agreement", "Signed 12 Aug 2026"],
              ["AI use disclosure", "Approved by client counsel · 20 Aug 2026"],
              ["Participant privacy notice", "v3 · live on portal"],
            ].map(([t, d]) => (
              <div key={t} className="flex items-center gap-3 px-4 py-3">
                <FileCheck2 className="size-4 text-zinc-400" />
                <div className="flex-1">
                  <div className="text-[13.5px] font-medium">{t}</div>
                  <div className="text-xs text-zinc-500">{d}</div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Callout icon={ShieldCheck}>Every row of {c.short}&apos;s data carries its tenant ID; row-level security prevents cross-client reads even if application code has a bug.</Callout>
      </div>
    </div>
  );
}
