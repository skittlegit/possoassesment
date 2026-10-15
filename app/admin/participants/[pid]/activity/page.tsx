import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { ParticipantActivity } from "./view";

async function PageContent({ params }: { params: PageProps<"/admin/participants/[pid]/activity">["params"] }) {
  const { pid } = await params;
  return <ParticipantActivity pid={pid} />;
}

export default function Page({ params }: PageProps<"/admin/participants/[pid]/activity">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
