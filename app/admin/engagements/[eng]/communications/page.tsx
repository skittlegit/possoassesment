"use client";

import { Award, CalendarCheck, CircleCheck, Clock, FilePlus2, Mail, Plus, RefreshCw, Send, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { HBars } from "@/components/charts";
import { ClientLogo } from "@/components/logo";
import { useApp } from "@/components/providers";
import { Badge, Button, cn, Field, Input, Panel, PanelHeader, Segmented, Select, Textarea } from "@/components/ui";

const TPLS: [string, LucideIcon, string, string][] = [
  ["Invitation", Mail, "Sent 28 Sep", "38 sent"],
  ["Reminder · 3 days before close", Clock, "Automatic", "Trigger"],
  ["Session confirmation", CalendarCheck, "On booking", "Trigger"],
  ["Rescheduled session", RefreshCw, "On change", "Trigger"],
  ["Submission receipt", CircleCheck, "On submit", "Trigger"],
  ["Results available", Award, "Manual", "Draft"],
];
const TOKENS = ["first_name", "engagement_name", "deadline", "tools_remaining", "next_tool", "meeting_link", "portal_button"];

export default function Communications() {
  const { toast } = useApp();
  const [sel, setSel] = useState(1);
  const [tpls, setTpls] = useState(TPLS);
  const [ch, setCh] = useState<"email" | "sms">("email");
  const [body, setBody] = useState(`Hi {first_name},

Your {engagement_name} window closes on {deadline}. You have {tools_remaining} tools left, about {time_remaining} in total.

Next up: {next_tool}

{portal_button}

The {client_name} Talent team`);

  return (
    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[260px_1fr_1fr]">
      <div>
        <div className="mb-2 flex items-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Templates</span>
          <Button
            size="xs"
            variant="ghost"
            icon={Plus}
            className="ml-auto"
            onClick={() => {
              setTpls((t) => [...t, [`Untitled message ${t.length - TPLS.length + 1}`, FilePlus2, "Not scheduled", "Draft"]]);
              setSel(tpls.length);
            }}
          >
            New
          </Button>
        </div>
        <Panel className="divide-y divide-zinc-100">
          {tpls.map(([n, I, s, k], i) => (
            <button key={n} onClick={() => setSel(i)} className={cn("flex w-full items-center gap-3 px-3 py-2.5 text-left transition", sel === i ? "bg-accent-soft/60" : "hover:bg-zinc-50")}>
              <I className={cn("size-4 shrink-0", sel === i ? "text-accent" : "text-zinc-400")} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-medium">{n}</div>
                <div className="text-xs text-zinc-500">{s}</div>
              </div>
              <span className="font-mono text-[10.5px] uppercase text-zinc-400">{k}</span>
            </button>
          ))}
        </Panel>
      </div>

      <Panel>
        <PanelHeader
          title={tpls[sel][0]}
          actions={
            <Segmented
              value={ch}
              onChange={setCh}
              options={[
                { value: "email", label: "Email" },
                { value: "sms", label: "SMS" },
              ]}
            />
          }
        />
        <div className="flex flex-col gap-4 p-4">
          <Field label="Subject">
            <Input defaultValue="{first_name}, 3 days left to finish your assessments" />
          </Field>
          <Field label="Body">
            <Textarea rows={11} value={body} onChange={(e) => setBody(e.target.value)} className="font-mono text-[12.5px]" />
          </Field>
          <div className="flex flex-wrap gap-1.5">
            {TOKENS.map((t) => (
              <button key={t} onClick={() => setBody((b) => b + ` {${t}}`)} className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-[11.5px] text-zinc-700 hover:bg-accent-soft hover:text-accent">
                {`{${t}}`}
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-zinc-200 bg-zinc-50/60 p-3">
            <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Trigger</div>
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-zinc-600">
              Send
              <Select className="h-8 w-16">
                <option>3</option>
                <option>1</option>
              </Select>
              days before
              <Select className="h-8 w-36">
                <option>window closes</option>
                <option>session starts</option>
              </Select>
              to
              <Select className="h-8 w-36">
                <option>not complete</option>
                <option>everyone</option>
              </Select>
              at 09:00 IST
            </div>
          </div>
          <div className="flex">
            <Button size="sm" icon={Send} onClick={() => toast("Test email sent to priya.shah@possobuild.ai")}>
              Send test
            </Button>
            <Button size="sm" variant="primary" className="ml-auto" onClick={() => toast("Template saved")}>
              Save
            </Button>
          </div>
        </div>
      </Panel>

      <div className="flex flex-col gap-6">
        <Panel className="overflow-hidden">
          <div className="border-b border-zinc-100 px-4 py-3 text-[13px]">
            <div className="flex items-center">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">Preview · Rahul Bhat</span>
              <Badge tone="outline" className="ml-auto">
                {ch === "email" ? "Email" : "SMS"}
              </Badge>
            </div>
            <div className="mt-1.5 font-medium">Rahul, 3 days left to finish your assessments</div>
            <div className="text-xs text-zinc-500">talent@deloitte.assess.possobuild.ai</div>
          </div>
          <div className="px-6 py-6 text-[14px] leading-relaxed text-zinc-700">
            <ClientLogo className="text-[13px]" />
            <p className="mt-5">Hi Rahul,</p>
            <p className="mt-2">
              Your Junior Managers Assessment Centre window closes on <b>Sat 10 Oct</b>. You have <b>3 tools</b> left, about <b>2 hrs 45 min</b> in total.
            </p>
            <p className="mt-2">
              Next up: <b>In-Basket Exercise</b>
            </p>
            <span className="mt-5 inline-flex h-9 items-center rounded-md bg-[#26890D] px-4 text-[13px] font-medium text-white">Continue my assessments</span>
            <p className="mt-5 text-[13px] text-zinc-500">The Deloitte Talent team</p>
          </div>
        </Panel>
        <Panel>
          <PanelHeader title="Delivery" description="This template · 38 sent" />
          <div className="p-4">
            <HBars
              labelWidth={80}
              max={100}
              valueFmt={(v) => `${Math.round(v)}%`}
              rows={[
                { label: "Delivered", value: 100 },
                { label: "Opened", value: 76 },
                { label: "Clicked", value: 55 },
              ]}
            />
          </div>
        </Panel>
      </div>
    </div>
  );
}
