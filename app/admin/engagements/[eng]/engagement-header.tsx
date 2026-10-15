"use client";

import { CalendarRange, Eye, Users } from "lucide-react";
import { ClientMark, StageBadge } from "@/components/domain";
import { useApp } from "@/components/providers";
import { Button, PageHeader, TabNav } from "@/components/ui";
import { client, engagement, ROSTERS } from "@/lib/org";

export function EngagementHeader({ id }: { id: string }) {
  const e = engagement(id)!;
  const c = client(e.client)!;
  const { toast } = useApp();
  const base = `/admin/engagements/${id}`;
  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Engagements", href: "/admin/engagements" },
          { label: c.short, href: `/admin/clients/${c.id}` },
          { label: `${e.name} · ${e.cohort}` },
        ]}
        docTitle={`${e.name} · ${e.cohort}`}
        title={
          <span className="flex flex-wrap items-center gap-3">
            {e.name}
            <span className="font-normal text-zinc-400">{e.cohort}</span>
          </span>
        }
        meta={
          <>
            <StageBadge stage={e.stage} />
            <span className="flex items-center gap-1.5">
              <ClientMark id={c.id} size="xs" />
              {c.name}
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarRange className="size-3.5" /> {e.opens} – {e.closes}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="size-3.5" /> {e.n} participants
            </span>
          </>
        }
        actions={
          <>
            <Button icon={Eye} href="/portal">
              Preview as participant
            </Button>
            <Button variant="primary" onClick={() => toast("Changes published")}>
              Publish changes
            </Button>
          </>
        }
      />
      <TabNav
        items={[
          { href: base, label: "Overview", exact: true },
          { href: `${base}/participants`, label: "Participants", count: ROSTERS[id].length },
          { href: `${base}/battery`, label: "Battery" },
          { href: `${base}/weights`, label: "Weights" },
          { href: `${base}/scoring`, label: "Scoring" },
          { href: `${base}/communications`, label: "Communications" },
          { href: `${base}/analytics`, label: "Analytics" },
          { href: `${base}/activity`, label: "Activity" },
        ]}
      />
    </>
  );
}
