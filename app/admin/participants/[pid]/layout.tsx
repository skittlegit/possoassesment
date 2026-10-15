import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { ALL_MEMBERS, member } from "@/lib/org";
import { ParticipantHeader } from "./participant-header";

export function generateStaticParams() {
  return ALL_MEMBERS.map((m) => ({ pid: m.id }));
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
