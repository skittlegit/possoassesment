"use client";

import { Check, Eye, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ClientMark } from "@/components/domain";
import { Logo } from "@/components/logo";
import { useApp } from "@/components/providers";
import { Button, cn, Field, Input, Panel, PanelHeader, Segmented, SettingRow, Textarea, Toggle, ToggleSetting } from "@/components/ui";
import { client, ENGAGEMENTS } from "@/lib/org";

const SWATCHES = ["#26890D", "#1D4E89", "#8A5A12", "#3B4B66", "#7A2E3B", "#6D28D9"];

export function Branding({ id }: { id: string }) {
  const c = client(id)!;
  const router = useRouter();
  const { branding, setBranding, toast } = useApp();
  const [color, setColor] = useState(c.color);
  const [sso, setSso] = useState<"sso" | "code">("sso");
  const eng = ENGAGEMENTS.find((e) => e.client === id)!;

  return (
    <div className="grid items-start gap-8 xl:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col gap-6">
        <Panel>
          <PanelHeader title="Identity" description="Shown on the participant portal, emails and reports" />
          <div className="flex flex-col gap-5 p-4">
            <Field label="Logo" hint="SVG or PNG, at least 400px wide">
              <div className="flex items-center gap-3">
                <ClientMark id={id} size="lg" />
                <Button size="sm" icon={Upload}>
                  Replace
                </Button>
              </div>
            </Field>
            <Field label="Brand colour">
              <div className="flex flex-wrap items-center gap-2">
                {SWATCHES.map((s) => (
                  <button key={s} aria-label={s} onClick={() => setColor(s)} className={cn("size-7 rounded-md ring-offset-2 transition", color === s && "ring-2 ring-zinc-900")} style={{ background: s }} />
                ))}
                <Input className="ml-1 w-28 font-mono text-xs" value={color} onChange={(e) => setColor(e.target.value)} />
              </div>
            </Field>
            <Field label="Portal address">
              <div className="flex">
                <Input className="rounded-r-none" defaultValue={c.domain.split(".")[0]} />
                <span className="flex h-9 items-center whitespace-nowrap rounded-r-md border border-l-0 border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-500">.assess.possobuild.ai</span>
              </div>
              <span className="flex items-center gap-1 text-xs text-emerald-700">
                <Check className="size-3" /> DNS verified · SSL active
              </span>
            </Field>
            <Field label="Welcome message">
              <Textarea rows={3} defaultValue={`Everything you need for ${eng.name} is in one place: online tools, interviews and your feedback survey.`} />
            </Field>
          </div>
        </Panel>
        <Panel>
          <PanelHeader title="Portal behaviour" />
          <div className="px-4">
            <SettingRow title="Participant sign-in" description="Email one-time code, optionally with the client's SSO">
              <Segmented
                value={sso}
                onChange={setSso}
                options={[
                  { value: "sso", label: "Code + SSO" },
                  { value: "code", label: "Code only" },
                ]}
              />
            </SettingRow>
            <ToggleSetting title='Show "Powered by PossoBuild"' description="In the participant footer and emails" initial />
            <SettingRow title="Apply branding to the portal" description="Preview it from the participant view">
              <Toggle
                on={branding}
                onChange={(v) => {
                  setBranding(v);
                  toast(v ? "Client branding is on for the participant portal" : "Default branding restored");
                }}
              />
            </SettingRow>
          </div>
        </Panel>
      </div>

      <div className="xl:sticky xl:top-36">
        <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-400">Live preview · sign-in page</div>
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)]">
          <div className="flex items-center gap-2 border-b border-zinc-100 bg-zinc-50 px-4 py-2">
            <span className="size-2 rounded-full bg-zinc-300" />
            <span className="size-2 rounded-full bg-zinc-300" />
            <span className="mx-auto font-mono text-[11px] text-zinc-400">{c.domain}</span>
          </div>
          <div className="grid min-h-80 grid-cols-2">
            <div className="flex flex-col justify-between p-6 text-white" style={{ background: color }}>
              <span className="flex items-center gap-2 text-[13px] font-semibold">
                <span className="grid size-5 place-items-center rounded bg-white text-[10px] font-bold" style={{ color }}>
                  {c.initial}
                </span>
                {c.short}
              </span>
              <div>
                <div className="text-lg font-semibold leading-tight">{eng.name}</div>
                <div className="mt-1 text-xs text-white/70">
                  {eng.cohort} · closes {eng.closes}
                </div>
              </div>
            </div>
            <div className="flex flex-col p-6">
              <div className="font-semibold">Sign in</div>
              <div className="mt-1 text-xs text-zinc-500">Use the email your invitation was sent to.</div>
              <div className="mt-4 flex h-8 items-center rounded-md border border-zinc-200 px-2.5 text-xs text-zinc-400">name@{id}.com</div>
              <div className="mt-2 grid h-8 place-items-center rounded-md text-xs font-medium text-white" style={{ background: color }}>
                Send sign-in code
              </div>
              <div className="mt-auto flex items-center gap-1.5 pt-6 text-[11px] text-zinc-400">
                Powered by <Logo className="origin-left scale-75 text-zinc-500" />
              </div>
            </div>
          </div>
        </div>
        <Button
          className="mt-3"
          icon={Eye}
          onClick={() => {
            setBranding(true);
            router.push("/portal/sign-in");
          }}
        >
          Open the participant portal
        </Button>
      </div>
    </div>
  );
}
