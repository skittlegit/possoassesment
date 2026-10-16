"use client";

import { ArrowRight, Check, ClipboardCheck, PenLine, Settings2, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthPage, MicrosoftMark, OrDivider } from "@/components/auth-layout";
import { LogoMark } from "@/components/logo";
import { Button, Callout, Field, Input, Panel } from "@/components/ui";

const ROLES = [
  {
    href: "/admin",
    icon: Settings2,
    title: "Admin console",
    who: "Priya Shah · Engagement Manager",
    points: ["Clients, branding and access", "Engagements, batteries and weights", "Scoring engine, reports and audit log"],
  },
  {
    href: "/assessor",
    icon: PenLine,
    title: "Assessor workspace",
    who: "Meera Iyer · Lead Assessor",
    points: ["Scoring queue with anchored rubrics", "Live session room and AI score review", "Calibration flags and sign-off"],
  },
  {
    href: "/portal/sign-in",
    icon: ClipboardCheck,
    title: "Participant portal",
    who: "Ananya Rao · Deloitte",
    points: ["Branded overview and assessments", "Timed players, booking and 360°", "Consent, schedule and results"],
  },
];

export default function Login() {
  const router = useRouter();
  return (
    <AuthPage
      icon={<LogoMark className="size-9" />}
      title="Sign in to PossoBuild"
      description="For consultants, assessors and client viewers. Participants sign in from the link in their invitation email."
      form={
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            router.push("/admin");
          }}
        >
          <Field label="Work email">
            <Input type="email" placeholder="you@company.com" defaultValue="priya.shah@possobuild.ai" />
          </Field>
          <Button variant="primary" block onClick={() => router.push("/admin")}>
            Continue with email
          </Button>
          <OrDivider />
          <Button block onClick={() => router.push("/admin")}>
            <MicrosoftMark />
            Continue with Microsoft
          </Button>
        </form>
      }
      note={
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="size-3.5" /> Admins and assessors use 2-step verification.{" "}
          <Link href="/help" className="-my-1 inline-block py-1 font-medium text-zinc-700 underline underline-offset-2">
            Need help?
          </Link>
        </span>
      }
      aside={
        <>
          <div className="mb-4 flex items-end gap-3">
            <div>
              <h2 className="text-[15px] font-semibold tracking-tight">Explore the demo</h2>
              <p className="mt-0.5 text-[13px] text-zinc-500">No sign-in needed. Each workspace is filled with mock data for Deloitte&apos;s Cohort 3.</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            {ROLES.map((r) => (
              <Panel key={r.title}>
                <div className="flex flex-wrap items-center gap-3 border-b border-zinc-100 px-4 py-3.5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-md bg-zinc-900 text-white">
                    <r.icon className="size-4" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-semibold">{r.title}</div>
                    <div className="text-xs text-zinc-500">Signed in as {r.who}</div>
                  </div>
                  <Button size="sm" href={r.href} iconRight={ArrowRight}>
                    Open
                  </Button>
                </div>
                <ul className="grid gap-x-4 gap-y-1.5 px-4 py-3 text-[13px] text-zinc-600 sm:grid-cols-3">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-zinc-400" />
                      {p}
                    </li>
                  ))}
                </ul>
              </Panel>
            ))}
          </div>
          <Callout className="mt-4">Switch roles any time from the account menu (top right) inside the app.</Callout>
        </>
      }
    />
  );
}
