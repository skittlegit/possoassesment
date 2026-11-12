"use client";

import { Inbox } from "lucide-react";
import { useState } from "react";
import { Avatar, Badge, EmptyState, PageHeader, Panel, RowLink, Segmented, SourceBadge, Table, Td, Th, ToolIcon, Tr, type Tone } from "@/components/ui";
import { QUEUE, tool } from "@/lib/data";

export default function Queue() {
  const [f, setF] = useState<"all" | "written" | "ai">("all");
  const rows = QUEUE.filter((q) => (f === "all" ? true : f === "ai" ? q.kind === "ai" : q.kind !== "ai"));

  return (
    <>
      <PageHeader title="Scoring queue" description="Responses assigned to you across engagements. Scores stay in draft until you submit them." />
      <div className="mb-3 flex items-center gap-2">
        <Segmented
          value={f}
          onChange={setF}
          options={[
            { value: "all", label: `All · ${QUEUE.length}` },
            { value: "written", label: "Written" },
            { value: "ai", label: "AI reviews" },
          ]}
        />
        <span className="ml-auto font-mono text-xs text-zinc-500">Sorted by due date</span>
      </div>
      <Panel>
        <Table minWidth={820}>
          <thead>
            <tr>
              <Th>Item</Th>
              <Th>Participant</Th>
              <Th>Method</Th>
              <Th>Status</Th>
              <Th>Engagement</Th>
              <Th className="text-right">Due</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((q) => {
              const t = tool(q.tool)!;
              return (
                <Tr key={q.id} href={`/assessor/queue/${q.id}`}>
                  <Td>
                    <div className="flex items-center gap-2.5">
                      <ToolIcon name={t.icon} size="sm" />
                      <div>
                        <RowLink href={`/assessor/queue/${q.id}`}>{q.what}</RowLink>
                        <div className="font-mono text-[11px] text-zinc-500">{q.id}</div>
                      </div>
                    </div>
                  </Td>
                  <Td>
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <Avatar initials={q.p.split(" ").map((x) => x[0]).join("")} size="xs" />
                      {q.p}
                    </div>
                  </Td>
                  <Td>
                    <SourceBadge src={t.src} />
                  </Td>
                  <Td>
                    <Badge tone={q.tone as Tone} dot>
                      {q.st}
                    </Badge>
                  </Td>
                  <Td className="whitespace-nowrap text-zinc-500">Deloitte · Cohort 3</Td>
                  <Td className={`whitespace-nowrap text-right ${q.due === "Today" ? "font-medium text-red-600" : "text-zinc-500"}`}>{q.due}</Td>
                </Tr>
              );
            })}
          </tbody>
        </Table>
        {rows.length === 0 && (
          <EmptyState icon={Inbox} title="Nothing to score here">
            Responses appear here as soon as participants submit them.
          </EmptyState>
        )}
      </Panel>
    </>
  );
}
