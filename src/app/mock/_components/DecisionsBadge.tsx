"use client";

import { useSyncExternalStore } from "react";
import { getPending, subscribePending } from "./decisionsStore";

export function DecisionsBadge() {
  const pending = useSyncExternalStore(subscribePending, getPending, () => 12);
  const settled = pending === 0;
  return (
    <div className="flex flex-col">
      <span className="mock-eyebrow" style={{ fontSize: "9px" }}>Decisions</span>
      <span
        className="mock-display text-[18px] leading-none mt-1 transition-colors"
        style={{ color: settled ? "var(--color-conf-high)" : "var(--color-accent)" }}
      >
        {settled ? "Settled" : String(pending)}
      </span>
    </div>
  );
}
