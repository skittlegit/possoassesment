"use client";

import { Download, FileCheck2 } from "lucide-react";
import { useApp } from "@/components/providers";
import { Badge, Button, Field, Input, PageHeader, Panel, PanelHeader, Select, SettingRow, Textarea, ToggleSetting } from "@/components/ui";
import { ANANYA } from "@/lib/data";

export default function Profile() {
  const { toast } = useApp();
  return (
    <>
      <PageHeader title="Profile & privacy" description="Your details, how we contact you, accessibility needs and your privacy choices." />
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Panel>
            <PanelHeader title="Your details" description="From your organisation's invitation. Ask your programme team to correct anything." />
            <div className="grid gap-4 p-4 sm:grid-cols-2">
              <Field label="Name">
                <Input defaultValue={ANANYA.name} disabled />
              </Field>
              <Field label="Work email">
                <Input defaultValue={ANANYA.email} disabled />
              </Field>
              <Field label="Mobile (for SMS reminders)">
                <Input defaultValue="+91 98•••• 4417" />
              </Field>
              <Field label="Language">
                <Select>
                  <option>English</option>
                  <option>हिन्दी (instructions only)</option>
                  <option>తెలుగు (instructions only)</option>
                </Select>
              </Field>
            </div>
          </Panel>

          <Panel>
            <PanelHeader title="Accessibility" description="Request adjustments such as extra time, screen-reader support or breaks. Requests are confidential." />
            <div className="p-4">
              <Textarea rows={3} placeholder="e.g. 25% extra time on timed tools because of dyslexia" />
              <Button size="sm" className="mt-3" onClick={() => toast("Request sent to your programme team")}>
                Send request
              </Button>
            </div>
          </Panel>

        </div>

        <div className="flex flex-col gap-6">
          <Panel>
            <PanelHeader title="Notifications" />
            <div className="px-4">
              <ToggleSetting title="Email reminders" initial />
              <ToggleSetting title="SMS reminders" initial />
              <ToggleSetting title="Calendar invites for sessions" initial />
            </div>
          </Panel>

          <Panel id="privacy" className="scroll-mt-32">
            <PanelHeader title="Privacy & consent" description="Your data is stored in India and deleted 12 months after the programme closes. Recordings are deleted after 6 months." />
            <div className="px-4">
              {[
                ["Use of responses for this programme", "Given 28 Sep, 09:14"],
                ["Recording & AI-assisted scoring", "Given 28 Sep, 09:14"],
                ["Integrity declaration", "Given 28 Sep, 09:14"],
              ].map(([t, d]) => (
                <SettingRow key={t} title={t} description={d}>
                  <Badge tone="ok">
                    <FileCheck2 className="size-3" /> Given
                  </Badge>
                </SettingRow>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 border-t border-zinc-100 px-4 py-3">
              <Button size="sm" icon={Download} onClick={() => toast("We'll email a copy of your data within 7 days")}>
                Request a copy of my data
              </Button>
              <Button size="sm" variant="ghost" onClick={() => toast("Your programme team will contact you")}>
                Withdraw consent
              </Button>
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}
