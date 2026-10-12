"use client";

import { ArrowLeft, LifeBuoy, Save, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { AuthPage, MicrosoftMark, OrDivider } from "@/components/auth-layout";
import { Logo } from "@/components/logo";
import { PortalBrand } from "@/components/portal-shell";
import { useApp } from "@/components/providers";
import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { Button, Field, Input, Metrics, Panel, PanelHeader, ToolIcon } from "@/components/ui";
import { ANANYA, ENG, PHASES, TOOLS } from "@/lib/data";

function Overview() {
  return (
    <>
      <Panel>
        <PanelHeader title={ENG.name} description={`${ENG.cohort} · ${ENG.level} · ${ENG.window}`} />
        <div className="p-4">
          <Metrics
            items={[
              { label: "Assessments", value: TOOLS.length },
              { label: "Total time", value: "~6 hrs", hint: "over two weeks" },
              { label: "Window closes", value: "10 Oct", hint: "Sat, 23:59 IST" },
            ]}
          />
        </div>
        {([1, 2, 3] as const).map((ph) => (
          <div key={ph} className="border-t border-zinc-100">
            <div className="flex items-baseline gap-3 bg-zinc-50/60 px-4 py-2">
              <span className="font-mono text-[11px] text-zinc-400">0{ph}</span>
              <span className="text-[13px] font-medium">{PHASES[ph].name}</span>
              <span className="ml-auto hidden text-xs text-zinc-500 sm:block">{PHASES[ph].note}</span>
            </div>
            <div className="grid divide-zinc-100 sm:grid-cols-2 sm:divide-x">
              {TOOLS.filter((t) => t.phase === ph).map((t) => (
                <div key={t.id} className="flex items-center gap-3 border-t border-zinc-100 px-4 py-2.5">
                  <ToolIcon name={t.icon} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-medium">{t.name}</div>
                    <div className="truncate text-xs text-zinc-500">{t.mode}</div>
                  </div>
                  <span className="font-mono text-xs text-zinc-400">{t.dur}m</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Panel>
      <div className="mt-4 grid gap-px overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200 sm:grid-cols-3">
        {[
          [ShieldCheck, "No password", "A one-time code is emailed to you each time you sign in."],
          [Save, "Saves as you go", "Lost connection? Sign back in and carry on where you left off."],
          [LifeBuoy, "Help on hand", "Chat with support Mon–Sat, 8:00–20:00 IST."],
        ].map(([I, t, d]) => {
          const Icon = I as typeof Save;
          return (
            <div key={t as string} className="bg-white p-4">
              <Icon className="size-4 text-accent" />
              <div className="mt-2 text-[13.5px] font-medium">{t as string}</div>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">{d as string}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default function PortalSignIn() {
  const router = useRouter();
  const { toast, branding } = useApp();
  const [step, setStep] = useState<"email" | "code">("email");
  const otp = useRef<(HTMLInputElement | null)[]>([]);
  const toCode = () => {
    setStep("code");
    setTimeout(() => otp.current[0]?.focus(), 0);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader
        brand={<PortalBrand />}
        nav={false}
        right={
          branding ? (
            <span className="flex items-center gap-1.5 text-xs text-zinc-400">
              Powered by <Logo className="origin-left scale-75 text-zinc-500" />
            </span>
          ) : null
        }
      />
      <main className="flex-1">
        <AuthPage
          eyebrow="Assessment portal"
          title={step === "email" ? "Sign in" : "Check your email"}
          description={
            step === "email" ? (
              "Use the work email your invitation was sent to. We'll email you a one-time code."
            ) : (
              <>
                We sent a 6-digit code to <span className="font-medium text-zinc-900">{ANANYA.email}</span>. It expires in 10 minutes.
              </>
            )
          }
          form={
            step === "email" ? (
              <form
                className="flex flex-col gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  toCode();
                }}
              >
                <Field label="Work email">
                  <Input type="email" defaultValue={ANANYA.email} />
                </Field>
                <Button variant="primary" block onClick={toCode}>
                  Email me a code
                </Button>
                <OrDivider />
                <Button block onClick={() => router.push("/portal/welcome")}>
                  <MicrosoftMark />
                  Use company sign-in
                </Button>
              </form>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-6 gap-2">
                  {Array.from({ length: 6 }, (_, i) => (
                    <input
                      key={i}
                      ref={(el) => {
                        otp.current[i] = el;
                      }}
                      maxLength={1}
                      inputMode="numeric"
                      aria-label={`Digit ${i + 1}`}
                      onChange={(e) => e.target.value && otp.current[i + 1]?.focus()}
                      className="h-11 rounded-md border border-zinc-200 text-center font-mono text-lg outline-none focus:border-accent focus:ring-3 focus:ring-accent-ring"
                    />
                  ))}
                </div>
                <Button variant="primary" block onClick={() => router.push("/portal/welcome")}>
                  Verify and continue
                </Button>
                <div className="flex items-center text-[13px]">
                  <button onClick={() => setStep("email")} className="inline-flex items-center gap-1.5 text-zinc-500 hover:text-zinc-900">
                    <ArrowLeft className="size-3.5" /> Different email
                  </button>
                  <button className="ml-auto font-medium text-accent hover:underline" onClick={() => toast("New code sent")}>
                    Resend code
                  </button>
                </div>
              </div>
            )
          }
          note="By signing in you agree to the assessment privacy notice. Your responses are used only for this programme and retained for 12 months."
          aside={<Overview />}
        />
      </main>
      <PublicFooter compact />
    </div>
  );
}
