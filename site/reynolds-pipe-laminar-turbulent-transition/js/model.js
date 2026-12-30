export function compute({ velMs = 1.0, diamMm = 20, nuExp = 1.0 } = {}) {
  const v = Math.max(0.01, Number.isFinite(Number(velMs)) ? Number(velMs) : 1.0);
  const D = Math.max(0.002, (Number.isFinite(Number(diamMm)) ? Number(diamMm) : 20) / 1000);
  const nu = Math.max(0.1, Number.isFinite(Number(nuExp)) ? Number(nuExp) : 1.0) * 1e-6; // m^2/s
  const re = (v * D) / nu;
  const regimeCode = re < 2300 ? 1 : re < 4000 ? 2 : 3; // 1=lam, 2=trans, 3=turb
  const logRe = Math.log10(Math.max(1, re));
  return { re, logRe, regimeCode, ratioToCrit: re / 2300 };
}
