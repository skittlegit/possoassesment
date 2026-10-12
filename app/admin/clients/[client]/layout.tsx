import { notFound } from "next/navigation";
import { CLIENTS, client } from "@/lib/org";
import { ClientHeader } from "./client-header";

export function generateStaticParams() {
  return CLIENTS.map((c) => ({ client: c.id }));
}

export default async function ClientLayout({ children, params }: LayoutProps<"/admin/clients/[client]">) {
  const { client: id } = await params;
  if (!client(id)) notFound();
  return (
    <>
      <ClientHeader id={id} />
      {children}
    </>
  );
}
