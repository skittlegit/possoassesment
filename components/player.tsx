"use client";

import { Check, Clock, TriangleAlert, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { type Tool, type ToolId } from "@/lib/data";
import { PortalBrand } from "./portal-shell";
import { useApp } from "./providers";
import { Button, Callout, cn, Modal } from "./ui";

export function useCountdown(start: number, running = true) {
  const [secs, setSecs] = useState(start);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [running]);
  return secs;
}

/* A tool's countdown. When it reaches zero the tool is submitted as it stands, as the instructions promise. */
export function useToolTimer(id: ToolId, start: number, running = true) {
  const secs = useCountdown(start, running);
  const router = useRouter();
  const { completeTool, toast } = useApp();
  const fired = useRef(false);
  useEffect(() => {
    if (!running || secs > 0 || fired.current) return;
    fired.current = true;
    completeTool(id);
    toast("Time's up. Your answers were submitted automatically.");
    router.replace(`/portal/assessments/${id}/complete`);
  }, [secs, running, id, completeTool, toast, router]);
  return secs;
}

export function useElapsed(start: number, running = true) {
  const [secs, setSecs] = useState(start);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running]);
  return secs;
}

export const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function Timer({ secs, total, label }: { secs?: number; total?: number; label?: string }) {
  const warn = secs != null && total != null && secs <= total * 0.2 && secs > total * 0.07;
  const bad = secs != null && total != null && secs <= total * 0.07;
  // Screen readers hear the time only when it crosses 10, 5 and 1 minutes, not every second.
  const mark = secs == null ? null : secs <= 60 ? 1 : secs <= 300 ? 5 : secs <= 600 ? 10 : null;
  return (
    <span className={cn("tabular inline-flex h-8 items-center gap-1.5 rounded-full px-3 font-mono text-[13px] font-medium", bad ? "bg-red-50 text-red-700" : warn ? "bg-amber-50 text-amber-800" : "bg-zinc-100 text-zinc-800")} title="Time left">
      <Clock className="size-3.5" />
      {label ?? (secs != null ? mmss(secs) : "--:--")}
      <span role="status" className="sr-only">
        {mark ? `${mark} minute${mark > 1 ? "s" : ""} left` : ""}
      </span>
    </span>
  );
}

export function PlayerBar({ tool, progress, of, label, timer, extra, proctored, recording }: { tool: Tool; progress?: number; of?: number; label?: string; timer?: ReactNode; extra?: ReactNode; proctored?: boolean; recording?: boolean }) {
  const [exit, setExit] = useState(false);
  const router = useRouter();
  const { toast } = useApp();
  const pct = progress != null && of ? (progress / of) * 100 : 0;
  useEffect(() => {
    document.title = `${tool.name} · Assessment portal`;
  }, [tool.name]);
  return (
    <>
      <div className="sticky top-0 z-30 border-b border-zinc-100 bg-white/90 backdrop-blur-md">
        <div className="flex h-14 items-center gap-4 px-4 sm:px-6">
          <span className="hidden sm:block">
            <PortalBrand />
          </span>
          <span className="hidden h-5 w-px bg-zinc-200 sm:block" />
          <div className="min-w-0">
            <div className="truncate text-[13.5px] font-semibold">{tool.name}</div>
            {label && <div className="truncate font-mono text-[11px] text-zinc-500">{label}</div>}
          </div>
          <div className="ml-auto flex items-center gap-2">
            {extra}
            {(proctored || recording) && (
              <span className="hidden items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 sm:inline-flex">
                <span className="size-1.5 rounded-full bg-red-500" style={{ animation: "pulse-dot 1.6s infinite" }} />
                {recording ? "Recording" : "Proctored"}
              </span>
            )}
            <span className="hidden items-center gap-1 text-xs text-zinc-500 lg:flex">
              <Check className="size-3.5" /> Saved
            </span>
            {timer}
            <button onClick={() => setExit(true)} className="grid size-8 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900" aria-label="Save and exit">
              <X className="size-4" />
            </button>
          </div>
        </div>
        <div className="h-0.5 bg-zinc-100">
          <div className="h-full bg-accent transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <Modal
        open={exit}
        onClose={() => setExit(false)}
        title="Save and exit?"
        width={440}
        footer={
          <>
            <Button onClick={() => setExit(false)}>Keep going</Button>
            <Button
              variant="primary"
              onClick={() => {
                router.push("/portal/assessments");
                toast("Progress saved");
              }}
            >
              Save & exit
            </Button>
          </>
        }
      >
        <p className="text-[14px] leading-relaxed text-zinc-600">
          Your answers so far are saved.{" "}
          {tool.id === "sosie" ? (
            "You can pick up where you left off."
          ) : (
            <>
              <span className="font-medium text-zinc-900">The timer keeps running</span> while you&apos;re away, and the tool submits automatically when time runs out.
            </>
          )}
        </p>
      </Modal>
    </>
  );
}

