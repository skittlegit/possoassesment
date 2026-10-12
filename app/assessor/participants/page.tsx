"use client";

import { ParticipantStatus } from "@/components/domain";
import { Avatar, Badge, PageHeader, Panel, Progress, RowLink, Table, Td, Th, Tr } from "@/components/ui";
import { FLAGS, ROSTERS } from "@/lib/org";
import { f2 } from "@/lib/scoring";

export default function AssessorParticipants() {
  const roster = ROSTERS["deloitte-jmac-c3"];
  return (
    <>
      <PageHeader title="Participants" description="Deloitte · Junior Managers Assessment Centre, Cohort 3. Write each executive summary once scores are in." />
      <Panel>
        <Table minWidth={820}>
          <thead>
            <tr>
              <Th>Participant</Th>
              <Th>Function</Th>
              <Th>Tools</Th>
              <Th className="w-40">Scoring</Th>
              <Th>Summary</Th>
              <Th className="text-right">Provisional</Th>
            </tr>
          </thead>
          <tbody>
            {roster.map((p, i) => {
              const flagged = FLAGS.some((f) => f.pid === p.id && f.open);
              const scoredPct = p.status === "complete" ? 100 - ((i * 7) % 30) : Math.round(p.prog * 0.6);
              return (
                <Tr key={p.id} href={`/assessor/participants/${p.id}`}>
                  <Td>
                    <div className="flex items-center gap-2.5">
                      <Avatar initials={p.initials} size="sm" />
                      <div>
                        <RowLink href={`/assessor/participants/${p.id}`}>{p.name}</RowLink>
                        <div className="font-mono text-[11px] text-zinc-400">{p.id}</div>
                      </div>
                    </div>
                  </Td>
                  <Td className="text-zinc-600">{p.fn}</Td>
                  <Td>
                    <ParticipantStatus status={p.status} />
                  </Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <Progress value={scoredPct} tone={scoredPct === 100 ? "ok" : "accent"} className="flex-1" />
                      <span className="tabular w-9 text-right font-mono text-xs text-zinc-500">{scoredPct}%</span>
                    </div>
                  </Td>
                  <Td>{i === 0 ? <Badge tone="info">Draft</Badge> : i < 6 ? <Badge tone="ok">Signed off</Badge> : <Badge tone="outline">Not started</Badge>}</Td>
                  <Td className="text-right">
                    <span className="tabular font-medium">{f2(p.overall)}</span>
                    {flagged && (
                      <Badge tone="warn" className="ml-2">
                        Flag
                      </Badge>
                    )}
                  </Td>
                </Tr>
              );
            })}
          </tbody>
        </Table>
      </Panel>
    </>
  );
}
