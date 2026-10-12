"use client";

import { useState } from "react";
import { useApp } from "@/components/providers";
import { Badge, Button, cn, Field, Input, PageHeader, Panel, PanelHeader, Select, SettingRow, ToggleSetting, type Tone } from "@/components/ui";
import { INTEGRATIONS } from "@/lib/org";

const SECTIONS = ["Workspace", "Security", "Integrations", "AI governance", "Notifications"] as const;
type S = (typeof SECTIONS)[number];

const INT_TONE: Record<string, Tone> = { Connected: "ok", "Not connected": "neutral", "Link-out": "info", Off: "outline" };

export default function Settings() {
  const { toast } = useApp();
  const [s, setS] = useState<S>("Workspace");

  return (
    <>
      <PageHeader title="Settings" description="Workspace-wide settings for PossoBuild Consulting. Client-specific rules live on each client." />
      <div className="grid items-start gap-10 lg:grid-cols-[200px_1fr]">
        <nav className="flex flex-col gap-0.5 lg:sticky lg:top-36">
          {SECTIONS.map((x) => (
            <button key={x} onClick={() => setS(x)} className={cn("rounded-md px-3 py-1.5 text-left text-[13.5px] transition", s === x ? "bg-zinc-100 font-medium text-zinc-950" : "text-zinc-500 hover:text-zinc-900")}>
              {x}
            </button>
          ))}
        </nav>
        <div className="max-w-3xl">
          {s === "Workspace" && (
            <Panel>
              <PanelHeader title="Workspace" />
              <div className="grid gap-4 p-4 sm:grid-cols-2">
                <Field label="Name">
                  <Input defaultValue="PossoBuild Consulting" />
                </Field>
                <Field label="Default time zone">
                  <Select>
                    <option>Asia/Kolkata (IST)</option>
                  </Select>
                </Field>
                <Field label="Default rating scale">
                  <Select>
                    <option>1–5, half points</option>
                  </Select>
                </Field>
                <Field label="Default framework">
                  <Select>
                    <option>PossoBuild Core Leadership v2</option>
                  </Select>
                </Field>
              </div>
              <div className="flex justify-end border-t border-zinc-100 px-4 py-3">
                <Button variant="primary" size="sm" onClick={() => toast("Settings saved")}>
                  Save
                </Button>
              </div>
            </Panel>
          )}
          {s === "Security" && (
            <Panel>
              <PanelHeader title="Security" />
              <div className="px-4">
                <ToggleSetting title="Require 2-step verification for staff" description="Admins, assessors and role-players" initial />
                <ToggleSetting title="Single sign-on (Microsoft Entra ID)" description="possobuild.ai domain" initial />
                <ToggleSetting title="Signed, expiring links for recordings" description="Links expire after 15 minutes" initial />
                <SettingRow title="Session timeout" description="Staff are signed out after inactivity">
                  <Select className="w-32">
                    <option>30 minutes</option>
                    <option>2 hours</option>
                  </Select>
                </SettingRow>
              </div>
            </Panel>
          )}
          {s === "Integrations" && (
            <Panel className="divide-y divide-zinc-100">
              {INTEGRATIONS.map((i) => (
                <div key={i.name} className="flex flex-wrap items-center gap-4 px-4 py-3.5">
                  <span className="grid size-9 place-items-center rounded-md border border-zinc-200 font-mono text-xs font-semibold text-zinc-600">{i.name.slice(0, 2).toUpperCase()}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[13.5px] font-medium">
                      {i.name}
                      <span className="font-mono text-[10.5px] uppercase tracking-wide text-zinc-400">{i.cat}</span>
                    </div>
                    <div className="text-[12.5px] text-zinc-500">{i.desc}</div>
                  </div>
                  <Badge tone={INT_TONE[i.status]} dot>
                    {i.status}
                  </Badge>
                  <Button size="sm" onClick={() => toast(i.status === "Connected" ? `${i.name} settings opened` : `Connecting ${i.name}…`)}>
                    {i.status === "Connected" ? "Configure" : "Connect"}
                  </Button>
                </div>
              ))}
            </Panel>
          )}
          {s === "AI governance" && (
            <Panel>
              <PanelHeader title="AI governance" description="Applies to AI-led interviews, role plays and AI-assisted scoring" />
              <div className="px-4">
                <ToggleSetting title="Assessor approval required for every AI score" description="Cannot be disabled" initial />
                <ToggleSetting title="Disclose AI to participants" description="Shown before and during every AI-led session" initial />
                <ToggleSetting title="Store evidence quotes and confidence" initial />
                <SettingRow title="Low-confidence threshold" description="Below this, AI scores are flagged for calibration">
                  <Select className="w-24">
                    <option>3 / 5</option>
                    <option>2 / 5</option>
                  </Select>
                </SettingRow>
                <SettingRow title="Adverse-impact check" description="Compare AI and deterministic scores across cohort tags">
                  <Select className="w-36">
                    <option>Every cohort</option>
                    <option>Quarterly</option>
                  </Select>
                </SettingRow>
              </div>
            </Panel>
          )}
          {s === "Notifications" && (
            <Panel>
              <PanelHeader title="Notifications" description="What you receive by email" />
              <div className="px-4">
                <ToggleSetting title="Calibration flags" initial />
                <ToggleSetting title="Participants overdue by 2+ days" initial />
                <ToggleSetting title="Weekly client digest preview" initial />
                <ToggleSetting title="Every submission" initial={false} />
              </div>
            </Panel>
          )}
        </div>
      </div>
    </>
  );
}
