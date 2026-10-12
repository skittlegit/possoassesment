import { notFound } from "next/navigation";
import { TOOLS, tool, type ToolId } from "@/lib/data";
import { ToolTemplate } from "./tool-template";

export function generateStaticParams() {
  return TOOLS.map((t) => ({ tool: t.id }));
}

export default async function Page({ params }: PageProps<"/admin/library/tools/[tool]">) {
  const { tool: id } = await params;
  if (!tool(id)) notFound();
  return <ToolTemplate id={id as ToolId} />;
}
