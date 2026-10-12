import { Analytics } from "./view";

export default async function Page({ params }: PageProps<"/admin/engagements/[eng]/analytics">) {
  const { eng } = await params;
  return <Analytics eng={eng} />;
}
