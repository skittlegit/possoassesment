"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { PlayerBar, PlayerBody, PlayerFooter, PracticeBanner, QuestionMeta, SubmitDialog, Timer, useToolTimer } from "@/components/player";
import { useApp } from "@/components/providers";
import { Button, Callout, cn } from "@/components/ui";
import { tool } from "@/lib/data";

type Shape = "c" | "s" | "t";

function Cell({ shape, count, fill }: { shape: Shape; count: number; fill: boolean }) {
  const pos = ({ 1: [[48, 48]], 2: [[32, 48], [64, 48]], 3: [[48, 28], [30, 64], [66, 64]] } as Record<number, number[][]>)[count];
  const f = fill ? "#09090b" : "none";
  return (
    <svg width="72" height="72" viewBox="0 0 96 96" aria-hidden>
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

const TOTAL = 23;
/* The demo picks up at puzzle 14, with the first 13 already answered. */
const RESUME_AT = 14;

/* Practice and the real test are separate runs: the key gives each its own answers and timer. */
export function RavensPlayer() {
  const practice = useSearchParams().get("practice") === "1";
  return <RavensRun key={practice ? "practice" : "real"} practice={practice} />;
}

function RavensRun({ practice }: { practice: boolean }) {
  const router = useRouter();
  const { toast } = useApp();
  const secs = useToolTimer("ravens", 1392, !practice);
  const [n, setN] = useState(RESUME_AT);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [skipped, setSkipped] = useState<number[]>([]);
  const [submit, setSubmit] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const sel = answers[n] ?? null;
  const open = skipped.filter((x) => answers[x] == null).sort((a, b) => a - b);

  // First pass: one puzzle after another. After the submit check: straight from one skipped puzzle to the next.
  const advance = () => {
    const nx = reviewing ? open.find((x) => x > n) : n < TOTAL ? n + 1 : undefined;
    if (nx) setN(nx);
    else setSubmit(true);
  };

  return (
    <>
      <PlayerBar tool={tool("ravens")!} progress={practice ? 0 : n} of={TOTAL} label={practice ? "Practice puzzle" : `Puzzle ${n} of ${TOTAL}`} timer={<Timer secs={practice ? undefined : secs} total={2400} label={practice ? "Practice" : undefined} />} />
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
              <button key={i} aria-label={`Option ${i + 1}`} aria-pressed={sel === i} onClick={() => setAnswers((a) => ({ ...a, [n]: i }))} className={cn("relative grid size-20 place-items-center rounded-xl border transition sm:size-24", sel === i ? "border-accent ring-2 ring-accent" : "border-zinc-200 hover:border-zinc-400")}>
                <span className="absolute left-2 top-1.5 font-mono text-[11px] text-zinc-500">{i + 1}</span>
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
        {practice ? (
          <>
            <span className="text-xs text-zinc-500">Practice answers aren&apos;t saved or scored</span>
            <Button variant="primary" className="ml-auto" iconRight={ArrowRight} onClick={() => router.push("/portal/attempt/ravens")}>
              Start the real test
            </Button>
          </>
        ) : (
          <>
            <Button icon={ArrowLeft} disabled={n <= 1} onClick={() => setN(n - 1)}>
              <span className="max-sm:hidden">Previous</span>
            </Button>
            <Button
              variant="ghost"
              className="mx-auto"
              disabled={sel != null}
              onClick={() => {
                setSkipped((s) => (s.includes(n) ? s : [...s, n]));
                toast(`Puzzle ${n} skipped. You'll be asked about it before you submit.`);
                advance();
              }}
            >
              Skip for now
            </Button>
            <Button
              variant="primary"
              iconRight={ArrowRight}
              disabled={sel == null}
              onClick={() => {
                toast("Answer saved");
                advance();
              }}
            >
              {n === TOTAL ? "Finish" : "Next"}
            </Button>
          </>
        )}
      </PlayerFooter>
      {/* "Go back" takes the participant to the first puzzle they skipped, if there is one. */}
      <SubmitDialog
        open={submit}
        onClose={() => {
          setSubmit(false);
          if (open.length) {
            setReviewing(true);
            setN(open[0]);
          }
        }}
        id="ravens"
        unanswered={open.length}
        noun={open.length === 1 ? "skipped puzzle" : "skipped puzzles"}
      />
    </>
  );
}
