"use client";

import { Video } from "lucide-react";
import { useState } from "react";
import { Avatar, Badge, Button, EmptyState, PageHeader, Panel, RowLink, Segmented, Table, Td, Th, Tr, type Tone } from "@/components/ui";
import { SESSIONS, type Session } from "@/lib/data";

const STATE: Record<Session["state"], [string, Tone]> = { live: ["Starting soon", "accent"], upcoming: ["Scheduled", "neutral"], warn: ["Needs attention", "warn"], done: ["Completed", "ok"] };

export default function Sessions() {
  const [f, setF] = useState<"upcoming" | "past">("upcoming");
  const rows = SESSIONS.filter((s) => (f === "past" ? s.state === "done" : s.state !== "done"));
  return (
    <>
      <PageHeader title="Sessions" description="Live BEIs, role plays and group discussions you're assessing. Recordings and transcripts attach automatically." />
      <div className="mb-3">
        <Segmented
          value={f}
          onChange={setF}
          options={[
            { value: "upcoming", label: "Upcoming" },
            { value: "past", label: "Past" },
          ]}
        />
      </div>
      <Panel>
        <Table minWidth={780}>
          <thead>
            <tr>
              <Th>When</Th>
              <Th>Session</Th>
              <Th>Participant</Th>
              <Th>Panel</Th>
              <Th>Status</Th>
              <Th className="w-28" />
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <Tr key={s.id} href={`/assessor/sessions/${s.id}`}>
                <Td className="whitespace-nowrap">
                  <div className="font-medium">{s.day}</div>
                  <div className="font-mono text-xs text-zinc-500">{s.t} IST</div>
                </Td>
                <Td>
                  <RowLink href={`/assessor/sessions/${s.id}`}>{s.tool}</RowLink>
                  <div className="text-xs text-zinc-500">{s.client}</div>
                </Td>
                <Td>
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <Avatar initials={s.p.split(" ").map((x) => x[0]).join("")} size="xs" />
                    {s.p}
                  </div>
                </Td>
                <Td className="text-zinc-600">{s.with}</Td>
                <Td>
                  <Badge tone={STATE[s.state][1]} dot>
                    {s.state === "done" ? s.st : STATE[s.state][0]}
                  </Badge>
                </Td>
                <Td className="text-right">
                  {s.state === "live" ? (
                    <Button size="sm" variant="primary" icon={Video} href={`/assessor/sessions/${s.id}`}>
                      Join
                    </Button>
                  ) : (
                    <Button size="sm" href={`/assessor/sessions/${s.id}`}>
                      {s.state === "done" ? "Review" : "Open"}
                    </Button>
                  )}
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
        {rows.length === 0 && (
          <EmptyState icon={Video} title="No sessions">
            Sessions appear here once they are booked.
          </EmptyState>
        )}
      </Panel>
    </>
  );
}
