"use client";

import { BookOpen, LifeBuoy, Mail } from "lucide-react";
import { useState } from "react";
import { Faq } from "@/components/faq";
import { SupportChat } from "@/components/support-chat";
import { Button, PageHeader, Panel, PanelHeader, Tabs } from "@/components/ui";

type Audience = "participants" | "assessors" | "admins";

const SECTIONS: Record<Audience, [string, string][]> = {
  participants: [
    ["I lost connection during a timed tool.", "Sign back in. Your answers up to that point are saved, and the timer keeps running. If you lost time because of a technical issue, contact support and your programme team can extend it."],
    ["Can I change a booked interview slot?", "Yes, up to 24 hours before. Open the session from your Schedule and choose Reschedule."],
    ["Who sees my answers?", "Trained assessors and your programme team. Your organisation sees reports only after scores are calibrated and released."],
    ["Am I talking to a person or an AI?", "AI-led interviews and role plays are always labelled as AI. A trained assessor reviews every AI score before it counts."],
  ],
  assessors: [
    ["When does a score become final?", "When you submit it. AI-suggested scores stay in draft until you accept or override them, with a reason."],
    ["What triggers calibration?", "Two assessors differing by 1 point or more, one tool far from a participant's other scores, or low AI confidence. Thresholds are set per engagement."],
  ],
  admins: [
    ["How are composites calculated?", "A weighted average of final tool scores per competency, using the battery's weight matrix and renormalised over the tools a participant actually completed."],
    ["Can clients use their own competency framework?", "Yes. Upload or build it in the Library, then map it to tools in the engagement's weights."],
  ],
};

export default function Help() {
  const [chat, setChat] = useState(false);
  const [tab, setTab] = useState<Audience>("participants");
  return (
    <div className="mx-auto max-w-[1320px] px-5 pb-20 pt-8 lg:px-8">
      <PageHeader title="Help centre" description="Guides and answers for participants, assessors and admins." />
      <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div>
          <Tabs
            value={tab}
            onChange={setTab}
            options={[
              { value: "participants", label: "Participants" },
              { value: "assessors", label: "Assessors" },
              { value: "admins", label: "Admins" },
            ]}
          />
          <Panel className="px-4">
            <Faq key={tab} items={SECTIONS[tab]} />
          </Panel>
        </div>
        <div className="flex flex-col gap-6">
          <Panel>
            <PanelHeader title="Contact support" description="Mon–Sat, 8:00–20:00 IST" />
            <div className="divide-y divide-zinc-100 text-[13.5px]">
              {[
                [BookOpen, "Guides", "How each tool works, time limits and accessibility"],
                [LifeBuoy, "Live chat", "Replies in under 5 minutes"],
                [Mail, "Email", "assess-support@possobuild.ai"],
              ].map(([I, t, d]) => {
                const Icon = I as typeof BookOpen;
                return (
                  <div key={t as string} className="flex items-start gap-3 px-4 py-3">
                    <Icon className="mt-0.5 size-4 text-zinc-400" />
                    <div>
                      <div className="font-medium">{t as string}</div>
                      <div className="text-xs text-zinc-500">{d as string}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-zinc-100 p-4">
              <Button variant="primary" block onClick={() => setChat(true)}>
                Start a chat
              </Button>
            </div>
          </Panel>
          <Panel id="status" className="scroll-mt-20">
            <PanelHeader title="System status" />
            <div className="divide-y divide-zinc-100 text-[13px]">
              {["Participant portal", "Assessor workspace", "Live sessions", "AI voice service"].map((s) => (
                <div key={s} className="flex items-center px-4 py-2.5">
                  {s}
                  <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-700">
                    <span className="size-1.5 rounded-full bg-emerald-500" /> Operational
                  </span>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
      <SupportChat open={chat} onClose={() => setChat(false)} />
    </div>
  );
}
