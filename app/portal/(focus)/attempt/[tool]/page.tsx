import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AiChat } from "@/components/ai-chat";
import { PageSkeleton } from "@/components/ui";
import { SELF_PACED, type ToolId } from "@/lib/data";
import { CasePlayer } from "./case";
import { InBasketPlayer } from "./inbasket";
import { PsychometricPlayer } from "./psychometric";
import { RavensPlayer } from "./ravens";
import { SimPlayer } from "./sim";
import { SjtPlayer } from "./sjt";

export function generateStaticParams() {
  return SELF_PACED.map((tool) => ({ tool }));
}

const PLAYERS: Partial<Record<ToolId, React.ComponentType>> = {
  sosie: PsychometricPlayer,
  ravens: RavensPlayer,
  sjt: SjtPlayer,
  case: CasePlayer,
  inbasket: InBasketPlayer,
  sim: SimPlayer,
};

async function AttemptContent({ params }: { params: PageProps<"/portal/attempt/[tool]">["params"] }) {
  const { tool } = await params;
  if (!SELF_PACED.includes(tool as ToolId)) notFound();
  if (tool === "aibei" || tool === "airp") return <AiChat kind={tool} />;
  const Player = PLAYERS[tool as ToolId]!;
  return (
    <Suspense>
      <Player />
    </Suspense>
  );
}

export default function Attempt({ params }: PageProps<"/portal/attempt/[tool]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <AttemptContent params={params} />
    </Suspense>
  );
}
