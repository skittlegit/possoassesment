"use client";

import { Plus, Search } from "lucide-react";
import { useState } from "react";
import { ClientMark, StageBadge } from "@/components/domain";
import { Button, EmptyState, Input, PageHeader, Panel, Progress, RowLink, Segmented, Table, Td, Th, Tr } from "@/components/ui";
import { client, ENGAGEMENTS, type Stage } from "@/lib/org";

export default function Engagements() {
  const [f, setF] = useState<"all" | Stage>("all");
  const [q, setQ] = useState("");
  const rows = ENGAGEMENTS.filter((e) => (f === "all" || e.stage === f) && (e.name + e.cohort + client(e.client)!.name).toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <PageHeader
        title="Engagements"
        description="An engagement is one client project: a battery, a cohort of participants, a window and a reporting deadline."
        actions={
          <Button variant="primary" icon={Plus} href="/admin/engagements/new">
            New engagement
          </Button>
        }
      />
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative w-72">
          <Search className="absolute left-2.5 top-2.5 size-4 text-zinc-400" />
          <Input className="pl-8" placeholder="Filter by name or client" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <Segmented
          value={f}
          onChange={setF}
          options={[
            { value: "all", label: "All" },
            { value: "setup", label: "Set-up" },
            { value: "live", label: "Live" },
            { value: "scoring", label: "Scoring" },
            { value: "closed", label: "Closed" },
          ]}
        />
      </div>
      <Panel>
        <Table minWidth={900}>
          <thead>
            <tr>
              <Th>Engagement</Th>
              <Th>Client</Th>
              <Th>Stage</Th>
              <Th>Window</Th>
              <Th className="w-44">Completion</Th>
              <Th>Tools</Th>
              <Th>Lead</Th>
              <Th className="text-right">At risk</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((e) => (
              <Tr key={e.id} href={`/admin/engagements/${e.id}`}>
                <Td>
                  <RowLink href={`/admin/engagements/${e.id}`}>{e.name}</RowLink>
                  <div className="text-xs text-zinc-500">
                    {e.cohort} · {e.level}
                  </div>
                </Td>
                <Td>
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <ClientMark id={e.client} size="sm" />
                    {client(e.client)!.short}
                  </div>
                </Td>
                <Td>
                  <StageBadge stage={e.stage} />
                </Td>
                <Td className="whitespace-nowrap text-zinc-500">
                  {e.opens.replace(" 2026", "")} – {e.closes}
                </Td>
                <Td>
                  <div className="flex items-center gap-2">
                    <Progress value={(e.done / e.n) * 100} className="flex-1" tone={e.done === e.n ? "ok" : "accent"} />
                    <span className="tabular w-14 text-right font-mono text-xs text-zinc-500">
                      {e.done}/{e.n}
                    </span>
                  </div>
                </Td>
                <Td className="tabular">{e.tools}</Td>
                <Td className="whitespace-nowrap text-zinc-600">{e.lead}</Td>
                <Td className={`tabular text-right ${e.risk ? "font-medium text-red-600" : "text-zinc-300"}`}>{e.risk || "—"}</Td>
              </Tr>
            ))}
          </tbody>
        </Table>
        {rows.length === 0 && (
          <EmptyState icon={Search} title="No engagements match">
            Try a different name, client or stage.
          </EmptyState>
        )}
      </Panel>
    </>
  );
}
