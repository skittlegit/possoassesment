"use client";

import { LifeBuoy, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { Faq } from "@/components/faq";
import { SupportChat } from "@/components/support-chat";
import { Button, PageHeader, Panel, PanelHeader } from "@/components/ui";

const FAQ: [string, string][] = [
  ["I lost connection during a timed tool. What happens?", "Sign back in. Your answers up to that point are saved, and the timer keeps running. If you lost time because of a technical issue, tell us and we can extend it."],
  ["Can I pause a timed assessment?", "No. Timed tools need to be completed in one sitting. The psychometric questionnaire is untimed and can be saved and resumed."],
  ["Am I talking to a person or an AI?", "AI-led interviews and the AI role play are always labelled as AI. A trained assessor reviews every AI score before it counts."],
  ["How do I change a booked session?", "Open the session from Schedule and choose Reschedule at least 24 hours before."],
  ["Who sees my answers?", "Trained assessors and your programme team. Your organisation only sees reports after scores are checked and released."],
  ["Can I get extra time or other adjustments?", "Yes. Request them confidentially from Profile & preferences, ideally before you start."],
];

export default function PortalHelp() {
  const [chat, setChat] = useState(false);
  return (
    <>
      <PageHeader title="Help" description="Answers to common questions. If you're mid-assessment, your timer keeps running while you read this." />
      <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Panel className="px-4">
          <Faq items={FAQ} />
        </Panel>
        <Panel>
          <PanelHeader title="Contact support" description="Mon–Sat, 8:00–20:00 IST" />
          <div className="divide-y divide-zinc-100 text-[13.5px]">
            <div className="flex items-center gap-3 px-4 py-3">
              <LifeBuoy className="size-4 text-zinc-400" /> Live chat · replies in under 5 minutes
            </div>
            <div className="flex items-center gap-3 px-4 py-3">
              <Mail className="size-4 text-zinc-400" /> assess-support@possobuild.ai
            </div>
            <div className="flex items-center gap-3 px-4 py-3">
              <Phone className="size-4 text-zinc-400" /> +91 40 4000 1234
            </div>
          </div>
          <div className="border-t border-zinc-100 p-4">
            <Button variant="primary" block onClick={() => setChat(true)}>
              Start a chat
            </Button>
          </div>
        </Panel>
      </div>
      <SupportChat open={chat} onClose={() => setChat(false)} />
    </>
  );
}
