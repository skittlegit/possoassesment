import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { FLAGS } from "@/lib/org";
import { FlagDetail } from "./flag-detail";

export function generateStaticParams() {
  return FLAGS.map((f) => ({ flag: f.id }));
}

async function PageContent({ params }: { params: PageProps<"/assessor/calibration/[flag]">["params"] }) {
  const { flag } = await params;
  if (!FLAGS.some((f) => f.id === flag)) notFound();
  return <FlagDetail id={flag} />;
}

export default function Page({ params }: PageProps<"/assessor/calibration/[flag]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PageContent params={params} />
    </Suspense>
  );
}
