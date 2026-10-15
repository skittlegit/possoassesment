import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { Analytics } from "./view";

async function PageContent({ params }: { params: PageProps<"/admin/engagements/[eng]/analytics">["params"] }) {
  const { eng } = await params;
  return <Analytics eng={eng} />;
}

export default function Page({ params }: PageProps<"/admin/engagements/[eng]/analytics">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
