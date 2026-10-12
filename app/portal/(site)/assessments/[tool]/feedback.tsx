"use client";

import { Mic, Plus, Send, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/components/providers";
import { Avatar, Badge, Button, Callout, cn, Field, Input, Metrics, Modal, PageHeader, Panel, PanelHeader, Select, Table, Tabs, Td, Th, ToolIcon, Tr } from "@/components/ui";

const RATERS: [string, string, boolean][] = [
  ["Suresh Pillai", "Manager", true],
  ["Deepa Krishnan", "Peer", true],
  ["Imran Shaikh", "Peer", true],
  ["Ravi Shekhar", "Direct report", true],
  ["Nisha George", "Direct report", false],
  ["Anil Varghese", "Peer", false],
  ["Priyanka Das", "Direct report", false],
];
const SELF_Q = [
  ["Leading People", "I give my team clear expectations and regular feedback."],
  ["Leading People", "I address performance issues early."],
  ["Stakeholder Management", "I share bad news with stakeholders early, with options."],
  ["Drive for Results", "I follow through until outcomes are delivered."],
];
const SCALE = ["Rarely", "Sometimes", "Often", "Usually", "Always"];

export function FeedbackDetail() {
  const { toast } = useApp();
  const [tab, setTab] = useState<"raters" | "self">("raters");
  const [add, setAdd] = useState(false);
  const [self, setSelf] = useState<Record<number, number>>({});
  const done = RATERS.filter((r) => r[2]).length;

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Assessments", href: "/portal/assessments" }, { label: "360° feedback" }]}
        leading={<ToolIcon name="target" size="lg" />}
        title="360° feedback"
        description="Your raters answer 32 short questions about how you work. Answers stay anonymous; you'll only see grouped results."
        meta={
          <>
            <Badge tone="accent" dot>
              In progress
            </Badge>
            <span>Closes 8 Oct</span>
          </>
        }
        actions={
          <Button variant="primary" icon={Plus} onClick={() => setAdd(true)}>
            Add rater
          </Button>
        }
      />
      <Metrics
        className="mb-8"
        items={[
          { label: "Raters responded", value: `${done}/${RATERS.length}` },
          { label: "Pending", value: RATERS.length - done, hint: "invited 29 Sep" },
          { label: "Self-assessment", value: "0/32", hint: "not started" },
        ]}
      />
      <Tabs
        value={tab}
        onChange={setTab}
        options={[
          { value: "raters", label: "My raters" },
          { value: "self", label: "Self-assessment" },
        ]}
      />
      {tab === "raters" ? (
        <div className="grid items-start gap-6 xl:grid-cols-[1.6fr_1fr]">
          <Panel>
            <PanelHeader
              title="Raters"
              actions={
                <Button size="sm" icon={Send} onClick={() => toast("Reminder sent to 3 raters")}>
                  Remind pending
                </Button>
              }
            />
            <Table>
              <thead>
                <tr>
                  <Th>Name</Th>
                  <Th>Relationship</Th>
                  <Th>Status</Th>
                </tr>
              </thead>
              <tbody>
                {RATERS.map(([n, r, d]) => (
                  <Tr key={n}>
                    <Td>
                      <div className="flex items-center gap-2.5">
                        <Avatar initials={n.split(" ").map((x) => x[0]).join("")} size="sm" />
                        <span className="font-medium">{n}</span>
                      </div>
                    </Td>
                    <Td className="text-zinc-600">{r}</Td>
                    <Td>{d ? <Badge tone="ok" dot>Responded</Badge> : <Badge tone="warn" dot>Invited</Badge>}</Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          </Panel>
          <div className="flex flex-col gap-6">
            <Panel>
              <PanelHeader title="Requirements" />
              <div className="divide-y divide-zinc-100">
                {[
                  ["Manager", "1/1"],
                  ["Peers", "3/3"],
                  ["Direct reports", "3/3"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center px-4 py-2.5 text-[13.5px]">
                    {k}
                    <span className="ml-auto font-mono text-xs text-zinc-500">{v} nominated</span>
                  </div>
                ))}
              </div>
            </Panel>
            <Callout icon={ShieldCheck}>Peer and direct-report answers are only shown when at least 3 people in that group respond.</Callout>
          </div>
        </div>
      ) : (
        <Panel className="max-w-3xl">
          <PanelHeader title="Questions 1–4 of 32" />
          <div className="divide-y divide-zinc-100">
            {SELF_Q.map(([c, q], i) => (
              <div key={i} className="px-4 py-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-400">{c}</div>
                <div className="mt-1 text-[14px] font-medium">{q}</div>
                <div className="mt-3 grid grid-cols-5 overflow-hidden rounded-md border border-zinc-200">
                  {SCALE.map((l, j) => (
                    <button key={l} onClick={() => setSelf((s) => ({ ...s, [i]: j }))} className={cn("h-9 text-[12.5px] transition", j > 0 && "border-l border-zinc-200", self[i] === j ? "bg-zinc-900 text-white" : "text-zinc-600 hover:bg-zinc-50")}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="px-4 py-4">
              <Field label="Prefer to talk? (optional)">
                <div className="flex items-center gap-3">
                  <Button size="sm" icon={Mic} onClick={() => toast("Recording… tap again to stop")}>
                    Record
                  </Button>
                  <span className="text-[13px] text-zinc-500">What is one thing you&apos;d like to get better at?</span>
                </div>
              </Field>
            </div>
          </div>
          <div className="flex justify-end gap-2 border-t border-zinc-100 px-4 py-3">
            <Button size="sm" onClick={() => toast("Saved")}>
              Save
            </Button>
            <Button size="sm" variant="primary" onClick={() => toast("Next page")}>
              Next
            </Button>
          </div>
        </Panel>
      )}
      <Modal
        open={add}
        onClose={() => setAdd(false)}
        title="Add a rater"
        description="New raters need approval from your programme team before they're invited."
        footer={
          <>
            <Button onClick={() => setAdd(false)}>Cancel</Button>
            <Button
              variant="primary"
              onClick={() => {
                setAdd(false);
                toast("Sent for approval");
              }}
            >
              Submit for approval
            </Button>
          </>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name">
            <Input placeholder="Full name" />
          </Field>
          <Field label="Work email">
            <Input placeholder="name@deloitte.com" />
          </Field>
          <Field label="Relationship" className="sm:col-span-2">
            <Select>
              <option>Peer</option>
              <option>Direct report</option>
              <option>Manager</option>
              <option>Other stakeholder</option>
            </Select>
          </Field>
        </div>
      </Modal>
    </>
  );
}
