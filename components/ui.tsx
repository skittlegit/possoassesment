"use client";

import {
  ChevronRight,
  Compass,
  FileText,
  Inbox,
  LayoutGrid,
  MessagesSquare,
  Mic,
  MoreHorizontal,
  SlidersHorizontal,
  Target,
  UserRound,
  Users,
  Video,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Fragment, useEffect, useId, useRef, useState, type ComponentProps, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SOURCE_LABEL, type ScoringSource, type ToolIconName } from "@/lib/data";

export { cn };

/* ================= Buttons ================= */

type Variant = "primary" | "secondary" | "ghost" | "danger" | "accent";
type Size = "xs" | "sm" | "md" | "lg";

const VARIANT: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-hover border-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
  accent: "bg-accent text-white hover:opacity-90 border-transparent",
  secondary: "bg-white text-zinc-900 border-zinc-200 hover:bg-zinc-50 shadow-[0_1px_1px_rgba(0,0,0,0.03)]",
  ghost: "bg-transparent text-zinc-600 border-transparent hover:bg-zinc-100 hover:text-zinc-900",
  danger: "bg-white text-red-600 border-zinc-200 hover:bg-red-50 hover:border-red-200",
};

const SIZE: Record<Size, string> = {
  xs: "h-7 px-2 text-xs gap-1 rounded-md",
  sm: "h-8 px-2.5 text-[13px] gap-1.5 rounded-md",
  md: "h-9 px-3.5 text-[13.5px] gap-2 rounded-md",
  lg: "h-11 px-5 text-sm gap-2 rounded-lg",
};

type ButtonProps = { variant?: Variant; size?: Size; href?: string; icon?: LucideIcon; iconRight?: LucideIcon; block?: boolean } & ComponentProps<"button">;

export function Button({ variant = "secondary", size = "md", href, icon: Icon, iconRight: IconRight, block, className, children, ...rest }: ButtonProps) {
  const cls = cn(
    "inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap border font-medium transition-colors disabled:pointer-events-none disabled:opacity-40",
    VARIANT[variant],
    SIZE[size],
    block && "w-full",
    className,
  );
  const ic = size === "xs" || size === "sm" ? "size-3.5" : "size-4";
  const inner = (
    <>
      {Icon && <Icon className={ic} strokeWidth={2} />}
      {children}
      {IconRight && <IconRight className={ic} strokeWidth={2} />}
    </>
  );
  if (href)
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  return (
    <button type="button" className={cls} {...rest}>
      {inner}
    </button>
  );
}

export function IconButton({ icon: Icon, label, className, ...rest }: { icon: LucideIcon; label: string } & ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn("grid size-8 shrink-0 place-items-center rounded-md text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 disabled:opacity-30", className)}
      {...rest}
    >
      <Icon className="size-4" />
    </button>
  );
}

/* ================= Badges & labels ================= */

export type Tone = "neutral" | "ok" | "warn" | "bad" | "info" | "accent" | "outline" | "dark";

const TONE: Record<Tone, string> = {
  neutral: "bg-zinc-100 text-zinc-700",
  ok: "bg-emerald-50 text-emerald-700",
  warn: "bg-amber-50 text-amber-700",
  bad: "bg-red-50 text-red-700",
  info: "bg-blue-50 text-blue-700",
  accent: "bg-accent-soft text-accent",
  outline: "bg-white text-zinc-600 ring-1 ring-inset ring-zinc-200",
  dark: "bg-zinc-900 text-white",
};
const DOT: Partial<Record<Tone, string>> = { ok: "bg-emerald-500", warn: "bg-amber-500", bad: "bg-red-500", info: "bg-blue-500", accent: "bg-accent", neutral: "bg-zinc-400", outline: "bg-zinc-400" };

export function Badge({ tone = "neutral", dot, children, className }: { tone?: Tone; dot?: boolean; children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex h-5 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[5px] px-1.5 text-[11.5px] font-medium", TONE[tone], className)}>
      {dot && <span className={cn("size-1.5 rounded-full", DOT[tone])} />}
      {children}
    </span>
  );
}

export function StatusDot({ tone = "neutral", pulse }: { tone?: Tone; pulse?: boolean }) {
  return <span className={cn("inline-block size-2 shrink-0 rounded-full", DOT[tone])} style={pulse ? { animation: "pulse-dot 1.6s infinite" } : undefined} />;
}

