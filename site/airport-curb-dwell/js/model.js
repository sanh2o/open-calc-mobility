export function curbMetrics(ap, { dwellMin = 2.0, bayM = 7.5, efficiency = 0.80 } = {}) {
  const bays = Math.floor(ap.curb_m / bayM);
  const vehCapPerHr = bays * (60 / Math.max(0.5, dwellMin)) * efficiency;
  const paxDemandPerHr = (ap.mpa * 1e6) * ap.peak_share * ap.car_share * 0.5; // departing half
  const vehDemandPerHr = paxDemandPerHr / ap.pax_per_veh;
  const vc = vehDemandPerHr / Math.max(1, vehCapPerHr);
  const maxSafeDwellMin = (bays * 60 * efficiency) / Math.max(1, vehDemandPerHr);
  return { bays, vehCapPerHr, vehDemandPerHr, paxDemandPerHr, vc, maxSafeDwellMin, congested: vc > 0.90 };
}
