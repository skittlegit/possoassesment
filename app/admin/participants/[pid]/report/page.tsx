import { ParticipantReport } from "./view";

export default async function Page({ params }: PageProps<"/admin/participants/[pid]/report">) {
  const { pid } = await params;
  return <ParticipantReport pid={pid} />;
}
