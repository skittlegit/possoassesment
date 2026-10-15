"use client";

import { ArrowRight, CircleCheck, Scale, Video } from "lucide-react";
import { Agenda, IconLead, OverviewGrid, ProgressList, WorkList } from "@/components/overview";
import { Badge, Button, Metrics, PageHeader, Section, ToolIcon } from "@/components/ui";
import { comp, QUEUE, SESSIONS, tool } from "@/lib/data";
import { FLAGS } from "@/lib/org";

export default function AssessorToday() {
  const today = SESSIONS.filter((s) => s.day === "Today");
  const flags = FLAGS.filter((f) => f.open);
  /* Open flags first, then recently resolved ones for context. */
  const allFlags = [...flags, ...FLAGS.filter((f) => !f.open)];
  return (
    <>
      <PageHeader
        title="Good morning, Meera"
        docTitle="Today"
        description={`Monday 12 October · ${QUEUE.length} responses to score and ${today.length} sessions today. Deloitte reports are due Friday.`}
        actions={
          <Button variant="primary" href={`/assessor/queue/${QUEUE[0].id}`} iconRight={ArrowRight}>
            Start scoring
          </Button>
        }
      />
      <Metrics
        className="mb-10"
        items={[
          { label: "To score", value: QUEUE.length, hint: "3 due today" },
          { label: "Sessions today", value: today.length, hint: "next at 10:30" },
          { label: "AI reviews", value: QUEUE.filter((q) => q.kind === "ai").length, hint: "1 low confidence" },
          { label: "Open flags", value: flags.length, hint: "panel at 17:00", tone: "warn" },
        ]}
      />
      <OverviewGrid
        rows={[
          {
            main: (
              <Section title="Up next to score">
                <WorkList
                  allHref="/assessor/queue"
                  items={QUEUE.map((q) => ({
                    key: q.id,
                    href: `/assessor/queue/${q.id}`,
                    lead: <ToolIcon name={tool(q.tool)!.icon} size="sm" />,
                    title: q.p,
                    meta: q.what,
                    side: <span className={q.due === "Today" ? "text-[12.5px] font-medium text-red-600" : "text-[12.5px] text-zinc-500"}>{q.due}</span>,
                  }))}
                />
              </Section>
            ),
            aside: (
              <Section title="Today">
                <Agenda
                  allHref="/assessor/sessions"
                  allLabel="All sessions"
                  items={[
                    ...today.map((s) => ({
                      key: s.id,
                      when: s.t,
                      title: `${s.tool.replace(" (live)", "")} · ${s.p}`,
                      meta: s.state === "warn" ? <span className="text-amber-700">{s.st}</span> : s.with,
                      href: `/assessor/sessions/${s.id}`,
                      live: s.state === "live",
                      action:
                        s.state === "live" ? (
                          <Button size="sm" variant="primary" icon={Video} href={`/assessor/sessions/${s.id}`}>
                            Join
                          </Button>
                        ) : undefined,
                    })),
                    { key: "panel", when: "17:00", title: "Calibration panel", meta: `${flags.length} open flags · Meera, Rahul, Farah`, href: "/assessor/calibration" },
                  ]}
                />
              </Section>
            ),
          },
          {
            main: (
              <Section title="Calibration flags">
                <WorkList
                  allHref="/assessor/calibration"
                  allLabel="Open calibration"
                  items={allFlags.map((f) => ({
                    key: f.id,
                    href: `/assessor/calibration/${f.id}`,
                    lead: f.open ? <IconLead icon={Scale} className="text-amber-600" /> : <IconLead icon={CircleCheck} className="text-emerald-600" />,
                    title: `${f.p} · ${comp(f.comp).name}`,
                    meta: `${f.tool} · ${f.summary}`,
                    side: f.open ? <Badge tone="warn" dot>Open</Badge> : <Badge tone="ok">Resolved</Badge>,
                  }))}
                />
              </Section>
            ),
            aside: (
              <Section title="Deloitte Cohort 3 · scoring">
                <ProgressList
                  items={[
                    { label: "Case study memos", done: 18, total: 24 },
                    { label: "In-basket responses", done: 15, total: 24 },
                    { label: "Role plays", done: 20, total: 24 },
                    { label: "BEIs", done: 17, total: 24 },
                    { label: "AI reviews", done: 22, total: 24 },
                  ]}
                />
              </Section>
            ),
          },
        ]}
      />
    </>
  );
}
