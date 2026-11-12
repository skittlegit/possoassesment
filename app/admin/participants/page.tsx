"use client";

import { Download, Search } from "lucide-react";
import { useState } from "react";
import { ClientMark, ParticipantStatus } from "@/components/domain";
import { useApp } from "@/components/providers";
import { Avatar, Button, EmptyState, Input, PageHeader, Panel, Progress, RowLink, Select, Table, Td, Th, Tr } from "@/components/ui";
import { ALL_MEMBERS, CLIENTS, engagement } from "@/lib/org";

const PAGE = 25;

export default function ParticipantDirectory() {
  const { toast } = useApp();
  const [q, setQ] = useState("");
  const [cl, setCl] = useState("");
  const [st, setSt] = useState("");
  const [page, setPage] = useState(0);
  const rows = ALL_MEMBERS.filter((p) => (!q || (p.name + p.email + p.id).toLowerCase().includes(q.toLowerCase())) && (!cl || p.client === cl) && (!st || p.status === st));
  const shown = rows.slice(page * PAGE, page * PAGE + PAGE);

  return (
    <>
      <PageHeader
        title="Participants"
        description="Everyone across every client and engagement. Open a participant for their progress, scores and report."
        actions={
          <Button icon={Download} onClick={() => toast(`Exported ${rows.length} rows`)}>
            Export
          </Button>
        }
      />
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative w-72">
          <Search className="absolute left-2.5 top-2.5 size-4 text-zinc-400" />
          <Input
            className="pl-8"
            placeholder="Name, email or ID"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(0);
            }}
          />
        </div>
        <Select
          className="w-48"
          value={cl}
          onChange={(e) => {
            setCl(e.target.value);
            setPage(0);
          }}
        >
          <option value="">All clients</option>
          {CLIENTS.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
        <Select
          className="w-40"
          value={st}
          onChange={(e) => {
            setSt(e.target.value);
            setPage(0);
          }}
        >
          <option value="">All statuses</option>
          <option value="complete">Completed</option>
          <option value="progress">In progress</option>
          <option value="overdue">Overdue</option>
          <option value="invited">Invited</option>
        </Select>
        <span className="ml-auto font-mono text-xs text-zinc-500">{rows.length} participants</span>
      </div>
      <Panel>
        <Table minWidth={920}>
          <thead>
            <tr>
              <Th>Participant</Th>
              <Th>ID</Th>
              <Th>Engagement</Th>
              <Th>Function</Th>
              <Th className="w-40">Progress</Th>
              <Th>Status</Th>
              <Th className="text-right">Overall</Th>
            </tr>
          </thead>
          <tbody>
            {shown.map((p) => {
              const e = engagement(p.eng)!;
              return (
                <Tr key={p.id} href={`/admin/participants/${p.id}`}>
                  <Td>
                    <div className="flex items-center gap-2.5">
                      <Avatar initials={p.initials} size="sm" />
                      <div>
                        <RowLink href={`/admin/participants/${p.id}`}>{p.name}</RowLink>
                        <div className="text-xs text-zinc-500">{p.email}</div>
                      </div>
                    </div>
                  </Td>
                  <Td className="font-mono text-xs text-zinc-500">{p.id}</Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <ClientMark id={p.client} size="sm" />
                      <div className="min-w-0">
                        <div className="truncate text-[13px]">{e.name}</div>
                        <div className="text-xs text-zinc-500">{e.cohort}</div>
                      </div>
                    </div>
                  </Td>
                  <Td className="text-zinc-600">{p.fn}</Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <Progress value={p.prog} tone={p.prog === 100 ? "ok" : "accent"} className="flex-1" />
                      <span className="tabular w-9 text-right font-mono text-xs text-zinc-500">{p.prog}%</span>
                    </div>
                  </Td>
                  <Td>
                    <ParticipantStatus status={p.status} />
                  </Td>
                  <Td className="tabular text-right font-medium">{p.overall == null ? <span className="text-zinc-300">—</span> : p.overall.toFixed(2)}</Td>
                </Tr>
              );
            })}
          </tbody>
        </Table>
        {shown.length === 0 && (
          <EmptyState icon={Search} title="No participants match">
            Try a different name or clear the filters.
          </EmptyState>
        )}
        <div className="flex items-center gap-2 border-t border-zinc-100 px-4 py-2.5 text-xs text-zinc-500">
          <span className="font-mono">
            {rows.length ? page * PAGE + 1 : 0}–{Math.min(rows.length, page * PAGE + PAGE)} of {rows.length}
          </span>
          <div className="ml-auto flex gap-1.5">
            <Button size="xs" disabled={page === 0} onClick={() => setPage(page - 1)}>
              Previous
            </Button>
            <Button size="xs" disabled={(page + 1) * PAGE >= rows.length} onClick={() => setPage(page + 1)}>
              Next
            </Button>
          </div>
        </div>
      </Panel>
    </>
  );
}
