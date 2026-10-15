import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { Complete } from "./view";

async function PageContent({ params }: { params: PageProps<"/portal/assessments/[tool]/complete">["params"] }) {
  const { tool } = await params;
  return <Complete raw={tool} />;
}

export default function Page({ params }: PageProps<"/portal/assessments/[tool]/complete">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
