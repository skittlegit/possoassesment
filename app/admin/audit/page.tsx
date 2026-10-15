"use client";

import { Download, History, Lock } from "lucide-react";
import { useState } from "react";
import { ClientMark } from "@/components/domain";
import { useApp } from "@/components/providers";
import { Avatar, Badge, Button, EmptyState, PageHeader, Panel, Select, Table, Td, Th, Tr } from "@/components/ui";
import { ACTIVITY, ACTIVITY_LABEL, engagement, type Activity } from "@/lib/org";

export default function Audit() {
  const { toast } = useApp();
  const [type, setType] = useState<"" | Activity["type"]>("");
  const rows = ACTIVITY.filter((e) => !type || e.type === type);

  return (
    <>
      <PageHeader
        title="Audit log"
        description="Every score, edit, override, sign-off and recording access across all clients. Append-only and retained for 7 years."
        actions={
          <Button icon={Download} onClick={() => toast("Audit log exported (CSV)")}>
            Export CSV
          </Button>
        }
      />
      <div className="mb-3 flex items-center gap-2">
        <Select className="w-48" value={type} onChange={(e) => setType(e.target.value as Activity["type"])}>
          <option value="">All event types</option>
          {Object.entries(ACTIVITY_LABEL).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </Select>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-xs text-zinc-400">
          <Lock className="size-3" /> Immutable
        </span>
      </div>
      <Panel>
        <Table minWidth={900}>
          <thead>
            <tr>
              <Th>Time</Th>
              <Th>Actor</Th>
              <Th>Event</Th>
              <Th>Change</Th>
              <Th>Engagement</Th>
              <Th>Type</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((e, i) => {
              const eng = engagement(e.eng)!;
              return (
                <Tr key={i}>
                  <Td className="whitespace-nowrap font-mono text-xs text-zinc-500">{e.t}</Td>
                  <Td>
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <Avatar initials={e.ini} size="xs" />
                      {e.who}
                    </div>
                  </Td>
                  <Td>
                    <span className="text-zinc-600">{e.text}</span>
                    {e.target && <div className="text-[13px] font-medium">{e.target}</div>}
                  </Td>
                  <Td className="whitespace-nowrap font-mono text-xs">
                    {e.diff ? (
                      <>
                        {e.diff[0] && <s className="text-red-500">{e.diff[0]}</s>}
                        {e.diff[0] && " → "}
                        <b className="text-emerald-700">{e.diff[1]}</b>
                      </>
                    ) : (
                      <span className="text-zinc-300">—</span>
                    )}
                  </Td>
                  <Td>
                    <span className="flex items-center gap-2 whitespace-nowrap text-[13px] text-zinc-600">
                      <ClientMark id={eng.client} size="sm" />
                      {eng.cohort}
                    </span>
                  </Td>
                  <Td>
                    <Badge tone={e.type === "exception" ? "warn" : "outline"}>{ACTIVITY_LABEL[e.type]}</Badge>
                  </Td>
                </Tr>
              );
            })}
          </tbody>
        </Table>
        {rows.length === 0 && (
          <EmptyState icon={History} title="No events of this type">
            Choose another event type to see more of the log.
          </EmptyState>
        )}
      </Panel>
    </>
  );
}
