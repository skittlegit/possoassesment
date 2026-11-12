"use client";

import { Check, Info, Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useApp } from "@/components/providers";
import { Evidence, ScaleButtons } from "@/components/rubric";
import { Avatar, Badge, Button, Callout, cn, Field, Modal, PageHeader, Panel, SourceBadge, Textarea } from "@/components/ui";
import { AI_SCORES, comp, QUEUE, type CompetencyId } from "@/lib/data";

type Decision = { v: number; reason?: string };

type Line = [string, boolean, string, ReactNode];
type AiScore = { c: CompetencyId; v: number; conf: number; why: string; ev: string[] };
type Review = { meta: string; position: string; length: string; note: string; transcript: Line[]; scores: AiScore[] };

const BEI_TRANSCRIPT: Line[] = [
  ["Sia", true, "00:42", "Tell me about a time you had to get your team to change the way they worked, when not everyone was on board."],
  ["Ananya", false, "01:05", "Last year we moved our batching plant from manual logs to a digital dispatch system. Two senior operators refused to use it and kept filling paper sheets, which created duplicate records."],
  ["Sia", true, "02:10", "What did you personally do about the two operators?"],
  [
    "Ananya",
    false,
    "02:31",
    <>
      <Evidence title="Leading People">I sat with each of them on a night shift to see where the system slowed them down.</Evidence>{" "}
      <Evidence tone="green" title="Adaptability & Change">
        The tablet in the control room was too far from the panel. We moved it
      </Evidence>{" "}
      and I <Evidence title="Leading People">asked one of them to train the new joiners</Evidence>.
    </>,
  ],
  ["Sia", true, "04:02", "What changed as a result, and how did you know?"],
  ["Ananya", false, "04:20", "Within three weeks we had zero paper sheets. Duplicate records dropped to nil, and dispatch errors went down. I tracked it in the weekly review."],
  ["Sia", true, "06:12", "How did your plant head react when you proposed changing the rollout?"],
  [
    "Ananya",
    false,
    "06:30",
    <>
      He was not happy at first, but{" "}
      <Evidence tone="blue" title="Stakeholder Management">
        I got the plant head to agree to a two-week trial
      </Evidence>
      .
    </>,
  ],
];

/* The AI role play maps to Stakeholder Management only (see the weights matrix), so there is one score to review. */
const RP_TRANSCRIPT: Line[] = [
  ["Suresh (AI)", true, "00:18", "I'll be direct. This is the third late delivery this month. My MD is asking me why we still work with Everstone."],
  ["Kavya", false, "00:41", "Mr. Menon, I'm sorry about Tower B. A two-hour delay on a pour is serious. Can I take you through what happened and what changes from tomorrow?"],
  ["Suresh (AI)", true, "02:05", "I've heard explanations before. What I need is a guarantee. Can you guarantee this won't happen again?"],
  [
    "Kavya",
    false,
    "02:20",
    <>
      <Evidence tone="blue" title="Stakeholder Management">
        Yes, I guarantee it. You will not see another late delivery from us.
      </Evidence>
    </>,
  ],
  ["Suresh (AI)", true, "04:47", "And what do I tell my MD about the two hours we lost?"],
  [
    "Kavya",
    false,
    "05:02",
    <>
      <Evidence tone="blue" title="Stakeholder Management">
        We can take 5% off this month&apos;s invoice.
      </Evidence>{" "}
      And{" "}
      <Evidence tone="blue" title="Stakeholder Management">
        I&apos;ll set up a weekly call with you for the next month and send the recovery plan in writing today
      </Evidence>
      .
    </>,
  ],
];

const RP_SCORES: AiScore[] = [
  {
    c: "SM",
    v: 4.2,
    conf: 2,
    why: "Keeps the client engaged, acknowledges the impact and commits to a weekly call and a written plan. Confidence is low: the guarantee and the unprompted discount may be over-commitments rather than strengths.",
    ev: ["I'll set up a weekly call with you for the next month and send the recovery plan in writing today", "Yes, I guarantee it. You will not see another late delivery from us."],
  },
];

