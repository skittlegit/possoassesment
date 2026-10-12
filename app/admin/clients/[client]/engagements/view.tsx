"use client";

import { Plus } from "lucide-react";
import { StageBadge } from "@/components/domain";
import { Button, Panel, Progress, RowLink, Table, Td, Th, Tr } from "@/components/ui";
import { ENGAGEMENTS } from "@/lib/org";

export function ClientEngagements({ id }: { id: string }) {
  const engs = ENGAGEMENTS.filter((e) => e.client === id);
  return (
    <>
      <div className="mb-3 flex">
        <Button size="sm" variant="primary" icon={Plus} className="ml-auto" href="/admin/engagements/new">
          New engagement
        </Button>
      </div>
      <Panel>
        <Table minWidth={720}>
          <thead>
            <tr>
              <Th>Engagement</Th>
              <Th>Level</Th>
              <Th>Stage</Th>
              <Th>Window</Th>
              <Th className="w-44">Completion</Th>
              <Th>Lead assessor</Th>
            </tr>
          </thead>
          <tbody>
            {engs.map((e) => (
              <Tr key={e.id} href={`/admin/engagements/${e.id}`}>
                <Td>
                  <RowLink href={`/admin/engagements/${e.id}`}>{e.name}</RowLink>
                  <div className="text-xs text-zinc-500">{e.cohort}</div>
                </Td>
                <Td className="text-zinc-600">{e.level}</Td>
                <Td>
                  <StageBadge stage={e.stage} />
                </Td>
                <Td className="whitespace-nowrap text-zinc-500">
                  {e.opens} – {e.closes}
                </Td>
                <Td>
                  <div className="flex items-center gap-2">
                    <Progress value={(e.done / e.n) * 100} className="flex-1" />
                    <span className="tabular font-mono text-xs text-zinc-500">
                      {e.done}/{e.n}
                    </span>
                  </div>
                </Td>
                <Td className="text-zinc-600">{e.lead}</Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </Panel>
    </>
  );
}
