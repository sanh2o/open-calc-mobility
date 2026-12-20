export function shockwaveCost(c, capNormal = 1800, capBlocked = 950, { dwellMin = null, flowMult = 1.0 } = {}) {
  const tHr = (dwellMin !== null ? dwellMin : c.dwell_min) / 60;
  const q = c.flow_vph * flowMult;
  const excess = Math.max(0, q - capBlocked);
  const clearHr = excess > 0 ? (excess * tHr) / Math.max(100, capNormal - q) : 0;
  const vehHrsDelay = 0.5 * excess * tHr * (tHr + clearHr);
  const delayCostUsd = vehHrsDelay * c.vot_usd_hr;
  const bayCostUsd = c.bay_rent_hr * tHr;
  const ratio = delayCostUsd / Math.max(0.01, bayCostUsd);
  return { ...c, q, excess, clearMin: clearHr * 60, vehHrsDelay, delayCostUsd, bayCostUsd, ratio };
}
