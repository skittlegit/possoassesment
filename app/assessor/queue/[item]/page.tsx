import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { QUEUE } from "@/lib/data";
import { AiReview } from "./ai-review";
import { WrittenReview } from "./written-review";

export function generateStaticParams() {
  return QUEUE.map((q) => ({ item: q.id }));
}

async function QueueItemContent({ params }: { params: PageProps<"/assessor/queue/[item]">["params"] }) {
  const { item } = await params;
  const q = QUEUE.find((x) => x.id === item);
  if (!q) notFound();
  return q.kind === "ai" ? <AiReview id={q.id} /> : <WrittenReview id={q.id} />;
}

export default function QueueItem({ params }: PageProps<"/assessor/queue/[item]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <QueueItemContent params={params} />
    </Suspense>
  );
}
