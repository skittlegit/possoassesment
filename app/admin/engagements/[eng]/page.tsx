import { EngagementOverview } from "./view";

export default async function Page({ params }: PageProps<"/admin/engagements/[eng]">) {
  const { eng } = await params;
  return <EngagementOverview eng={eng} />;
}
