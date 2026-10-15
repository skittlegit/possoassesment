import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { EngagementParticipants } from "./view";

async function PageContent({ params }: { params: PageProps<"/admin/engagements/[eng]/participants">["params"] }) {
  const { eng } = await params;
  return <EngagementParticipants eng={eng} />;
}

export default function Page({ params }: PageProps<"/admin/engagements/[eng]/participants">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
