"use client";

import { ArrowRight, CircleCheck, ChevronRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn, Panel, Progress, StatusDot } from "./ui";

/* Shared skeleton for the three home pages (admin, assessor, participant):
   PageHeader + four Metrics, then rows of [work, agenda/status] sections.
   Each row's two sections start on the same line and their cards stretch to the same height. */
export function OverviewGrid({ rows }: { rows: { main?: ReactNode; aside?: ReactNode }[] }) {
  return (
    <div className="grid gap-x-10 lg:grid-cols-[minmax(0,1fr)_360px]">
      {rows.flatMap(({ main, aside }, i) => [
        <div key={`m${i}`} className={CELL}>
          {main}
        </div>,
        <div key={`a${i}`} className={CELL}>
          {aside}
        </div>,
      ])}
    </div>
  );
}

const CELL = "flex min-w-0 flex-col [&>section]:flex [&>section]:flex-1 [&>section]:flex-col [&>section>:last-child]:flex-1";

/* Overview lists show at most this many rows; the rest live behind "View all".
   Paired sections in a row are sized to the same number of rows so their cards end together. */
export const OVERVIEW_MAX = 4;

/* Card footer: "View all N" when the list is cut short, otherwise the optional label (e.g. "All sessions").
   `empty` is the note shown when the list has nothing in it, or when its neighbour is taller and leaves room. */
type More = { allHref?: string; allLabel?: string; empty?: string };

/* Rows, then a note that fills any spare height (hidden by CSS when there isn't room for it), then the footer.
   So a short list next to a long one reads as "that's everything" instead of a blank box. */
function ListCard({ count, empty = "Nothing here right now", more, children }: { count: number; empty?: string; more: More & { total: number; max: number }; children: ReactNode }) {
  return (
    <Panel className="flex flex-col">
      {count > 0 && <div className="flex flex-col divide-y divide-zinc-100">{children}</div>}
      <div className={cn("fill-note flex-1", count === 0 && "min-h-36")}>
        <div className={cn("flex-col items-center justify-center gap-2 text-center text-[13px] text-zinc-500", count > 0 && "border-t border-zinc-100")}>
          <CircleCheck className="size-5 text-zinc-300" />
          {count === 0 ? empty : "That's everything"}
        </div>
      </div>
      <Footer {...more} />
    </Panel>
  );
}

function Footer({ allHref, allLabel, total, max }: More & { total: number; max: number }) {
  if (!allHref || (total <= max && !allLabel)) return null;
  return (
    <Link href={allHref} className="group flex items-center justify-center gap-1.5 border-t border-zinc-100 px-4 py-2.5 text-[13px] font-medium text-zinc-600 transition hover:bg-zinc-50 hover:text-zinc-950">
      {total > max ? `View all ${total}` : allLabel}
      <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
    </Link>
  );
}

export function IconLead({ icon: I, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-md bg-zinc-100">
      <I className={cn("size-4", className ?? "text-zinc-600")} />
    </span>
  );
}

export type WorkItem = { key: string; href: string; lead?: ReactNode; title: ReactNode; meta?: ReactNode; side?: ReactNode; muted?: boolean };

/* A short list of things to act on. Every row links somewhere. */
export function WorkList({ items, max = OVERVIEW_MAX, empty, ...more }: { items: WorkItem[]; max?: number } & More) {
  return (
    <ListCard count={items.length} empty={empty} more={{ ...more, total: items.length, max }}>
      {items.slice(0, max).map((it) => (
        <Link key={it.key} href={it.href} className={cn("group flex items-center gap-3 px-4 py-3 transition hover:bg-zinc-50", it.muted && "opacity-60 hover:opacity-100")}>
          {it.lead}
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13.5px] font-medium">{it.title}</div>
            {it.meta && <div className="truncate text-xs text-zinc-500">{it.meta}</div>}
          </div>
          {it.side && <div className="flex shrink-0 items-center gap-3">{it.side}</div>}
          <ChevronRight className="size-4 shrink-0 text-zinc-300 transition group-hover:text-zinc-900" />
        </Link>
      ))}
    </ListCard>
  );
}

export type AgendaItem = { key: string; when: string; sub?: string; title: ReactNode; meta?: ReactNode; href?: string; live?: boolean; action?: ReactNode };

/* Time-ordered list: today's sessions, upcoming dates or recent activity. */
export function Agenda({ items, max = OVERVIEW_MAX, empty, ...more }: { items: AgendaItem[]; max?: number } & More) {
  return (
    <ListCard count={items.length} empty={empty} more={{ ...more, total: items.length, max }}>
      {items.slice(0, max).map((a) => {
        const body = (
          <>
            <div className="w-19 shrink-0">
              <div className="tabular text-[13px] font-medium">{a.when}</div>
              {a.sub && <div className="font-mono text-[11px] text-zinc-500">{a.sub}</div>}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[13.5px] font-medium">
                {a.live && <StatusDot tone="accent" pulse />}
                <span className="truncate">{a.title}</span>
              </div>
              {a.meta && <div className="truncate text-xs text-zinc-500">{a.meta}</div>}
            </div>
            {a.action}
          </>
        );
        return a.href && !a.action ? (
          <Link key={a.key} href={a.href} className="flex items-center gap-3 px-4 py-3 transition hover:bg-zinc-50">
            {body}
          </Link>
        ) : (
          <div key={a.key} className="flex items-center gap-3 px-4 py-3">
            {body}
          </div>
        );
      })}
    </ListCard>
  );
}

/* Compact progress bars: scoring progress, completion by phase.
   Rows share out whatever height the card has, so it lines up with its neighbour. */
export function ProgressList({ items }: { items: { label: string; done: number; total: number }[] }) {
  return (
    <Panel className="flex flex-col py-1.5">
      {items.map((r) => (
        <div key={r.label} className="flex flex-1 flex-col justify-center gap-1.5 px-4 py-2">
          <div className="flex items-baseline gap-3 text-[13px]">
            <span className="min-w-0 flex-1 truncate font-medium">{r.label}</span>
            <span className="tabular shrink-0 font-mono text-xs text-zinc-500">
              {r.done}/{r.total}
            </span>
          </div>
          <Progress value={(r.done / r.total) * 100} tone={r.done === r.total ? "ok" : "accent"} />
        </div>
      ))}
    </Panel>
  );
}
