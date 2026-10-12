import { notFound } from "next/navigation";
import { SESSIONS } from "@/lib/data";
import { SessionRoom } from "./session-room";

export function generateStaticParams() {
  return SESSIONS.map((s) => ({ id: s.id }));
}

export default async function Page({ params }: PageProps<"/assessor/sessions/[id]">) {
  const { id } = await params;
  if (!SESSIONS.some((s) => s.id === id)) notFound();
  return <SessionRoom id={id} />;
}
