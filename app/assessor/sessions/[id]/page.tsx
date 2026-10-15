import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { SESSIONS } from "@/lib/data";
import { SessionRoom } from "./session-room";

export function generateStaticParams() {
  return SESSIONS.map((s) => ({ id: s.id }));
}

async function PageContent({ params }: { params: PageProps<"/assessor/sessions/[id]">["params"] }) {
  const { id } = await params;
  if (!SESSIONS.some((s) => s.id === id)) notFound();
  return <SessionRoom id={id} />;
}

export default function Page({ params }: PageProps<"/assessor/sessions/[id]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
