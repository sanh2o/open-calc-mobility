export function fcfsFloors(calls, start = 1) {
  let pos = start, tot = 0;
  for (const f of calls) { tot += Math.abs(f - pos); pos = f; }
  return tot;
}
export function lookFloors(calls, start = 1) {
  if (!calls.length) return 0;
  const lo = Math.min(...calls), hi = Math.max(...calls);
  if (start <= lo) return hi - start;
  if (start >= hi) return start - lo;
  return Math.min((hi - start) + (hi - lo), (start - lo) + (hi - lo));
}