const REVIEWS: Record<string, Review> = {
  aibei: { meta: "Conducted by Sia · 2 Oct, 15:05 · 34 min · chat + voice", position: "06:12", length: "34:08", note: "Highlights are the evidence Sia cited for each score. Hover, tap or tab to one to see its competency.", transcript: BEI_TRANSCRIPT, scores: AI_SCORES },
  airp: { meta: "AI counterpart: Suresh Menon, Skyline Builders · 6 Oct, 16:20 · 14 min · voice", position: "05:02", length: "14:26", note: "Highlights are the evidence the AI cited for the score. Hover, tap or tab to one to see its competency.", transcript: RP_TRANSCRIPT, scores: RP_SCORES },
};

function Confidence({ n }: { n: number }) {
  const low = n < 3;
  return (
    <span className={cn("flex items-center gap-2 font-mono text-[11px] uppercase tracking-wide", low ? "text-amber-700" : "text-zinc-500")}>
      <span className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <i key={i} className={cn("h-1.5 w-3 rounded-sm", i <= n ? (low ? "bg-amber-500" : "bg-zinc-900") : "bg-zinc-200")} />
        ))}
      </span>
      {low ? "Low" : "Conf."}
    </span>
  );
}

export function AiReview({ id }: { id: string }) {
  const router = useRouter();
  const { toast } = useApp();
  const q = QUEUE.find((x) => x.id === id)!;
  const r = REVIEWS[q.tool] ?? REVIEWS.aibei;
  const [dec, setDec] = useState<Partial<Record<CompetencyId, Decision>>>({});
  const [ov, setOv] = useState<{ c: CompetencyId; v: number | null; reason: string } | null>(null);
  const doneN = r.scores.filter((x) => dec[x.c]).length;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Scoring queue", href: "/assessor/queue" }, { label: q.id }]}
        leading={<Avatar initials={q.p.split(" ").map((x) => x[0]).join("")} size="lg" />}
        title={`${q.p} · ${q.what}`}
        meta={
          <>
            <SourceBadge src="ai" />
            <span>{r.meta}</span>
          </>
        }
      />
      <Panel className="grid grid-cols-[minmax(0,1fr)] overflow-hidden lg:h-[calc(100vh-250px)] lg:min-h-[560px] lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)]">
        <div className="flex min-h-0 flex-col border-zinc-200 lg:border-r">
          <div className="flex items-center gap-3 border-b border-zinc-100 px-5 py-2.5">
            <button onClick={() => toast(`Playing from ${r.position}`)} className="grid size-8 place-items-center rounded-full bg-zinc-950 text-white" aria-label="Play recording">
              <Play className="size-3.5" />
            </button>
            <svg viewBox="0 0 400 28" className="h-7 min-w-0 flex-1" preserveAspectRatio="none" aria-hidden>
              {Array.from({ length: 100 }, (_, i) => {
                const h = Math.round(4 + Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.13)) * 22);
                return <rect key={i} x={i * 4} y={14 - h / 2} width={2.2} height={h} rx={1} fill={i < 18 ? "#09090b" : "#d4d4d8"} />;
              })}
            </svg>
            <span className="tabular font-mono text-xs text-zinc-500">
              {r.position} / {r.length}
            </span>
          </div>
          <div className="min-h-0 flex-1 overflow-auto px-6 py-2">
            {r.transcript.map(([n, ai, t, x], i) => (
              <div key={i} className="grid grid-cols-[92px_1fr] gap-4 border-b border-zinc-100 py-3.5 text-[14.5px] leading-[1.7] last:border-0">
                <div>
                  <div className={cn("text-[12.5px] font-semibold", ai ? "text-accent" : "text-zinc-900")}>{n}</div>
                  <div className="font-mono text-[11px] text-zinc-500">{t}</div>
                </div>
                <div className="text-zinc-700">{x}</div>
              </div>
            ))}
            <Callout icon={Info} className="my-4">
              {r.note}
            </Callout>
          </div>
        </div>

        <div className="flex min-h-0 flex-col bg-zinc-50/60">
          <div className="flex items-center border-b border-zinc-100 px-4 py-3">
            <span className="text-[13.5px] font-semibold">AI-suggested scores</span>
            <span className="ml-auto font-mono text-xs text-zinc-500">{doneN}/{r.scores.length} reviewed</span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-4">
            {r.scores.map((x) => {
              const d = dec[x.c];
              const changed = d && d.v !== x.v;
              return (
                <Panel key={x.c} className={cn("p-4", d && "ring-1 ring-emerald-300")}>
                  <div className="flex items-center gap-2">
                    <span className="text-[13.5px] font-semibold">{comp(x.c).name}</span>
                    <span className="ml-auto">
                      <Confidence n={x.conf} />
                    </span>
                  </div>
                  <div className="mt-3 flex items-end gap-5">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">AI</div>
                      <div className={cn("tabular text-3xl font-semibold tracking-tight", changed && "text-zinc-300 line-through")}>{x.v.toFixed(1)}</div>
                    </div>
                    {changed && (
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">You</div>
                        <div className="tabular text-3xl font-semibold tracking-tight text-accent">{d.v.toFixed(1)}</div>
                      </div>
                    )}
                    <div className="ml-auto flex gap-1.5">
                      {d ? (
                        <Badge tone="ok">
                          <Check className="size-3" /> {changed ? "Overridden" : "Accepted"}
                        </Badge>
                      ) : (
                        <>
                          <Button size="sm" onClick={() => setDec((s) => ({ ...s, [x.c]: { v: x.v } }))}>
                            Accept
                          </Button>
                          <Button size="sm" variant="primary" onClick={() => setOv({ c: x.c, v: null, reason: "" })}>
                            Override
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-zinc-600">{x.why}</p>
                  {x.ev.map((e) => (
                    <blockquote key={e} className="mt-2 border-l-2 border-accent pl-3 text-[13px] italic text-zinc-700">
                      {e}
                    </blockquote>
                  ))}
                  {d?.reason && <p className="mt-3 rounded-md bg-violet-50 px-3 py-2 text-[12.5px] text-zinc-700">Override reason: {d.reason}</p>}
                </Panel>
              );
            })}
          </div>
          <div className="flex items-center gap-3 border-t border-zinc-200 bg-white px-4 py-3">
            <span className="text-xs text-zinc-500">Counts only once you finalise.</span>
            <Button
              size="sm"
              variant="primary"
              className="ml-auto"
              disabled={doneN < r.scores.length}
              onClick={() => {
                toast("AI scores finalised and sent to the scoring engine");
                router.push("/assessor/queue");
              }}
            >
              Finalise scores
            </Button>
          </div>
        </div>
      </Panel>

      <Modal
        open={!!ov}
        onClose={() => setOv(null)}
        title="Override AI score"
        description="Your score replaces the AI's in the composite. The AI score and your reason stay in the audit log."
        width={500}
        footer={
          <>
            <Button onClick={() => setOv(null)}>Cancel</Button>
            <Button
              variant="primary"
              disabled={!ov?.v || !ov.reason.trim()}
              onClick={() => {
                if (!ov?.v) return;
                setDec((s) => ({ ...s, [ov.c]: { v: ov.v!, reason: ov.reason } }));
                setOv(null);
                toast("Override saved");
              }}
            >
              Save override
            </Button>
          </>
        }
      >
        <ScaleButtons value={ov?.v} onChange={(v) => setOv((o) => o && { ...o, v })} />
        <Field label="Reason (required)" className="mt-4">
          <Textarea rows={3} aria-label="Reason for the override" value={ov?.reason ?? ""} onChange={(e) => setOv((o) => o && { ...o, reason: e.target.value })} placeholder="e.g. The recording shows a more structured negotiation than the transcript suggests." />
        </Field>
      </Modal>
    </>
  );
}
