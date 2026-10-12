import { notFound } from "next/navigation";
import { ROSTERS } from "@/lib/org";
import { Summary } from "./summary";

export function generateStaticParams() {
  return ROSTERS["deloitte-jmac-c3"].map((p) => ({ pid: p.id }));
}

export default async function Page({ params }: PageProps<"/assessor/participants/[pid]">) {
  const { pid } = await params;
  if (!ROSTERS["deloitte-jmac-c3"].some((p) => p.id === pid)) notFound();
  return <Summary pid={pid} />;
}
