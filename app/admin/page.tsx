"use client";

import { CalendarClock, Plus, Scale, Sparkles, TriangleAlert, UserRoundX } from "lucide-react";
import { ClientMark, StageBadge } from "@/components/domain";
import { Agenda, IconLead, OverviewGrid, WorkList } from "@/components/overview";
import { Button, Metrics, PageHeader, Progress, Section } from "@/components/ui";
import { ACTIVITY, client, ENGAGEMENTS } from "@/lib/org";

const ATTENTION = [
  { key: "overdue", icon: TriangleAlert, tone: "text-red-600", title: "Rahul Bhat is 3 days overdue", meta: "Deloitte · Cohort 3", href: "/admin/participants/P-1264" },
  { key: "flags", icon: Scale, tone: "text-amber-600", title: "2 calibration flags open", meta: "Deloitte · Cohort 3", href: "/admin/engagements/deloitte-jmac-c3/scoring" },
  { key: "ai", icon: Sparkles, tone: "text-blue-600", title: "1 AI score with low confidence", meta: "Deloitte · Kavya Nair", href: "/assessor/queue/q-1045" },
  { key: "bei", icon: CalendarClock, tone: "text-amber-600", title: "2 BEIs have no assessor assigned", meta: "Northwind · SLDC", href: "/admin/engagements/northwind-sldc" },
  { key: "risk", icon: UserRoundX, tone: "text-red-600", title: "8 participants at risk of missing the deadline", meta: "Kestrel · 2026 intake", href: "/admin/engagements/kestrel-grad-26" },
];

const TODAY = [
  ["10:30", "BEI · Manoj Kumar", "Deloitte · Meera, Rahul"],
  ["11:00", "Role plays · 3 sessions", "Northwind · Arjun"],
  ["14:00", "Role play · Aisha Fernandes", "Deloitte · Meera, Arjun"],
  ["16:30", "BEI · Rahul Bhat", "Deloitte · Meera"],
  ["17:00", "Calibration panel", "Deloitte · 3 assessors"],
];

export default function AdminOverview() {
  const active = ENGAGEMENTS.filter((e) => e.stage !== "closed");
  return (
    <>
      <PageHeader
        title="Good morning, Priya"
        docTitle="Overview"
        description={`Monday 12 October · ${active.length} engagements in flight, ${ATTENTION.length} things need you today.`}
        actions={
          <Button variant="primary" icon={Plus} href="/admin/engagements/new">
            New engagement
          </Button>
        }
      />
      <Metrics
        className="mb-10"
        items={[
          { label: "Active engagements", value: active.length, hint: "1 in set-up" },
          { label: "Participants in flight", value: 256, hint: "across 4 clients" },
          { label: "Avg completion", value: "76%", hint: "+9 pts this week", tone: "ok" },
          { label: "At risk", value: 11, hint: "8 at Kestrel Bank", tone: "bad" },
        ]}
      />
      <OverviewGrid
        rows={[
          {
            main: (
              <Section title="Needs attention">
                <WorkList max={5} items={ATTENTION.map((a) => ({ key: a.key, href: a.href, lead: <IconLead icon={a.icon} className={a.tone} />, title: a.title, meta: a.meta }))} />
              </Section>
            ),
            aside: (
              <Section title="Today">
                <Agenda max={5} items={TODAY.map(([t, x, w]) => ({ key: t + x, when: t, title: x, meta: w }))} />
              </Section>
            ),
          },
          {
            main: (
              <Section title="Engagements in flight">
                <WorkList
                  allHref="/admin/engagements"
                  allLabel="All engagements"
                  items={active.map((e) => ({
                    key: e.id,
                    href: `/admin/engagements/${e.id}`,
                    lead: <ClientMark id={e.client} />,
                    title: e.name,
                    meta: `${client(e.client)!.short} · ${e.cohort} · closes ${e.closes}`,
                    side: (
                      <>
                        <span className="hidden sm:inline-flex">
                          <StageBadge stage={e.stage} />
                        </span>
                        <span className="hidden w-28 items-center gap-2 md:flex">
                          <Progress value={(e.done / e.n) * 100} className="flex-1" />
                          <span className="tabular font-mono text-[11px] text-zinc-500">{Math.round((e.done / e.n) * 100)}%</span>
                        </span>
                      </>
                    ),
                  }))}
                />
              </Section>
            ),
            aside: (
              <Section title="Recent activity">
                <Agenda
                  allHref="/admin/audit"
                  items={ACTIVITY.map((a, i) => {
                    const [day, time] = a.t.split(", ");
                    return { key: String(i), when: time, sub: day, title: `${a.who} ${a.text}`, meta: a.target, href: "/admin/audit" };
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
