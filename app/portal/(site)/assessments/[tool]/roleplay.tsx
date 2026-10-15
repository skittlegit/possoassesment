"use client";

import { CalendarPlus, Check, Clock, Copy, Mic, Video } from "lucide-react";
import { useState } from "react";
import { mmss, useCountdown } from "@/components/player";
import { useApp } from "@/components/providers";
import { Avatar, Badge, Button, cn, DescriptionList, Field, Modal, PageHeader, Panel, PanelHeader, Section, Select, Textarea, ToolIcon } from "@/components/ui";

function PrepTimer() {
  const s = useCountdown(900);
  return (
    <span className="tabular inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[12.5px]">
      <Clock className="size-3.5" />
      {mmss(s)}
    </span>
  );
}

const SLOTS = ["Wed 7 Oct · 10:00", "Wed 7 Oct · 15:00", "Thu 8 Oct · 11:00", "Thu 8 Oct · 16:00", "Fri 9 Oct · 09:30", "Fri 9 Oct · 14:00", "Sat 10 Oct · 10:00", "Sat 10 Oct · 12:00"];

export function RolePlayDetail() {
  const { toast } = useApp();
  const [prep, setPrep] = useState(false);
  const [resched, setResched] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Assessments", href: "/portal/assessments" }, { label: "Role play" }]}
        leading={<ToolIcon name="users" size="lg" />}
        title="Role play: team conversation"
        description="Your brief is shared in advance so you can prepare. On the day you get 15 minutes of preparation before the conversation starts."
        meta={
          <>
            <Badge tone="info" dot>
              Scheduled
            </Badge>
            <span>Live · 45 min</span>
            <span>Tue 6 Oct, 11:00 IST</span>
          </>
        }
        actions={
          <Button variant="primary" icon={Video} onClick={() => (prep ? toast("Opening Microsoft Teams…") : setPrep(true))}>
            {prep ? "Join session" : "Open prep room (demo)"}
          </Button>
        }
      />
      <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div>
          {prep && (
            <Section title="Preparation notes" description="Private to you and visible during the session" actions={<PrepTimer />}>
              <Panel className="p-4">
                <Textarea rows={5} defaultValue="Open with appreciation for his 8 years. Share the data (rework up 18%). Ask what has changed for him. Agree 2 actions + check-in in 2 weeks." />
              </Panel>
            </Section>
          )}
          <Section title="The scenario">
            <Panel className="p-4 text-[13.5px] leading-relaxed text-zinc-700">
              <p>You are Ananya Rao, Executive Manager, RMX, at Everstone Cement. Ravi Shekhar, one of your most experienced shift supervisors, has had a sharp dip in performance over two months: rework on his shift is up 18%, and he has missed two safety briefings.</p>
              <p className="mt-2">Other supervisors have started to comment. You have called a one-to-one with Ravi.</p>
              <div className="mt-4 flex items-center gap-3 rounded-md border border-zinc-200 p-3">
                <Avatar initials="RS" size="sm" />
                <div className="flex-1">
                  <div className="font-medium text-zinc-900">Ravi Shekhar</div>
                  <div className="text-xs text-zinc-500">Shift Supervisor, Kolkata RMX-1 · 8 years at Everstone</div>
                </div>
                <Badge tone="outline">Played by a role-player</Badge>
              </div>
            </Panel>
          </Section>
          <Section title="Your objectives">
            <Panel className="divide-y divide-zinc-100">
              {["Understand what is behind the change", "Be clear about the standard expected", "Agree specific next steps and a follow-up"].map((x, i) => (
                <div key={x} className="grid grid-cols-[32px_1fr] px-4 py-3 text-[13.5px]">
                  <span className="font-mono text-xs text-zinc-400">0{i + 1}</span>
                  {x}
                </div>
              ))}
            </Panel>
          </Section>
          <Section title="On the day">
            <Panel className="divide-y divide-zinc-100 text-[13.5px] text-zinc-700">
              {["A role-player plays Ravi. An assessor observes with their camera off.", "The conversation lasts up to 25 minutes, then a 5-minute reflection.", "The session is recorded for scoring, as you agreed when you started."].map((x) => (
                <div key={x} className="px-4 py-3">
                  {x}
                </div>
              ))}
            </Panel>
          </Section>
        </div>

        <div className="flex flex-col gap-6 xl:sticky xl:top-32">
          <Panel>
            <PanelHeader title="Session" />
            <div className="px-4 py-1">
              <DescriptionList
                items={[
                  ["When", "Tue 6 Oct, 11:00–11:45"],
                  ["Prep room", "Opens 10:45"],
                  ["Where", "Microsoft Teams"],
                  ["Role-player", "Arjun Menon"],
                  ["Observer", "Meera Iyer"],
                  ["Reminders", "24h and 1h before"],
                ]}
              />
            </div>
            <div className="flex flex-wrap gap-2 border-t border-zinc-100 p-4">
              <Button size="sm" icon={CalendarPlus} onClick={() => toast("Added to your calendar")}>
                Add to calendar
              </Button>
              <Button size="sm" icon={Copy} onClick={() => toast("Meeting link copied")}>
                Copy link
              </Button>
              <Button size="sm" variant="ghost" className="ml-auto" onClick={() => setResched(true)}>
                Reschedule
              </Button>
            </div>
          </Panel>
          <Panel>
            <PanelHeader title="Device check" actions={<Badge tone="ok" dot>Ready</Badge>} />
            <div className="p-4">
              <div className="relative grid h-28 place-items-center rounded-md bg-zinc-900">
                <Avatar initials="AR" size="lg" className="from-zinc-700 to-zinc-800 text-white" />
                <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-black/60 px-1.5 py-0.5 text-[11px] text-white">
                  <Mic className="size-3" /> You
                </span>
              </div>
              <div className="mt-3 flex flex-col gap-1.5 text-[13px] text-zinc-600">
                {["Camera: HD Webcam", "Microphone: Headset"].map((x) => (
                  <span key={x} className="flex items-center gap-2">
                    <Check className="size-3.5 text-emerald-600" />
                    {x}
                  </span>
                ))}
              </div>
            </div>
          </Panel>
        </div>
      </div>

      <Modal
        open={resched}
        onClose={() => setResched(false)}
        title="Request a new time"
        description="Requests must be made at least 24 hours before. Your programme team confirms within one working day."
        width={560}
        footer={
          <>
            <Button onClick={() => setResched(false)}>Cancel</Button>
            <Button
              variant="primary"
              disabled={!picked.length}
              onClick={() => {
                setResched(false);
                toast("Reschedule request sent");
              }}
            >
              Send request
            </Button>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {SLOTS.map((s, i) => (
            <button
              key={s}
              disabled={i === 3}
              onClick={() => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]))}
              className={cn("rounded-md border px-2 py-2 text-[12.5px] font-medium transition disabled:cursor-not-allowed disabled:line-through disabled:opacity-40", picked.includes(s) ? "border-accent bg-accent-soft text-accent" : "border-zinc-200 hover:border-zinc-300")}
            >
              {s}
            </button>
          ))}
        </div>
        <Field label="Reason" className="mt-4">
          <Select>
            <option>Work commitment</option>
            <option>Personal</option>
            <option>Technical issue</option>
          </Select>
        </Field>
      </Modal>
    </>
  );
}
