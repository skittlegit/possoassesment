import { ParticipantOverview } from "./view";

export default async function Page({ params }: PageProps<"/admin/participants/[pid]">) {
  const { pid } = await params;
  return <ParticipantOverview pid={pid} />;
}
