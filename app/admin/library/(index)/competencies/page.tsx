"use client";

import { useApp } from "@/components/providers";
import { Badge, Panel, RowLink, Select, Table, Td, Th, Tr } from "@/components/ui";
import { COMPETENCIES } from "@/lib/data";
import { MATRIX_TOOLS } from "@/lib/scoring";

export default function Competencies() {
  const { weights } = useApp();
  return (
    <>
      <div className="mb-3 flex items-center gap-3">
        <Select className="w-72">
          <option>PossoBuild Core Leadership · v2 (6)</option>
          <option>Northwind Leadership Model (8)</option>
          <option>Graduate Potential (5)</option>
        </Select>
        <span className="text-[13px] text-zinc-500">Used by 3 clients</span>
      </div>
      <Panel>
        <Table minWidth={760}>
          <thead>
            <tr>
              <Th>Competency</Th>
              <Th>Definition</Th>
              <Th className="text-right">Indicators</Th>
              <Th className="text-right">Tools</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {COMPETENCIES.map((c) => (
              <Tr key={c.id} href={`/admin/library/competencies/${c.id}`}>
                <Td className="whitespace-nowrap">
                  <span className="mr-2 font-mono text-xs text-zinc-500">{c.id}</span>
                  <RowLink href={`/admin/library/competencies/${c.id}`}>{c.name}</RowLink>
                </Td>
                <Td className="max-w-md truncate text-zinc-500">{c.def}</Td>
                <Td className="tabular text-right">{c.indicators.length}</Td>
                <Td className="tabular text-right">{MATRIX_TOOLS.filter((t) => weights[t][c.id] > 0).length}</Td>
                <Td>
                  <Badge tone="ok" dot>
                    Active
                  </Badge>
                </Td>
              </Tr>
            ))}
            <Tr>
              <Td className="whitespace-nowrap text-zinc-500">
                <span className="mr-2 font-mono text-xs">CF</span>Customer Focus
              </Td>
              <Td className="text-zinc-500">Retired in v2. Kept for historical reports.</Td>
              <Td className="tabular text-right text-zinc-500">3</Td>
              <Td className="tabular text-right text-zinc-500">0</Td>
              <Td>
                <Badge tone="outline">Retired</Badge>
              </Td>
            </Tr>
          </tbody>
        </Table>
      </Panel>
    </>
  );
}
