export function compute({ packKwh, packWhKg, gradePct, speedKmh }) {
  const E = Math.max(20, Number(packKwh));
  const rhoE = Math.max(80, Number(packWhKg)); // pack-level Wh/kg
  const grade = Math.max(0, Number(gradePct) / 100);
  const v = Math.max(40, Number(speedKmh)) / 3.6;
  const m0 = 1350;   // base glider + passengers mass (kg)
  const ks = 1.25;   // structural secondary mass multiplier (brakes, subframe, suspension)
  const crr = 0.011; // rolling resistance coeff
  const cda = 0.62;  // aerodynamic drag area (m^2)
  const eta = 0.88;  // inverter + motor drivetrain efficiency
  const g = 9.81;
  const battMassKg = (E * 1000) / rhoE;
  const totalMassKg = m0 + ks * battMassKg;
  const fRollGrade = totalMassKg * g * (crr + grade);
  const fAero = 0.5 * 1.225 * cda * v * v;
  const whPerKm = (fRollGrade + fAero) / (3.6 * eta);
  const rangeKm = (E * 1000) / whPerKm;
  // Marginal km added per extra kWh at current pack size (analytical derivative dR/dE)
  const A = (m0 * g * (crr + grade) + fAero) / (3.6 * eta);
  const B = ((ks * 1000 / rhoE) * g * (crr + grade)) / (3.6 * eta);
  const marginalKmPerKwh = (1000 * A) / Math.pow(A + B * E, 2);
  const ceilingKm = 1000 / B; // asymptotic range as E -> infinity
  return { totalMassKg, whPerKm, rangeKm, marginalKmPerKwh, ceilingKm };
}
