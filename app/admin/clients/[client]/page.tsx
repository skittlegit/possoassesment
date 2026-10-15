import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { ClientOverview } from "./view";

async function PageContent({ params }: { params: PageProps<"/admin/clients/[client]">["params"] }) {
  const { client } = await params;
  return <ClientOverview id={client} />;
}

export default function Page({ params }: PageProps<"/admin/clients/[client]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
