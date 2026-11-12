"use client";

import { ArrowRight, BellRing, CalendarPlus, Check, Download, FileSpreadsheet, Plus, Search, Send, Tag, Upload, UserRound, UserX } from "lucide-react";
import { useMemo, useState } from "react";
import { ParticipantStatus } from "@/components/domain";
import { useApp } from "@/components/providers";
import { Avatar, Badge, Button, cn, EmptyState, Field, Input, Menu, MenuItem, Modal, Panel, Progress, RowActions, RowLink, Select, Table, Td, Th, Tr } from "@/components/ui";
import { ROSTERS, type Member } from "@/lib/org";

function BulkUpload({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { toast } = useApp();
  const [step, setStep] = useState(1);
  const [allowed, setAllowed] = useState(false);
  const close = () => {
    onClose();
    setTimeout(() => setStep(1), 200);
  };
  return (
    <Modal
      open={open}
      onClose={close}
      title="Import participants"
      description={["Upload a file", "Match columns to fields", "Fix problems before importing", "Done"][step - 1]}
      width={680}
      footer={
        step < 4 ? (
          <>
            <Button onClick={() => (step === 1 ? close() : setStep(step - 1))}>{step === 1 ? "Cancel" : "Back"}</Button>
            <Button variant="primary" onClick={() => setStep(step + 1)}>
              {["", "Continue", "Validate", "Import 31 participants"][step]}
            </Button>
          </>
        ) : (
          <Button
            variant="primary"
            onClick={() => {
              close();
              toast("Import complete");
            }}
          >
            Done
          </Button>
        )
      }
    >
      <div className="mb-5 flex gap-1.5">
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className={cn("h-1 flex-1 rounded-full", n <= step ? "bg-accent" : "bg-zinc-200")} />
        ))}
      </div>
      {step === 1 && (
        <>
          <div className="rounded-lg border-2 border-dashed border-zinc-200 bg-zinc-50/50 p-8 text-center">
            <Upload className="mx-auto size-5 text-zinc-400" />
            <p className="mt-2 font-medium">Drop a CSV or Excel file</p>
            <p className="text-[13px] text-zinc-500">or browse · download the template</p>
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-lg border border-zinc-200 px-3.5 py-3">
            <FileSpreadsheet className="size-5 text-emerald-600" />
            <div className="flex-1">
              <div className="text-[13.5px] font-medium">cohort4_participants.csv</div>
              <div className="text-xs text-zinc-500">32 rows · 7 columns</div>
            </div>
            <Badge tone="ok">Ready</Badge>
          </div>
        </>
      )}
      {step === 2 && (
        <div className="divide-y divide-zinc-100">
          {[
            ["Employee Name", "Full name", true],
            ["Official Email", "Email", true],
            ["Dept", "Function", true],
            ["Base Location", "Location", true],
            ["Grade", "Level", false],
            ["Mobile", "Phone (SMS reminders)", true],
            ["Manager Email", "360 manager rater", false],
          ].map(([a, b, ok]) => (
            <div key={a as string} className="grid grid-cols-[1fr_20px_1fr_80px] items-center gap-3 py-2">
              <span className="font-mono text-[12.5px]">{a}</span>
              <ArrowRight className="size-3.5 text-zinc-400" />
              <Select defaultValue={b as string}>
                <option>{b}</option>
                <option>Don&apos;t import</option>
              </Select>
              {ok ? <Badge tone="ok">Matched</Badge> : <Badge tone="warn">Review</Badge>}
            </div>
          ))}
        </div>
      )}
      {step === 3 && (
        <>
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge tone="ok" dot>
              29 valid
            </Badge>
            <Badge tone="bad" dot>
              2 need fixing
            </Badge>
            <Badge tone="outline">1 duplicate skipped</Badge>
          </div>
          <div className="divide-y divide-zinc-100 rounded-lg border border-zinc-200 text-[13px]">
            <div className="flex items-center gap-3 px-3 py-2">
              <span className="w-8 font-mono text-xs text-zinc-500">12</span>
              <span className="flex-1">Karan Malhotra · email missing</span>
              <Input className="h-8 w-48" placeholder="Add email" aria-label="Email for Karan Malhotra" />
            </div>
            <div className="flex items-center gap-3 px-3 py-2">
              <span className="w-8 font-mono text-xs text-zinc-500">27</span>
              <span className="flex-1">Ayesha Khan · unexpected email domain</span>
              {allowed ? (
                <Badge tone="ok">
                  <Check className="size-3" /> Allowed
                </Badge>
              ) : (
                <Button size="sm" onClick={() => setAllowed(true)}>
                  Allow
                </Button>
              )}
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-zinc-500">
              <span className="w-8 font-mono text-xs text-zinc-500">31</span>
              <span className="flex-1">Rohan Mehta · already in this cohort</span>
              Skipped
            </div>
          </div>
        </>
      )}
      {step === 4 && (
        <div className="py-6 text-center">
          <div className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-50 text-emerald-600">
            <Check className="size-6" strokeWidth={2.5} />
          </div>
          <h3 className="mt-4 text-lg font-semibold">31 participants imported</h3>
          <p className="mt-1 text-[13.5px] text-zinc-500">Invitations go out on the date set in Communications.</p>
        </div>
      )}
    </Modal>
  );
}

