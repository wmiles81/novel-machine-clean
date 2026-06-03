"use client";

// Tiny module-level pub/sub store for cross-page decisions state.
// Used by the Shell topbar (live "Decisions" stat) and the Scrutineering
// page (writes its pending count as it changes).
//
// Survives navigation within a single client session because module state
// is preserved by Next.js's client router. Reset on full reload.

let pending = 12;
const subs = new Set<() => void>();

export function getPending(): number {
  return pending;
}

export function setPending(n: number): void {
  if (n === pending) return;
  pending = n;
  subs.forEach((cb) => cb());
}

export function subscribePending(cb: () => void): () => void {
  subs.add(cb);
  return () => subs.delete(cb);
}
