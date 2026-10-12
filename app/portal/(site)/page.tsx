"use client";

import { ArrowRight, ArrowUpRight, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { ToolRow } from "@/components/portal-bits";
import { useApp } from "@/components/providers";
import { Button, Callout, Metrics, PageHeader, Panel, PanelHeader, Progress, Section, ToolIcon } from "@/components/ui";
import { ENG, PHASES, TOOL_ROUTE, TOOLS } from "@/lib/data";

const DATES: [string, string, string, string][] = [
  ["Tue 6 Oct", "11:00", "Role play: team conversation", "/portal/assessments/roleplay"],
  ["Mon 5 Oct", "23:59", "Last day to book your BEI", "/portal/assessments/bei"],
  ["Sat 10 Oct", "23:59", "Assessment window closes", "/portal/assessments"],
  ["Fri 16 Oct", "—", "Results released", "/portal/results"],
];

export default function PortalHome() {
  const { tools } = useApp();
  const list = TOOLS.map((t) => ({ ...t, ...tools[t.id] }));
  const done = list.filter((t) => t.status === "done").length;
  const inProgress = list.filter((t) => t.status === "progress").length;
  const next = list.find((t) => t.id === "case" && t.status !== "done") ?? list.find((t) => t.status === "progress" || t.status === "todo");

  return (
    <>
      <PageHeader
        title="Good morning, Ananya"
        description={`${ENG.name} · ${ENG.cohort}. Your window closes ${ENG.deadline}.`}
        actions={
          next && (
            <Button variant="primary" href={TOOL_ROUTE(next.id)} iconRight={ArrowRight}>
              Continue: {next.short}
            </Button>
          )
        }
      />
      <Metrics
        className="mb-6"
        items={[
          { label: "Completed", value: `${done}/${list.length}`, hint: "assessments" },
          { label: "In progress", value: inProgress, hint: "resume any time" },
          { label: "Time remaining", value: "~4h 50m", hint: "across open tools" },
          { label: "Window closes", value: "10 days", hint: ENG.deadline },
        ]}
      />
      {tools.bei.status === "book" && (
        <Callout tone="warn" icon={TriangleAlert} className="mb-10">
          <span className="font-medium">Book your Behavioural Event Interview by Mon 5 Oct.</span>{" "}
          <Link href="/portal/assessments/bei" className="font-medium underline underline-offset-2">
            Choose a slot
          </Link>
        </Callout>
      )}

      <div className="grid items-start gap-10 xl:grid-cols-[1.6fr_1fr]">
        <div>
          {next && (
            <Section title="Up next">
              <Panel className="flex flex-wrap items-center gap-4 p-4">
                <ToolIcon name={next.icon} size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="font-medium">{next.name}</div>
                  <div className="text-[13px] text-zinc-500">{next.desc}</div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-wide text-zinc-400">
                    {next.dur} min · one sitting{next.id === "case" ? " · unlocks the in-basket" : ""}
                  </div>
                </div>
                <Button variant="primary" href={TOOL_ROUTE(next.id)}>
                  Start
                </Button>
              </Panel>
            </Section>
          )}
          {([1, 2, 3] as const).map((ph) => {
            const items = list.filter((t) => t.phase === ph);
            const d = items.filter((t) => t.status === "done").length;
            return (
              <Section key={ph} title={PHASES[ph].name} description={PHASES[ph].note} actions={<span className="font-mono text-xs text-zinc-500">{d}/{items.length} complete</span>}>
                <Panel className="divide-y divide-zinc-100">
                  {items.map((t) => (
                    <ToolRow key={t.id} t={t} status={t.status} when={t.when} />
                  ))}
                </Panel>
              </Section>
            );
          })}
        </div>

        <div className="flex flex-col gap-6">
          <Panel>
            <PanelHeader title="Coming up" actions={<Button size="xs" variant="ghost" href="/portal/schedule" iconRight={ArrowUpRight}>Schedule</Button>} />
            <div className="divide-y divide-zinc-100">
              {DATES.map(([d, t, x, h]) => (
                <Link key={x} href={h} className="flex gap-4 px-4 py-3 transition hover:bg-zinc-50">
                  <div className="w-20 shrink-0">
                    <div className="text-[13px] font-medium">{d}</div>
                    <div className="font-mono text-[11px] text-zinc-400">{t}</div>
                  </div>
                  <span className="text-[13.5px] text-zinc-700">{x}</span>
                </Link>
              ))}
            </div>
          </Panel>
          <Panel>
            <PanelHeader title="Progress" />
            <div className="flex flex-col gap-4 p-4">
              {([1, 2, 3] as const).map((ph) => {
                const items = list.filter((t) => t.phase === ph);
                const d = items.filter((t) => t.status === "done").length;
                return (
                  <div key={ph}>
                    <div className="mb-1.5 flex text-[13px]">
                      <span>{PHASES[ph].name}</span>
                      <span className="tabular ml-auto font-mono text-xs text-zinc-500">
                        {d}/{items.length}
                      </span>
                    </div>
                    <Progress value={(d / items.length) * 100} />
                  </div>
                );
              })}
            </div>
          </Panel>
          <Callout>Need more time or an adjustment? Contact your programme team from Help before the window closes.</Callout>
        </div>
      </div>
    </>
  );
}
