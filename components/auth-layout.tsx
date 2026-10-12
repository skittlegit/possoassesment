"use client";

import type { ReactNode } from "react";
import { Panel } from "./ui";

/* Sign-in page body: form on the left, supporting content on the right, inside the normal public header/footer. */
export function AuthPage({ icon, eyebrow, title, description, form, note, aside }: { icon?: ReactNode; eyebrow?: ReactNode; title: ReactNode; description?: ReactNode; form: ReactNode; note?: ReactNode; aside: ReactNode }) {
  return (
    <div className="mx-auto grid w-full max-w-[1320px] items-start gap-10 px-5 pb-20 pt-8 lg:grid-cols-[400px_minmax(0,1fr)] lg:gap-14 lg:px-8">
      <div className="lg:sticky lg:top-24">
        {icon && <div className="mb-5">{icon}</div>}
        {eyebrow && <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-accent">{eyebrow}</div>}
        <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.02em]">{title}</h1>
        {description && <p className="mt-1.5 text-[14px] leading-relaxed text-zinc-500">{description}</p>}
        <Panel className="mt-6 p-5">{form}</Panel>
        {note && <div className="mt-4 text-xs leading-relaxed text-zinc-500">{note}</div>}
      </div>
      <div className="min-w-0">{aside}</div>
    </div>
  );
}

export function OrDivider() {
  return (
    <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-wider text-zinc-400">
      <span className="h-px flex-1 bg-zinc-200" />
      or
      <span className="h-px flex-1 bg-zinc-200" />
    </div>
  );
}

export function MicrosoftMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 21 21" aria-hidden>
      <rect width="10" height="10" fill="#F25022" />
      <rect x="11" width="10" height="10" fill="#7FBA00" />
      <rect y="11" width="10" height="10" fill="#00A4EF" />
      <rect x="11" y="11" width="10" height="10" fill="#FFB900" />
    </svg>
  );
}
