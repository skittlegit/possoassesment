import { ClientOverview } from "./view";

export default async function Page({ params }: PageProps<"/admin/clients/[client]">) {
  const { client } = await params;
  return <ClientOverview id={client} />;
}
