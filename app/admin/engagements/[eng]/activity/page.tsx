import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { EngagementActivity } from "./view";

async function PageContent({ params }: { params: PageProps<"/admin/engagements/[eng]/activity">["params"] }) {
  const { eng } = await params;
  return <EngagementActivity eng={eng} />;
}

export default function Page({ params }: PageProps<"/admin/engagements/[eng]/activity">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
