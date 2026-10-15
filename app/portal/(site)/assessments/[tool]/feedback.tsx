"use client";

import { Mic, Plus, Send, ShieldCheck, Square } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/components/providers";
import { Avatar, Badge, Button, Callout, cn, Field, Input, Metrics, Modal, PageHeader, Panel, PanelHeader, Progress, Select, Table, Tabs, Td, Th, ToolIcon, Tr } from "@/components/ui";

const RATERS: [string, string, boolean][] = [
  ["Suresh Pillai", "Manager", true],
  ["Deepa Krishnan", "Peer", true],
  ["Imran Shaikh", "Peer", true],
  ["Ravi Shekhar", "Direct report", true],
  ["Nisha George", "Direct report", false],
  ["Anil Varghese", "Peer", false],
  ["Priyanka Das", "Direct report", false],
];
const SELF_Q: [string, string][] = [
  ["Leading People", "I give my team clear expectations and regular feedback."],
  ["Leading People", "I address performance issues early."],
  ["Stakeholder Management", "I share bad news with stakeholders early, with options."],
  ["Drive for Results", "I follow through until outcomes are delivered."],
  ["Leading People", "I recognise good work in a way that feels specific."],
  ["Leading People", "I make time to coach people, not just direct them."],
  ["Leading People", "I delegate work that stretches people."],
  ["Leading People", "I adapt how I lead to the person in front of me."],
  ["Stakeholder Management", "I understand what my key stakeholders care about."],
  ["Stakeholder Management", "I build relationships before I need something."],
  ["Stakeholder Management", "I handle disagreement without damaging trust."],
  ["Stakeholder Management", "I keep people informed without being asked."],
  ["Drive for Results", "I set priorities and stick to them under pressure."],
  ["Drive for Results", "I remove obstacles that slow my team down."],
  ["Drive for Results", "I hold myself accountable when things slip."],
  ["Drive for Results", "I measure progress against clear goals."],
  ["Decision Making", "I make decisions on time, even with incomplete information."],
  ["Decision Making", "I weigh the risks before committing."],
  ["Decision Making", "I explain the reasoning behind my decisions."],
  ["Decision Making", "I revisit a decision when new facts appear."],
  ["Strategic Thinking", "I connect my team's work to the wider business."],
  ["Strategic Thinking", "I look beyond the current quarter when planning."],
  ["Strategic Thinking", "I spot patterns others miss."],
  ["Strategic Thinking", "I challenge assumptions constructively."],
  ["Change & Adaptability", "I stay effective when plans change suddenly."],
  ["Change & Adaptability", "I help my team through uncertainty."],
  ["Change & Adaptability", "I try new approaches rather than defaulting to the old ones."],
  ["Change & Adaptability", "I learn quickly from setbacks."],
  ["Self-awareness", "I ask for feedback on how I come across."],
  ["Self-awareness", "I know which situations bring out my worst."],
  ["Self-awareness", "I notice the effect my mood has on others."],
  ["Self-awareness", "I act on the feedback I receive."],
];
const PER_PAGE = 4;
const SCALE = ["Rarely", "Sometimes", "Often", "Usually", "Always"];

export function FeedbackDetail() {
  const { toast } = useApp();
  const [tab, setTab] = useState<"raters" | "self">("raters");
  const [add, setAdd] = useState(false);
  const [self, setSelf] = useState<Record<number, number>>({});
  const [recording, setRecording] = useState(false);
  const [page, setPage] = useState(0);
  const pages = SELF_Q.length / PER_PAGE;
  const answered = Object.keys(self).length;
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
          { label: "Self-assessment", value: `${answered}/${SELF_Q.length}`, hint: answered ? "in progress" : "not started" },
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
        <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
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
                        <Avatar
                          initials={n
                            .split(" ")
                            .map((x) => x[0])
                            .join("")}
                          size="sm"
                        />
                        <span className="font-medium">{n}</span>
                      </div>
                    </Td>
                    <Td className="text-zinc-600">{r}</Td>
                    <Td>
                      {d ? (
                        <Badge tone="ok" dot>
                          Responded
                        </Badge>
                      ) : (
                        <Badge tone="warn" dot>
                          Invited
                        </Badge>
                      )}
                    </Td>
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
        <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <Panel>
            <PanelHeader title={`Questions ${page * PER_PAGE + 1}–${page * PER_PAGE + PER_PAGE} of ${SELF_Q.length}`} />
            <div className="divide-y divide-zinc-100">
              {SELF_Q.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE).map(([c, q], k) => {
                const i = page * PER_PAGE + k;
                return (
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
                );
              })}
              {page === pages - 1 && (
                <div className="px-4 py-4">
                  <Field label="Prefer to talk? (optional)">
                    <div className="flex items-center gap-3">
                      <Button
                        size="sm"
                        variant={recording ? "danger" : "secondary"}
                        icon={recording ? Square : Mic}
                        onClick={() => {
                          if (recording) toast("Voice note saved");
                          setRecording((r) => !r);
                        }}
                      >
                        {recording ? "Stop" : "Record"}
                      </Button>
                      <span className="text-[13px] text-zinc-500">What is one thing you&apos;d like to get better at?</span>
                    </div>
                  </Field>
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 border-t border-zinc-100 px-4 py-3">
              <Button size="sm" disabled={page === 0} onClick={() => setPage(page - 1)}>
                Previous
              </Button>
              <span className="tabular font-mono text-xs text-zinc-500">
                Page {page + 1} of {pages}
              </span>
              <div className="ml-auto flex gap-2">
                <Button size="sm" variant="ghost" onClick={() => toast("Saved. You can finish later.")}>
                  Save for later
                </Button>
                {page < pages - 1 ? (
                  <Button size="sm" variant="primary" onClick={() => setPage(page + 1)}>
                    Next
                  </Button>
                ) : (
                  <Button size="sm" variant="primary" disabled={answered < SELF_Q.length} onClick={() => toast("Self-assessment submitted")}>
                    Submit
                  </Button>
                )}
              </div>
            </div>
          </Panel>
          <div className="flex flex-col gap-6">
            <Panel className="p-4">
              <div className="mb-2 flex items-baseline text-[13.5px] font-medium">
                Your progress
                <span className="tabular ml-auto font-mono text-xs font-normal text-zinc-500">
                  {answered}/{SELF_Q.length}
                </span>
              </div>
              <Progress value={(answered / SELF_Q.length) * 100} />
              <p className="mt-3 text-[12.5px] text-zinc-500">About 10 minutes. Your answers save as you go, so you can stop and come back.</p>
            </Panel>
            <Callout icon={ShieldCheck}>Your self-assessment is shown next to your raters&apos; answers in your report. It isn&apos;t scored.</Callout>
          </div>
        </div>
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
