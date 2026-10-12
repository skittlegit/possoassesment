import { DataPrivacy } from "./view";

export default async function Page({ params }: PageProps<"/admin/clients/[client]/data">) {
  const { client } = await params;
  return <DataPrivacy id={client} />;
}
