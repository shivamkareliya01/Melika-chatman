/**
 * Sliding-window limiter held in memory. It is per server instance, so it slows
 * down abuse rather than guaranteeing a global limit.
 */
export function createRateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>();

  const recent = (key: string, now: number) =>
    (hits.get(key) ?? []).filter((at) => now - at < windowMs);

  return {
    blocked(key: string, now = Date.now()) {
      return recent(key, now).length >= max;
    },
    record(key: string, now = Date.now()) {
      if (hits.size > 5000) hits.clear();
      hits.set(key, [...recent(key, now), now]);
    },
  };
}
