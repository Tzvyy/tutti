"use client";

/**
 * Product decision: TUTTI intentionally plays its motion for all visitors, so
 * this always reports `false` (i.e. never reduce). Kept as a hook so callers
 * don't need to change if we want to re-enable OS-preference support later.
 */
export function usePrefersReducedMotion(): boolean {
  return false;
}
