import { Scoring } from "./view";

export default async function Page({ params }: PageProps<"/admin/engagements/[eng]/scoring">) {
  const { eng } = await params;
  return <Scoring eng={eng} />;
}
