import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { member, PRIMARY_ENG, ROSTERS } from "@/lib/org";
import { ParticipantHeader } from "./participant-header";

/* Prebuild only the demo cohort; other participants render on first visit and are cached.
   Prebuilding every roster added ~300 pages (and ~10s) to each deploy. */
export function generateStaticParams() {
  return ROSTERS[PRIMARY_ENG].map((m) => ({ pid: m.id }));
}

async function ParticipantLayoutContent({ children, params }: { params: LayoutProps<"/admin/participants/[pid]">["params"]; children: React.ReactNode }) {
  const { pid } = await params;
  if (!member(pid)) notFound();
  return (
    <>
      <ParticipantHeader id={pid} />
      {children}
    </>
  );
}

export default function ParticipantLayout({ children, params }: LayoutProps<"/admin/participants/[pid]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ParticipantLayoutContent params={params}>{children}</ParticipantLayoutContent>
    </Suspense>
  );
}
