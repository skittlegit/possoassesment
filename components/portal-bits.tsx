"use client";

import { ChevronRight, Lock } from "lucide-react";
import Link from "next/link";
import { TOOL_ROUTE, type Tool, type ToolStatus } from "@/lib/data";
import { Badge, cn, ToolIcon, type Tone } from "./ui";

export const P_STATUS: Record<ToolStatus, { label: string; tone: Tone; cta: string }> = {
  done: { label: "Completed", tone: "ok", cta: "View" },
  progress: { label: "In progress", tone: "accent", cta: "Resume" },
  todo: { label: "Not started", tone: "outline", cta: "Start" },
  locked: { label: "Locked", tone: "outline", cta: "Preview" },
  scheduled: { label: "Scheduled", tone: "info", cta: "Details" },
  book: { label: "Needs booking", tone: "warn", cta: "Book" },
};

/* One assessment as a list row, styled like the admin and assessor lists. */
export function ToolRow({ t, status, when }: { t: Tool; status: ToolStatus; when: string }) {
  const s = P_STATUS[status];
  return (
    <Link href={TOOL_ROUTE(t.id)} className={cn("group flex items-center gap-3 px-4 py-3 transition hover:bg-zinc-50", status === "locked" && "opacity-60")}>
      <ToolIcon name={t.icon} size="sm" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 text-[13.5px] font-medium">
          <span className="truncate">{t.name}</span>
          {t.ai && <span className="rounded-[4px] bg-zinc-900 px-1 font-mono text-[9.5px] font-medium uppercase tracking-wider text-white">AI</span>}
        </div>
        <div className="truncate text-xs text-zinc-500">
          {t.mode} · {t.dur} min
        </div>
      </div>
      <span className="hidden w-36 truncate text-right text-xs text-zinc-500 md:block">{when}</span>
      <Badge tone={s.tone} dot={status !== "locked"} className="w-[104px] justify-center">
        {status === "locked" && <Lock className="size-3" />}
        {s.label}
      </Badge>
      <ChevronRight className="size-4 text-zinc-300 transition group-hover:text-zinc-900" />
    </Link>
  );
}
