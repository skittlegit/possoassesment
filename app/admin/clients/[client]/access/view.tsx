"use client";

import { Check, Minus, MoreHorizontal, Plus } from "lucide-react";
import { useApp } from "@/components/providers";
import { Avatar, Badge, Button, IconButton, Panel, Section, Table, Td, Th, Tr } from "@/components/ui";
import { client } from "@/lib/org";

const ROLES = ["Admin", "Assessor", "Role-player", "Participant", "Client viewer"];
const PERMS: [string, number[]][] = [
  ["Configure batteries & scoring", [1, 0, 0, 0, 0]],
  ["Manage participants & comms", [1, 0, 0, 0, 0]],
  ["Score responses", [1, 1, 0, 0, 0]],
  ["Join live sessions", [1, 1, 1, 1, 0]],
  ["View individual reports", [1, 1, 0, 0, 1]],
  ["View cohort dashboards", [1, 1, 0, 0, 1]],
  ["Export data", [1, 0, 0, 0, 0]],
  ["Access recordings", [1, 1, 0, 0, 0]],
];

export function Access({ id }: { id: string }) {
  const c = client(id)!;
  const { toast } = useApp();
  const people: [string, string, string, string][] = [
    ["Priya Shah", "Admin", "PossoBuild", "Owner"],
    ["Meera Iyer", "Assessor", "PossoBuild", "Lead"],
    ["Rahul Khanna", "Assessor", "PossoBuild", ""],
    ["Farah Siddiqui", "Assessor", "PossoBuild", ""],
    ["Arjun Menon", "Role-player", "PossoBuild", ""],
    [c.contact, "Client viewer", c.short, "Sponsor"],
  ];

  return (
    <>
      <Section
        title="People with access"
        description="Who can see this client's data. Client viewers only see released reports and dashboards."
        actions={
          <Button size="sm" variant="primary" icon={Plus} onClick={() => toast("Invite sent")}>
            Invite
          </Button>
        }
      >
        <Panel>
          <Table minWidth={620}>
            <thead>
              <tr>
                <Th>Name</Th>
                <Th>Role</Th>
                <Th>Organisation</Th>
                <Th>2-step</Th>
                <Th className="w-12" />
              </tr>
            </thead>
            <tbody>
              {people.map(([n, r, o, tag]) => (
                <Tr key={n}>
                  <Td>
                    <div className="flex items-center gap-2.5">
                      <Avatar initials={n.replace("Dr. ", "").split(" ").map((x) => x[0]).join("")} size="sm" />
                      <span className="font-medium">{n}</span>
                      {tag && <Badge tone="outline">{tag}</Badge>}
                    </div>
                  </Td>
                  <Td>{r}</Td>
                  <Td className="text-zinc-500">{o}</Td>
                  <Td>{r === "Client viewer" ? <span className="text-zinc-400">Optional</span> : <Badge tone="ok">Enforced</Badge>}</Td>
                  <Td>
                    <IconButton icon={MoreHorizontal} label="Actions" />
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
        </Panel>
      </Section>
      <Section title="Role permissions" description="Default permissions for this client. Custom roles inherit from the closest default.">
        <Panel>
          <Table minWidth={680}>
            <thead>
              <tr>
                <Th>Permission</Th>
                {ROLES.map((r) => (
                  <Th key={r} className="text-center">
                    {r}
                  </Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMS.map(([p, v]) => (
                <Tr key={p}>
                  <Td>{p}</Td>
                  {v.map((x, i) => (
                    <Td key={i} className="text-center">
                      {x ? <Check className="mx-auto size-4 text-zinc-900" /> : <Minus className="mx-auto size-4 text-zinc-200" />}
                    </Td>
                  ))}
                </Tr>
              ))}
            </tbody>
          </Table>
        </Panel>
      </Section>
    </>
  );
}