export function SubmitDialog({ open, onClose, id, unanswered, noun }: { open: boolean; onClose: () => void; id: ToolId; unanswered: number; noun: string }) {
  const router = useRouter();
  const { completeTool } = useApp();
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Submit your answers?"
      description="Once you submit, you can't change your answers."
      width={460}
      footer={
        <>
          <Button onClick={onClose}>Go back</Button>
          <Button
            variant="primary"
            onClick={() => {
              completeTool(id);
              router.push(`/portal/assessments/${id}/complete`);
            }}
          >
            Submit
          </Button>
        </>
      }
    >
      {unanswered > 0 ? (
        <Callout tone="warn" icon={TriangleAlert}>
          You have <b>{unanswered}</b> {noun} without an answer. You can go back and finish them, or submit now.
        </Callout>
      ) : (
        <Callout tone="ok" icon={Check}>
          Everything is answered.
        </Callout>
      )}
    </Modal>
  );
}

export function PlayerBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex flex-1 justify-center px-4 pb-32 pt-10 sm:px-6", className)}>{children}</div>;
}

/* Sticky bottom action bar for players. */
export function PlayerFooter({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-zinc-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center gap-3 px-4 sm:px-6">{children}</div>
    </div>
  );
}

export function QNav({ count, current, answered, flagged, onPick }: { count: number; current: number; answered: (i: number) => boolean; flagged?: (i: number) => boolean; onPick: (i: number) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          onClick={() => onPick(i)}
          aria-label={`Question ${i + 1}`}
          className={cn(
            "tabular relative grid size-7 place-items-center rounded-full font-mono text-[11.5px] font-medium transition",
            i === current ? "bg-zinc-950 text-white" : answered(i) ? "bg-accent-soft text-accent" : "text-zinc-500 hover:bg-zinc-100",
          )}
        >
          {i + 1}
          {flagged?.(i) && <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full border-2 border-white bg-amber-500" />}
        </button>
      ))}
    </div>
  );
}

export function OptionButton({ k, on, children, onClick }: { k: string; on: boolean; children: ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "group flex w-full items-start gap-4 rounded-xl border px-4 py-3.5 text-left text-[14.5px] leading-relaxed transition",
        on ? "border-accent bg-accent-soft/60 ring-1 ring-accent" : "border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50/60",
      )}
    >
      <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border font-mono text-[11px] font-semibold transition", on ? "border-accent bg-accent text-white" : "border-zinc-300 text-zinc-500")}>{on ? <Check className="size-3" strokeWidth={3} /> : k}</span>
      <span className="text-zinc-800">{children}</span>
    </button>
  );
}

export function PracticeBanner({ children }: { children: ReactNode }) {
  return (
    <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-[12.5px] font-medium text-amber-800">
      <span className="size-1.5 rounded-full bg-amber-500" />
      {children}
    </div>
  );
}

export function QuestionMeta({ children }: { children: ReactNode }) {
  return <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">{children}</div>;
}
