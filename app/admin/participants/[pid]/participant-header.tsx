"use client";

import { Mail, Send } from "lucide-react";
import { ParticipantStatus } from "@/components/domain";
import { useApp } from "@/components/providers";
import { Avatar, Button, PageHeader, TabNav } from "@/components/ui";
import { client, engagement, member } from "@/lib/org";

export function ParticipantHeader({ id }: { id: string }) {
  const m = member(id)!;
  const e = engagement(m.eng)!;
  const c = client(m.client)!;
  const { toast } = useApp();
  const base = `/admin/participants/${id}`;
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Participants", href: "/admin/participants" },
          { label: `${c.short} · ${e.cohort}`, href: `/admin/engagements/${e.id}/participants` },
          { label: m.name },
        ]}
        leading={<Avatar initials={m.initials} size="xl" />}
        title={m.name}
        meta={
          <>
            <ParticipantStatus status={m.status} />
            <span className="font-mono text-xs">{m.id}</span>
            <span>{id === "P-1241" ? "Assistant Manager, Consulting" : m.fn}</span>
            <span>{m.loc}</span>
            <span>{m.email}</span>
          </>
        }
        actions={
          <>
            <Button icon={Mail} onClick={() => toast(`Email drafted to ${m.name}`)}>
              Message
            </Button>
            <Button variant="primary" icon={Send} onClick={() => toast("Reminder sent")}>
              Send reminder
            </Button>
          </>
        }
      />
      <TabNav
        items={[
          { href: base, label: "Overview", exact: true },
          { href: `${base}/report`, label: "Report" },
          { href: `${base}/activity`, label: "Activity" },
        ]}
      />
    </>
  );
}
