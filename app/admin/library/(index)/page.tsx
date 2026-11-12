"use client";

import { Badge, Panel, RowLink, SourceBadge, Table, Td, Th, ToolIcon, Tr } from "@/components/ui";
import { TOOLS } from "@/lib/data";
import { TOOL_USAGE as USED } from "@/lib/org";



export default function ToolTemplates() {
  return (
    <Panel>
      <Table minWidth={820}>
        <thead>
          <tr>
            <Th>Template</Th>
            <Th>Type</Th>
            <Th>Scoring</Th>
            <Th>Delivery</Th>
            <Th>Version</Th>
            <Th className="text-right">Engagements</Th>
            <Th>Status</Th>
          </tr>
        </thead>
        <tbody>
          {TOOLS.map((t) => (
            <Tr key={t.id} href={`/admin/library/tools/${t.id}`}>
              <Td>
                <div className="flex items-center gap-2.5">
                  <ToolIcon name={t.icon} size="sm" />
                  <RowLink href={`/admin/library/tools/${t.id}`}>{t.name}</RowLink>
                </div>
              </Td>
              <Td className="text-zinc-600">{t.type}</Td>
              <Td>
                <SourceBadge src={t.src} />
              </Td>
              <Td className="text-zinc-500">{t.mode}</Td>
              <Td className="font-mono text-xs text-zinc-500">v{t.id === "inbasket" ? 3 : t.id === "case" ? 2 : 1}.0</Td>
              <Td className="tabular text-right">{USED[t.id]}</Td>
              <Td>
                <Badge tone="ok" dot>
                  Published
                </Badge>
              </Td>
            </Tr>
          ))}
          {["Group Discussion", "Career Profiler"].map((n) => (
            <Tr key={n}>
              <Td>
                <div className="flex items-center gap-2.5">
                  <ToolIcon name="users" size="sm" />
                  <span className="font-medium">{n}</span>
                </div>
              </Td>
              <Td className="text-zinc-600">{n === "Group Discussion" ? "Live, multi-party" : "Form"}</Td>
              <Td>{n === "Group Discussion" ? <SourceBadge src="assr" /> : <span className="text-xs text-zinc-500">Narrative only</span>}</Td>
              <Td className="text-zinc-500">{n === "Group Discussion" ? "Live, 4–6 participants" : "Self-paced"}</Td>
              <Td className="font-mono text-xs text-zinc-500">v0.3</Td>
              <Td className="tabular text-right">0</Td>
              <Td>
                <Badge tone="neutral" dot>
                  Draft
                </Badge>
              </Td>
            </Tr>
          ))}
        </tbody>
      </Table>
    </Panel>
  );
}
