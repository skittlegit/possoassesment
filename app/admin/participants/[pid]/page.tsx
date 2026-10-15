import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { ParticipantOverview } from "./view";

async function PageContent({ params }: { params: PageProps<"/admin/participants/[pid]">["params"] }) {
  const { pid } = await params;
  return <ParticipantOverview pid={pid} />;
}

export default function Page({ params }: PageProps<"/admin/participants/[pid]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
