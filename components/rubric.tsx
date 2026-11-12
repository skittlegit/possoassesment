"use client";

import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { ANCHORS, comp, type CompetencyId } from "@/lib/data";
import { cn, Panel, ScorePill, Textarea } from "./ui";

export function ScaleButtons({ value, onChange, options = [1, 2, 3, 4, 5] }: { value: number | null | undefined; onChange: (v: number) => void; options?: number[] }) {
  return (
    <div role="group" aria-label="Rating" className="grid overflow-hidden rounded-md border border-zinc-200" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
      {options.map((n, i) => (
        <button
          key={n}
          onClick={() => onChange(n)}
          aria-pressed={value === n}
          className={cn("tabular h-9 font-mono text-[13px] font-medium transition", i > 0 && "border-l border-zinc-200", value === n ? "bg-zinc-950 text-white" : "bg-white text-zinc-600 hover:bg-zinc-50")}
        >
          {n}
        </button>
      ))}
    </div>
  );
}

export function RubricBlock({ cid, value, onChange, auto, compact }: { cid: CompetencyId; value: number | null; onChange: (v: number) => void; auto?: string; compact?: boolean }) {
  const c = comp(cid);
  return (
    <Panel className="p-4">
      <div className="flex items-center gap-2">
        <span className="font-mono text-[11px] text-zinc-500">{c.id}</span>
        <h4 className="text-[13.5px] font-semibold">{c.name}</h4>
        <span className="ml-auto">{value != null ? <ScorePill v={value} /> : <span className="font-mono text-[11px] uppercase tracking-wide text-zinc-500">Not scored</span>}</span>
      </div>
      {!compact && <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">{c.indicators.join(" · ")}</p>}
      <div className="mt-3">
        <ScaleButtons value={value} onChange={onChange} />
      </div>
      {value != null && <p className="mt-2 text-[12.5px] leading-relaxed text-zinc-600">{ANCHORS[value]}</p>}
      {auto && (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
          <Sparkles className="size-3.5 text-accent" /> Part A auto-score: <b className="text-zinc-900">{auto}</b>
        </p>
      )}
      {!compact && <Textarea rows={2} className="mt-3" aria-label={`Evidence and rationale for ${c.name}`} placeholder="Evidence and rationale (required for 1s and 5s)" />}
    </Panel>
  );
}

const MARK: Record<string, string> = {
  violet: "bg-violet-100/70 decoration-violet-400",
  blue: "bg-blue-100/70 decoration-blue-400",
  green: "bg-emerald-100/70 decoration-emerald-400",
};

export function Evidence({ children, tone = "violet", title }: { children: ReactNode; tone?: "violet" | "blue" | "green"; title: string }) {
  return (
    <mark tabIndex={title ? 0 : undefined} className={cn("group/ev relative rounded-[3px] px-0.5 text-inherit underline decoration-[1.5px] underline-offset-[3px]", title && "cursor-help", MARK[tone])}>
      {children}
      {title && (
        <>
          <span className="sr-only"> (evidence for {title})</span>
          <span aria-hidden className="pointer-events-none absolute bottom-full left-0 z-10 mb-1 hidden whitespace-nowrap rounded bg-zinc-900 px-1.5 py-0.5 text-[11px] font-medium not-italic leading-normal text-white no-underline group-hover/ev:block group-focus/ev:block">
            {title}
          </span>
        </>
      )}
    </mark>
  );
}
