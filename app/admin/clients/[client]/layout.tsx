import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/ui";
import { CLIENTS, client } from "@/lib/org";
import { ClientHeader } from "./client-header";

export function generateStaticParams() {
  return CLIENTS.map((c) => ({ client: c.id }));
}

async function ClientLayoutContent({ children, params }: { params: LayoutProps<"/admin/clients/[client]">["params"]; children: React.ReactNode }) {
  const { client: id } = await params;
  if (!client(id)) notFound();
  return (
    <>
      <ClientHeader id={id} />
      {children}
    </>
  );
}

export default function ClientLayout({ children, params }: LayoutProps<"/admin/clients/[client]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ClientLayoutContent params={params}>{children}</ClientLayoutContent>
    </Suspense>
  );
}
