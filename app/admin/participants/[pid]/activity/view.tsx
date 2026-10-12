"use client";

import { Panel } from "@/components/ui";
import { member } from "@/lib/org";

export function ParticipantActivity({ pid }: { pid: string }) {
  const m = member(pid)!;
  const first = m.name.split(" ")[0];
  const events: [string, string, string][] =
    m.status === "invited"
      ? [["8 Oct, 16:40", "System", `Invitation scheduled for ${first}`]]
      : [
          ["12 Oct, 17:22", "Meera Iyer", "Agreed rating saved · Leading People 3.0"],
          ["9 Oct, 15:48", "Meera Iyer", "BEI scored · 4 competencies"],
          ["2 Oct, 16:12", first, "Submitted In-Basket Exercise"],
          ["1 Oct, 11:38", first, "Submitted Business Case Study"],
          ["30 Sep, 10:05", first, "Booked BEI · Fri 9 Oct, 15:00"],
          ["28 Sep, 09:14", first, "Signed in and gave consent"],
          ["28 Sep, 09:00", "System", "Invitation delivered"],
        ];
  return (
    <Panel className="max-w-3xl divide-y divide-zinc-100">
      {events.map(([t, who, what]) => (
        <div key={t} className="grid grid-cols-[120px_1fr] gap-4 px-4 py-3 text-[13.5px]">
          <span className="font-mono text-xs text-zinc-400">{t}</span>
          <span>
            <span className="font-medium">{who}</span> <span className="text-zinc-600">· {what}</span>
          </span>
        </div>
      ))}
    </Panel>
  );
}
