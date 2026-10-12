import { EngagementActivity } from "./view";

export default async function Page({ params }: PageProps<"/admin/engagements/[eng]/activity">) {
  const { eng } = await params;
  return <EngagementActivity eng={eng} />;
}
