import { notFound } from "next/navigation";
import { COMPETENCIES, type CompetencyId } from "@/lib/data";
import { CompetencyDetail } from "./competency-detail";

export function generateStaticParams() {
  return COMPETENCIES.map((c) => ({ id: c.id }));
}

export default async function Page({ params }: PageProps<"/admin/library/competencies/[id]">) {
  const { id } = await params;
  if (!COMPETENCIES.some((c) => c.id === id)) notFound();
  return <CompetencyDetail id={id as CompetencyId} />;
}
