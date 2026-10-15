import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { ROSTERS } from "@/lib/org";
import { Summary } from "./summary";

export function generateStaticParams() {
  return ROSTERS["deloitte-jmac-c3"].map((p) => ({ pid: p.id }));
}

async function PageContent({ params }: { params: PageProps<"/assessor/participants/[pid]">["params"] }) {
  const { pid } = await params;
  if (!ROSTERS["deloitte-jmac-c3"].some((p) => p.id === pid)) notFound();
  return <Summary pid={pid} />;
}

export default function Page({ params }: PageProps<"/assessor/participants/[pid]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
