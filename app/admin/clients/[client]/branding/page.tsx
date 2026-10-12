import { Branding } from "./view";

export default async function Page({ params }: PageProps<"/admin/clients/[client]/branding">) {
  const { client } = await params;
  return <Branding id={client} />;
}
