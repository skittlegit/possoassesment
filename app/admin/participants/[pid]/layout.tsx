import { notFound } from "next/navigation";
import { ALL_MEMBERS, member } from "@/lib/org";
import { ParticipantHeader } from "./participant-header";

export function generateStaticParams() {
  return ALL_MEMBERS.map((m) => ({ pid: m.id }));
}

export default async function ParticipantLayout({ children, params }: LayoutProps<"/admin/participants/[pid]">) {
  const { pid } = await params;
  if (!member(pid)) notFound();
  return (
    <>
      <ParticipantHeader id={pid} />
      {children}
    </>
  );
}
