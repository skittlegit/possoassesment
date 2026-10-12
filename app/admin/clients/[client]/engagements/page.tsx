import { ClientEngagements } from "./view";

export default async function Page({ params }: PageProps<"/admin/clients/[client]/engagements">) {
  const { client } = await params;
  return <ClientEngagements id={client} />;
}
