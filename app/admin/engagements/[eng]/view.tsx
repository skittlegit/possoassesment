"use client";

import { ArrowUpRight, Send } from "lucide-react";
import Link from "next/link";
import { StackedBars } from "@/components/charts";
import { ParticipantStatus, StageTrack } from "@/components/domain";
import { useApp } from "@/components/providers";
import { Avatar, Button, DescriptionList, Metrics, Panel, PanelHeader, Section } from "@/components/ui";
import { engagement, ROSTERS, TEAM } from "@/lib/org";

export function EngagementOverview({ eng }: { eng: string }) {
  const e = engagement(eng)!;
  const { toast } = useApp();
  const roster = ROSTERS[eng];
  const atRisk = roster.filter((p) => p.status === "overdue" || (p.status === "progress" && p.prog < 70));
  const team = TEAM.filter((t) => t.access !== "Admin" && t.access !== "Coordinator").slice(0, 4);

  return (
    <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div>
        <Panel className="mb-8 p-5">
          <div className="mb-4 flex items-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Lifecycle</span>
            <span className="ml-auto text-xs text-zinc-500">Reports due {e.reportsDue}</span>
          </div>
          <StageTrack stage={e.stage} />
        </Panel>
        <Metrics
          className="mb-10"
          items={[
            { label: "Completed", value: `${e.done}/${e.n}`, hint: `${Math.round((e.done / e.n) * 100)}% of cohort` },
            { label: "Scores final", value: e.stage === "scoring" ? 18 : e.stage === "closed" ? e.n : 0, hint: e.stage === "scoring" ? "3 in calibration" : undefined },
            { label: "Live sessions", value: e.stage === "setup" ? 0 : 43, hint: "3 today" },
            { label: "At risk", value: e.risk, tone: e.risk ? "bad" : undefined, hint: "overdue or behind" },
          ]}
        />
        <Section title="Completion by tool">
          <Panel className="p-5">
            <StackedBars
              rows={
                e.stage === "setup"
                  ? [["All tools", 0, 0, e.n]]
                  : [
                      ["SOSIE", 24, 0, 0],
                      ["Raven's", 24, 0, 0],
                      ["SJT", 23, 1, 0],
                      ["Case study", 22, 1, 1],
                      ["In-basket", 21, 2, 1],
                      ["Simulation", 22, 1, 1],
                      ["AI-led BEI", 22, 0, 2],
                      ["AI role play", 21, 1, 2],
                      ["Role play", 20, 0, 4],
                      ["BEI", 19, 0, 5],
                      ["360°", 18, 6, 0],
                    ]
              }
            />
          </Panel>
        </Section>
        <Section
          title="Needs a nudge"
          description="Overdue, or less than 70% through their battery"
          actions={
            atRisk.length > 0 && (
              <Button size="sm" icon={Send} onClick={() => toast(`Reminder sent to ${atRisk.length} participants`)}>
                Remind all
              </Button>
            )
          }
        >
          <Panel className="divide-y divide-zinc-100">
            {atRisk.length === 0 && <div className="px-4 py-6 text-center text-[13px] text-zinc-500">Everyone is on track.</div>}
            {atRisk.slice(0, 6).map((p) => (
              <Link key={p.id} href={`/admin/participants/${p.id}`} className="flex items-center gap-3 px-4 py-3 transition hover:bg-zinc-50">
                <Avatar initials={p.initials} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-medium">{p.name}</div>
                  <div className="text-xs text-zinc-500">
                    {p.fn} · {p.prog}% complete
                  </div>
                </div>
                <ParticipantStatus status={p.status} />
              </Link>
            ))}
          </Panel>
        </Section>
      </div>

      <div className="flex flex-col gap-6">
        <Panel>
          <PanelHeader title="Details" />
          <div className="px-4 py-1">
            <DescriptionList
              items={[
                ["Level", e.level],
                ["Window", `${e.opens} – ${e.closes}`],
                ["Reports due", e.reportsDue],
                ["Battery", `${e.tools} tools · ~6 hrs`],
                ["Framework", "Core Leadership (6)"],
                ["Lead assessor", e.lead],
              ]}
            />
          </div>
        </Panel>
        <Panel>
          <PanelHeader title="Assessor team" actions={<Button size="xs" variant="ghost" href="/admin/team" iconRight={ArrowUpRight}>Team</Button>} />
          {team.map((t) => (
            <div key={t.id} className="flex items-center gap-3 border-b border-zinc-100 px-4 py-2.5 last:border-0">
              <Avatar initials={t.initials} size="sm" />
              <div className="flex-1">
                <div className="text-[13.5px] font-medium">{t.name}</div>
                <div className="text-xs text-zinc-500">{t.role}</div>
              </div>
              <span className="tabular font-mono text-xs text-zinc-500">{t.load} queued</span>
            </div>
          ))}
        </Panel>
        <Panel>
          <PanelHeader title="Key dates" />
          {[
            ["28 Sep", "Invitations sent", true],
            ["10 Oct", "Online window closed", true],
            ["12 Oct", "Calibration panel", false],
            ["16 Oct", "Reports to client", false],
          ].map(([d, t, done]) => (
            <div key={t as string} className="flex items-center gap-3 border-b border-zinc-100 px-4 py-2.5 text-[13px] last:border-0">
              <span className="w-12 font-mono text-xs text-zinc-500">{d}</span>
              <span className={done ? "text-zinc-500 line-through" : ""}>{t}</span>
            </div>
          ))}
        </Panel>
      </div>
    </div>
  );
}
