import { Complete } from "./view";

export default async function Page({ params }: PageProps<"/portal/assessments/[tool]/complete">) {
  const { tool } = await params;
  return <Complete raw={tool} />;
}
