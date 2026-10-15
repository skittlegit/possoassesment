import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { COMPETENCIES, type CompetencyId } from "@/lib/data";
import { CompetencyDetail } from "./competency-detail";

export function generateStaticParams() {
  return COMPETENCIES.map((c) => ({ id: c.id }));
}

async function PageContent({ params }: { params: PageProps<"/admin/library/competencies/[id]">["params"] }) {
  const { id } = await params;
  if (!COMPETENCIES.some((c) => c.id === id)) notFound();
  return <CompetencyDetail id={id as CompetencyId} />;
}

export default function Page({ params }: PageProps<"/admin/library/competencies/[id]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
