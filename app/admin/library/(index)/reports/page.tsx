"use client";

import { FileText } from "lucide-react";
import { Badge, Panel } from "@/components/ui";

const TEMPLATES = [
  ["Leadership assessment report", "Full report with evidence by tool, for HR and assessors", "Deloitte, Sagar", "Published"],
  ["Participant feedback report", "Strengths and development areas, no cohort comparisons", "All clients", "Published"],
  ["Manager briefing", "One-page summary with development actions", "Deloitte, Trident", "Published"],
  ["Cohort insights deck", "12 slides: distribution, gaps, function view, fairness check", "All clients", "Published"],
  ["Graduate shortlist", "Ranked shortlist with band and tie-breakers", "Kestrel", "Draft"],
];

export default function ReportTemplates() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {TEMPLATES.map(([t, d, u, s]) => (
        <Panel key={t} className="flex flex-col p-4">
          <div className="flex items-start gap-3">
            <div className="grid h-14 w-11 shrink-0 place-items-center rounded border border-zinc-200 bg-zinc-50">
              <FileText className="size-4 text-zinc-400" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-medium">{t}</div>
              <p className="mt-0.5 text-[13px] text-zinc-500">{d}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center border-t border-zinc-100 pt-3 text-xs text-zinc-500">
            {u}
            <Badge tone={s === "Draft" ? "neutral" : "ok"} className="ml-auto">
              {s}
            </Badge>
          </div>
        </Panel>
      ))}
    </div>
  );
}
