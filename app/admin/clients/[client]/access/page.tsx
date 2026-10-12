import { Access } from "./view";

export default async function Page({ params }: PageProps<"/admin/clients/[client]/access">) {
  const { client } = await params;
  return <Access id={client} />;
}
