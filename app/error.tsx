"use client";

import { LifeBuoy, RotateCcw } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { Button } from "@/components/ui";

export default function Error({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <main className="grid min-h-[60vh] place-items-center px-5 py-16">
      <div className="max-w-md text-center">
        <LogoMark className="mx-auto size-10" />
        <h1 className="mt-8 text-balance text-[26px] font-semibold tracking-[-0.02em]">Something went wrong</h1>
        <p className="mt-2 text-pretty text-[14px] leading-relaxed text-zinc-500">This page hit an unexpected problem. Anything you&apos;d already saved is safe. Try again, or contact support if it keeps happening.</p>
        {error.digest && <p className="mt-3 font-mono text-xs text-zinc-500">Reference {error.digest}</p>}
        <div className="mt-6 flex justify-center gap-2">
          <Button variant="primary" icon={RotateCcw} onClick={() => retry()}>
            Try again
          </Button>
          <Button icon={LifeBuoy} href="/help">
            Contact support
          </Button>
        </div>
      </div>
    </main>
  );
}
