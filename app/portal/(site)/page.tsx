"use client";

import { ArrowRight } from "lucide-react";
import { Agenda, OverviewGrid, ProgressList, WorkList } from "@/components/overview";
import { P_STATUS } from "@/components/portal-bits";
import { useApp } from "@/components/providers";
import { Badge, Button, Metrics, PageHeader, Section, ToolIcon } from "@/components/ui";
import { ENG, PHASES, TOOL_ROUTE, TOOLS, type ToolStatus } from "@/lib/data";

const COMING_UP: [string, string, string, string][] = [
  ["Mon 5 Oct", "23:59", "Last day to book your BEI", "/portal/assessments/bei"],
  ["Tue 6 Oct", "11:00", "Role play: team conversation", "/portal/assessments/roleplay"],
  ["Sat 10 Oct", "23:59", "Assessment window closes", "/portal/assessments"],
  ["Fri 16 Oct", "", "Results released", "/portal/results"],
];

/* What to do first: the tool that unlocks others, then bookings, then anything already started. */
const ORDER: Partial<Record<ToolStatus, number>> = { book: 1, progress: 2, todo: 3 };

export default function PortalHome() {
  const { tools } = useApp();
  const list = TOOLS.map((t) => ({ ...t, ...tools[t.id] }));
  const done = list.filter((t) => t.status === "done").length;
  const open = list.filter((t) => ORDER[t.status]).sort((a, b) => (a.id === "case" ? -1 : b.id === "case" ? 1 : ORDER[a.status]! - ORDER[b.status]!));
  const next = open[0];

  return (
    <>
      <PageHeader
        title="Good morning, Ananya"
        docTitle="Overview"
        description={`${ENG.name} · ${ENG.cohort}. ${done} of ${list.length} assessments done, window closes ${ENG.deadline}.`}
        actions={
          next && (
            <Button variant="primary" href={TOOL_ROUTE(next.id)} iconRight={ArrowRight}>
              Continue: {next.short}
            </Button>
          )
        }
      />
      <Metrics
        className="mb-10"
        items={[
          { label: "Completed", value: `${done}/${list.length}`, hint: "assessments" },
          { label: "In progress", value: list.filter((t) => t.status === "progress").length, hint: "resume any time" },
          { label: "Time remaining", value: "~4h 50m", hint: "across open tools" },
          { label: "Window closes", value: "10 days", hint: ENG.deadline },
        ]}
      />
      <OverviewGrid
        rows={[
          {
            main: (
              <Section title="Your next steps">
                <WorkList
                  allHref="/portal/assessments"
                  items={open.map((t) => ({
                    key: t.id,
                    href: TOOL_ROUTE(t.id),
                    lead: <ToolIcon name={t.icon} size="sm" />,
                    title: t.name,
                    meta: t.status === "book" || t.status === "progress" ? t.when : `${t.mode} · ${t.dur} min`,
                    side: (
                      <Badge tone={P_STATUS[t.status].tone} dot>
                        {P_STATUS[t.status].label}
                      </Badge>
                    ),
                  }))}
                />
              </Section>
            ),
            aside: (
              <Section title="Coming up">
                <Agenda allHref="/portal/schedule" allLabel="Full schedule" items={COMING_UP.map(([d, t, x, h]) => ({ key: x, when: d, sub: t || undefined, title: x, href: h }))} />
              </Section>
            ),
          },
          {
            main: (
              <Section title="Completed">
                <WorkList
                  allHref="/portal/results"
                  allLabel="Your results"
                  items={list
                    .filter((t) => t.status === "done")
                    .map((t) => ({
                      key: t.id,
                      href: TOOL_ROUTE(t.id),
                      lead: <ToolIcon name={t.icon} size="sm" />,
                      title: t.name,
                      meta: t.when,
                      side: (
                        <Badge tone={P_STATUS.done.tone} dot>
                          {P_STATUS.done.label}
                        </Badge>
                      ),
                    }))}
                />
              </Section>
            ),
            aside: (
              <Section title="Progress">
                <ProgressList
                  items={([1, 2, 3] as const).map((ph) => {
                    const items = list.filter((t) => t.phase === ph);
                    return { label: PHASES[ph].name, done: items.filter((t) => t.status === "done").length, total: items.length };
                  })}
                />
              </Section>
            ),
          },
        ]}
      />
    </>
  );
}
