"use client";

import { ArrowLeft, ArrowRight, BookOpen, Check, Flag, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { PlayerBar, PlayerBody, PlayerFooter, PracticeBanner, QNav, QuestionMeta, SubmitDialog, Timer, useToolTimer } from "@/components/player";
import { Button, cn, Modal } from "@/components/ui";
import { SJT, tool } from "@/lib/data";

type Ans = { most?: number | null; least?: number | null };

/* Practice and the real test are separate runs: the key gives each its own answers, position and timer. */
export function SjtPlayer() {
  const practice = useSearchParams().get("practice") === "1";
  return <SjtRun key={practice ? "practice" : "real"} practice={practice} />;
}

function SjtRun({ practice }: { practice: boolean }) {
  const router = useRouter();
  const t = tool("sjt")!;
  const secs = useToolTimer("sjt", 2716, !practice);
  const [cur, setCur] = useState(practice ? 0 : 2);
  const [ans, setAns] = useState<Record<number, Ans>>(practice ? {} : { 0: { most: 2, least: 3 }, 1: { most: 0, least: 4 } });
  const [flags, setFlags] = useState<Record<number, boolean>>({});
  const [submit, setSubmit] = useState(false);
  const [ctx, setCtx] = useState(false);

  const it = SJT.items[cur];
  const a = ans[cur] ?? {};
  const isDone = (i: number) => ans[i]?.most != null && ans[i]?.least != null;
  const answered = SJT.items.filter((_, i) => isDone(i)).length;

  const pick = (i: number, k: "most" | "least") => {
    const other = k === "most" ? "least" : "most";
    setAns((s) => {
      const n = { ...(s[cur] ?? {}) };
      n[k] = n[k] === i ? null : i;
      if (n[other] === i) n[other] = null;
      return { ...s, [cur]: n };
    });
  };

  return (
    <>
      <PlayerBar
        tool={t}
        progress={practice ? 0 : answered}
        of={SJT.items.length}
        label={practice ? "Practice scenario" : `${answered} of ${SJT.items.length} answered`}
        timer={<Timer secs={practice ? undefined : secs} total={3600} label={practice ? "Practice" : undefined} />}
        extra={
          <Button size="sm" variant="ghost" icon={BookOpen} onClick={() => setCtx(true)}>
            <span className="max-sm:hidden">Context</span>
          </Button>
        }
      />
      <PlayerBody>
        <div className="w-full max-w-3xl">
          {practice && <PracticeBanner>Practice scenario · doesn&apos;t count</PracticeBanner>}
          <div className="flex items-center">
            <QuestionMeta>
              {practice ? "Practice scenario" : `Scenario ${cur + 1} of ${SJT.items.length}`} · {SJT.org}
            </QuestionMeta>
            <button onClick={() => setFlags((f) => ({ ...f, [cur]: !f[cur] }))} className={cn("-my-1 ml-auto flex items-center gap-1.5 py-1 text-[13px]", flags[cur] ? "text-amber-700" : "text-zinc-500 hover:text-zinc-700")}>
              <Flag className="size-3.5" /> {flags[cur] ? "Flagged" : "Flag"}
            </button>
          </div>
          <p className="mt-5 text-[19px] leading-[1.6] text-zinc-800">{it.s}</p>
          <h2 className="mt-8 text-[22px] font-semibold tracking-tight">{it.q}</h2>
          <p className="mt-1.5 text-[14px] text-zinc-500">
            Choose the <span className="font-medium text-emerald-700">most effective</span> and the <span className="font-medium text-red-600">least effective</span> response.
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            {it.o.map((o, i) => (
              <div key={i} className={cn("flex items-stretch overflow-hidden rounded-xl border transition", a.most === i ? "border-emerald-400 bg-emerald-50/50" : a.least === i ? "border-red-300 bg-red-50/50" : "border-zinc-200")}>
                <div className="flex flex-1 gap-3 px-4 py-3.5 text-[14.5px] leading-relaxed text-zinc-800">
                  <span className="font-mono text-[12px] text-zinc-500">{"ABCDE"[i]}</span>
                  {o}
                </div>
                <div className="flex border-l border-zinc-200/80">
                  <button onClick={() => pick(i, "most")} aria-pressed={a.most === i} className={cn("flex w-16 flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition sm:w-20", a.most === i ? "bg-emerald-600 text-white" : "text-zinc-500 hover:bg-emerald-50 hover:text-emerald-700")}>
                    <Check className="size-4" /> Most
                  </button>
                  <button onClick={() => pick(i, "least")} aria-pressed={a.least === i} className={cn("flex w-16 flex-col items-center justify-center gap-0.5 border-l border-zinc-200/80 text-[11px] font-medium transition sm:w-20", a.least === i ? "bg-red-600 text-white" : "text-zinc-500 hover:bg-red-50 hover:text-red-700")}>
                    <X className="size-4" /> Least
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PlayerBody>
      <PlayerFooter>
        {!practice && (
          <Button icon={ArrowLeft} disabled={cur === 0} onClick={() => setCur(cur - 1)}>
            <span className="max-sm:hidden">Previous</span>
          </Button>
        )}
        <div className="mx-auto">{practice ? <span className="text-xs text-zinc-500">Practice answers aren&apos;t saved or scored</span> : <QNav count={SJT.items.length} current={cur} answered={isDone} flagged={(i) => !!flags[i]} onPick={setCur} />}</div>
        {practice ? (
          <Button variant="primary" iconRight={ArrowRight} onClick={() => router.push("/portal/attempt/sjt")}>
            Start the real test
          </Button>
        ) : cur < SJT.items.length - 1 ? (
          <Button variant="primary" iconRight={ArrowRight} onClick={() => setCur(cur + 1)}>
            Next
          </Button>
        ) : (
          <Button variant="primary" onClick={() => setSubmit(true)}>
            Review & submit
          </Button>
        )}
      </PlayerFooter>

      <Modal open={ctx} onClose={() => setCtx(false)} title={SJT.org} description="The organisation in every scenario" width={600}>
        <div className="flex flex-col gap-4 text-[14px] leading-relaxed text-zinc-700">
          <p>{SJT.overview}</p>
          <div>
            <h4 className="mb-1 font-semibold text-zinc-950">Your role</h4>
            <p>{SJT.role}</p>
          </div>
          <div>
            <h4 className="mb-1 font-semibold text-zinc-950">Core expertise</h4>
            <ul className="list-disc space-y-0.5 pl-5">{SJT.expertise.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <h4 className="mb-1 font-semibold text-zinc-950">Challenges</h4>
            <ul className="list-disc space-y-0.5 pl-5">{SJT.challenges.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </Modal>
      <SubmitDialog open={submit} onClose={() => setSubmit(false)} id="sjt" unanswered={SJT.items.length - answered} noun="scenarios" />
    </>
  );
}
