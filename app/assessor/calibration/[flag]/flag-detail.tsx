"use client";

import { CornerUpLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/components/providers";
import { ScaleButtons } from "@/components/rubric";
import { Avatar, Badge, Button, Field, PageHeader, Panel, PanelHeader, ScorePill, Textarea } from "@/components/ui";
import { comp } from "@/lib/data";
import { FLAGS } from "@/lib/org";

const EVIDENCE: Record<string, string[]> = {
  "f-301": ["Told Ravi what to do within 4 minutes; didn't explore his situation until prompted.", "Opened with appreciation, used data, agreed clear follow-up actions."],
  "f-302": ["Kept the client on the line, offered a weekly call and written plan.", "Promised a guarantee she can't control; conceded on price without being asked."],
  "f-303": ["Prioritised 4 of 10 items correctly; delegated without authority limits.", "Strong analysis in the case study and simulation on the same competency."],
};

export function FlagDetail({ id }: { id: string }) {
  const f = FLAGS.find((x) => x.id === id)!;
  const router = useRouter();
  const { toast, setCalibrated } = useApp();
  const [agreed, setAgreed] = useState(3);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Calibration", href: "/assessor/calibration" }, { label: f.id }]}
        title={`${f.p} · ${comp(f.comp).name}`}
        meta={
          <>
            {f.open ? <Badge tone="warn" dot>Open</Badge> : <Badge tone="ok" dot>Resolved</Badge>}
            <span>{f.tool}</span>
            <span>{f.summary}</span>
          </>
        }
      />
      <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Panel>
          <PanelHeader title="Ratings and evidence" />
          <div className="divide-y divide-zinc-100">
            {f.ratings.map(([n, ini, v], i) => (
              <div key={n} className="flex items-start gap-3 px-4 py-4">
                <Avatar initials={ini} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-medium">{n}</div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-zinc-600">{EVIDENCE[f.id][i]}</p>
                </div>
                <ScorePill v={v} />
              </div>
            ))}
            <div className="flex items-center gap-3 bg-zinc-50/60 px-4 py-3 text-[13px]">
              <span className="text-zinc-500">Other tools for this competency</span>
              <span className="ml-auto font-mono text-xs">BEI 2.8 · 360 3.1 · AI BEI 3.0</span>
            </div>
          </div>
        </Panel>
        <Panel>
          <PanelHeader title="Panel decision" description="Recorded in the audit log with both original ratings" />
          <div className="flex flex-col gap-4 p-4">
            <Field label="Agreed rating">
              <ScaleButtons value={agreed} onChange={setAgreed} options={[2, 2.5, 3, 3.5, 4]} />
            </Field>
            <Field label="Rationale">
              <Textarea rows={4} defaultValue="Both assessors agree the structure was good; she was quick to direct. Other tools consistently place this competency around 3. Agreed at 3.0." />
            </Field>
            <div className="flex gap-2">
              <Button icon={CornerUpLeft} onClick={() => toast("Returned to assessors with a comment")}>
                Send back
              </Button>
              <Button
                variant="primary"
                className="ml-auto"
                onClick={() => {
                  if (f.id === "f-301") setCalibrated(true);
                  toast(`Agreed rating saved: ${agreed.toFixed(1)}`);
                  router.push("/assessor/calibration");
                }}
              >
                Save agreed rating
              </Button>
            </div>
          </div>
        </Panel>
      </div>
    </>
  );
}
