import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { Scoring } from "./view";

async function PageContent({ params }: { params: PageProps<"/admin/engagements/[eng]/scoring">["params"] }) {
  const { eng } = await params;
  return <Scoring eng={eng} />;
}

export default function Page({ params }: PageProps<"/admin/engagements/[eng]/scoring">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
