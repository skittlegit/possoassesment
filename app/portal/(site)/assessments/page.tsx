"use client";

import { ToolRow } from "@/components/portal-bits";
import { useApp } from "@/components/providers";
import { PageHeader, Panel, Section } from "@/components/ui";
import { TOOLS, type ToolStatus } from "@/lib/data";

const GROUPS: [string, string, ToolStatus[]][] = [
  ["In progress", "Resume these first; the timer may still be running.", ["progress"]],
  ["To do", "Take these in any order, one sitting each.", ["todo", "book", "locked"]],
  ["Scheduled", "Live sessions with a role-player or assessor.", ["scheduled"]],
  ["Completed", "Results are shared after the assessment closes.", ["done"]],
];

export default function Assessments() {
  const { tools } = useApp();
  const list = TOOLS.map((t) => ({ ...t, ...tools[t.id] }));
  return (
    <>
      <PageHeader title="Assessments" description="Eleven tools across three phases. Open one to see how it works, how long it takes and how it's scored before you begin." />
      {GROUPS.map(([g, note, sts]) => {
        const items = list.filter((t) => sts.includes(t.status));
        if (!items.length) return null;
        return (
          <Section key={g} title={g} description={note} actions={<span className="font-mono text-xs text-zinc-500">{items.length}</span>}>
            <Panel className="divide-y divide-zinc-100">
              {items.map((t) => (
                <ToolRow key={t.id} t={t} status={t.status} when={t.when} />
              ))}
            </Panel>
          </Section>
        );
      })}
    </>
  );
}
