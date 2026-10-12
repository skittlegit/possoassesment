import { TOOLS } from "@/lib/data";

export function generateStaticParams() {
  return TOOLS.map((t) => ({ tool: t.id }));
}

export default function AssessmentLayout({ children }: LayoutProps<"/portal/assessments/[tool]">) {
  return children;
}
