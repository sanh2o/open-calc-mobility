export function compute({ velRatio = 1.5 } = {}) {
  const r = Math.max(1.01, Math.min(8.0, Number.isFinite(Number(velRatio)) ? Number(velRatio) : 1.5));
  const effPct = (2 / (1 + r)) * 100;
  const wakeLossPct = 100 - effPct;
  return { effPct, wakeLossPct, wakeRatio: r - 1 };
}
