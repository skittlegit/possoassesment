import { ParticipantActivity } from "./view";

export default async function Page({ params }: PageProps<"/admin/participants/[pid]/activity">) {
  const { pid } = await params;
  return <ParticipantActivity pid={pid} />;
}
