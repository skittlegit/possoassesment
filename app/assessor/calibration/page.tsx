"use client";

import { Award, Scale, Sparkles, TrendingDown } from "lucide-react";
import { useApp } from "@/components/providers";
import { Avatar, Badge, Button, cn, PageHeader, Panel, RowLink, Table, Td, Th, Tr } from "@/components/ui";
import { comp } from "@/lib/data";
import { FLAGS, TEAM } from "@/lib/org";

const KIND = { assessors: [Scale, "Assessors disagree"], ai: [Sparkles, "AI vs assessor"], spread: [TrendingDown, "Tool spread"] } as const;

export default function Calibration() {
  const { toast, calibrated } = useApp();
  const flags = FLAGS.map((f) => (f.id === "f-301" ? { ...f, open: !calibrated } : f));
  const open = flags.filter((f) => f.open).length;

  return (
    <>
      <PageHeader
        title="Calibration"
        description="Ratings where assessors differ by 1 point or more, an AI score disagrees with an assessor, or one tool sits far from the rest. Resolve each, then release the cohort."
        actions={
          <div className="flex items-center gap-3">
            <div className="flex">
              {TEAM.filter((t) => t.access === "Assessor")
                .slice(0, 3)
                .map((a, i) => (
                  <Avatar key={a.id} initials={a.initials} size="sm" className={cn("ring-2 ring-white", i > 0 && "-ml-2")} />
                ))}
            </div>
            <span className="text-[13px] text-zinc-500">Panel today, 17:00</span>
          </div>
        }
      />
      <Panel className="mb-8">
        <Table minWidth={760}>
          <thead>
            <tr>
              <Th>Flag</Th>
              <Th>Competency</Th>
              <Th>Source</Th>
              <Th>Ratings</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {flags.map((f) => {
              const [I, label] = KIND[f.kind];
              return (
                <Tr key={f.id} href={`/assessor/calibration/${f.id}`}>
                  <Td>
                    <div className="flex items-center gap-2.5">
                      <I className="size-4 text-zinc-400" />
                      <div>
                        <RowLink href={`/assessor/calibration/${f.id}`}>{f.p}</RowLink>
                        <div className="text-xs text-zinc-500">{label}</div>
                      </div>
                    </div>
                  </Td>
                  <Td>{comp(f.comp).name}</Td>
                  <Td className="text-zinc-600">{f.tool}</Td>
                  <Td className="font-mono text-xs text-zinc-600">{f.ratings.map((r) => r[2].toFixed(1)).join(" vs ")}</Td>
                  <Td>{f.open ? <Badge tone="warn" dot>Open</Badge> : <Badge tone="ok" dot>Resolved</Badge>}</Td>
                </Tr>
              );
            })}
          </tbody>
        </Table>
      </Panel>
      <Panel className="flex flex-wrap items-center gap-4 p-5">
        <div>
          <div className="font-semibold">Release Cohort 3 scores</div>
          <div className="text-[13px] text-zinc-500">{open ? `${open} open flag${open > 1 ? "s" : ""} must be resolved first.` : "All flags resolved. Releasing makes composites available to reports. Every change stays logged."}</div>
        </div>
        <Button variant="primary" icon={Award} className="ml-auto" disabled={open > 0} onClick={() => toast("Cohort scores approved and released to reports")}>
          Approve & release
        </Button>
      </Panel>
    </>
  );
}
