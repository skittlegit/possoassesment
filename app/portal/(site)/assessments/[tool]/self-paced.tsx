"use client";

import { ArrowRight, Check, Info, Lock, Play, ShieldCheck } from "lucide-react";
import { P_STATUS } from "@/components/portal-bits";
import { useApp } from "@/components/providers";
import { Badge, Button, Callout, Metrics, PageHeader, Panel, PanelHeader, Section, SourceBadge, ToolIcon } from "@/components/ui";
import { INTRO, PLAYER_ROUTE, tool, type ToolId } from "@/lib/data";

const SCORING_NOTE: Record<string, string> = {
  vendor: "Scored by the test publisher. The report informs your feedback; it isn't part of your competency scores.",
  det: "Scored automatically against an answer key designed by occupational psychologists.",
  mixed: "Multiple-choice parts are scored automatically. Written answers are scored by a trained assessor against a standard rubric.",
  ai: "An AI suggests scores with evidence from your answers. A trained assessor reviews and approves every score before it counts.",
  assr: "Scored by a trained assessor against a standard rubric.",
};

export function SelfPacedDetail({ id }: { id: ToolId }) {
  const t = tool(id)!;
  const I = INTRO[id]!;
  const { tools } = useApp();
  const { status, when } = tools[id];
  const s = P_STATUS[status];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Assessments", href: "/portal/assessments" }, { label: t.name }]}
        leading={<ToolIcon name={t.icon} size="lg" />}
        title={t.name}
        description={t.desc}
        meta={
          <>
            <Badge tone={s.tone} dot={status !== "locked"}>
              {s.label}
            </Badge>
            <span>{t.type}</span>
            {I.org && <span>Context: {I.org}</span>}
            {t.ai && <Badge tone="dark">AI-led</Badge>}
            {I.proctored && (
              <Badge tone="outline">
                <ShieldCheck className="size-3" /> Proctored
              </Badge>
            )}
          </>
        }
      />
      <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div>
          <Metrics
            className="mb-10"
            items={[
              { label: I.untimed ? "Suggested time" : "Time allowed", value: `${t.dur} min`, hint: I.untimed ? "untimed" : "timer runs once started" },
              { label: "Items", value: t.items, hint: t.unit },
              { label: "Sittings", value: I.untimed ? "Any" : "1", hint: I.untimed ? "save and resume" : "complete in one go" },
            ]}
          />
          <Section title="How it works">
            <Panel className="divide-y divide-zinc-100">
              {I.rules.map((r, i) => (
                <div key={i} className="grid grid-cols-[32px_1fr] px-4 py-3 text-[13.5px] leading-relaxed text-zinc-700">
                  <span className="font-mono text-xs text-zinc-500">0{i + 1}</span>
                  {r}
                </div>
              ))}
            </Panel>
          </Section>
          <Section title="How it's scored" actions={<SourceBadge src={t.src} />}>
            <Panel className="p-4 text-[13.5px] leading-relaxed text-zinc-600">{SCORING_NOTE[t.src]}</Panel>
          </Section>
        </div>

        <div className="flex flex-col gap-6 xl:sticky xl:top-32">
          <Panel>
            <PanelHeader title={status === "locked" ? "Locked" : status === "done" ? "Submitted" : "Before you start"} description={when} />
            <div className="p-4">
              {status === "locked" ? (
                <>
                  <p className="text-[13.5px] leading-relaxed text-zinc-600">
                    Unlocks when you submit the <b className="text-zinc-900">Business Case Study</b>. Both use the same leadership context.
                  </p>
                  <Button variant="primary" block className="mt-4" href="/portal/assessments/case" iconRight={ArrowRight}>
                    Go to the case study
                  </Button>
                  <Button block icon={Lock} className="mt-2" href={PLAYER_ROUTE(id)}>
                    Preview anyway
                  </Button>
                </>
              ) : status === "done" ? (
                <p className="flex items-center gap-2 text-[13.5px] text-zinc-600">
                  <Check className="size-4 text-emerald-600" /> Results are shared after the assessment closes.
                </p>
              ) : (
                <>
                  <ul className="flex flex-col gap-2 text-[13.5px] text-zinc-700">
                    {["A quiet space, free from interruptions", "A stable connection", "Notifications silenced", ...(I.proctored ? ["Camera on for proctoring"] : []), ...(t.ai ? ["Microphone ready, or type instead"] : [])].map((x) => (
                      <li key={x} className="flex items-center gap-2.5">
                        <Check className="size-4 text-zinc-400" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <Button variant="primary" block className="mt-5" href={PLAYER_ROUTE(id)} iconRight={ArrowRight}>
                    {status === "progress" ? "Resume" : "Start"} {t.short}
                  </Button>
                  {I.practice && (
                    <Button block icon={Play} className="mt-2" href={`${PLAYER_ROUTE(id)}?practice=1`}>
                      Try a practice question
                    </Button>
                  )}
                  <p className="mt-3 text-xs leading-relaxed text-zinc-500">{I.untimed ? "Answers save as you go." : "The timer starts when you press Start and keeps running if you close the window."}</p>
                </>
              )}
            </div>
          </Panel>
          <Callout icon={Info}>Lost connection? Sign back in; everything up to that point is saved.</Callout>
        </div>
      </div>
    </>
  );
}
