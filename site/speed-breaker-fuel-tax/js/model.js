// Pure ES module physics model for speed-breaker-fuel-tax.

export function kineticLossJ(massKg, v1Kmh, v0Kmh, regen = 0) {
  const v1 = Math.max(0, v1Kmh) / 3.6;
  const v0 = Math.max(0, Math.min(v1Kmh, v0Kmh)) / 3.6;
  const raw = 0.5 * massKg * (v1 * v1 - v0 * v0);
  return raw * (1 - Math.max(0, Math.min(0.85, regen)));
}

export function passCost(veh, v1Kmh, v0Kmh) {
  const eLossJ = kineticLossJ(veh.mass_kg, v1Kmh, v0Kmh, veh.regen || 0);
  const fuelEnergyMJ = eLossJ / 1e6 / veh.eta;
  const units = fuelEnergyMJ / veh.lhv_mj_per_l;
  return {
    eLossKJ: eLossJ / 1000,
    fuelUnits: units,
    costRs: units * veh.price_rs,
    co2Kg: units * veh.co2_kg_per_l,
  };
}

export function pedestrianFatalityRisk(speedKmh) {
  // Smooth logistic fit to Wramborg (2005) / WHO empirical pedestrian fatality risk
  const k = 0.145;
  const v50 = 51.0;
  return 1 / (1 + Math.exp(-k * (speedKmh - v50)));
}

export function annualBumpImpact(vehicles, { aadt = 20000, v1Kmh = 50, v0Kmh = 15, bumps = 1 } = {}) {
  const annualPasses = aadt * 365 * bumps;
  let totalRs = 0;
  let totalCo2T = 0;
  let totalLitresEq = 0;
  const breakdown = vehicles.map((v) => {
    const p = passCost(v, v1Kmh, v0Kmh);
    const n = annualPasses * v.share;
    const rs = n * p.costRs;
    const co2T = (n * p.co2Kg) / 1000;
    const units = n * p.fuelUnits;
    totalRs += rs;
    totalCo2T += co2T;
    if (v.fuel !== 'kwh') totalLitresEq += units;
    return { id: v.id, name: v.name, passRs: p.costRs, annualRs: rs, annualCo2T: co2T, units };
  });
  const riskBefore = pedestrianFatalityRisk(v1Kmh);
  const riskAfter = pedestrianFatalityRisk(Math.max(v0Kmh + 10, 25));
  return {
    annualPasses,
    totalRs,
    totalLakhs: totalRs / 1e5,
    totalCrores: totalRs / 1e7,
    totalCo2T,
    totalLitresEq,
    avgRsPerPass: annualPasses > 0 ? totalRs / annualPasses : 0,
    riskBefore,
    riskAfter,
    riskReductionMultiple: riskAfter > 0 ? riskBefore / riskAfter : 1,
    breakdown,
  };
}
