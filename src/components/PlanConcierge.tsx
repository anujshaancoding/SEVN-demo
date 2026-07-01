"use client";

import { useSearchParams } from "next/navigation";
import { ConciergeChat } from "./ConciergeChat";

export function PlanConcierge() {
  const params = useSearchParams();
  const seed = params.get("seed") ?? undefined;

  return (
    <div className="h-[68vh] min-h-[520px]">
      <ConciergeChat seed={seed} autoSend={Boolean(seed)} />
    </div>
  );
}
