"use client";

import { ChevronLeft, ChevronRight, Download, History, Info, MessageSquareText, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/components/providers";
import { Evidence, RubricBlock } from "@/components/rubric";
import { Avatar, Badge, Button, Callout, cn, Field, IconButton, Modal, PageHeader, Panel, Segmented, SourceBadge, Textarea } from "@/components/ui";
import { QUEUE, type CompetencyId } from "@/lib/data";

const IB_ROWS: [number, string, string, string, string, string][] = [
  [1, "Taking over IRIS", "H", "H", "Handle personally now", "Arun, Anita Desai will host the delegation and own the Phase 2 recovery plan. Status note attached."],
  [2, "Contractor payment 4.2 Cr", "H", "H", "Handle personally now", "Kiran, part-release 60% against a bank guarantee; hold 40% pending QA re-test."],
  [3, "Diary clash", "M", "H", "Delegate with instructions", "Rekha, move me off steering committee; Anita chairs."],
  [4, "Phase 2 recovery", "H", "H", "Delegate with instructions", "Anita, go with re-sequencing; you have authority up to 50 lakh."],
  [5, "Engineer grievance", "M", "H", "Delegate with instructions", "Sunil, meet them Friday."],
  [6, "Steel price lock", "H", "M", "Request more information", "Vivek, send me the forecast source."],
  [7, "Protocol requirements", "H", "H", "Delegate with instructions", "Rekha, confirm Anita as host."],
  [8, "Press query", "M", "H", "Forward for information only", "—"],
  [9, "Parking", "L", "L", "No action needed", "—"],
  [10, "Alumni dinner", "L", "L", "Delegate with instructions", "Rekha, decline politely."],
];
const PRIO: Record<string, string> = { H: "bg-red-50 text-red-700", M: "bg-amber-50 text-amber-800", L: "bg-zinc-100 text-zinc-600" };

export function WrittenReview({ id }: { id: string }) {
  const router = useRouter();
  const { toast } = useApp();
  const q = QUEUE.find((x) => x.id === id)!;
  const idx = QUEUE.findIndex((x) => x.id === id);
  const isCase = q.kind === "case";
  const comps: [CompetencyId, string | undefined, number | null][] = isCase
    ? [
        ["ST", undefined, 4],
        ["DM", "3.5", null],
        ["DR", "3.5", null],
      ]
    : [
        ["DM", "3.4", null],
        ["DR", undefined, null],
        ["SM", undefined, 3],
      ];
  const [scores, setScores] = useState<Record<string, number | null>>(() => Object.fromEntries(comps.map(([c, , p]) => [c, p])));
  const [view, setView] = useState<"response" | "auto" | "integrity">("response");
  const [hist, setHist] = useState(false);
  const scored = Object.values(scores).filter((v) => v != null).length;
  const next = QUEUE[idx + 1];

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Scoring queue", href: "/assessor/queue" }, { label: q.id }]}
        leading={<Avatar initials={q.p.split(" ").map((x) => x[0]).join("")} size="lg" />}
        title={`${q.p} · ${q.what}`}
        meta={
          <>
            <SourceBadge src="mixed" />
            <span>{isCase ? "Business Case Study · Everstone Cement" : "In-Basket Exercise · Evergreen Group"}</span>
            <span>Submitted {isCase ? "1 Oct, 11:38" : "2 Oct, 16:12"}</span>
            <Badge tone={q.due === "Today" ? "bad" : "neutral"}>Due {q.due}</Badge>
          </>
        }
        actions={
          <>
            <IconButton icon={ChevronLeft} label="Previous item" disabled={idx === 0} onClick={() => router.push(`/assessor/queue/${QUEUE[idx - 1].id}`)} />
            <IconButton icon={ChevronRight} label="Next item" disabled={!next} onClick={() => next && router.push(`/assessor/queue/${next.id}`)} />
            <Button icon={Download} onClick={() => toast("Exported to PDF")}>
              PDF
            </Button>
          </>
        }
      />

      <Panel className="grid overflow-hidden lg:h-[calc(100vh-260px)] lg:min-h-[560px] lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)]">
        <div className="flex min-h-0 flex-col border-zinc-200 lg:border-r">
          <div className="flex items-center gap-2 border-b border-zinc-100 px-5 py-2.5">
            <Segmented
              value={view}
              onChange={setView}
              options={[
                { value: "response", label: "Response" },
                { value: "auto", label: "Auto-scored part" },
                { value: "integrity", label: "Integrity" },
              ]}
            />
            <div className="ml-auto hidden gap-2 text-[11.5px] text-zinc-500 md:flex">
              <Evidence title="">Results / Strategy</Evidence>
              <Evidence tone="blue" title="">
                Decisions
              </Evidence>
              <Evidence tone="green" title="">
                Stakeholders
              </Evidence>
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-auto">
            {view === "auto" && (
              <div className="p-6">
                <Callout icon={Info}>{isCase ? "Part A was scored against the key: 4 of 6 best responses, 1 second-best, 1 incorrect. Contributes 3.5 to Decision Making and Drive for Results." : "Priorities and actions were scored against the key: 7 of 10 priorities match. You score the quality of the written instructions."}</Callout>
              </div>
            )}
            {view === "integrity" && (
              <div className="grid gap-px bg-zinc-200 sm:grid-cols-3">
                {[
                  ["Tab switches", "0"],
                  ["Face present", "100%"],
                  ["Paste events", "1 · 12 words"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-white p-5">
                    <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">{k}</div>
                    <div className="mt-1 text-xl font-semibold">{v}</div>
                  </div>
                ))}
              </div>
            )}
            {view === "response" &&
              (isCase ? (
                <article className="mx-auto max-w-2xl px-6 py-7 text-[15px] leading-[1.8] text-zinc-700 [&_p]:mb-4">
                  <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Part B · Memo · 412 words</div>
                  <h2 className="mb-3 text-lg font-semibold leading-snug text-zinc-950">Recommendation: recovering RMX output after the mixer breakdown</h2>
                  <p>
                    <b className="text-zinc-950">Situation.</b> Losing one mixer at Kolkata RMX-1 cuts our weekly capacity by about 30%, putting the 1,000 m³ committed to Kolkata Metro and Skyline Builders at risk.
                  </p>
                  <p>
                    <b className="text-zinc-950">Priorities for the next 7 days.</b> <Evidence title="Drive for Results">Shift Metro volume to Howrah RMX-2, which has 26% spare capacity, and add a night shift there.</Evidence> Outsource up to 10% of Skyline&apos;s volume to a vetted
                    partner plant, with our QA engineer on site.{" "}
                    <Evidence tone="blue" title="Decision Making">
                      Agree a 36-hour repair plan with maintenance; pre-order the gearbox part today rather than wait for the diagnosis, since the cost of the part is small against a lost week.
                    </Evidence>
                  </p>
                  <div className="mb-4 flex gap-2.5 rounded-lg border border-violet-200 bg-violet-50/60 px-3.5 py-2.5 text-[13px] leading-relaxed text-zinc-700">
                    <MessageSquareText className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span>
                      <b>Your note:</b> Clear trade-off reasoning, uses Exhibit A data. Evidence for DM at 4.
                    </span>
                  </div>
                  <p>
                    <b className="text-zinc-950">Protecting the relationship.</b>{" "}
                    <Evidence tone="green" title="Stakeholder Management">
                      I will call both clients&apos; site heads today with a revised pour schedule rather than wait for them to find out.
                    </Evidence>
                  </p>
                  <p>
                    <b className="text-zinc-950">Next quarter.</b>{" "}
                    <Evidence title="Strategic Thinking">Mechanical failure caused 46% of our downtime last year. I propose moving from breakdown maintenance to a condition-monitoring pilot on the four oldest mixers, funded by the overtime we will save.</Evidence>
                  </p>
                  <p>
                    <b className="text-zinc-950">Bringing the team along.</b> I will brief both shift teams together, explain why we are prioritising Metro, and ask the supervisors to propose how to run the night shift safely.
                  </p>
                  <p className="font-mono text-xs text-zinc-500">Attachment · recovery_plan_capacity.xlsx · 48 KB</p>
                </article>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-[13px]">
                    <thead>
                      <tr className="text-left text-xs text-zinc-500">
                        {["#", "Item", "Priority", "Key", "Action", "Instruction written"].map((h) => (
                          <th key={h} className="h-9 border-b border-zinc-200 bg-zinc-50/70 px-3 font-medium first:pl-5">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {IB_ROWS.map(([n, t, p, k, a, i]) => (
                        <tr key={n} className="border-b border-zinc-100 align-top last:border-0">
                          <td className="py-2.5 pl-5 pr-3 font-mono text-xs text-zinc-500">{n}</td>
                          <td className="px-3 py-2.5 font-medium">{t}</td>
                          <td className="px-3 py-2.5">
                            <span className={cn("inline-grid h-5 w-6 place-items-center rounded font-mono text-[11px] font-bold", PRIO[p])}>{p}</span>
                          </td>
                          <td className="px-3 py-2.5">
                            <span className="inline-flex items-center gap-1">
                              <span className={cn("inline-grid h-5 w-6 place-items-center rounded font-mono text-[11px] font-bold opacity-60", PRIO[k])}>{k}</span>
                              {p !== k && <X className="size-3.5 text-red-500" />}
                            </span>
                          </td>
                          <td className="px-3 py-2.5 text-zinc-600">{a}</td>
                          <td className="max-w-xs px-3 py-2.5 text-zinc-600">{i}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
          </div>
        </div>

        <div className="flex min-h-0 flex-col bg-zinc-50/60">
          <div className="flex items-center border-b border-zinc-100 px-4 py-3">
            <span className="text-[13.5px] font-semibold">Rubric</span>
            <span className="ml-auto font-mono text-xs text-zinc-500">{scored}/3 scored</span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-4">
            {comps.map(([c, auto]) => (
              <RubricBlock key={c} cid={c} auto={auto} value={scores[c]} onChange={(v) => setScores((s) => ({ ...s, [c]: v }))} />
            ))}
            <Field label="Comment for the executive summary">
              <Textarea rows={3} defaultValue="Structured, data-led plan that protects client commitments. Could say more about supporting the night-shift team." />
            </Field>
          </div>
          <div className="flex items-center gap-2 border-t border-zinc-200 bg-white px-4 py-3">
            <button onClick={() => setHist(true)} className="-my-1 inline-flex items-center gap-1.5 py-1 text-[13px] text-zinc-500 hover:text-zinc-900">
              <History className="size-3.5" /> History
            </button>
            <Button size="sm" className="ml-auto" onClick={() => toast("Draft saved")}>
              Save draft
            </Button>
            <Button
              size="sm"
              variant="primary"
              disabled={scored < 3}
              onClick={() => {
                toast("Scores submitted");
                router.push(next ? `/assessor/queue/${next.id}` : "/assessor/queue");
              }}
            >
              Submit & next
            </Button>
          </div>
        </div>
      </Panel>

      <Modal open={hist} onClose={() => setHist(false)} title="Edit history" width={460}>
        <div className="divide-y divide-zinc-100 text-[13px]">
          {[
            ["12 Oct, 09:14", "Strategic Thinking set to 4 by Meera Iyer"],
            ["12 Oct, 09:02", "Draft started by Meera Iyer"],
          ].map(([t, x]) => (
            <div key={t} className="flex gap-4 py-2.5">
              <span className="w-24 font-mono text-xs text-zinc-500">{t}</span>
              {x}
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
}
