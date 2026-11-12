"use client";

import { ArrowRight, FileText, Inbox, Paperclip } from "lucide-react";
import { useState } from "react";
import { PlayerBar, QuestionMeta, SubmitDialog, Timer, useToolTimer } from "@/components/player";
import { useApp } from "@/components/providers";
import { Avatar, Button, cn, Field, Select, Textarea } from "@/components/ui";
import { INBASKET, tool } from "@/lib/data";

type P = "H" | "M" | "L";
type R = { p?: P; a?: string; n?: string; to?: string };

const PRIO: Record<P, { label: string; on: string; chip: string }> = {
  H: { label: "High", on: "border-red-500 bg-red-600 text-white", chip: "bg-red-50 text-red-700" },
  M: { label: "Medium", on: "border-amber-500 bg-amber-500 text-white", chip: "bg-amber-50 text-amber-800" },
  L: { label: "Low", on: "border-zinc-700 bg-zinc-700 text-white", chip: "bg-zinc-100 text-zinc-600" },
};

const DELEGATE = "Delegate with instructions";

function PrioChip({ p }: { p: P }) {
  return <span className={cn("grid h-5 w-5 place-items-center rounded font-mono text-[11px] font-bold", PRIO[p].chip)}>{p}</span>;
}

export function InBasketPlayer() {
  const t = tool("inbasket")!;
  const { toast } = useApp();
  const [stage, setStage] = useState<"brief" | "inbox">("brief");
  const [sel, setSel] = useState(1);
  const [r, setR] = useState<Record<number, R>>({ 1: { p: "H", a: "Handle personally now" }, 2: { p: "H", a: "Handle personally now" } });
  const [submit, setSubmit] = useState(false);
  const [started, setStarted] = useState(false);
  const secs = useToolTimer("inbasket", 3600, started);
  const openInbox = () => {
    setStarted(true);
    setStage("inbox");
  };

  const actioned = (id: number) => !!(r[id]?.p && r[id]?.a);
  const done = INBASKET.mails.filter((m) => actioned(m.id)).length;
  const m = INBASKET.mails.find((x) => x.id === sel)!;
  const cur = r[sel] ?? {};
  const set = (k: keyof R, v: string) => setR((s) => ({ ...s, [sel]: { ...s[sel], [k]: v } }));
  // Choosing "delegate" records the person shown in the dropdown, even if the participant never changes it.
  const setAction = (a: string) => setR((s) => ({ ...s, [sel]: { ...s[sel], a, to: a === DELEGATE ? (s[sel]?.to ?? INBASKET.team[0]) : s[sel]?.to } }));

  const next = () => {
    if (!actioned(sel)) return toast("Set a priority and an action first");
    const nx = INBASKET.mails.find((x) => !actioned(x.id));
    if (nx) {
      setSel(nx.id);
      toast("Item saved");
    } else setSubmit(true);
  };

  if (stage === "brief") {
    return (
      <>
        <PlayerBar tool={t} label={started ? "Briefing · timer running" : "Briefing · timer not started"} timer={started ? <Timer secs={secs} total={3600} /> : undefined} />
        <div className="mx-auto w-full max-w-3xl px-6 pb-24 pt-12">
          <QuestionMeta>Briefing</QuestionMeta>
          <h1 className="mt-3 text-[30px] font-semibold leading-tight tracking-[-0.025em]">You have 60 minutes before you leave for your flight.</h1>
          <p className="mt-4 text-[16px] leading-relaxed text-zinc-600">{INBASKET.profile}</p>
          <h2 className="mb-4 mt-12 text-lg font-semibold tracking-tight">What happened</h2>
          <ol className="flex flex-col gap-4">
            {INBASKET.scenario.map((x, i) => (
              <li key={i} className="grid grid-cols-[32px_1fr] text-[15px] leading-relaxed text-zinc-700">
                <span className="font-mono text-[13px] text-zinc-500">0{i + 1}</span>
                {x}
              </li>
            ))}
          </ol>
          <h2 className="mb-4 mt-12 text-lg font-semibold tracking-tight">Your calendar</h2>
          <div className="grid grid-cols-7 gap-1 text-center text-[13px]">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div key={i} className="pb-1 font-mono text-[11px] text-zinc-500">
                {d}
              </div>
            ))}
            <div />
            {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
              <div key={d} className={cn("tabular rounded-md py-2", d === 17 || d === 20 ? "bg-zinc-950 font-semibold text-white" : d === 29 ? "bg-accent font-semibold text-white" : d >= 21 && d <= 28 ? "bg-zinc-100 text-zinc-500" : "text-zinc-700")}>
                {d}
              </div>
            ))}
          </div>
          <p className="mt-3 text-[13px] text-zinc-500">17 Sep MD&apos;s call · 20 Sep you take over IRIS · 21–28 Sep Barcelona, unreachable · 29 Sep back in office</p>
          <h2 className="mb-3 mt-12 text-lg font-semibold tracking-tight">Your task</h2>
          <p className="text-[15px] leading-relaxed text-zinc-700">For each of the 10 items, set a priority (High, Medium, Low), choose the best action and write a short instruction where it helps. You won&apos;t be reachable until 29 September, so be clear.</p>
          <div className="mt-12 flex items-center gap-4 border-t border-zinc-100 pt-6">
            <span className="text-[13.5px] text-zinc-500">{started ? "The timer is running" : "60 minutes · the timer starts when you open the inbox"}</span>
            <Button variant="primary" size="lg" icon={Inbox} className="ml-auto" onClick={openInbox}>
              {started ? "Back to inbox" : "Open inbox"}
            </Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PlayerBar
        tool={t}
        progress={done}
        of={10}
        label={`${done} of 10 actioned`}
        timer={<Timer secs={secs} total={3600} />}
        extra={
          <Button variant="ghost" size="sm" icon={FileText} onClick={() => setStage("brief")}>
            <span className="max-sm:hidden">Briefing</span>
          </Button>
        }
      />
      <div className="grid flex-1 lg:h-[calc(100vh-58px)] lg:grid-cols-[360px_1fr]">
        <div className="min-h-0 overflow-auto border-zinc-100 max-lg:max-h-80 lg:border-r">
          <div className="sticky top-0 z-10 flex items-center border-b border-zinc-100 bg-white px-4 py-2.5">
            <QuestionMeta>Inbox · Sanjit Kumar</QuestionMeta>
            <span className="ml-auto font-mono text-[11px] text-zinc-500">{10 - done} left</span>
          </div>
          {INBASKET.mails.map((x) => {
            const rr = r[x.id];
            const on = x.id === sel;
            return (
              <button key={x.id} onClick={() => setSel(x.id)} className={cn("relative block w-full border-b border-zinc-100 px-4 py-3 text-left transition", on ? "bg-accent-soft/60" : "hover:bg-zinc-50")}>
                {on && <span className="absolute inset-y-0 left-0 w-0.5 bg-accent" />}
                <div className="flex items-center gap-2">
                  {!actioned(x.id) && <span className="size-1.5 shrink-0 rounded-full bg-accent" />}
                  <span className={cn("truncate text-[13.5px]", actioned(x.id) ? "text-zinc-500" : "font-semibold")}>{x.from}</span>
                  <span className="ml-auto shrink-0 font-mono text-[11px] text-zinc-500">{x.time}</span>
                </div>
                <div className="mt-0.5 truncate text-[13px] text-zinc-600">{x.sub}</div>
                {actioned(x.id) ? (
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <PrioChip p={rr.p!} />
                    <span className="truncate text-[11.5px] text-zinc-500">{rr.a}</span>
                  </div>
                ) : (
                  x.att && (
                    <div className="mt-1 flex items-center gap-1 text-[11.5px] text-zinc-500">
                      <Paperclip className="size-3" /> {x.att}
                    </div>
                  )
                )}
              </button>
            );
          })}
        </div>

        <div className="flex min-h-0 flex-col">
          <div className="min-h-0 flex-1 overflow-auto px-8 py-8">
            <div className="mx-auto max-w-2xl">
              <QuestionMeta>Item {m.id} of 10</QuestionMeta>
              <h2 className="mt-2 text-[22px] font-semibold leading-snug tracking-tight">{m.sub}</h2>
              <div className="mt-4 flex items-center gap-2.5">
                <Avatar initials={m.from.split(" ").map((w) => w[0]).join("").slice(0, 2)} size="sm" />
                <div>
                  <div className="text-[13.5px] font-medium">{m.from}</div>
                  <div className="text-xs text-zinc-500">
                    {m.role} · {m.time}
                  </div>
                </div>
              </div>
              <div className="mt-6 text-[15px] leading-[1.75] text-zinc-700">
                {m.body.map((p, i) => (
                  <p key={i} className="mb-3">
                    {p}
                  </p>
                ))}
              </div>
              {m.att && (
                <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-[13px] font-medium">
                  <Paperclip className="size-4 text-zinc-400" /> {m.att}
                </div>
              )}
            </div>
          </div>
          <div className="border-t border-zinc-200 bg-zinc-50/70 px-8 py-5">
            <div className="mx-auto max-w-2xl">
              <div className="flex flex-wrap items-end gap-4">
                <Field label="Priority">
                  <div className="flex gap-1.5">
                    {(["H", "M", "L"] as P[]).map((p) => (
                      <button key={p} onClick={() => set("p", p)} aria-pressed={cur.p === p} className={cn("h-9 rounded-md border px-3 text-[13px] font-medium transition", cur.p === p ? PRIO[p].on : "border-zinc-200 bg-white text-zinc-500 hover:border-zinc-400")}>
                        {PRIO[p].label}
                      </button>
                    ))}
                  </div>
                </Field>
                <Field label="Action" className="min-w-52 flex-1">
                  <Select value={cur.a ?? ""} onChange={(e) => setAction(e.target.value)}>
                    <option value="">Choose an action…</option>
                    {INBASKET.actions.map((a) => (
                      <option key={a}>{a}</option>
                    ))}
                  </Select>
                </Field>
                {cur.a === DELEGATE && (
                  <Field label="Delegate to" className="min-w-48">
                    <Select value={cur.to ?? INBASKET.team[0]} onChange={(e) => set("to", e.target.value)}>
                      {INBASKET.team.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </Select>
                  </Field>
                )}
              </div>
              <Textarea rows={2} className="mt-3" aria-label="Reply or instruction" value={cur.n ?? ""} onChange={(e) => set("n", e.target.value)} placeholder="Reply or instruction (optional, read by an assessor)…" />
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs text-zinc-500">{actioned(sel) ? "Saved" : "Set a priority and an action to mark this item done"}</span>
                {done >= 8 && (
                  <Button className="ml-auto" onClick={() => setSubmit(true)}>
                    Submit in-basket
                  </Button>
                )}
                <Button variant="primary" className={done >= 8 ? "" : "ml-auto"} iconRight={ArrowRight} onClick={next}>
                  Save & next
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <SubmitDialog open={submit} onClose={() => setSubmit(false)} id="inbasket" unanswered={10 - done} noun="items" />
    </>
  );
}
