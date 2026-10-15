import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { ParticipantReport } from "./view";

async function PageContent({ params }: { params: PageProps<"/admin/participants/[pid]/report">["params"] }) {
  const { pid } = await params;
  return <ParticipantReport pid={pid} />;
}

export default function Page({ params }: PageProps<"/admin/participants/[pid]/report">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
