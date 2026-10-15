"use client";

import { ArrowRightLeft, CalendarOff, CalendarCheck, UserCog, UserPlus, UserX } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/components/providers";
import { Avatar, Badge, Button, Field, Input, Metrics, Modal, PageHeader, Panel, Progress, RowActions, Select, Table, Td, Th, Tr, type Tone } from "@/components/ui";
import { TEAM, type Staff } from "@/lib/org";

const STATUS: Record<Staff["status"], Tone> = { Available: "ok", "In session": "info", "On leave": "neutral" };

export default function Team() {
  const { toast } = useApp();
  const [invite, setInvite] = useState(false);
  const [status, setStatus] = useState<Record<string, Staff["status"]>>({});
  const [removed, setRemoved] = useState<string[]>([]);
  const assessors = TEAM.filter((t) => t.access === "Assessor");

  return (
    <>
      <PageHeader
        title="Team"
        description="Consultants, assessors and role-players. Workload counts open scoring items across all engagements."
        actions={
          <Button variant="primary" icon={UserPlus} onClick={() => setInvite(true)}>
            Invite member
          </Button>
        }
      />
      <Metrics
        className="mb-10"
        items={[
          { label: "Members", value: TEAM.length },
          { label: "Assessors", value: assessors.length, hint: "1 on leave" },
          { label: "Open scoring items", value: TEAM.reduce((a, t) => a + t.load, 0) },
          { label: "Live sessions this week", value: 18 },
        ]}
      />
      <Panel>
        <Table minWidth={860}>
          <thead>
            <tr>
              <Th>Member</Th>
              <Th>Role</Th>
              <Th>Access</Th>
              <Th>Certified for</Th>
              <Th className="w-44">Workload</Th>
              <Th>Status</Th>
              <Th className="w-10" />
            </tr>
          </thead>
          <tbody>
            {TEAM.filter((t) => !removed.includes(t.id)).map((t) => ({ ...t, status: status[t.id] ?? t.status })).map((t) => (
              <Tr key={t.id}>
                <Td>
                  <div className="flex items-center gap-2.5">
                    <Avatar initials={t.initials} size="sm" />
                    <div>
                      <div className="font-medium">{t.name}</div>
                      <div className="text-xs text-zinc-500">{t.email}</div>
                    </div>
                  </div>
                </Td>
                <Td className="text-zinc-600">{t.role}</Td>
                <Td>
                  <Badge tone="outline">{t.access}</Badge>
                </Td>
                <Td>
                  <div className="flex flex-wrap gap-1">
                    {t.skills.map((s) => (
                      <Badge key={s} tone="neutral">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </Td>
                <Td>
                  {t.access === "Admin" || t.access === "Coordinator" ? (
                    <span className="text-zinc-300">—</span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Progress value={(t.load / 10) * 100} tone={t.load >= 8 ? "warn" : "accent"} className="flex-1" />
                      <span className="tabular w-16 text-right font-mono text-xs text-zinc-500">{t.load} items</span>
                    </div>
                  )}
                </Td>
                <Td>
                  <Badge tone={STATUS[t.status]} dot>
                    {t.status}
                  </Badge>
                </Td>
                <Td>
                  <RowActions
                    items={[
                      { label: "Change access", icon: UserCog, onClick: () => toast(`Access for ${t.name} updated`) },
                      ...(t.load > 0 ? [{ label: "Reassign open items", icon: ArrowRightLeft, onClick: () => toast(`${t.load} items moved to the shared queue`) }] : []),
                      t.status === "On leave"
                        ? { label: "Mark available", icon: CalendarCheck, onClick: () => setStatus((x) => ({ ...x, [t.id]: "Available" })) }
                        : { label: "Mark on leave", icon: CalendarOff, onClick: () => setStatus((x) => ({ ...x, [t.id]: "On leave" })) },
                      ...(t.id === "priya"
                        ? []
                        : [
                            {
                              label: "Remove from team",
                              icon: UserX,
                              danger: true,
                              onClick: () => {
                                setRemoved((x) => [...x, t.id]);
                                toast(`${t.name} removed. Their scores stay on record.`);
                              },
                            },
                          ]),
                    ]}
                  />
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </Panel>
      <Modal
        open={invite}
        onClose={() => setInvite(false)}
        title="Invite a team member"
        footer={
          <>
            <Button onClick={() => setInvite(false)}>Cancel</Button>
            <Button
              variant="primary"
              onClick={() => {
                setInvite(false);
                toast("Invitation sent");
              }}
            >
              Send invite
            </Button>
          </>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name">
            <Input placeholder="Full name" />
          </Field>
          <Field label="Email">
            <Input placeholder="name@possobuild.ai" />
          </Field>
          <Field label="Access">
            <Select>
              <option>Assessor</option>
              <option>Role-player</option>
              <option>Coordinator</option>
              <option>Admin</option>
            </Select>
          </Field>
          <Field label="Certified for">
            <Select>
              <option>BEI</option>
              <option>Role play</option>
              <option>Case study</option>
            </Select>
          </Field>
        </div>
        <p className="mt-4 text-xs text-zinc-500">Assessors must set up 2-step verification before they can open responses.</p>
      </Modal>
    </>
  );
}
