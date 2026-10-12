"use client";

import { Check, Clock, Mic, Monitor, ShieldCheck, Video, Wifi } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PortalBrand } from "@/components/portal-shell";
import { useApp } from "@/components/providers";
import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { Badge, Button, Callout, cn, Panel, PanelHeader } from "@/components/ui";
import { ENG, PHASES, TOOLS } from "@/lib/data";

const CONSENTS = [
  ["Use of my responses", "My responses are used to assess my competencies for this programme only, as described in the privacy notice."],
  ["Recording & AI", "Live and AI-led sessions are recorded and transcribed for scoring and quality review. I'll always be told when I'm speaking with an AI, and a person reviews every AI score."],
  ["Integrity", "I'll complete the tools myself, without outside help."],
];
const STEPS = ["What to expect", "System check", "Consent"];

export default function Welcome() {
  const router = useRouter();
  const { toast } = useApp();
  const [step, setStep] = useState(0);
  const [agreed, setAgreed] = useState([false, false, false]);

  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader
        brand={<PortalBrand />}
        nav={false}
        right={
          <ol className="hidden items-center gap-4 text-[13px] sm:flex">
            {STEPS.map((s, i) => (
              <li key={s} className={cn("flex items-center gap-2", i === step ? "font-medium text-zinc-950" : "text-zinc-400")}>
                <span className={cn("grid size-5 place-items-center rounded-full font-mono text-[10.5px]", i < step ? "bg-zinc-900 text-white" : i === step ? "bg-accent text-white" : "border border-zinc-300")}>{i < step ? <Check className="size-3" strokeWidth={3} /> : i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        }
      />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-20 pt-14">
        <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">
          Step {step + 1} of 3 · {STEPS[step]}
        </div>

        {step === 0 && (
          <>
            <h1 className="mt-2 text-[26px] font-semibold tracking-[-0.02em]">Welcome, Ananya</h1>
            <p className="mt-1.5 text-[14px] leading-relaxed text-zinc-500">These tools look at how you think, decide and lead. There are no right personalities or trick questions; we want to see how you work at your best.</p>
            <div className="mt-8 flex flex-col gap-6">
              {([1, 2, 3] as const).map((ph) => (
                <Panel key={ph}>
                  <PanelHeader title={PHASES[ph].name} description={PHASES[ph].note} />
                  <div className="divide-y divide-zinc-100">
                    {TOOLS.filter((t) => t.phase === ph).map((t) => (
                      <div key={t.id} className="flex items-center gap-3 px-4 py-2.5 text-[13.5px]">
                        <span className="flex-1">{t.name}</span>
                        <span className="font-mono text-xs text-zinc-400">{t.dur} min</span>
                      </div>
                    ))}
                  </div>
                </Panel>
              ))}
            </div>
            <Callout icon={Clock} className="mt-6">
              About 6 hours in total. Finish everything by <b className="text-zinc-900">{ENG.deadline}</b>.
            </Callout>
          </>
        )}

        {step === 1 && (
          <>
            <h1 className="mt-2 text-[26px] font-semibold tracking-[-0.02em]">Let&apos;s check your setup</h1>
            <p className="mt-1.5 text-[14px] text-zinc-500">Some tools use your camera and microphone. Everything looks good.</p>
            <Panel className="mt-8 divide-y divide-zinc-100">
              {[
                [Monitor, "Browser", "Chrome 131 is supported"],
                [Wifi, "Connection", "42 Mbps, stable"],
                [Video, "Camera", "HD webcam detected"],
                [Mic, "Microphone", "Headset detected, signal good"],
              ].map(([I, t, d]) => {
                const Icon = I as typeof Monitor;
                return (
                  <div key={t as string} className="flex items-center gap-3 px-4 py-3">
                    <Icon className="size-4 text-zinc-400" />
                    <div className="flex-1">
                      <div className="text-[13.5px] font-medium">{t as string}</div>
                      <div className="text-xs text-zinc-500">{d as string}</div>
                    </div>
                    <Badge tone="ok" dot>
                      Ready
                    </Badge>
                  </div>
                );
              })}
            </Panel>
          </>
        )}

        {step === 2 && (
          <>
            <h1 className="mt-2 text-[26px] font-semibold tracking-[-0.02em]">Your consent</h1>
            <p className="mt-1.5 text-[14px] text-zinc-500">Please read and agree to each before you start. You can review these any time from your profile.</p>
            <Panel className="mt-8 divide-y divide-zinc-100">
              {CONSENTS.map(([t, d], i) => (
                <label key={t} className="flex cursor-pointer gap-3 px-4 py-3.5 hover:bg-zinc-50">
                  <input type="checkbox" className="mt-0.5 size-4 shrink-0" checked={agreed[i]} onChange={(e) => setAgreed((a) => a.map((x, j) => (j === i ? e.target.checked : x)))} />
                  <span>
                    <span className="block text-[13.5px] font-medium">{t}</span>
                    <span className="mt-0.5 block text-[13px] leading-relaxed text-zinc-600">{d}</span>
                  </span>
                </label>
              ))}
            </Panel>
            <Callout icon={ShieldCheck} className="mt-6">
              Your data stays in India and is deleted 12 months after the programme closes.
            </Callout>
          </>
        )}

        <div className="mt-10 flex items-center gap-2 border-t border-zinc-200 pt-5">
          {step > 0 && <Button onClick={() => setStep(step - 1)}>Back</Button>}
          {step < 2 ? (
            <Button variant="primary" className="ml-auto" onClick={() => setStep(step + 1)}>
              Continue
            </Button>
          ) : (
            <Button
              variant="primary"
              className="ml-auto"
              disabled={!agreed.every(Boolean)}
              onClick={() => {
                toast("Welcome aboard, Ananya");
                router.push("/portal");
              }}
            >
              Agree and continue
            </Button>
          )}
        </div>
      </main>
      <PublicFooter compact />
    </div>
  );
}
