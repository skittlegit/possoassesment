"use client";

import { FileText, MessageCircle, Sparkles } from "lucide-react";
import { StageTrack } from "@/components/domain";
import { Badge, PageHeader, Panel, PanelHeader, Section } from "@/components/ui";

const STEPS = [
  ["Online window closes", "Sat 10 Oct", "You finish your remaining assessments."],
  ["Scoring", "12–14 Oct", "Trained assessors score written responses and interviews against a standard rubric. Every AI score is reviewed by a person."],
  ["Calibration", "15 Oct", "A panel of assessors checks scores where ratings differ, so your result is fair and consistent."],
  ["Release", "Fri 16 Oct", "Your feedback report appears here, and your programme team arranges a feedback conversation."],
];

export default function Results() {
  return (
    <>
      <PageHeader
        title="Results"
        description="Results are released once every assessment is scored and checked by a panel. We expect yours on Friday 16 October."
        meta={<Badge tone="neutral" dot>Not released yet</Badge>}
      />
      <Panel className="mb-10 p-5">
        <StageTrack stage="live" />
      </Panel>
      <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Section title="What happens next">
          <Panel className="divide-y divide-zinc-100">
            {STEPS.map(([t, d, x], i) => (
              <div key={t} className="grid grid-cols-[32px_1fr_auto] gap-x-2 px-4 py-3.5">
                <span className="font-mono text-xs text-zinc-400">0{i + 1}</span>
                <div>
                  <div className="text-[13.5px] font-medium">{t}</div>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-zinc-500">{x}</p>
                </div>
                <span className="font-mono text-xs text-zinc-500">{d}</span>
              </div>
            ))}
          </Panel>
        </Section>
        <Panel>
          <PanelHeader title="What you'll receive" />
          <div className="divide-y divide-zinc-100">
            {[
              [FileText, "Feedback report", "Strengths and development areas across six competencies."],
              [MessageCircle, "A conversation", "A 45-minute debrief with an assessor."],
              [Sparkles, "Development ideas", "Practical next steps to take with your manager."],
            ].map(([I, t, d]) => {
              const Icon = I as typeof FileText;
              return (
                <div key={t as string} className="flex gap-3 px-4 py-3">
                  <Icon className="mt-0.5 size-4 text-accent" />
                  <div>
                    <div className="text-[13.5px] font-medium">{t as string}</div>
                    <p className="text-[13px] text-zinc-500">{d as string}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </>
  );
}
