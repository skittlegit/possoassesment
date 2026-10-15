"use client";

import { Check, Video } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/components/providers";
import { Badge, Button, Callout, cn, PageHeader, Panel, PanelHeader, Section, ToolIcon } from "@/components/ui";

const DAYS = [
  ["Thu", "1 Oct"],
  ["Fri", "2 Oct"],
  ["Sat", "3 Oct"],
  ["Mon", "5 Oct"],
];
const TIMES = ["09:30", "11:00", "14:00", "16:30"];

export function BeiDetail() {
  const { toast, tools, setTool } = useApp();
  const [slot, setSlot] = useState<string | null>(null);
  const booked = tools.bei.status === "scheduled";

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Assessments", href: "/portal/assessments" }, { label: "Behavioural Event Interview" }]}
        leading={<ToolIcon name="video" size="lg" />}
        title={booked ? "Your interview is booked" : "Book your interview"}
        description={booked ? `${tools.bei.when} · 60 minutes on Microsoft Teams. A calendar invite is in your inbox.` : "Pick a time that suits you before Mon 5 Oct. You'll get a Teams link and calendar invite straight away."}
        meta={
          <>
            {booked ? <Badge tone="info" dot>Scheduled</Badge> : <Badge tone="warn" dot>Needs booking</Badge>}
            <span>Live · 60 min · with a trained assessor</span>
          </>
        }
      />
      <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div>
          {!booked && (
            <Section title="Available slots" actions={<span className="font-mono text-xs text-zinc-500">IST</span>}>
              <Panel className="divide-y divide-zinc-100">
                {DAYS.map(([d, n], di) => (
                  <div key={n} className="grid items-center gap-3 px-4 py-3 sm:grid-cols-[110px_1fr]">
                    <div className="text-[13.5px]">
                      <span className="font-medium">{d}</span> <span className="text-zinc-500">{n}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {TIMES.map((tm, si) => {
                        const k = `${d} ${n}, ${tm}`;
                        const dis = (di + si) % 3 === 0;
                        return (
                          <button
                            key={tm}
                            disabled={dis}
                            onClick={() => setSlot(k)}
                            className={cn(
                              "tabular h-8 rounded-md border font-mono text-[12.5px] transition disabled:cursor-not-allowed disabled:border-dashed disabled:text-zinc-300",
                              slot === k ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-200 hover:border-zinc-400",
                            )}
                          >
                            {tm}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </Panel>
            </Section>
          )}
          <Section title="About the interview">
            <Panel className="p-4 text-[13.5px] leading-relaxed text-zinc-600">
              <p>A trained assessor will ask you to describe real situations you have handled. It&apos;s conversational; there&apos;s nothing to prepare in writing. For each example, cover the situation, what you did, and the result. Recent examples (last 2–3 years) work best.</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["Strategic Thinking", "Drive for Results", "Leading People", "Adaptability & Change"].map((x) => (
                  <Badge key={x} tone="outline">
                    {x}
                  </Badge>
                ))}
              </div>
            </Panel>
          </Section>
        </div>
        <div className="flex flex-col gap-6 xl:sticky xl:top-32">
          <Panel>
            <PanelHeader title={booked ? "Booked" : "Your selection"} />
            <div className="p-4">
              {booked ? (
                <>
                  <div className="flex items-center gap-2 font-medium">
                    <Check className="size-4 text-emerald-600" /> {tools.bei.when}
                  </div>
                  <Button block className="mt-4" icon={Video} onClick={() => toast("The join link opens 5 minutes before")}>
                    Join link
                  </Button>
                </>
              ) : (
                <>
                  <div className="text-[13.5px]">{slot ?? <span className="text-zinc-400">Choose a slot</span>}</div>
                  <Button
                    variant="primary"
                    block
                    className="mt-4"
                    disabled={!slot}
                    onClick={() => {
                      setTool("bei", "scheduled", slot!);
                      toast("Interview booked. Invite sent to your email.");
                    }}
                  >
                    Confirm booking
                  </Button>
                </>
              )}
            </div>
          </Panel>
          <Callout icon={Video}>The interview runs on Microsoft Teams and is recorded for scoring.</Callout>
        </div>
      </div>
    </>
  );
}
