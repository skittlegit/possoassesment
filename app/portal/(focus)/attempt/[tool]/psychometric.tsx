"use client";

import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { OptionButton, PlayerBar, PlayerBody, PlayerFooter, QuestionMeta, SubmitDialog, Timer } from "@/components/player";
import { Button, cn, IconButton } from "@/components/ui";
import { SOSIE_Q, tool } from "@/lib/data";

const LIKERT = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];

export function PsychometricPlayer() {
  const t = tool("sosie")!;
  const [cur, setCur] = useState(0);
  const [ans, setAns] = useState<Record<number, number | string | number[]>>({});
  const [submit, setSubmit] = useState(false);
  const q = SOSIE_Q[cur];
  const a = ans[cur];
  const n = 41 + cur;

  const move = (pos: number, d: number) => {
    const o = ((a as number[]) ?? [0, 1, 2, 3]).slice();
    [o[pos], o[pos + d]] = [o[pos + d], o[pos]];
    setAns((s) => ({ ...s, [cur]: o }));
  };

  return (
    <>
      <PlayerBar tool={t} progress={n} of={98} label={`Statement ${n} of 98 · Section 3`} timer={<Timer label="Untimed" />} />
      <PlayerBody className="items-start pt-16">
        <div className="w-full max-w-2xl">
          <QuestionMeta>How you work with others</QuestionMeta>
          <h2 className="mt-4 text-[28px] font-semibold leading-snug tracking-[-0.02em]">{q.t}</h2>

          {q.type === "likert" && (
            <div className="mt-10">
              <div className="grid grid-cols-5 gap-2">
                {LIKERT.map((l, i) => (
                  <button key={l} onClick={() => setAns((s) => ({ ...s, [cur]: i }))} aria-label={l} aria-pressed={a === i} className="group flex flex-col items-center gap-3">
                    <span className={cn("grid size-12 place-items-center rounded-full border-2 transition", a === i ? "border-accent bg-accent" : "border-zinc-200 group-hover:border-zinc-400", i === 2 ? "size-10" : i === 0 || i === 4 ? "size-14" : "")}>
                      {a === i && <span className="size-2.5 rounded-full bg-white" />}
                    </span>
                    <span className={cn("text-center text-[12.5px]", a === i ? "font-medium text-zinc-950" : "text-zinc-500")}>{l}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {q.type === "forced" && (
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {(["a", "b"] as const).map((k) => (
                <OptionButton key={k} k={k.toUpperCase()} on={a === k} onClick={() => setAns((s) => ({ ...s, [cur]: k }))}>
                  {q[k]}
                </OptionButton>
              ))}
            </div>
          )}

          {q.type === "rank" && (
            <>
              <p className="mt-2 text-[14px] text-zinc-500">Most important at the top.</p>
              <div className="mt-8 flex flex-col gap-2">
                {((a as number[]) ?? [0, 1, 2, 3]).map((oi, pos) => (
                  <div key={oi} className="flex items-center gap-4 rounded-xl border border-zinc-200 px-4 py-3">
                    <span className="font-mono text-[13px] text-zinc-500">{pos + 1}</span>
                    <span className="flex-1 text-[15px]">{q.opts[oi]}</span>
                    <IconButton icon={ChevronUp} label="Move up" disabled={pos === 0} onClick={() => move(pos, -1)} />
                    <IconButton icon={ChevronDown} label="Move down" disabled={pos === 3} onClick={() => move(pos, 1)} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </PlayerBody>
      <PlayerFooter>
        <Button icon={ArrowLeft} disabled={cur === 0} onClick={() => setCur(cur - 1)}>
          <span className="max-sm:hidden">Previous</span>
        </Button>
        <span className="mx-auto text-xs text-zinc-500">Answers save automatically</span>
        {cur < SOSIE_Q.length - 1 ? (
          <Button variant="primary" iconRight={ArrowRight} onClick={() => setCur(cur + 1)}>
            Next
          </Button>
        ) : (
          <Button variant="primary" onClick={() => setSubmit(true)}>
            Finish section
          </Button>
        )}
      </PlayerFooter>
      <SubmitDialog open={submit} onClose={() => setSubmit(false)} id="sosie" unanswered={0} noun="" />
    </>
  );
}
