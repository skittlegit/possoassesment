import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { tool, type ToolId } from "@/lib/data";
import { BeiDetail } from "./bei";
import { FeedbackDetail } from "./feedback";
import { RolePlayDetail } from "./roleplay";
import { SelfPacedDetail } from "./self-paced";

async function AssessmentPageContent({ params }: { params: PageProps<"/portal/assessments/[tool]">["params"] }) {
  const { tool: id } = await params;
  if (!tool(id)) notFound();
  if (id === "roleplay") return <RolePlayDetail />;
  if (id === "bei") return <BeiDetail />;
  if (id === "f360") return <FeedbackDetail />;
  return <SelfPacedDetail id={id as ToolId} />;
}

export default function AssessmentPage({ params }: PageProps<"/portal/assessments/[tool]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <AssessmentPageContent params={params} />
    </Suspense>
  );
}
