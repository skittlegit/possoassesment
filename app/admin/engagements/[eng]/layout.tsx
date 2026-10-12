import { notFound } from "next/navigation";
import { ENGAGEMENTS, engagement } from "@/lib/org";
import { EngagementHeader } from "./engagement-header";

export function generateStaticParams() {
  return ENGAGEMENTS.map((e) => ({ eng: e.id }));
}

export default async function EngagementLayout({ children, params }: LayoutProps<"/admin/engagements/[eng]">) {
  const { eng } = await params;
  if (!engagement(eng)) notFound();
  return (
    <>
      <EngagementHeader id={eng} />
      {children}
    </>
  );
}
