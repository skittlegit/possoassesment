import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { Branding } from "./view";

async function PageContent({ params }: { params: PageProps<"/admin/clients/[client]/branding">["params"] }) {
  const { client } = await params;
  return <Branding id={client} />;
}

export default function Page({ params }: PageProps<"/admin/clients/[client]/branding">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
