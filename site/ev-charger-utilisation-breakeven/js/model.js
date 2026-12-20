export function crf(r, n) {
  return (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}
export function chargerBreakeven(m, { wacc = 0.10, lifeYrs = 7, marginMult = 1.0 } = {}) {
  const annCapex = m.capex * crf(wacc, lifeYrs);
  const annDemand = m.demand_charge_kw_mo * m.kw * 12;
  const totalAnnFixed = annCapex + annDemand + m.annual_fixed;
  const grossMarginKwh = (m.sell_price_kwh - m.energy_cost_kwh / m.eff) * marginMult;
  if (grossMarginKwh <= 0) return { feasible: false, totalAnnFixed, grossMarginKwh, breakevenHrsDay: Infinity, breakevenUtilPct: Infinity };
  const breakevenKwhYr = totalAnnFixed / grossMarginKwh;
  const breakevenHrsDay = breakevenKwhYr / (m.kw * 365);
  return { feasible: true, annCapex, annDemand, totalAnnFixed, grossMarginKwh, breakevenKwhYr, breakevenHrsDay, breakevenUtilPct: (breakevenHrsDay / 24) * 100 };
}
export function summarizeMarkets(markets, opts = {}) {
  return markets.map((m) => ({ ...m, ...chargerBreakeven(m, opts) }));
}
