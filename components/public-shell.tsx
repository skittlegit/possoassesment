"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Logo, LogoMark } from "./logo";
import { Button, cn } from "./ui";

const LINKS = [
  ["Platform", "/#platform"],
  ["Tools", "/#tools"],
  ["Scoring", "/#scoring"],
  ["Trust", "/#trust"],
  ["Help", "/help"],
];

/* Public (pre-sign-in) header. Same height, border and container as the in-app top bar. */
export function PublicHeader({ brand, right, nav = true }: { brand?: ReactNode; right?: ReactNode; nav?: boolean }) {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1320px] items-center gap-6 px-5 lg:px-8">
        {brand ?? (
          <Link href="/" aria-label="PossoBuild home" className="flex items-center gap-2">
            <LogoMark className="size-6" />
            <span className="text-[15px] font-semibold tracking-tight">PossoBuild</span>
          </Link>
        )}
        {nav && (
          <nav className="hidden items-center gap-1 md:flex">
            {LINKS.map(([l, h]) => (
              <Link key={l} href={h} className={cn("rounded-md px-2.5 py-1.5 text-[13.5px] transition-colors hover:bg-zinc-100", path === h ? "font-medium text-zinc-950" : "text-zinc-500 hover:text-zinc-900")}>
                {l}
              </Link>
            ))}
          </nav>
        )}
        <div className="ml-auto flex items-center gap-2">
          {right !== undefined ? right : (
            <>
              <Button variant="ghost" size="sm" href="/login">
                Sign in
              </Button>
              <Button variant="primary" size="sm" href="/login">
                Explore the demo
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function PublicFooter({ compact }: { compact?: boolean }) {
  if (compact)
    return (
      <footer className="border-t border-zinc-200">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-x-5 gap-y-2 px-5 py-5 text-xs text-zinc-500 lg:px-8">
          <span>© 2026 PossoBuild</span>
          <Link href="/help" className="-my-1 inline-block py-1 hover:text-zinc-900">
            Help
          </Link>
          <span>Privacy</span>
          <span>Accessibility</span>
          <span className="ml-auto flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-emerald-500" /> All systems operational
          </span>
        </div>
      </footer>
    );
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-12 md:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Logo className="text-zinc-950" />
          <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-zinc-500">Assessment centres for leadership hiring and development, from invitation to calibrated report.</p>
        </div>
        {(
          [
            ["Product", [["Admin console", "/admin"], ["Assessor workspace", "/assessor"], ["Participant portal", "/portal/sign-in"]]],
            ["Platform", [["Tools", "/#tools"], ["Scoring", "/#scoring"], ["Trust & compliance", "/#trust"], ["Beyond the brief", "/extras"]]],
            ["Support", [["Help centre", "/help"], ["Sign in", "/login"], ["System status", "/help#status"]]],
          ] as [string, string[][]][]
        ).map(([t, items]) => (
          <div key={t}>
            <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-400">{t}</div>
            <ul className="mt-3 flex flex-col gap-2 text-[13.5px]">
              {items.map(([l, h]) => (
                <li key={l}>
                  <Link href={h} className="-my-1 inline-block py-1 text-zinc-600 hover:text-zinc-950">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-zinc-100">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-4 px-5 py-4 text-xs text-zinc-400 lg:px-8">
          <span>© 2026 PossoBuild · Prototype with mock data</span>
          <span className="ml-auto flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-emerald-500" /> All systems operational
          </span>
        </div>
      </div>
    </footer>
  );
}

/* Eyebrow + heading block used for landing-page sections. */
export function SectionIntro({ eyebrow, title, children, className }: { eyebrow: string; title: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">{eyebrow}</div>
      <h2 className="mt-2 text-[26px] font-semibold leading-tight tracking-[-0.02em]">{title}</h2>
      {children && <p className="mt-2 text-[14.5px] leading-relaxed text-zinc-500">{children}</p>}
    </div>
  );
}
