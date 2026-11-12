import { ArrowLeft, LifeBuoy } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { Button } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <div className="max-w-md text-center">
        <LogoMark className="mx-auto size-10" />
        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.08em] text-zinc-500">404</p>
        <h1 className="mt-2 text-balance text-[26px] font-semibold tracking-[-0.02em]">We couldn&apos;t find that page</h1>
        <p className="mt-2 text-pretty text-[14px] leading-relaxed text-zinc-500">The link may be out of date, or the item may have been moved or removed. Your work and progress are safe.</p>
        <div className="mt-6 flex justify-center gap-2">
          {/* Server component: icons go in as elements, since component props can't cross to the client Button. */}
          <Button variant="primary" href="/">
            <ArrowLeft className="size-4" />
            Go to home
          </Button>
          <Button href="/help">
            <LifeBuoy className="size-4" />
            Help centre
          </Button>
        </div>
      </div>
    </main>
  );
}
