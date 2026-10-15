import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { TOOLS, tool, type ToolId } from "@/lib/data";
import { ToolTemplate } from "./tool-template";

export function generateStaticParams() {
  return TOOLS.map((t) => ({ tool: t.id }));
}

async function Content({ params }: { params: PageProps<"/admin/library/tools/[tool]">["params"] }) {
  const { tool: id } = await params;
  if (!tool(id)) notFound();
  return <ToolTemplate id={id as ToolId} />;
}

export default function Page({ params }: PageProps<"/admin/library/tools/[tool]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Content params={params} />
    </Suspense>
  );
}
