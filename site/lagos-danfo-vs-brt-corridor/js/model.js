export function corridorMetrics(m, { frictionOverride = null, freqMult = 1.0 } = {}) {
  const f = frictionOverride !== null ? frictionOverride : m.friction;
  const effFreq = m.freq_hr * freqMult * (1 - f);
  const pphpd = effFreq * m.veh_cap * m.load;
  const fuelPer100PaxKm = (m.fuel_l_km / Math.max(1, m.veh_cap * m.load)) * 100;
  return { ...m, effFreq, pphpd, fuelPer100PaxKm };
}
export function danfoEquivalent(data, brtMode = data.modes[2]) {
  const brt = corridorMetrics(brtMode);
  const danfo = corridorMetrics(data.modes[0]);
  const perBrtBus = (brtMode.veh_cap * brtMode.load) / (data.danfo_cap * data.danfo_load);
  const corridorDanfos = brt.pphpd / (data.danfo_cap * data.danfo_load);
  return { brt, danfo, perBrtBus, corridorDanfos, throughputRatio: brt.pphpd / danfo.pphpd, fuelCutPct: (1 - brt.fuelPer100PaxKm / danfo.fuelPer100PaxKm) * 100 };
}
