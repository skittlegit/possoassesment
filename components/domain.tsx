"use client";

/* Small domain-specific building blocks shared across the admin and assessor apps. */

import { cn } from "@/lib/cn";
import { ACTIVITY_LABEL, client, stageLabel, STAGE_TONE, STAGES, type Activity, type Stage } from "@/lib/org";
import type { Person } from "@/lib/scoring";
import { Avatar, Badge, type Tone } from "./ui";

export function ClientMark({ id, size = "md", className }: { id: string; size?: "sm" | "md" | "lg"; className?: string }) {
  const c = client(id)!;
  const s = { sm: "size-6 text-[10.5px] rounded", md: "size-8 text-[12px] rounded-md", lg: "size-12 text-lg rounded-lg" }[size];
  return (
    <span className={cn("grid shrink-0 place-items-center font-semibold text-white", s, className)} style={{ background: c.color }}>
      {c.initial}
    </span>
  );
}

export function StageBadge({ stage }: { stage: Stage }) {
  return (
    <Badge tone={STAGE_TONE[stage]} dot>
      {stageLabel(stage)}
    </Badge>
  );
}

export function StageTrack({ stage }: { stage: Stage }) {
  const idx = STAGES.findIndex((s) => s.id === stage);
  return (
    <ol className="grid grid-cols-5 gap-1.5">
      {STAGES.map((s, i) => (
        <li key={s.id}>
          <div className={cn("h-1 rounded-full", i < idx ? "bg-zinc-900" : i === idx ? "bg-accent" : "bg-zinc-200")} />
          <div className={cn("mt-2 text-[12px]", i === idx ? "font-medium text-zinc-950" : i < idx ? "text-zinc-600" : "text-zinc-400")}>{s.label}</div>
        </li>
      ))}
    </ol>
  );
}

const P_STATUS: Record<Person["status"], [string, Tone]> = {
  complete: ["Completed", "ok"],
  progress: ["In progress", "info"],
  overdue: ["Overdue", "bad"],
  invited: ["Invited", "neutral"],
};

export function ParticipantStatus({ status }: { status: Person["status"] }) {
  const [l, t] = P_STATUS[status];
  return (
    <Badge tone={t} dot>
      {l}
    </Badge>
  );
}

export function ActivityFeed({ items, compact }: { items: Activity[]; compact?: boolean }) {
  return (
    <ol className="relative">
      {items.map((e, i) => (
        <li key={i} className="relative flex gap-3 pb-5 last:pb-0">
          {i < items.length - 1 && <span className="absolute left-[13px] top-8 bottom-0 w-px bg-zinc-200" />}
          <Avatar initials={e.ini} size="xs" className="mt-0.5 size-[27px]" />
          <div className="min-w-0 flex-1 text-[13px] leading-relaxed">
            <span className="font-medium">{e.who}</span> <span className="text-zinc-600">{e.text}</span>
            {e.target && <span className="text-zinc-900"> · {e.target}</span>}
            <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="font-mono">{e.t}</span>
              {!compact && <Badge tone={e.type === "exception" ? "warn" : "outline"}>{ACTIVITY_LABEL[e.type]}</Badge>}
              {e.diff && (
                <span className="tabular rounded bg-zinc-50 px-1.5 font-mono text-[11px] ring-1 ring-zinc-200">
                  {e.diff[0] && <s className="text-red-500">{e.diff[0]}</s>}
                  {e.diff[0] && " → "}
                  <b className="text-emerald-700">{e.diff[1]}</b>
                </span>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
