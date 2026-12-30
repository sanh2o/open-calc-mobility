export function compute({ gradeDeg = 30, payloadT = 6, speedMs = 6 } = {}) {
  const th = Math.max(5, Math.min(60, Number(gradeDeg) || 30)) * Math.PI / 180;
  const pLoad = Math.max(0, Number(payloadT) || 0) * 1000; // kg net imbalance
  const v = Math.max(1, Number(speedMs) || 6);
  const carKg = 20000, g = 9.80665;
  const soloKw = ((carKg + pLoad) * g * Math.sin(th) * v) / 1000;
  const balKw = (pLoad * g * Math.sin(th) * v) / 1000;
  const savedKw = soloKw - balKw;
  const savedPct = soloKw > 0 ? (savedKw / soloKw) * 100 : 0;
  return { soloKw, balKw, savedKw, savedPct };
}
