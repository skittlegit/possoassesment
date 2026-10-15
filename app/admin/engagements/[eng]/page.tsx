import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { EngagementOverview } from "./view";

async function PageContent({ params }: { params: PageProps<"/admin/engagements/[eng]">["params"] }) {
  const { eng } = await params;
  return <EngagementOverview eng={eng} />;
}

export default function Page({ params }: PageProps<"/admin/engagements/[eng]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
