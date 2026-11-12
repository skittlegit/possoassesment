"use client";

import { Plus, Search } from "lucide-react";
import { useState } from "react";
import { ClientMark } from "@/components/domain";
import { useApp } from "@/components/providers";
import { Badge, Button, EmptyState, Field, Input, Modal, PageHeader, Panel, RowLink, Select, Table, Td, Th, Tr } from "@/components/ui";
import { CLIENTS, ENGAGEMENTS, ROSTERS } from "@/lib/org";

export default function Clients() {
  const { toast } = useApp();
  const [q, setQ] = useState("");
  const [add, setAdd] = useState(false);
  const rows = CLIENTS.filter((c) => (c.name + c.industry).toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <PageHeader
        title="Clients"
        description="Each client is a tenant with its own portal, branding, roles and data rules."
        actions={
          <Button variant="primary" icon={Plus} onClick={() => setAdd(true)}>
            Add client
          </Button>
        }
      />
      <div className="mb-3 flex items-center gap-2">
        <div className="relative w-72">
          <Search className="absolute left-2.5 top-2.5 size-4 text-zinc-400" />
          <Input className="pl-8" placeholder="Filter clients" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <span className="ml-auto font-mono text-xs text-zinc-500">{rows.length} clients</span>
      </div>
      <Panel>
        <Table minWidth={820}>
          <thead>
            <tr>
              <Th>Client</Th>
              <Th>Status</Th>
              <Th>Engagements</Th>
              <Th>Participants</Th>
              <Th>Framework</Th>
              <Th>Sponsor</Th>
              <Th>Since</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => {
              const engs = ENGAGEMENTS.filter((e) => e.client === c.id);
              const live = engs.filter((e) => e.stage !== "closed").length;
              const people = engs.reduce((a, e) => a + e.n, 0);
              return (
                <Tr key={c.id} href={`/admin/clients/${c.id}`}>
                  <Td>
                    <div className="flex items-center gap-3">
                      <ClientMark id={c.id} />
                      <div>
                        <RowLink href={`/admin/clients/${c.id}`}>{c.name}</RowLink>
                        <div className="text-xs text-zinc-500">{c.industry}</div>
                      </div>
                    </div>
                  </Td>
                  <Td>
                    <Badge tone={c.status === "Active" ? "ok" : "warn"} dot>
                      {c.status}
                    </Badge>
                  </Td>
                  <Td className="tabular">
                    {engs.length} <span className="text-zinc-500">· {live} active</span>
                  </Td>
                  <Td className="tabular">{people || ROSTERS[engs[0]?.id]?.length || 0}</Td>
                  <Td className="text-zinc-600">{c.framework}</Td>
                  <Td>
                    <div className="text-[13px]">{c.contact}</div>
                    <div className="text-xs text-zinc-500">{c.contactRole}</div>
                  </Td>
                  <Td className="whitespace-nowrap text-zinc-500">{c.since}</Td>
                </Tr>
              );
            })}
          </tbody>
        </Table>
        {rows.length === 0 && (
          <EmptyState icon={Search} title="No clients match">
            Try a different name or industry.
          </EmptyState>
        )}
      </Panel>

      <Modal
        open={add}
        onClose={() => setAdd(false)}
        title="Add client"
        description="Creates a tenant with its own subdomain. You can configure branding and roles next."
        footer={
          <>
            <Button onClick={() => setAdd(false)}>Cancel</Button>
            <Button
              variant="primary"
              onClick={() => {
                setAdd(false);
                toast("Client created. Invite their sponsor next.");
              }}
            >
              Create client
            </Button>
          </>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Legal name" className="sm:col-span-2">
            <Input placeholder="e.g. Asterix Energy Ltd" />
          </Field>
          <Field label="Industry">
            <Input placeholder="Energy" />
          </Field>
          <Field label="Data region">
            <Select>
              <option>India · Mumbai</option>
              <option>EU · Frankfurt</option>
              <option>US · Virginia</option>
            </Select>
          </Field>
          <Field label="Portal subdomain" className="sm:col-span-2" hint="Participants sign in here.">
            <div className="flex">
              <Input className="rounded-r-none" placeholder="asterix" />
              <span className="flex h-9 items-center whitespace-nowrap rounded-r-md border border-l-0 border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-500">.assess.possobuild.ai</span>
            </div>
          </Field>
          <Field label="Competency framework" className="sm:col-span-2">
            <Select>
              <option>PossoBuild Core Leadership (6)</option>
              <option>Upload client framework…</option>
            </Select>
          </Field>
        </div>
      </Modal>
    </>
  );
}
