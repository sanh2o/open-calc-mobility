export function compute({ windMs = 10, diamM = 2.0, natHz = 1.0 } = {}) {
  const V = Math.max(0.5, Number.isFinite(Number(windMs)) ? Number(windMs) : 10);
  const D = Math.max(0.005, Number.isFinite(Number(diamM)) ? Number(diamM) : 2.0);
  const fn = Math.max(0.05, Number.isFinite(Number(natHz)) ? Number(natHz) : 1.0);
  const st = 0.20;
  const shedHz = (st * V) / D;
  const vCritMs = (fn * D) / st;
  const ratioToNat = shedHz / fn;
  return { shedHz, vCritMs, ratioToNat, vCritKph: vCritMs * 3.6 };
}
