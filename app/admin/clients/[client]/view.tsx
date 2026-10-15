"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ActivityFeed, StageBadge } from "@/components/domain";
import { Avatar, Button, DescriptionList, Metrics, Panel, PanelHeader, Section } from "@/components/ui";
import { ACTIVITY, client, ENGAGEMENTS } from "@/lib/org";

export function ClientOverview({ id }: { id: string }) {
  const c = client(id)!;
  const engs = ENGAGEMENTS.filter((e) => e.client === id);
  const people = engs.reduce((a, e) => a + e.n, 0);
  const done = engs.reduce((a, e) => a + e.done, 0);

  return (
    <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <div>
        <Metrics
          className="mb-10"
          items={[
            { label: "Engagements", value: engs.length, hint: `${engs.filter((e) => e.stage !== "closed").length} active` },
            { label: "Participants", value: people, hint: "all time" },
            { label: "Completion", value: people ? `${Math.round((done / people) * 100)}%` : "—", hint: "across engagements" },
            { label: "Reports released", value: engs.filter((e) => e.stage === "closed").reduce((a, e) => a + e.n, 0) },
          ]}
        />
        <Section title="Engagements" actions={<Button size="sm" variant="ghost" href={`/admin/clients/${id}/engagements`} iconRight={ArrowUpRight}>All</Button>}>
          <Panel className="divide-y divide-zinc-100">
            {engs.map((e) => (
              <Link key={e.id} href={`/admin/engagements/${e.id}`} className="flex items-center gap-4 px-4 py-3.5 transition hover:bg-zinc-50">
                <div className="min-w-0 flex-1">
                  <div className="font-medium">
                    {e.name} · {e.cohort}
                  </div>
                  <div className="text-xs text-zinc-500">
                    {e.opens} – {e.closes} · {e.n} participants · lead {e.lead}
                  </div>
                </div>
                <StageBadge stage={e.stage} />
              </Link>
            ))}
          </Panel>
        </Section>
        <Section title="Recent activity">
          <Panel className="p-4">
            <ActivityFeed items={ACTIVITY.filter((a) => engs.some((e) => e.id === a.eng)).slice(0, 5)} />
          </Panel>
        </Section>
      </div>
      <div className="flex flex-col gap-6">
        <Panel>
          <PanelHeader title="Account" />
          <div className="px-4 py-1">
            <DescriptionList
              items={[
                ["Legal name", c.name],
                ["Industry", c.industry],
                ["Headquarters", c.hq],
                ["Client since", c.since],
                ["Data region", c.region],
                ["Framework", c.framework],
                ["Portal", <span key="d" className="break-all font-mono text-xs">{c.domain}</span>],
              ]}
            />
          </div>
        </Panel>
        <Panel>
          <PanelHeader title="Contacts" />
          {[
            [c.contact, c.contactRole, "Sponsor · client viewer"],
            ["Priya Shah", "Engagement Manager", "PossoBuild owner"],
          ].map(([n, r, k]) => (
            <div key={n} className="flex items-center gap-3 border-b border-zinc-100 px-4 py-3 last:border-0">
              <Avatar initials={n.replace("Dr. ", "").split(" ").map((x) => x[0]).join("")} size="sm" />
              <div className="flex-1">
                <div className="text-[13.5px] font-medium">{n}</div>
                <div className="text-xs text-zinc-500">{r}</div>
              </div>
              <span className="text-xs text-zinc-400">{k}</span>
            </div>
          ))}
        </Panel>
      </div>
    </div>
  );
}
