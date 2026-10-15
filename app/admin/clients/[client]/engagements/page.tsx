import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { ClientEngagements } from "./view";

async function PageContent({ params }: { params: PageProps<"/admin/clients/[client]/engagements">["params"] }) {
  const { client } = await params;
  return <ClientEngagements id={client} />;
}

export default function Page({ params }: PageProps<"/admin/clients/[client]/engagements">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
