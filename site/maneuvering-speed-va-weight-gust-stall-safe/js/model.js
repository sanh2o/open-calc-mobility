export function compute({ vaMaxKt = 120, wtPct = 64, loadG = 3.8 } = {}) {
  const vm = Math.max(60, Number.isFinite(Number(vaMaxKt)) ? Number(vaMaxKt) : 120);
  const w = Math.max(0.3, Math.min(1.0, (Number.isFinite(Number(wtPct)) ? Number(wtPct) : 64) / 100));
  const n = Math.max(1.5, Number.isFinite(Number(loadG)) ? Number(loadG) : 3.8);
  const vaKt = vm * Math.sqrt(w);
  const stall1gKt = vaKt / Math.sqrt(n);
  const dropKt = vm - vaKt;
  return { vaKt, stall1gKt, dropKt, dropPct: (dropKt / vm) * 100 };
}
