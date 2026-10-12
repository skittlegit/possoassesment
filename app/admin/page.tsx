"use client";

import { ArrowUpRight, CalendarClock, Plus, Scale, Sparkles, TriangleAlert, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { ActivityFeed, ClientMark, StageBadge } from "@/components/domain";
import { useApp } from "@/components/providers";
import { Button, Metrics, PageHeader, Panel, PanelHeader, Progress, RowLink, Section, Table, Td, Th, Tr } from "@/components/ui";
import { ACTIVITY, client, ENGAGEMENTS } from "@/lib/org";

const ATTENTION: [LucideIcon, string, string, string, string][] = [
  [TriangleAlert, "text-red-600", "Rahul Bhat is 3 days overdue", "Deloitte · Cohort 3", "/admin/participants/P-1264"],
  [Scale, "text-amber-600", "2 calibration flags open", "Deloitte · Cohort 3", "/admin/engagements/deloitte-jmac-c3/scoring"],
  [Sparkles, "text-blue-600", "1 AI score with low confidence", "Deloitte · Kavya Nair", "/assessor/queue/q-1045"],
  [CalendarClock, "text-amber-600", "2 BEIs have no assessor assigned", "Northwind · SLDC", "/admin/engagements/northwind-sldc"],
];

export default function AdminOverview() {
  const { toast } = useApp();
  const active = ENGAGEMENTS.filter((e) => e.stage !== "closed");
  return (
    <>
      <PageHeader
        title="Overview"
        description="Monday 12 October · 4 engagements in flight across 4 clients."
        actions={
          <>
            <Button href="/admin/clients">Add client</Button>
            <Button variant="primary" icon={Plus} href="/admin/engagements/new">
              New engagement
            </Button>
          </>
        }
      />
      <Metrics
        className="mb-10"
        items={[
          { label: "Active engagements", value: active.length, hint: "1 in set-up" },
          { label: "Participants in flight", value: 256, hint: "across 4 clients" },
          { label: "Avg completion", value: "76%", hint: "+9 pts this week", tone: "ok" },
          { label: "At risk", value: 11, hint: "8 at Kestrel Bank", tone: "bad" },
          { label: "Reports due this week", value: 24, hint: "Deloitte, Fri 16 Oct" },
        ]}
      />

      <div className="grid items-start gap-10 xl:grid-cols-[1.7fr_1fr]">
        <div>
          <Section title="Engagements in flight" actions={<Button size="sm" variant="ghost" href="/admin/engagements" iconRight={ArrowUpRight}>View all</Button>}>
            <Panel>
              <Table minWidth={680}>
                <thead>
                  <tr>
                    <Th>Engagement</Th>
                    <Th>Stage</Th>
                    <Th className="w-44">Completion</Th>
                    <Th>Closes</Th>
                    <Th className="text-right">At risk</Th>
                  </tr>
                </thead>
                <tbody>
                  {active.map((e) => (
                    <Tr key={e.id} href={`/admin/engagements/${e.id}`}>
                      <Td>
                        <div className="flex items-center gap-3">
                          <ClientMark id={e.client} />
                          <div className="min-w-0">
                            <RowLink href={`/admin/engagements/${e.id}`}>{e.name}</RowLink>
                            <div className="text-xs text-zinc-500">
                              {client(e.client)!.short} · {e.cohort}
                            </div>
                          </div>
                        </div>
                      </Td>
                      <Td>
                        <StageBadge stage={e.stage} />
                      </Td>
                      <Td>
                        <div className="flex items-center gap-2.5">
                          <Progress value={(e.done / e.n) * 100} className="flex-1" />
                          <span className="tabular w-14 text-right font-mono text-xs text-zinc-500">
                            {e.done}/{e.n}
                          </span>
                        </div>
                      </Td>
                      <Td className="whitespace-nowrap text-zinc-500">{e.closes}</Td>
                      <Td className={`tabular text-right ${e.risk ? "font-medium text-red-600" : "text-zinc-300"}`}>{e.risk || "—"}</Td>
                    </Tr>
                  ))}
                </tbody>
              </Table>
            </Panel>
          </Section>

          <Section title="Needs attention">
            <Panel className="divide-y divide-zinc-100">
              {ATTENTION.map(([I, c, t, s, href]) => (
                <Link key={t} href={href} className="group flex items-center gap-3 px-4 py-3 transition hover:bg-zinc-50">
                  <I className={`size-4 ${c}`} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13.5px] font-medium">{t}</div>
                    <div className="text-xs text-zinc-500">{s}</div>
                  </div>
                  <ArrowUpRight className="size-4 text-zinc-300 group-hover:text-zinc-900" />
                </Link>
              ))}
            </Panel>
          </Section>
        </div>

        <div>
          <Section title="Today">
            <Panel>
              {[
                ["10:30", "BEI · Manoj Kumar", "Deloitte · Meera, Rahul"],
                ["11:00", "Role plays · 3 sessions", "Northwind · Arjun"],
                ["14:00", "Role play · Aisha Fernandes", "Deloitte · Meera, Arjun"],
                ["16:30", "BEI · Rahul Bhat", "Deloitte · Meera"],
                ["17:00", "Calibration panel", "Deloitte · 3 assessors"],
              ].map(([t, x, w]) => (
                <div key={t + x} className="flex gap-4 border-b border-zinc-100 px-4 py-3 last:border-0">
                  <span className="tabular w-10 pt-px font-mono text-[12.5px] text-zinc-500">{t}</span>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-medium">{x}</div>
                    <div className="text-xs text-zinc-500">{w}</div>
                  </div>
                </div>
              ))}
            </Panel>
          </Section>
          <Section title="Recent activity" actions={<Button size="sm" variant="ghost" href="/admin/audit" iconRight={ArrowUpRight}>Audit log</Button>}>
            <Panel className="p-4">
              <ActivityFeed items={ACTIVITY.slice(0, 5)} compact />
            </Panel>
          </Section>
          <Panel>
            <PanelHeader title="Weekly digest" description="Sent to client sponsors every Monday" />
            <div className="flex items-center gap-3 px-4 py-3 text-[13px]">
              <span className="flex-1 text-zinc-600">Next send: today, 18:00 IST</span>
              <Button size="sm" onClick={() => toast("Digest preview sent to priya.shah@possobuild.ai")}>
                Preview
              </Button>
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
