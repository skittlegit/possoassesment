"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { PlayerBar, PlayerBody, PlayerFooter, PracticeBanner, QuestionMeta, Timer, useCountdown } from "@/components/player";
import { useApp } from "@/components/providers";
import { Button, Callout, cn } from "@/components/ui";
import { tool } from "@/lib/data";

type Shape = "c" | "s" | "t";

function Cell({ shape, count, fill }: { shape: Shape; count: number; fill: boolean }) {
  const pos = ({ 1: [[48, 48]], 2: [[32, 48], [64, 48]], 3: [[48, 28], [30, 64], [66, 64]] } as Record<number, number[][]>)[count];
  const f = fill ? "#09090b" : "none";
  return (
    <svg width="72" height="72" viewBox="0 0 96 96">
      {pos.map(([x, y], i) =>
        shape === "c" ? (
          <circle key={i} cx={x} cy={y} r={11} fill={f} stroke="#09090b" strokeWidth={2} />
        ) : shape === "s" ? (
          <rect key={i} x={x - 10} y={y - 10} width={20} height={20} fill={f} stroke="#09090b" strokeWidth={2} />
        ) : (
          <path key={i} d={`M${x} ${y - 12} L${x + 12} ${y + 9} L${x - 12} ${y + 9}Z`} fill={f} stroke="#09090b" strokeWidth={2} />
        ),
      )}
    </svg>
  );
}

const SHAPES: Shape[] = ["c", "s", "t"];
const OPTS: [Shape, number, boolean][] = [
  ["t", 3, false],
  ["t", 3, true],
  ["s", 3, false],
  ["t", 2, false],
  ["c", 3, false],
  ["t", 1, false],
  ["s", 2, true],
  ["c", 1, true],
];

export function RavensPlayer() {
  const practice = useSearchParams().get("practice") === "1";
  const router = useRouter();
  const { toast } = useApp();
  const secs = useCountdown(1392);
  const [sel, setSel] = useState<number | null>(null);
  const [n, setN] = useState(14);
  const [skipped, setSkipped] = useState<number[]>([]);
  const TOTAL = 23;
  const go = (to: number) => {
    setSel(null);
    if (to > TOTAL) router.push("/portal/assessments/ravens/complete");
    else setN(to);
  };

  return (
    <>
      <PlayerBar tool={tool("ravens")!} progress={practice ? 1 : n} of={practice ? 2 : TOTAL} label={practice ? "Practice 1 of 2" : `Puzzle ${n} of ${TOTAL}`} timer={<Timer secs={practice ? undefined : secs} total={2400} label={practice ? "Practice" : undefined} />} />
      <PlayerBody>
        <div className="w-full max-w-2xl text-center">
          {practice && <PracticeBanner>Practice puzzle · not timed</PracticeBanner>}
          <QuestionMeta>{practice ? "Practice" : `Puzzle ${n}${skipped.includes(n) ? " · skipped earlier" : ""}`}</QuestionMeta>
          <h2 className="mt-3 text-[22px] font-semibold tracking-tight">Which piece completes the pattern?</h2>
          <div className="mx-auto mt-8 grid w-max grid-cols-3 overflow-hidden rounded-xl border border-zinc-200">
            {Array.from({ length: 9 }, (_, i) => {
              const r = Math.floor(i / 3);
              const c = i % 3;
              return (
                <div key={i} className={cn("grid size-24 place-items-center border-zinc-200 sm:size-28", c < 2 && "border-r", r < 2 && "border-b", i === 8 && "bg-accent-soft")}>
                  {i === 8 ? <span className="text-3xl font-light text-accent">?</span> : <Cell shape={SHAPES[r]} count={c + 1} fill={c === 1} />}
                </div>
              );
            })}
          </div>
          <div className="mx-auto mt-10 grid w-max grid-cols-4 gap-2.5">
            {OPTS.map((o, i) => (
              <button key={i} aria-label={`Option ${i + 1}`} aria-pressed={sel === i} onClick={() => setSel(i)} className={cn("relative grid size-20 place-items-center rounded-xl border transition sm:size-24", sel === i ? "border-accent ring-2 ring-accent" : "border-zinc-200 hover:border-zinc-400")}>
                <span className="absolute left-2 top-1.5 font-mono text-[10.5px] text-zinc-400">{i + 1}</span>
                <Cell shape={o[0]} count={o[1]} fill={o[2]} />
              </button>
            ))}
          </div>
          {practice && sel != null && (
            <Callout tone={sel === 0 ? "ok" : "neutral"} className="mx-auto mt-8 max-w-md text-left">
              {sel === 0 ? "Correct. Each row keeps its shape, the count rises across the row, and the middle column is filled." : "Not quite. Look at what changes along each row, and what stays the same down each column."}
            </Callout>
          )}
        </div>
      </PlayerBody>
      <PlayerFooter>
        <Button icon={ArrowLeft} disabled={practice || n <= 1} onClick={() => go(n - 1)}>
          <span className="max-sm:hidden">Previous</span>
        </Button>
        <Button
          variant="ghost"
          className="mx-auto"
          disabled={practice}
          onClick={() => {
            setSkipped((s) => (s.includes(n) ? s : [...s, n]));
            toast(`Puzzle ${n} skipped. You can come back to it before you submit.`);
            go(n + 1);
          }}
        >
          Skip for now
        </Button>
        {practice ? (
          <Button
            variant="primary"
            onClick={() => {
              setSel(null);
              router.push("/portal/attempt/ravens");
            }}
          >
            Start the real test
          </Button>
        ) : (
          <Button
            variant="primary"
            iconRight={ArrowRight}
            onClick={() => {
              setSkipped((s) => s.filter((x) => x !== n));
              toast(n === TOTAL ? "All answers saved" : "Answer saved");
              go(n + 1);
            }}
          >
            {n === TOTAL ? "Finish" : "Next"}
          </Button>
        )}
      </PlayerFooter>
    </>
  );
}
