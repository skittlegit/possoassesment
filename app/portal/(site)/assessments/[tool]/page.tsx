import { notFound } from "next/navigation";
import { tool, type ToolId } from "@/lib/data";
import { BeiDetail } from "./bei";
import { FeedbackDetail } from "./feedback";
import { RolePlayDetail } from "./roleplay";
import { SelfPacedDetail } from "./self-paced";

export default async function AssessmentPage({ params }: PageProps<"/portal/assessments/[tool]">) {
  const { tool: id } = await params;
  if (!tool(id)) notFound();
  if (id === "roleplay") return <RolePlayDetail />;
  if (id === "bei") return <BeiDetail />;
  if (id === "f360") return <FeedbackDetail />;
  return <SelfPacedDetail id={id as ToolId} />;
}
