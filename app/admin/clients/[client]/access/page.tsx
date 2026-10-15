import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { Access } from "./view";

async function PageContent({ params }: { params: PageProps<"/admin/clients/[client]/access">["params"] }) {
  const { client } = await params;
  return <Access id={client} />;
}

export default function Page({ params }: PageProps<"/admin/clients/[client]/access">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
