"use client";

import { CornerUpLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/components/providers";
import { ScaleButtons } from "@/components/rubric";
import { Avatar, Badge, Button, Field, PageHeader, Panel, PanelHeader, ScorePill, Textarea } from "@/components/ui";
import { comp } from "@/lib/data";
import { FLAGS } from "@/lib/org";

/* Per flag: the evidence behind each rating, the same competency on other tools, and the panel's (draft or recorded) decision. */
const DETAIL: Record<string, { evidence: string[]; others: string; agreed: number; rationale: string; resolved?: string }> = {
  "f-301": {
    evidence: ["Told Ravi what to do within 4 minutes; didn't explore his situation until prompted.", "Opened with appreciation, used data, agreed clear follow-up actions."],
    others: "SJT 3.2 · BEI 2.8 · AI BEI 3.0 · 360° 3.1",
    agreed: 3,
    rationale: "Both assessors agree the structure was good; she was quick to direct. Other tools consistently place this competency around 3. Agreed at 3.0.",
  },
  "f-302": {
    evidence: ["Kept the client on the line, offered a weekly call and written plan.", "Promised a guarantee she can't control; conceded on price without being asked."],
    others: "SJT 3.4 · In-basket 3.2 · Role Play 3.3",
    agreed: 3,
    rationale: "The AI credited keeping the client engaged but treated the guarantee and the unprompted discount as strengths. On the recording they are over-commitments. Agreed at 3.0, in line with the assessor and the other tools.",
  },
  "f-303": {
    evidence: ["Prioritised 4 of 10 items correctly; delegated without authority limits.", "Strong analysis in the case study and simulation on the same competency."],
    others: "Case Study 3.8 · SJT 3.4 · Simulation 3.7 · 360° 3.5",
    agreed: 2.5,
    rationale: "A second assessor re-scored the in-basket independently and reached 2.5. The gap to the other tools reflects real difficulty prioritising under time pressure, so the in-basket score stands at 2.5.",
    resolved: "Resolved by the panel on 11 Oct",
  },
};

const SCALE = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5];

export function FlagDetail({ id }: { id: string }) {
  const f = FLAGS.find((x) => x.id === id)!;
  const d = DETAIL[f.id];
  const router = useRouter();
  const { toast, calibrated, setCalibrated } = useApp();
  const [agreed, setAgreed] = useState(d.agreed);
  const [rationale, setRationale] = useState(d.rationale);
  // f-301 is the flag the demo can resolve; the others keep the state they have in the data.
  const open = f.id === "f-301" ? !calibrated : f.open;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Calibration", href: "/assessor/calibration" }, { label: f.id }]}
        title={`${f.p} · ${comp(f.comp).name}`}
        meta={
          <>
            {open ? <Badge tone="warn" dot>Open</Badge> : <Badge tone="ok" dot>Resolved</Badge>}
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
                  <p className="mt-1 text-[13.5px] leading-relaxed text-zinc-600">{d.evidence[i]}</p>
                </div>
                <ScorePill v={v} />
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 bg-zinc-50/60 px-4 py-3 text-[13px]">
              <span className="text-zinc-500">Other tools for this competency</span>
              <span className="ml-auto font-mono text-xs">{d.others}</span>
            </div>
          </div>
        </Panel>
        <Panel>
          <PanelHeader title="Panel decision" description={open ? "Recorded in the audit log with both original ratings" : (d.resolved ?? "Resolved by the panel")} />
          {open ? (
            <div className="flex flex-col gap-4 p-4">
              <Field label="Agreed rating">
                <ScaleButtons value={agreed} onChange={setAgreed} options={SCALE} />
              </Field>
              <Field label="Rationale">
                <Textarea rows={4} value={rationale} onChange={(e) => setRationale(e.target.value)} />
              </Field>
              <div className="flex gap-2">
                <Button icon={CornerUpLeft} onClick={() => toast("Returned to assessors with a comment")}>
                  Send back
                </Button>
                <Button
                  variant="primary"
                  className="ml-auto"
                  disabled={!rationale.trim()}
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
          ) : (
            <div className="flex flex-col gap-3 p-4">
              <div className="flex items-center gap-3 text-[13.5px]">
                <span className="text-zinc-500">Agreed rating</span>
                <ScorePill v={agreed} className="ml-auto" />
              </div>
              <p className="text-[13.5px] leading-relaxed text-zinc-600">{rationale}</p>
            </div>
          )}
        </Panel>
      </div>
    </>
  );
}