export function SourceBadge({ src }: { src: ScoringSource }) {
  return <span className="inline-flex h-5 items-center whitespace-nowrap rounded-[5px] bg-zinc-50 px-1.5 font-mono text-[11px] uppercase tracking-wide text-zinc-500 ring-1 ring-inset ring-zinc-200">{SOURCE_LABEL[src]}</span>;
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-zinc-500", className)}>{children}</div>;
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="inline-grid h-5 min-w-5 place-items-center rounded border border-zinc-200 bg-white px-1 font-mono text-[11px] text-zinc-500">{children}</kbd>;
}

/* ================= Layout ================= */

export function Panel({ children, className, ...rest }: ComponentProps<"div">) {
  return (
    <div className={cn("rounded-lg border border-zinc-200 bg-white", className)} {...rest}>
      {children}
    </div>
  );
}

export function PanelHeader({ title, description, actions, className }: { title: ReactNode; description?: ReactNode; actions?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-h-12 flex-wrap items-center gap-3 border-b border-zinc-100 px-4 py-2.5", className)}>
      <div className="min-w-0">
        <h3 className="text-[13.5px] font-semibold">{title}</h3>
        {description && <p className="text-xs text-zinc-500">{description}</p>}
      </div>
      {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
    </div>
  );
}

/* A titled block with the heading outside the surface. */
export function Section({ title, description, actions, children, className }: { title: ReactNode; description?: ReactNode; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("mb-10", className)}>
      <div className="mb-3 flex min-h-8 flex-wrap items-center gap-3">
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold tracking-tight">{title}</h2>
          {description && <p className="mt-0.5 text-[13px] text-zinc-500">{description}</p>}
        </div>
        {actions && <div className="ml-auto flex items-center gap-2">{actions}</div>}
      </div>
      {children}
    </section>
  );
}

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-[13px] text-zinc-500">
      {items.map((c, i) => (
        <Fragment key={i}>
          {i > 0 && <ChevronRight className="size-3.5 text-zinc-300" />}
          {c.href ? (
            <Link href={c.href} className="-my-1 inline-block py-1 hover:text-zinc-900">
              {c.label}
            </Link>
          ) : (
            <span className="text-zinc-700">{c.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}

const AREA: [string, string][] = [
  ["/admin", "Admin · PossoBuild"],
  ["/assessor", "Assessor · PossoBuild"],
  ["/portal", "Assessment portal"],
];

/* `docTitle` names the browser tab when the visible title isn't plain text (or isn't a good tab name, like a greeting). */
export function PageHeader({ crumbs, title, description, actions, meta, leading, docTitle }: { crumbs?: Crumb[]; title: ReactNode; description?: ReactNode; actions?: ReactNode; meta?: ReactNode; leading?: ReactNode; docTitle?: string }) {
  const path = usePathname();
  const name = docTitle ?? (typeof title === "string" ? title : undefined);
  useEffect(() => {
    const area = AREA.find(([p]) => path.startsWith(p))?.[1] ?? "PossoBuild";
    if (name) document.title = `${name} · ${area}`;
  }, [name, path]);
  return (
    <div className="mb-8">
      {crumbs && (
        <div className="mb-4">
          <Breadcrumbs items={crumbs} />
        </div>
      )}
      <div className="flex flex-wrap items-start gap-4">
        {leading}
        {/* The 16rem basis pushes actions onto their own row on phones instead of squeezing the title. */}
        <div className="min-w-0 flex-1 basis-64">
          <h1 className="text-balance text-[26px] font-semibold leading-tight tracking-[-0.02em]">{title}</h1>
          {description && <p className="mt-1.5 max-w-3xl text-pretty text-[14px] leading-relaxed text-zinc-500">{description}</p>}
          {meta && <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-zinc-500">{meta}</div>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}

/* Route-based tabs (each tab is a real URL). */
export function TabNav({ items, className }: { items: { href: string; label: ReactNode; exact?: boolean; count?: number }[]; className?: string }) {
  const path = usePathname();
  return (
    <div className={cn("-mx-1 mb-8 flex gap-1 overflow-x-auto border-b border-zinc-200", className)}>
      {items.map((t) => {
        const on = t.exact ? path === t.href : path === t.href || path.startsWith(t.href + "/");
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={on ? "page" : undefined}
            className={cn(
              "relative flex shrink-0 items-center gap-1.5 rounded-t-md px-3 pb-2.5 pt-1.5 text-[13.5px] font-medium transition",
              on ? "text-zinc-950 after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:rounded-full after:bg-accent" : "text-zinc-500 hover:text-zinc-900",
            )}
          >
            {t.label}
            {t.count != null && <span className="tabular rounded bg-zinc-100 px-1 text-[11px] text-zinc-500">{t.count}</span>}
          </Link>
        );
      })}
    </div>
  );
}

/* State-based tabs. */
export function Tabs<T extends string>({ value, options, onChange, className }: { value: T; options: { value: T; label: ReactNode }[]; onChange: (v: T) => void; className?: string }) {
  return (
    <div
      role="tablist"
      className={cn("-mx-1 mb-6 flex gap-1 border-b border-zinc-200", className)}
      onKeyDown={(e) => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const i = (options.findIndex((o) => o.value === value) + d + options.length) % options.length;
        onChange(options[i].value);
        (e.currentTarget.children[i] as HTMLElement | undefined)?.focus();
      }}
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="tab"
          aria-selected={value === o.value}
          tabIndex={value === o.value ? 0 : -1}
          onClick={() => onChange(o.value)}
          className={cn(
            "relative flex items-center gap-1.5 px-3 pb-2.5 pt-1.5 text-[13.5px] font-medium transition",
            value === o.value ? "text-zinc-950 after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:rounded-full after:bg-accent" : "text-zinc-500 hover:text-zinc-900",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Segmented<T extends string>({ value, options, onChange, className }: { value: T; options: { value: T; label: ReactNode }[]; onChange: (v: T) => void; className?: string }) {
  return (
    <div role="group" className={cn("inline-flex rounded-md border border-zinc-200 bg-white p-0.5", className)}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn("inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-[5px] px-2.5 text-[12.5px] font-medium transition", value === o.value ? "bg-zinc-900 text-white" : "text-zinc-500 hover:text-zinc-900")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ================= Data display ================= */

export function Metrics({ items, className }: { items: { label: string; value: ReactNode; hint?: ReactNode; tone?: "ok" | "bad" | "warn" }[]; className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-zinc-200 bg-zinc-200 md:grid-flow-col md:auto-cols-fr md:grid-cols-none", className)}>
      {items.map((s, i) => (
        <div key={i} className="bg-white px-4 py-3.5">
          <Eyebrow>{s.label}</Eyebrow>
          <div className={cn("tabular mt-1.5 text-[22px] font-semibold tracking-tight", s.tone === "ok" && "text-emerald-700", s.tone === "bad" && "text-red-600", s.tone === "warn" && "text-amber-600")}>{s.value}</div>
          {s.hint && <div className="mt-0.5 text-xs text-zinc-500">{s.hint}</div>}
        </div>
      ))}
    </div>
  );
}

export function DescriptionList({ items, cols = 1 }: { items: [ReactNode, ReactNode][]; cols?: 1 | 2 }) {
  return (
    <dl className={cn("grid gap-x-8", cols === 2 && "sm:grid-cols-2")}>
      {items.map(([k, v], i) => (
        <div key={i} className="grid grid-cols-[140px_1fr] gap-3 border-b border-zinc-100 py-2.5 text-[13.5px] last:border-0">
          <dt className="text-zinc-500">{k}</dt>
          <dd className="min-w-0">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* Tags each body cell with its role and column header, which globals.css uses to lay rows out as cards on phones.
   The first headed cell is the card title; unheaded cells before it (checkboxes) sit beside the title, and unheaded
   cells after it (row menus) sit at the title's right. */
function labelCells(table: HTMLTableElement) {
  const heads = [...table.querySelectorAll("thead th")].map((th) => th.textContent?.trim() ?? "");
  table.querySelectorAll("tbody tr").forEach((tr) => {
    let primary = -1;
    [...tr.children].forEach((td, i) => {
      const label = heads[i] ?? "";
      if (label && primary < 0) primary = i;
      td.setAttribute("data-cell", label ? (i === primary ? "primary" : "field") : primary < 0 ? "lead" : "action");
      if (label && i !== primary) td.setAttribute("data-label", label);
      else td.removeAttribute("data-label");
    });
  });
}

/* `matrix` keeps a grid layout on phones (scrolling sideways, first column pinned) for tables where each column
   is a comparison, like competency × tool. Every other table becomes one card per row on phones. */
export function Table({ children, className, minWidth, matrix }: { children: ReactNode; className?: string; minWidth?: number; matrix?: boolean }) {
  const ref = useRef<HTMLTableElement>(null);
  useEffect(() => {
    const t = ref.current;
    if (!t || matrix) return;
    labelCells(t);
    const mo = new MutationObserver(() => labelCells(t));
    mo.observe(t, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [matrix]);
  return (
    <div className="overflow-x-auto">
      <table ref={ref} role="table" data-layout={matrix ? "matrix" : "stack"} className={cn("w-full text-[13.5px]", className)} style={minWidth ? { minWidth } : undefined}>
        {children}
      </table>
    </div>
  );
}

export function Th({ children, className, ...rest }: ComponentProps<"th">) {
  return (
    <th role="columnheader" className={cn("h-9 whitespace-nowrap border-b border-zinc-200 bg-zinc-50/70 px-3 text-left text-xs font-medium text-zinc-500 first:pl-4 last:pr-4", className)} {...rest}>
      {children}
    </th>
  );
}

export function Td({ children, className, ...rest }: ComponentProps<"td">) {
  return (
    <td role="cell" className={cn("border-b border-zinc-100 px-3 py-2.5 first:pl-4 last:pr-4 [tr:last-child_&]:border-0", className)} {...rest}>
      {children}
    </td>
  );
}

export function Tr({ children, className, href, onClick }: { children: ReactNode; className?: string; href?: string; onClick?: () => void }) {
  // Keyboard users reach the row via the RowLink in its first cell; mouse users can click anywhere.
  const router = useRouter();
  return (
    <tr
      role="row"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a,button,input,select,textarea,label")) return;
        if (onClick) onClick();
        else if (href) router.push(href);
      }}
      className={cn("group transition-colors", (href || onClick) && "cursor-pointer hover:bg-zinc-50", className)}
    >
      {children}
    </tr>
  );
}

/* The accessible link inside a clickable table row. */
export function RowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("-my-[3px] inline-block py-[3px] font-medium text-zinc-900 hover:underline", className)}>
      {children}
    </Link>
  );
}

export function Progress({ value, tone = "accent", className }: { value: number; tone?: "accent" | "ok" | "warn" | "ink"; className?: string }) {
  const bg = { accent: "bg-accent", ok: "bg-emerald-500", warn: "bg-amber-500", ink: "bg-zinc-900" }[tone];
  return (
    <div className={cn("h-1 min-w-10 overflow-hidden rounded-full bg-zinc-100", className)}>
      <div className={cn("h-full rounded-full", bg)} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function Avatar({ initials, size = "md", className }: { initials: string; size?: "xs" | "sm" | "md" | "lg" | "xl"; className?: string }) {
  const s = { xs: "size-6 text-[11px]", sm: "size-7 text-[11px]", md: "size-8 text-xs", lg: "size-11 text-sm", xl: "size-14 text-base" }[size];
  return <span className={cn("grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-zinc-100 to-zinc-200 font-semibold text-zinc-700 ring-1 ring-inset ring-black/5", s, className)}>{initials}</span>;
}

export function ScorePill({ v, digits = 1, className }: { v: number | null | undefined; digits?: number; className?: string }) {
  const tone = v == null ? "text-zinc-300" : v >= 4 ? "bg-emerald-50 text-emerald-700" : v < 2.75 ? "bg-red-50 text-red-700" : "bg-zinc-100 text-zinc-700";
  return <span className={cn("tabular inline-grid h-6 min-w-9 place-items-center rounded-[5px] px-1.5 text-[12.5px] font-semibold", tone, className)}>{v == null ? "—" : v.toFixed(digits)}</span>;
}

/* ================= Forms ================= */

export function Field({ label, hint, children, className }: { label?: ReactNode; hint?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      {label && <span className="text-[13px] font-medium text-zinc-800">{label}</span>}
      {children}
      {hint && <span className="text-xs text-zinc-500">{hint}</span>}
    </label>
  );
}

const inputCls = "rounded-md border border-zinc-200 bg-white px-3 text-[13.5px] text-zinc-900 shadow-[0_1px_1px_rgba(0,0,0,0.02)] outline-none transition placeholder:text-zinc-400 focus:border-accent focus:ring-3 focus:ring-accent-ring";

/* Form controls are full width and 36px tall unless the caller sets its own width or height
   (cn doesn't merge conflicting utilities, so the defaults are left out instead). */
function fieldCls(className: string | undefined, extra: string, defaultHeight = "h-9") {
  const has = (prefix: string) => (className ?? "").split(/\s+/).some((c) => c.startsWith(`${prefix}-`));
  return cn(inputCls, !has("w") && "w-full", !has("h") && defaultHeight, extra, className);
}

export function Input({ className, ...rest }: ComponentProps<"input">) {
  return <input className={fieldCls(className, "")} {...rest} />;
}

export function Select({ className, children, ...rest }: ComponentProps<"select">) {
  return (
    <select className={fieldCls(className, "pr-8")} {...rest}>
      {children}
    </select>
  );
}

export function Textarea({ className, ...rest }: ComponentProps<"textarea">) {
  return <textarea className={fieldCls(className, "py-2 leading-relaxed", "")} {...rest} />;
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)} className={cn("relative h-6 w-10 shrink-0 rounded-full transition-colors", on ? "bg-accent" : "bg-zinc-300")}>
      <span className={cn("absolute top-0.5 size-5 rounded-full bg-white shadow-sm transition-all", on ? "left-[18px]" : "left-0.5")} />
    </button>
  );
}

export function SettingRow({ title, description, children }: { title: ReactNode; description?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-4 border-b border-zinc-100 py-3.5 last:border-0">
      <div className="min-w-0 flex-1">
        <div className="text-[13.5px] font-medium">{title}</div>
        {description && <div className="text-[12.5px] text-zinc-500">{description}</div>}
      </div>
      {/* Own box so full-width controls (Select, Input) size to their content instead of wrapping onto a new line. */}
      <div className="flex shrink-0 items-center gap-2">{children}</div>
    </div>
  );
}

export function ToggleSetting({ title, description, initial }: { title: ReactNode; description?: ReactNode; initial: boolean }) {
  const [on, setOn] = useState(initial);
  return (
    <SettingRow title={title} description={description}>
      <Toggle on={on} onChange={setOn} />
    </SettingRow>
  );
}

/* ================= Overlays ================= */

const FOCUSABLE = 'a[href],button:not(:disabled),input:not(:disabled):not([type="hidden"]),select:not(:disabled),textarea:not(:disabled),[contenteditable="true"],[tabindex]:not([tabindex="-1"])';

/* The last thing focused outside any dialog: where focus goes back to when a dialog closes. */
let lastOutside: HTMLElement | null = null;
if (typeof document !== "undefined") {
  document.addEventListener("focusin", (e) => {
    const t = e.target as HTMLElement;
    if (!t.closest?.('[role="dialog"]')) lastOutside = t;
  });
}

/* While `active`, remembers what had focus before and returns focus there afterwards. */
export function useReturnFocus(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const before = lastOutside;
    return () => {
      if (before?.isConnected) before.focus();
    };
  }, [active]);
}

/* Keeps Tab and Shift+Tab inside `el`. */
export function trapTab(e: ReactKeyboardEvent, el: HTMLElement | null) {
  if (e.key !== "Tab" || !el) return;
  const items = [...el.querySelectorAll<HTMLElement>(FOCUSABLE)];
  if (!items.length) return e.preventDefault();
  const first = items[0];
  const last = items[items.length - 1];
  const at = document.activeElement;
  if (e.shiftKey && (at === first || at === el)) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && at === last) {
    e.preventDefault();
    first.focus();
  }
}

export function Modal({ open, onClose, title, description, children, footer, width = 520 }: { open: boolean; onClose: () => void; title: ReactNode; description?: ReactNode; children: ReactNode; footer?: ReactNode; width?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);
  useReturnFocus(open);
  // Move focus into the dialog, unless a field inside it has already taken focus (autoFocus).
  useEffect(() => {
    if (open && !box.current?.contains(document.activeElement)) box.current?.focus();
  }, [open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-zinc-950/30 p-4 backdrop-blur-[2px]" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={box} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} onKeyDown={(e) => trapTab(e, box.current)} className="flex max-h-[calc(100vh-32px)] w-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-[0_24px_64px_rgba(0,0,0,0.16)] outline-none" style={{ maxWidth: width, animation: "rise .16s ease-out" }}>
        <div className="flex items-start gap-3 px-5 pb-1 pt-5">
          <div className="min-w-0 flex-1">
            <h3 id={titleId} className="text-[16px] font-semibold tracking-tight">{title}</h3>
            {description && <p className="mt-1 text-[13px] text-zinc-500">{description}</p>}
          </div>
          <IconButton icon={X} label="Close" onClick={onClose} className="-mr-1 -mt-1" />
        </div>
        <div className="overflow-auto px-5 py-4">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-zinc-100 px-5 py-3">{footer}</div>}
      </div>
    </div>
  );
}

/* Dropdown menu. It's positioned against the viewport so it isn't clipped by scrolling tables or panels,
   opens upwards near the bottom of the screen, and closes on outside click, Escape or scroll. */
export function Menu({ trigger, children, align = "right", width = 220 }: { trigger: (open: boolean) => ReactNode; children: (close: () => void) => ReactNode; align?: "left" | "right"; width?: number }) {
  const [pos, setPos] = useState<{ top?: number; bottom?: number; left: number } | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const open = pos !== null;
  // Closing from the keyboard or by choosing an item puts focus back on the button that opened the menu.
  const [refocus, setRefocus] = useState(0);
  const dismiss = () => {
    setPos(null);
    setRefocus((n) => n + 1);
  };
  useEffect(() => {
    if (refocus) ref.current?.querySelector<HTMLElement>("button,a[href]")?.focus();
  }, [refocus]);
  useEffect(() => {
    const b = ref.current?.querySelector<HTMLElement>("button,a[href]");
    b?.setAttribute("aria-haspopup", "menu");
    b?.setAttribute("aria-expanded", String(open));
    if (open) pop.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const close = () => setPos(null);
    const h = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && !pop.current?.contains(e.target as Node) && close();
    const k = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Stops a dialog underneath from closing on the same key press.
      e.stopPropagation();
      close();
      setRefocus((n) => n + 1);
    };
    const sc = (e: Event) => !pop.current?.contains(e.target as Node) && close();
    document.addEventListener("mousedown", h);
    document.addEventListener("keydown", k, true);
    window.addEventListener("scroll", sc, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("mousedown", h);
      document.removeEventListener("keydown", k, true);
      window.removeEventListener("scroll", sc, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);
  const toggle = () => {
    if (open || !ref.current) return setPos(null);
    const r = ref.current.getBoundingClientRect();
    const left = Math.max(8, Math.min(window.innerWidth - width - 8, align === "right" ? r.right - width : r.left));
    setPos(r.bottom > window.innerHeight - 280 ? { bottom: window.innerHeight - r.top + 6, left } : { top: r.bottom + 6, left });
  };
  return (
    <div ref={ref} className="relative">
      <div onClick={toggle}>{trigger(open)}</div>
      {pos && (
        <div
          ref={pop}
          role="menu"
          onKeyDown={(e) => {
            const items = [...(pop.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])];
            const i = items.indexOf(document.activeElement as HTMLElement);
            const to = e.key === "ArrowDown" ? (i + 1) % items.length : e.key === "ArrowUp" ? (i - 1 + items.length) % items.length : e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : -1;
            if (e.key === "Tab") setPos(null);
            if (to < 0 || !items.length) return;
            e.preventDefault();
            items[to].focus();
          }}
          className="fixed z-[96] max-h-[70vh] overflow-auto rounded-lg border border-zinc-200 bg-white p-1 shadow-[0_12px_32px_rgba(0,0,0,0.12)]"
          style={{ width, ...pos, animation: "rise .12s ease-out" }}
        >
          {children(dismiss)}
        </div>
      )}
    </div>
  );
}

export function MenuItem({ icon: Icon, children, href, onClick, hint, danger }: { icon?: LucideIcon; children: ReactNode; href?: string; onClick?: () => void; hint?: ReactNode; danger?: boolean }) {
  const cls = cn("flex h-8 w-full items-center gap-2.5 rounded-md px-2 text-left text-[13px] transition-colors hover:bg-zinc-100", danger ? "text-red-600" : "text-zinc-700");
  const inner = (
    <>
      {Icon && <Icon className="size-4 text-zinc-400" />}
      <span className="flex-1 truncate">{children}</span>
      {hint}
    </>
  );
  return href ? (
    <Link href={href} role="menuitem" className={cls} onClick={onClick}>
      {inner}
    </Link>
  ) : (
    <button type="button" role="menuitem" className={cls} onClick={onClick}>
      {inner}
    </button>
  );
}

export type RowAction = { label: string; icon?: LucideIcon; href?: string; onClick?: () => void; danger?: boolean };

/* The "⋯" menu at the end of a table row. Danger actions are separated from the rest. */
export function RowActions({ items }: { items: RowAction[] }) {
  const safe = items.filter((a) => !a.danger);
  const danger = items.filter((a) => a.danger);
  return (
    <Menu width={200} trigger={() => <IconButton icon={MoreHorizontal} label="Actions" />}>
      {(close) => (
        <>
          {[safe, danger].map((group, g) =>
            group.length ? (
              <Fragment key={g}>
                {g === 1 && safe.length > 0 && <MenuDivider />}
                {group.map((a) => (
                  <MenuItem
                    key={a.label}
                    icon={a.icon}
                    href={a.href}
                    danger={a.danger}
                    onClick={() => {
                      close();
                      a.onClick?.();
                    }}
                  >
                    {a.label}
                  </MenuItem>
                ))}
              </Fragment>
            ) : null,
          )}
        </>
      )}
    </Menu>
  );
}

/* A button that opens the file picker and reports the chosen file's name. */
export function UploadButton({ onFile, accept, children, ...rest }: Omit<ButtonProps, "onClick"> & { onFile: (name: string) => void; accept?: string }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <>
      <input
        ref={ref}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f.name);
          e.target.value = "";
        }}
      />
      <Button {...rest} onClick={() => ref.current?.click()}>
        {children}
      </Button>
    </>
  );
}

export function MenuLabel({ children }: { children: ReactNode }) {
  return <div className="px-2 pb-1 pt-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">{children}</div>;
}

export function MenuDivider() {
  return <div className="my-1 h-px bg-zinc-100" />;
}

/* ================= Misc ================= */

export function Callout({ children, tone = "neutral", icon: Icon, className }: { children: ReactNode; tone?: "neutral" | "warn" | "bad" | "ok" | "accent"; icon?: LucideIcon; className?: string }) {
  const t = {
    neutral: "bg-zinc-50 text-zinc-600 border-zinc-200",
    warn: "bg-amber-50/70 text-amber-900 border-amber-200",
    bad: "bg-red-50/70 text-red-800 border-red-200",
    ok: "bg-emerald-50/70 text-emerald-800 border-emerald-200",
    accent: "bg-accent-soft text-zinc-700 border-accent-ring",
  }[tone];
  return (
    <div className={cn("flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-[13px] leading-relaxed", t, className)}>
      {Icon && <Icon className="mt-0.5 size-4 shrink-0" />}
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, children, action }: { icon: LucideIcon; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <span className="grid size-10 place-items-center rounded-lg border border-zinc-200 bg-white text-zinc-400">
        <Icon className="size-5" />
      </span>
      <div className="mt-3 font-medium">{title}</div>
      {children && <p className="mt-1 max-w-sm text-[13px] text-zinc-500">{children}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

const TOOL_ICONS: Record<ToolIconName, LucideIcon> = {
  user: UserRound,
  grid: LayoutGrid,
  compass: Compass,
  file: FileText,
  inbox: Inbox,
  sliders: SlidersHorizontal,
  message: MessagesSquare,
  mic: Mic,
  users: Users,
  video: Video,
  target: Target,
};

export function ToolIcon({ name, className, size = "md" }: { name: ToolIconName; className?: string; size?: "sm" | "md" | "lg" }) {
  const I = TOOL_ICONS[name];
  const s = { sm: "size-7 [&>svg]:size-3.5", md: "size-8 [&>svg]:size-4", lg: "size-10 [&>svg]:size-5" }[size];
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-md border border-zinc-200 bg-white text-zinc-700 shadow-[0_1px_1px_rgba(0,0,0,0.03)]", s, className)}>
      <I strokeWidth={1.8} />
    </span>
  );
}

export function toolIcon(name: ToolIconName) {
  return TOOL_ICONS[name];
}

/* Placeholder for a page while its URL data resolves (the Suspense fallback on dynamic pages). */
export function PageSkeleton() {
  const bar = "animate-pulse rounded-md bg-zinc-200/70";
  return (
    <div aria-busy="true" aria-label="Loading">
      <div className={cn(bar, "h-8 w-72")} />
      <div className={cn(bar, "mt-3 h-4 w-md max-w-full")} />
      <div className="mt-10 grid gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className={cn(bar, "h-80")} />
        <div className={cn(bar, "h-56")} />
      </div>
    </div>
  );
}
