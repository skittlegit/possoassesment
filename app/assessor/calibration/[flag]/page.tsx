import { notFound } from "next/navigation";
import { FLAGS } from "@/lib/org";
import { FlagDetail } from "./flag-detail";

export function generateStaticParams() {
  return FLAGS.map((f) => ({ flag: f.id }));
}

export default async function Page({ params }: PageProps<"/assessor/calibration/[flag]">) {
  const { flag } = await params;
  if (!FLAGS.some((f) => f.id === flag)) notFound();
  return <FlagDetail id={flag} />;
}
