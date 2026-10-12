import { cn } from "@/lib/cn";

const MARK = (
  <>
    <path fill="#23faf7" d="m27.99,17.5c-1.19-2.23-3.08-4.03-5.36-5.12-1.09-2.29-2.9-4.17-5.12-5.36-2.23,1.19-4.030,3.08-5.12,5.36-2.29,1.09-4.17,2.9-5.36,5.12,1.19,2.23,3.08,4.03,5.36,5.12,1.09,2.29,2.9,4.17,5.12,5.36,2.23-1.19,4.03-3.08,5.12-5.36h0c2.29-1.09,4.17-2.9,5.36-5.12Z" />
    <path fill="#7300e6" d="m5.61,23.11c0-2.03.51-3.94,1.4-5.61-.9-1.67-1.4-3.58-1.4-5.61,0-1.83.42-3.57,1.16-5.12C2.76,8.68,0,12.770,0,17.5s2.76,8.82,6.77,10.73c-.74-1.55-1.16-3.29-1.16-5.12Z" />
    <path fill="#7300e6" d="m28.23,6.77c.74,1.55,1.16,3.29,1.16,5.12,0,2.03-.51,3.94-1.4,5.61.9,1.67,1.4,3.58,1.4,5.61,0,1.83-.42,3.57-1.16,5.12,4-1.91,6.77-6,6.77-10.73s-2.76-8.82-6.77-10.73Z" />
    <path fill="#7300e6" d="m11.89,5.61c2.03,0,3.94.51,5.61,1.4,1.67-.9,3.58-1.4,5.61-1.4,1.83,0,3.57.42,5.12,1.16C26.32,2.76,22.23,0,17.5,0S8.68,2.76,6.77,6.77c1.55-.74,3.29-1.16,5.12-1.16Z" />
    <path fill="#7300e6" d="m23.11,29.39c-2.03,0-3.94-.51-5.61-1.4-1.67.9-3.58,1.4-5.61,1.4-1.83,0-3.57-.42-5.12-1.16,1.91,4,6,6.77,10.73,6.77s8.82-2.76,10.73-6.77c-1.55.74-3.29,1.16-5.12,1.16Z" />
    <path fill="#199ad2" d="m12.38,22.62c-2.29-1.09-4.17-2.9-5.36-5.12-.9,1.67-1.4,3.58-1.4,5.61,0,1.83.42,3.57,1.16,5.12,1.55.74,3.29,1.16,5.12,1.16,2.03,0,3.94-.51,5.61-1.4-2.23-1.19-4.03-3.08-5.12-5.36Z" />
    <path fill="#199ad2" d="m12.38,12.38c1.09-2.29,2.9-4.17,5.12-5.36-1.67-.9-3.58-1.4-5.61-1.4-1.83,0-3.57.42-5.12,1.16-.74,1.550-1.16,3.29-1.16,5.12,0,2.03.51,3.94,1.4,5.61,1.19-2.23,3.08-4.03,5.36-5.12Z" />
    <path fill="#199ad2" d="m22.62,12.38c2.29,1.09,4.17,2.9,5.36,5.12.9-1.67,1.4-3.58,1.4-5.61,0-1.83-.42-3.57-1.16-5.12-1.55-.74-3.29-1.16-5.12-1.160-2.03,0-3.94.51-5.61,1.4,2.23,1.19,4.03,3.08,5.12,5.36Z" />
    <path fill="#199ad2" d="m22.62,22.62c-1.09,2.29-2.9,4.17-5.12,5.36,1.67.9,3.58,1.4,5.61,1.4,1.83,0,3.57-.42,5.12-1.16.74-1.55,1.16-3.29,1.16-5.12,0-2.03-.51-3.94-1.4-5.61-1.19,2.23-3.08,4.03-5.36,5.12Z" />
  </>
);

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 35 35" className={cn("size-6", className)} aria-hidden>
      {MARK}
    </svg>
  );
}

/* PossoBuild mark + simple wordmark. The wordmark inherits text colour. */
export function Logo({ className, sub }: { className?: string; sub?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark className="size-6" />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight">PossoBuild</span>
        {sub && <span className="mt-1 text-[11px] font-normal text-slate-500">{sub}</span>}
      </span>
    </span>
  );
}

/* Client wordmark (Deloitte). Typographic stand-in: replace with the official logo file supplied by the client. */
export function ClientLogo({ className, inverted }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn("inline-flex items-baseline text-[19px] font-bold leading-none tracking-[-0.03em]", inverted ? "text-white" : "text-black", className)} aria-label="Deloitte">
      Deloitte
      <span className="ml-[1px] inline-block size-[5px] rounded-full bg-[#86BC25]" />
    </span>
  );
}
