"use client";

import { ArrowUpRight, Video } from "lucide-react";
import Link from "next/link";
import { Badge, Button, Metrics, PageHeader, Panel, Progress, Section, SourceBadge, StatusDot, ToolIcon, type Tone } from "@/components/ui";
import { QUEUE, SESSIONS, tool } from "@/lib/data";
import { comp } from "@/lib/data";
import { FLAGS } from "@/lib/org";

export default function AssessorToday() {
  const today = SESSIONS.filter((s) => s.day === "Today");
  return (
    <>
      <PageHeader title="Good morning, Meera" description="Monday 12 October · Online tools closed Saturday. Reports for Deloitte Cohort 3 are due Friday." />
      <Metrics
        className="mb-10"
        items={[
          { label: "To score", value: QUEUE.length, hint: "3 due today" },
          { label: "Sessions today", value: today.length, hint: "next at 10:30" },
          { label: "AI reviews", value: QUEUE.filter((q) => q.kind === "ai").length, hint: "1 low confidence" },
          { label: "Open flags", value: FLAGS.filter((f) => f.open).length, hint: "panel at 17:00", tone: "warn" },
        ]}
      />
      <div className="grid items-start gap-10 xl:grid-cols-[1fr_1.4fr]">
        <Section title="Today's schedule">
          <ol className="relative ml-2 border-l border-zinc-200">
            {today.map((s) => (
              <li key={s.id} className="relative pb-6 pl-6 last:pb-0">
                <span className="absolute -left-[5px] top-1.5">
                  <StatusDot tone={s.state === "live" ? "accent" : s.state === "warn" ? "warn" : "neutral"} pulse={s.state === "live"} />
                </span>
                <div className="font-mono text-xs text-zinc-500">{s.t}</div>
                <Panel className="mt-1.5 p-3.5">
                  <div className="flex items-start gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="font-medium">
                        {s.tool} · {s.p}
                      </div>
                      <div className="text-xs text-zinc-500">{s.with}</div>
                      {s.state === "warn" && <div className="mt-1 text-xs text-amber-700">{s.st}</div>}
                    </div>
                    {s.state === "live" ? (
                      <Button size="sm" variant="primary" icon={Video} href={`/assessor/sessions/${s.id}`}>
                        Join
                      </Button>
                    ) : (
                      <Button size="sm" href={`/assessor/sessions/${s.id}`}>
                        Brief
                      </Button>
                    )}
                  </div>
                </Panel>
              </li>
            ))}
            <li className="relative pl-6">
              <span className="absolute -left-[5px] top-1.5">
                <StatusDot tone="warn" />
              </span>
              <div className="font-mono text-xs text-zinc-500">17:00</div>
              <Link href="/assessor/calibration" className="mt-1.5 block rounded-lg border border-dashed border-zinc-300 p-3.5 transition hover:bg-white">
                <div className="font-medium">Calibration panel</div>
                <div className="text-xs text-zinc-500">2 open flags · Meera, Rahul, Farah</div>
              </Link>
            </li>
          </ol>
        </Section>

        <div>
          <Section title="Up next to score" actions={<Button size="sm" variant="ghost" href="/assessor/queue" iconRight={ArrowUpRight}>Full queue</Button>}>
            <Panel className="divide-y divide-zinc-100">
              {QUEUE.slice(0, 5).map((q) => {
                const t = tool(q.tool)!;
                return (
                  <Link key={q.id} href={`/assessor/queue/${q.id}`} className="flex items-center gap-3 px-4 py-3 transition hover:bg-zinc-50">
                    <ToolIcon name={t.icon} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="text-[13.5px] font-medium">
                        {q.p} <span className="font-normal text-zinc-400">· {q.what}</span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-2">
                        <SourceBadge src={t.src} />
                        <Badge tone={q.tone as Tone}>{q.st}</Badge>
                      </div>
                    </div>
                    <span className={q.due === "Today" ? "text-[12.5px] font-medium text-red-600" : "text-[12.5px] text-zinc-500"}>{q.due}</span>
                  </Link>
                );
              })}
            </Panel>
          </Section>
          <Section title="Deloitte Cohort 3 · scoring progress">
            <Panel className="flex flex-col gap-3.5 p-4">
              {(
                [
                  ["Case study memos", 18],
                  ["In-basket responses", 15],
                  ["Role plays", 20],
                  ["BEIs", 17],
                  ["AI reviews", 22],
                ] as [string, number][]
              ).map(([n, a]) => (
                <div key={n}>
                  <div className="mb-1.5 flex text-[13px]">
                    <span>{n}</span>
                    <span className="tabular ml-auto font-mono text-xs text-zinc-500">{a}/24</span>
                  </div>
                  <Progress value={(a / 24) * 100} tone={a / 24 > 0.85 ? "ok" : "accent"} />
                </div>
              ))}
            </Panel>
          </Section>
          <Section title="Open calibration flags">
            <Panel className="divide-y divide-zinc-100">
              {FLAGS.filter((f) => f.open).map((f) => (
                <Link key={f.id} href={`/assessor/calibration/${f.id}`} className="flex items-center gap-3 px-4 py-3 transition hover:bg-zinc-50">
                  <div className="min-w-0 flex-1">
                    <div className="text-[13.5px] font-medium">
                      {f.p} · {comp(f.comp).name}
                    </div>
                    <div className="text-xs text-zinc-500">
                      {f.tool} · {f.summary}
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 text-zinc-300" />
                </Link>
              ))}
            </Panel>
          </Section>
        </div>
      </div>
    </>
  );
}
