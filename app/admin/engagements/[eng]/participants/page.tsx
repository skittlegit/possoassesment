import { EngagementParticipants } from "./view";

export default async function Page({ params }: PageProps<"/admin/engagements/[eng]/participants">) {
  const { eng } = await params;
  return <EngagementParticipants eng={eng} />;
}
