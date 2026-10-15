"use client";

import { useState } from "react";
import { useApp } from "@/components/providers";
import { Badge, Button, DescriptionList, Field, Input, Modal, PageHeader, Panel, PanelHeader, Section, Select, SettingRow, ToggleSetting, type Tone } from "@/components/ui";
import { INTEGRATIONS } from "@/lib/org";

const INT_TONE: Record<string, Tone> = { Connected: "ok", "Not connected": "neutral", "Link-out": "info", Off: "outline" };

export default function Settings() {
  const { toast } = useApp();
  const [status, setStatus] = useState<Record<string, string>>(Object.fromEntries(INTEGRATIONS.map((i) => [i.name, i.status])));
  const [open, setOpen] = useState<string | null>(null);
  const cur = INTEGRATIONS.find((i) => i.name === open);
  const curStatus = cur ? status[cur.name] : "";
  const setTo = (name: string, st: string, msg: string) => {
    setStatus((x) => ({ ...x, [name]: st }));
    setOpen(null);
    toast(msg);
  };

  return (
    <>
      <PageHeader title="Settings" description="Workspace-wide settings for PossoBuild Consulting. Client-specific rules live on each client." />
      <div className="mb-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Panel>
            <PanelHeader title="Workspace" description="Defaults for every new engagement" />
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

          <Panel>
            <PanelHeader title="Security" description="Sign-in and access for staff" />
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
        </div>

        <div className="flex flex-col gap-6">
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

          <Panel>
            <PanelHeader title="Notifications" description="What you receive by email" />
            <div className="px-4">
              <ToggleSetting title="Calibration flags" initial />
              <ToggleSetting title="Participants overdue by 2+ days" initial />
              <ToggleSetting title="Weekly client digest preview" initial />
              <ToggleSetting title="Every submission" initial={false} />
            </div>
          </Panel>
        </div>
      </div>

      <Section title="Integrations" description="Meetings, recording, email, psychometric vendors and HRIS">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {INTEGRATIONS.map((i) => ({ ...i, status: status[i.name] })).map((i) => (
            <Panel key={i.name} className="flex flex-col p-4">
              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-md border border-zinc-200 font-mono text-xs font-semibold text-zinc-600">{i.name.slice(0, 2).toUpperCase()}</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13.5px] font-medium">{i.name}</div>
                  <div className="font-mono text-[10.5px] uppercase tracking-wide text-zinc-400">{i.cat}</div>
                </div>
                <Badge tone={INT_TONE[i.status]} dot>
                  {i.status}
                </Badge>
              </div>
              <p className="mb-4 mt-3 text-[12.5px] leading-relaxed text-zinc-500">{i.desc}</p>
              <Button size="sm" className="mt-auto self-start" onClick={() => setOpen(i.name)}>
                {i.status === "Connected" || i.status === "Link-out" ? "Configure" : i.status === "Off" ? "Turn on" : "Connect"}
              </Button>
            </Panel>
          ))}
        </div>
      </Section>

      <Modal
        open={!!cur}
        onClose={() => setOpen(null)}
        title={cur ? (curStatus === "Connected" || curStatus === "Link-out" ? cur.name : `Connect ${cur.name}`) : ""}
        description={cur?.desc}
        footer={
          cur &&
          (curStatus === "Connected" ? (
            <>
              <Button variant="danger" className="mr-auto" onClick={() => setTo(cur.name, cur.cat === "Integrity" ? "Off" : "Not connected", `${cur.name} disconnected`)}>
                Disconnect
              </Button>
              <Button variant="primary" onClick={() => setTo(cur.name, "Connected", `${cur.name} settings saved`)}>
                Save
              </Button>
            </>
          ) : curStatus === "Link-out" ? (
            <Button variant="primary" onClick={() => setTo(cur.name, "Link-out", `${cur.name} settings saved`)}>
              Save
            </Button>
          ) : (
            <>
              <Button onClick={() => setOpen(null)}>Cancel</Button>
              <Button variant="primary" onClick={() => setTo(cur.name, "Connected", `${cur.name} connected`)}>
                {curStatus === "Off" ? "Turn on" : `Authorise with ${cur.name}`}
              </Button>
            </>
          ))
        }
      >
        {cur &&
          (curStatus === "Connected" ? (
            <DescriptionList
              items={[
                ["Status", <Badge key="s" tone="ok" dot>Connected</Badge>],
                ["Connected by", "Priya Shah · 3 Aug 2026"],
                ["Used by", cur.cat === "Meetings" || cur.cat === "Recording" ? "Live BEIs and role plays" : cur.cat === "HRIS" ? "Final score export" : "All engagements"],
                ["Last activity", "Today, 09:42"],
              ]}
            />
          ) : curStatus === "Link-out" ? (
            <div className="grid gap-4">
              <Field label="Vendor portal URL">
                <Input defaultValue={`https://portal.${cur.name.split(" ")[0].toLowerCase()}.com/possobuild`} />
              </Field>
              <Field label="Report handling">
                <Select>
                  <option>Assessor uploads the PDF report</option>
                  <option>Fetch automatically where the vendor API allows</option>
                </Select>
              </Field>
            </div>
          ) : (
            <p className="text-[13.5px] leading-relaxed text-zinc-600">
              {curStatus === "Off"
                ? `Turning this on runs ${cur.name} on every written response in new engagements. Existing responses aren't re-checked.`
                : `You'll be sent to ${cur.name} to sign in and approve access for the PossoBuild workspace. Only an admin can connect integrations.`}
            </p>
          ))}
      </Modal>
    </>
  );
}
