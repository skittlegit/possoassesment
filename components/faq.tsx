"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";

export function Faq({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-zinc-100 border-y border-zinc-100">
      {items.map(([q, a], i) => (
        <div key={q}>
          <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center gap-4 py-4 text-left text-[14.5px] font-medium" aria-expanded={open === i}>
            <span className="flex-1">{q}</span>
            <Plus className={cn("size-4 text-zinc-400 transition-transform", open === i && "rotate-45")} />
          </button>
          {open === i && <p className="-mt-1 pb-5 pr-10 text-[14px] leading-relaxed text-zinc-500">{a}</p>}
        </div>
      ))}
    </div>
  );
}
