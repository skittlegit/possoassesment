"use client";

import { History } from "lucide-react";
import { ActivityFeed } from "@/components/domain";
import { EmptyState, Panel } from "@/components/ui";
import { ACTIVITY } from "@/lib/org";

export function EngagementActivity({ eng }: { eng: string }) {
  const items = ACTIVITY.filter((a) => a.eng === eng);
  return (
    <Panel className="max-w-3xl p-5">
      {items.length ? (
        <ActivityFeed items={items} />
      ) : (
        <EmptyState icon={History} title="No activity yet">
          Scores, edits, overrides and recording access will appear here.
        </EmptyState>
      )}
    </Panel>
  );
}
