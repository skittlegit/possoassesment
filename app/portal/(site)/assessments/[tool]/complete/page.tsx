import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { tool as findTool } from "@/lib/data";
import { Complete } from "./view";

async function PageContent({ params }: { params: PageProps<"/portal/assessments/[tool]/complete">["params"] }) {
  const { tool } = await params;
  if (!findTool(tool)) notFound();
  return <Complete raw={tool} />;
}

export default function Page({ params }: PageProps<"/portal/assessments/[tool]/complete">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
