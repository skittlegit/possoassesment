"use client";

import { ExternalLink, Plus } from "lucide-react";
import { ClientMark } from "@/components/domain";
import { Badge, Button, PageHeader, TabNav } from "@/components/ui";
import { client, ENGAGEMENTS } from "@/lib/org";

export function ClientHeader({ id }: { id: string }) {
  const c = client(id)!;
  const base = `/admin/clients/${id}`;
  const count = ENGAGEMENTS.filter((e) => e.client === id).length;
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Clients", href: "/admin/clients" }, { label: c.name }]}
        leading={<ClientMark id={id} size="lg" />}
        title={c.name}
        meta={
          <>
            <Badge tone={c.status === "Active" ? "ok" : "warn"} dot>
              {c.status}
            </Badge>
            <span>{c.industry}</span>
            <span>{c.hq}</span>
            <span className="break-all font-mono text-xs">{c.domain}</span>
          </>
        }
        actions={
          <>
            <Button icon={ExternalLink} href="/portal/sign-in">
              Open portal
            </Button>
            <Button variant="primary" icon={Plus} href="/admin/engagements/new">
              New engagement
            </Button>
          </>
        }
      />
      <TabNav
        items={[
          { href: base, label: "Overview", exact: true },
          { href: `${base}/engagements`, label: "Engagements", count },
          { href: `${base}/branding`, label: "Branding" },
          { href: `${base}/access`, label: "Access & roles" },
          { href: `${base}/data`, label: "Data & privacy" },
        ]}
      />
    </>
  );
}
