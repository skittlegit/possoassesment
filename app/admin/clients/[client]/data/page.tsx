import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { DataPrivacy } from "./view";

async function PageContent({ params }: { params: PageProps<"/admin/clients/[client]/data">["params"] }) {
  const { client } = await params;
  return <DataPrivacy id={client} />;
}

export default function Page({ params }: PageProps<"/admin/clients/[client]/data">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