export function EngagementParticipants({ eng }: { eng: string }) {
  const { toast } = useApp();
  const [added, setAdded] = useState<Member[]>([]);
  const [removed, setRemoved] = useState<Set<string>>(new Set());
  const [adding, setAdding] = useState(false);
  const [confirmOff, setConfirmOff] = useState<string[] | null>(null);
  const roster = [...ROSTERS[eng], ...added].filter((p) => !removed.has(p.id));
  const [q, setQ] = useState("");
  const [fn, setFn] = useState("");
  const [st, setSt] = useState("");
  const [sel, setSel] = useState<Set<string>>(new Set());
  // Changing a filter clears the selection, so bulk actions only ever apply to rows that are on screen.
  const filter = (apply: () => void) => {
    apply();
    setSel(new Set());
  };
  const [bulk, setBulk] = useState(false);
  const fns = useMemo(() => [...new Set(ROSTERS[eng].map((p) => p.fn))], [eng]);
  const rows = roster.filter((p) => (!q || (p.name + p.email).toLowerCase().includes(q.toLowerCase())) && (!fn || p.fn === fn) && (!st || p.status === st));
  const allShown = rows.length > 0 && rows.every((p) => sel.has(p.id));
  const toggleAll = (on: boolean) => setSel(on ? new Set(rows.map((p) => p.id)) : new Set());
  const toggle = (id: string) =>
    setSel((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="relative w-64">
          <Search className="absolute left-2.5 top-2.5 size-4 text-zinc-400" />
          <Input className="pl-8" placeholder="Search name or email" aria-label="Search name or email" value={q} onChange={(e) => filter(() => setQ(e.target.value))} />
        </div>
        <Select className="w-40" aria-label="Function" value={fn} onChange={(e) => filter(() => setFn(e.target.value))}>
          <option value="">All functions</option>
          {fns.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </Select>
        <Select className="w-36" aria-label="Status" value={st} onChange={(e) => filter(() => setSt(e.target.value))}>
          <option value="">All statuses</option>
          <option value="complete">Completed</option>
          <option value="progress">In progress</option>
          <option value="overdue">Overdue</option>
          <option value="invited">Invited</option>
        </Select>
        <div className="ml-auto flex items-center gap-2">
          {sel.size > 0 ? (
            <>
              <span className="font-mono text-xs text-zinc-500">{sel.size} selected</span>
              <Button size="sm" icon={Send} onClick={() => toast(`Reminder sent to ${sel.size} participants`)}>
                Remind
              </Button>
              <Menu
                width={190}
                trigger={() => (
                  <Button size="sm" icon={Tag}>
                    Tag
                  </Button>
                )}
              >
                {(close) =>
                  ["High-potential", "BU nominated", "Needs adjustment"].map((t) => (
                    <MenuItem
                      key={t}
                      onClick={() => {
                        close();
                        toast(`Tagged ${sel.size} as ${t}`);
                        setSel(new Set());
                      }}
                    >
                      {t}
                    </MenuItem>
                  ))
                }
              </Menu>
              <Button size="sm" variant="danger" onClick={() => setConfirmOff([...sel])}>
                Deactivate
              </Button>
            </>
          ) : (
            <>
              <Button size="sm" icon={Download} onClick={() => toast(`Exported ${rows.length} rows`)}>
                Export
              </Button>
              <Button size="sm" icon={Plus} onClick={() => setAdding(true)}>
                Add
              </Button>
              <Button size="sm" variant="primary" icon={Upload} onClick={() => setBulk(true)}>
                Import
              </Button>
            </>
          )}
        </div>
      </div>
      <Panel>
        {/* The header row is hidden when the table turns into cards on phones, so select-all moves here. */}
        <label className="flex items-center gap-2.5 border-b border-zinc-100 px-4 py-3 text-[13px] text-zinc-600 sm:hidden">
          <input type="checkbox" className="size-4" checked={allShown} onChange={(e) => toggleAll(e.target.checked)} />
          Select all
        </label>
        <Table minWidth={920}>
          <thead>
            <tr>
              <Th className="w-10">
                <label className="-m-1.5 inline-grid p-1.5">
                  <input type="checkbox" aria-label="Select all" className="size-4" checked={allShown} onChange={(e) => toggleAll(e.target.checked)} />
                </label>
              </Th>
              <Th>Participant</Th>
              <Th>Function</Th>
              <Th>Location</Th>
              <Th>Tags</Th>
              <Th className="w-40">Progress</Th>
              <Th>Status</Th>
              <Th className="text-right">Overall</Th>
              <Th className="w-10" />
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <Tr key={p.id} href={p.id.startsWith("NEW-") ? undefined : `/admin/participants/${p.id}`}>
                <Td>
                  <label className="-m-1.5 inline-grid p-1.5">
                    <input type="checkbox" aria-label={`Select ${p.name}`} className="size-4" checked={sel.has(p.id)} onChange={() => toggle(p.id)} />
                  </label>
                </Td>
                <Td>
                  <div className="flex items-center gap-2.5">
                    <Avatar initials={p.initials} size="sm" />
                    <div>
                      {p.id.startsWith("NEW-") ? <span className="font-medium">{p.name}</span> : <RowLink href={`/admin/participants/${p.id}`}>{p.name}</RowLink>}
                      <div className="text-xs text-zinc-500">{p.email}</div>
                    </div>
                  </div>
                </Td>
                <Td className="text-zinc-600">{p.fn}</Td>
                <Td className="text-zinc-600">{p.loc}</Td>
                <Td>{p.hipo ? <Badge tone="accent">High-potential</Badge> : <Badge tone="outline">BU nominated</Badge>}</Td>
                <Td>
                  <div className="flex items-center gap-2">
                    <Progress value={p.prog} tone={p.prog === 100 ? "ok" : p.status === "overdue" ? "warn" : "accent"} className="flex-1" />
                    <span className="tabular w-9 text-right font-mono text-xs text-zinc-500">{p.prog}%</span>
                  </div>
                </Td>
                <Td>
                  <ParticipantStatus status={p.status} />
                </Td>
                <Td className="tabular text-right font-medium">{p.overall == null ? <span className="text-zinc-300">—</span> : p.overall.toFixed(2)}</Td>
                <Td>
                  <RowActions
                    items={[
                      ...(p.id.startsWith("NEW-") ? [] : [{ label: "Open profile", icon: UserRound, href: `/admin/participants/${p.id}` }]),
                      { label: p.status === "invited" ? "Resend invitation" : "Send reminder", icon: BellRing, onClick: () => toast(`${p.status === "invited" ? "Invitation" : "Reminder"} sent to ${p.name}`) },
                      { label: "Extend deadline", icon: CalendarPlus, onClick: () => toast(`${p.name}'s deadline extended by 48 hours`) },
                      { label: "Deactivate", icon: UserX, danger: true, onClick: () => setConfirmOff([p.id]) },
                    ]}
                  />
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
        {rows.length === 0 && (
          <EmptyState icon={Search} title="No participants match">
            Try a different name or clear the filters.
          </EmptyState>
        )}
      </Panel>
      <BulkUpload open={bulk} onClose={() => setBulk(false)} />
      <AddParticipant
        open={adding}
        onClose={() => setAdding(false)}
        onAdd={(m) => {
          setAdded((a) => [...a, { ...ROSTERS[eng][0], ...m, id: `NEW-${a.length + 1}`, status: "invited", prog: 0, overall: null, hipo: false }]);
          toast(`${m.name} added. Their invitation goes out with the next batch.`);
        }}
      />
      <Modal
        open={confirmOff !== null}
        onClose={() => setConfirmOff(null)}
        title={confirmOff?.length === 1 ? `Deactivate ${roster.find((p) => p.id === confirmOff[0])?.name ?? "participant"}?` : `Deactivate ${confirmOff?.length} participants?`}
        description="They lose portal access straight away. Responses and scores are kept for the audit trail, and you can reactivate them later."
        footer={
          <>
            <Button onClick={() => setConfirmOff(null)}>Cancel</Button>
            <Button
              variant="danger"
              onClick={() => {
                setRemoved((r) => new Set([...r, ...(confirmOff ?? [])]));
                toast(confirmOff?.length === 1 ? "Participant deactivated" : `${confirmOff?.length} participants deactivated`);
                setSel(new Set());
                setConfirmOff(null);
              }}
            >
              Deactivate
            </Button>
          </>
        }
      >
        <p className="text-[13.5px] text-zinc-600">Nothing is deleted.</p>
      </Modal>
    </>
  );
}

function AddParticipant({ open, onClose, onAdd }: { open: boolean; onClose: () => void; onAdd: (m: Pick<Member, "name" | "initials" | "email" | "fn" | "loc">) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [fn, setFn] = useState("Operations");
  const [loc, setLoc] = useState("Hyderabad");
  const valid = name.trim().length > 1 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim());
  const close = () => {
    onClose();
    setName("");
    setEmail("");
  };
  return (
    <Modal
      open={open}
      onClose={close}
      title="Add a participant"
      description="For one-off additions. Use Import for a whole cohort."
      footer={
        <>
          <Button onClick={close}>Cancel</Button>
          <Button
            variant="primary"
            disabled={!valid}
            onClick={() => {
              const n = name.trim();
              onAdd({ name: n, initials: n.split(/\s+/).map((x) => x[0]).join("").slice(0, 2).toUpperCase(), email: email.trim(), fn, loc });
              close();
            }}
          >
            Add participant
          </Button>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Neha Verma" autoFocus />
        </Field>
        <Field label="Work email">
          <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" />
        </Field>
        <Field label="Function">
          <Select value={fn} onChange={(e) => setFn(e.target.value)}>
            {["Operations", "Sales", "Finance", "Projects", "HR", "Supply Chain", "Quality"].map((f) => (
              <option key={f}>{f}</option>
            ))}
          </Select>
        </Field>
        <Field label="Location">
          <Select value={loc} onChange={(e) => setLoc(e.target.value)}>
            {["Hyderabad", "Bengaluru", "Mumbai", "Pune", "Chennai", "Delhi NCR"].map((l) => (
              <option key={l}>{l}</option>
            ))}
          </Select>
        </Field>
      </div>
    </Modal>
  );
}
