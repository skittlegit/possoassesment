import { notFound } from "next/navigation";
import { QUEUE } from "@/lib/data";
import { AiReview } from "./ai-review";
import { WrittenReview } from "./written-review";

export function generateStaticParams() {
  return QUEUE.map((q) => ({ item: q.id }));
}

export default async function QueueItem({ params }: PageProps<"/assessor/queue/[item]">) {
  const { item } = await params;
  const q = QUEUE.find((x) => x.id === item);
  if (!q) notFound();
  return q.kind === "ai" ? <AiReview id={q.id} /> : <WrittenReview id={q.id} />;
}
