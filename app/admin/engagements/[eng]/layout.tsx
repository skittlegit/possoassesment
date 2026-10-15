import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { ENGAGEMENTS, engagement } from "@/lib/org";
import { EngagementHeader } from "./engagement-header";

export function generateStaticParams() {
  return ENGAGEMENTS.map((e) => ({ eng: e.id }));
}

async function EngagementLayoutContent({ children, params }: { params: LayoutProps<"/admin/engagements/[eng]">["params"]; children: React.ReactNode }) {
  const { eng } = await params;
  if (!engagement(eng)) notFound();
  return (
    <>
      <EngagementHeader id={eng} />
      {children}
    </>
  );
}

export default function EngagementLayout({ children, params }: LayoutProps<"/admin/engagements/[eng]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <EngagementLayoutContent params={params}>{children}</EngagementLayoutContent>
    </Suspense>
  );
}
