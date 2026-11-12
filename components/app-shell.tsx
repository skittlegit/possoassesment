"use client";

import { ArrowRight, Bell, Building2, Check, CircleHelp, ClipboardList, CornerDownLeft, FileText, Globe, LogOut, PenLine, Search, Settings, UserRound, Users, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { TOOL_ROUTE, TOOLS } from "@/lib/data";
import { ALL_MEMBERS, CLIENTS, ENGAGEMENTS, client } from "@/lib/org";
import { ClientLogo, LogoMark } from "./logo";
import { useApp } from "./providers";
import { Avatar, cn, Kbd, Menu, MenuDivider, MenuItem, MenuLabel, useReturnFocus } from "./ui";

export type Role = "admin" | "assessor" | "participant";

const NAV: Record<Role, { href: string; label: string; exact?: boolean }[]> = {
  admin: [
    { href: "/admin", label: "Overview", exact: true },
    { href: "/admin/clients", label: "Clients" },
    { href: "/admin/engagements", label: "Engagements" },
    { href: "/admin/participants", label: "Participants" },
    { href: "/admin/library", label: "Library" },
    { href: "/admin/team", label: "Team" },
    { href: "/admin/audit", label: "Audit log" },
  ],
  assessor: [
    { href: "/assessor", label: "Today", exact: true },
    { href: "/assessor/queue", label: "Scoring queue" },
    { href: "/assessor/sessions", label: "Sessions" },
    { href: "/assessor/participants", label: "Participants" },
    { href: "/assessor/calibration", label: "Calibration" },
  ],
  participant: [
    { href: "/portal", label: "Overview", exact: true },
    { href: "/portal/assessments", label: "Assessments" },
    { href: "/portal/schedule", label: "Schedule" },
    { href: "/portal/results", label: "Results" },
    { href: "/portal/help", label: "Help" },
  ],
};

const HOME: Record<Role, string> = { admin: "/admin", assessor: "/assessor", participant: "/portal" };

const ME: Record<Role, { name: string; email: string; initials: string; workspace: string }> = {
  admin: { name: "Priya Shah", email: "priya.shah@possobuild.ai", initials: "PS", workspace: "PossoBuild Consulting" },
  assessor: { name: "Meera Iyer", email: "meera.iyer@possobuild.ai", initials: "MI", workspace: "Assessor workspace" },
  participant: { name: "Ananya Rao", email: "ananya.rao@deloitte.com", initials: "AR", workspace: "Junior Managers Assessment Centre" },
};

/* [text, age, where it leads] */
const NOTIFS: Record<Role, [string, string, string][]> = {
  admin: [
    ["Score discrepancy flagged · Ananya Rao, Leading People", "2h", "/admin/engagements/deloitte-jmac-c3/scoring"],
    ["Rahul Bhat is 3 days overdue on the in-basket", "5h", "/admin/participants/P-1264"],
    ["Rohan Mehta completed all online tools", "1d", "/admin/participants/P-1242"],
    ["Manoj Kumar's BEI moved to today 10:30", "1d", "/admin/engagements/deloitte-jmac-c3/participants"],
  ],
  assessor: [
    ["Score discrepancy flagged · Ananya Rao, Leading People", "2h", "/assessor/calibration/f-301"],
    ["Rahul Bhat is 3 days overdue on the in-basket", "5h", "/assessor/participants/P-1264"],
    ["Rohan Mehta completed all online tools", "1d", "/assessor/queue"],
    ["Manoj Kumar's BEI moved to today 10:30", "1d", "/assessor/sessions"],
  ],
  participant: [
    ["Book your BEI slot by Mon 5 Oct", "1h", "/portal/assessments/bei"],
    ["Role play confirmed for Tue 6 Oct, 11:00", "1d", "/portal/schedule"],
    ["4 of 7 raters have completed your 360°", "1d", "/portal/assessments/f360"],
  ],
};

export function StaffShell({ role, children }: { role: Role; children: ReactNode }) {
  const path = usePathname();
  const [palette, setPalette] = useState(false);
  const me = ME[role];
  const { toast } = useApp();
  const [read, setRead] = useState<string[]>([]);
  const [lang, setLang] = useState("EN");
  const unread = NOTIFS[role].filter(([t]) => !read.includes(t)).length;
  const isP = role === "participant";

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1320px] items-center gap-3 px-5 lg:px-8">
          <Link href={HOME[role]} className="flex items-center gap-2" aria-label="Home">
            <LogoMark className="size-6" />
          </Link>
          <span className="text-zinc-300">/</span>
          <span className="flex min-w-0 items-center gap-2 text-[13.5px] font-medium">
            {isP ? (
              <>
                <ClientLogo className="text-[16px]" />
                <span className="text-zinc-300 max-sm:hidden">/</span>
              </>
            ) : null}
            <span className={cn("truncate", isP && "max-sm:hidden")}>{me.workspace}</span>
            <span className="rounded border border-zinc-200 px-1 font-mono text-[11px] uppercase tracking-wide text-zinc-500 max-sm:hidden">{role}</span>
          </span>

          <div className="ml-auto flex items-center gap-1">
            {isP && (
              <Menu
                width={200}
                trigger={() => (
                  <button className="flex h-8 items-center gap-1.5 rounded-md px-2 text-[13px] text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900" aria-label="Language">
                    <Globe className="size-4" />
                    <span className="max-sm:hidden">{lang}</span>
                  </button>
                )}
              >
                {(close) => (
                  <>
                    <MenuLabel>Language</MenuLabel>
                    {[
                      ["EN", "English"],
                      ["HI", "हिन्दी"],
                      ["TE", "తెలుగు"],
                      ["TA", "தமிழ்"],
                      ["BN", "বাংলা"],
                    ].map(([code, l]) => (
                      <MenuItem
                        key={code}
                        hint={lang === code ? <Check className="size-3.5 text-zinc-500" /> : undefined}
                        onClick={() => {
                          close();
                          setLang(code);
                          if (code !== "EN") toast(`Instructions will show in ${l}. Assessment content stays in English.`);
                        }}
                      >
                        {l}
                      </MenuItem>
                    ))}
                  </>
                )}
              </Menu>
            )}
            <button onClick={() => setPalette(true)} className="mr-1 hidden h-8 w-56 items-center gap-2 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 text-[13px] text-zinc-500 transition hover:border-zinc-300 md:flex">
              <Search className="size-3.5" />
              <span className="flex-1 text-left">Search…</span>
              <Kbd>Ctrl K</Kbd>
            </button>
            <button onClick={() => setPalette(true)} className="grid size-8 place-items-center rounded-md text-zinc-500 hover:bg-zinc-100 md:hidden" aria-label="Search">
              <Search className="size-4" />
            </button>
            <Menu
              width={340}
              trigger={() => (
                <button className="relative grid size-8 place-items-center rounded-md text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900" aria-label="Notifications">
                  <Bell className="size-4" />
                  {unread > 0 && <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-accent" />}
                </button>
              )}
            >
              {(close) => (
                <>
                  <div className="flex items-center pr-1">
                    <MenuLabel>Notifications</MenuLabel>
                    {unread > 0 && (
                      <button type="button" onClick={() => setRead(NOTIFS[role].map(([t]) => t))} className="ml-auto pt-1 text-xs font-medium text-zinc-500 hover:text-zinc-900">
                        Mark all as read
                      </button>
                    )}
                  </div>
                  {NOTIFS[role].map(([t, w, href]) => {
                    const isRead = read.includes(t);
                    return (
                      <Link
                        key={t}
                        href={href}
                        role="menuitem"
                        onClick={() => {
                          setRead((r) => (r.includes(t) ? r : [...r, t]));
                          close();
                        }}
                        className="flex gap-2.5 rounded-md px-2 py-2 text-[13px] hover:bg-zinc-100"
                      >
                        <span className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", isRead ? "bg-transparent" : "bg-accent")} />
                        <span className={cn("flex-1", isRead ? "text-zinc-500" : "text-zinc-800")}>{t}</span>
                        <span className="font-mono text-[11px] text-zinc-500">{w}</span>
                      </Link>
                    );
                  })}
                </>
              )}
            </Menu>
            <Link href={isP ? "/portal/help" : "/help"} className="grid size-8 place-items-center rounded-md text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900" aria-label="Help">
              <CircleHelp className="size-4" />
            </Link>
            <AccountMenu
              name={me.name}
              email={me.email}
              initials={me.initials}
              settingsHref={role === "admin" ? "/admin/settings" : undefined}
              extra={
                isP
                  ? (close) => (
                      <>
                        <MenuItem icon={UserRound} href="/portal/profile" onClick={close}>
                          Profile & privacy
                        </MenuItem>
                      </>
                    )
                  : undefined
              }
            />
          </div>
        </div>
        <nav aria-label="Main" className="mx-auto flex max-w-[1320px] gap-1 overflow-x-auto px-3 lg:px-6">
          {NAV[role].map((n) => {
            const on = n.exact ? path === n.href : path.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "relative shrink-0 rounded-md px-2.5 py-1.5 text-[13.5px] transition-colors",
                  "mb-1.5 hover:bg-zinc-100",
                  on ? "font-medium text-zinc-950 after:absolute after:inset-x-2.5 after:-bottom-1.5 after:h-0.5 after:rounded-full after:bg-zinc-950" : "text-zinc-500 hover:text-zinc-900",
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <main className="mx-auto max-w-[1320px] px-5 pb-20 pt-8 lg:px-8">{children}</main>
      {palette && <CommandPalette onClose={() => setPalette(false)} role={role} />}
    </div>
  );
}

export function AccountMenu({ name, email, initials, settingsHref, extra }: { name: string; email: string; initials: string; settingsHref?: string; extra?: (close: () => void) => ReactNode }) {
  return (
    <Menu
      width={250}
      trigger={() => (
        <button className="ml-1 rounded-full" aria-label="Account">
          <Avatar initials={initials} size="sm" />
        </button>
      )}
    >
      {(close) => (
        <>
          <div className="px-2 py-2">
            <div className="text-[13px] font-medium">{name}</div>
            <div className="truncate text-xs text-zinc-500">{email}</div>
          </div>
          <MenuDivider />
          {extra?.(close)}
          {settingsHref && (
            <MenuItem icon={Settings} href={settingsHref} onClick={close}>
              Settings
            </MenuItem>
          )}
          <MenuLabel>Demo · view as</MenuLabel>
          <MenuItem icon={Building2} href="/admin" onClick={close}>
            Admin
          </MenuItem>
          <MenuItem icon={PenLine} href="/assessor" onClick={close}>
            Assessor
          </MenuItem>
          <MenuItem icon={UserRound} href="/portal" onClick={close}>
            Participant
          </MenuItem>
          <MenuDivider />
          <MenuItem icon={LogOut} href="/login" onClick={close}>
            Sign out
          </MenuItem>
        </>
      )}
    </Menu>
  );
}

/* ---------------- Command palette ---------------- */

type Cmd = { label: string; sub?: string; href: string; icon: LucideIcon; group: string };

function CommandPalette({ onClose, role }: { onClose: () => void; role: Role }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  useReturnFocus(true);

  const all = useMemo<Cmd[]>(() => {
    const pages: Cmd[] = NAV[role].map((n) => ({ label: n.label, href: n.href, icon: ArrowRight, group: "Pages" }));
    if (role === "participant") {
      return [
        ...pages,
        { label: "Profile & privacy", href: "/portal/profile", icon: UserRound, group: "Pages" },
        ...TOOLS.map((t) => ({ label: t.name, sub: t.type, href: TOOL_ROUTE(t.id), icon: ClipboardList, group: "Assessments" })),
      ];
    }
    if (role === "assessor") {
      return [
        ...pages,
        ...ALL_MEMBERS.filter((m) => m.eng === "deloitte-jmac-c3").map((m) => ({ label: m.name, sub: m.id, href: `/assessor/participants/${m.id}`, icon: UserRound, group: "Participants" })),
      ];
    }
    return [
      ...pages,
      { label: "Settings", href: "/admin/settings", icon: Settings, group: "Pages" },
      { label: "New engagement", href: "/admin/engagements/new", icon: FileText, group: "Actions" },
      ...CLIENTS.map((c) => ({ label: c.name, sub: c.industry, href: `/admin/clients/${c.id}`, icon: Building2, group: "Clients" })),
      ...ENGAGEMENTS.map((e) => ({ label: `${e.name} · ${e.cohort}`, sub: client(e.client)!.short, href: `/admin/engagements/${e.id}`, icon: Users, group: "Engagements" })),
      ...ALL_MEMBERS.map((m) => ({ label: m.name, sub: `${m.id} · ${client(m.client)!.short}`, href: `/admin/participants/${m.id}`, icon: UserRound, group: "Participants" })),
    ];
  }, [role]);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    const list = s ? all.filter((c) => (c.label + " " + (c.sub ?? "")).toLowerCase().includes(s)) : all.filter((c) => c.group !== "Participants");
    return list.slice(0, 40);
  }, [q, all]);

  const go = (c?: Cmd) => {
    if (!c) return;
    onClose();
    router.push(c.href);
  };
  let lastGroup = "";

  return (
    <div className="fixed inset-0 z-[95] bg-zinc-950/30 px-4 pt-[12vh] backdrop-blur-[2px]" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Search" className="mx-auto w-full max-w-xl overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-[0_24px_64px_rgba(0,0,0,0.2)]" style={{ animation: "rise .14s ease-out" }}>
        <div className="flex items-center gap-2.5 border-b border-zinc-100 px-4">
          <Search className="size-4 text-zinc-400" />
          <input
            ref={input}
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-results"
            aria-activedescendant={results.length ? `cmd-${idx}` : undefined}
            aria-label="Search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setIdx((i) => Math.min(results.length - 1, i + 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setIdx((i) => Math.max(0, i - 1));
              } else if (e.key === "Tab") {
                // Everything in the palette is reached with the arrow keys, so Tab stays on the field.
                e.preventDefault();
              } else if (e.key === "Enter") go(results[idx]);
              else if (e.key === "Escape") onClose();
            }}
            placeholder={role === "admin" ? "Search clients, engagements, participants, pages…" : role === "participant" ? "Search assessments and pages…" : "Search participants and pages…"}
            className="h-12 flex-1 bg-transparent text-[14px] outline-none placeholder:text-zinc-400"
          />
          <Kbd>Esc</Kbd>
        </div>
        <div id="cmd-results" role="listbox" aria-label="Results" className="max-h-[50vh] overflow-auto p-1.5">
          {results.length === 0 && <div className="px-3 py-8 text-center text-[13px] text-zinc-500">No results for “{q}”</div>}
          {results.map((c, i) => {
            const header = c.group !== lastGroup ? c.group : null;
            lastGroup = c.group;
            return (
              <div key={c.group + c.href + i}>
                {header && <div className="px-2.5 pb-1 pt-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">{header}</div>}
                <button
                  id={`cmd-${i}`}
                  role="option"
                  aria-selected={i === idx}
                  tabIndex={-1}
                  onMouseEnter={() => setIdx(i)}
                  onClick={() => go(c)}
                  className={cn("flex h-9 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-[13.5px]", i === idx ? "bg-zinc-100" : "")}
                >
                  <c.icon className="size-4 text-zinc-400" />
                  <span className="truncate">{c.label}</span>
                  {c.sub && <span className="truncate text-xs text-zinc-500">{c.sub}</span>}
                  {i === idx && <CornerDownLeft className="ml-auto size-3.5 text-zinc-400" />}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
