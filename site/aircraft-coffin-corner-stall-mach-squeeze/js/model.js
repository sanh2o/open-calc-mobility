function isa(altKm) {
  const h = Math.max(0, Math.min(25000, altKm * 1000));
  const g0 = 9.80665, R = 287.05, L = 0.0065, T0 = 288.15, rho0 = 1.225;
  let T, rho;
  if (h <= 11000) {
    T = T0 - L * h;
    rho = rho0 * Math.pow(T / T0, g0 / (R * L) - 1);
  } else {
    T = 216.65;
    const rho11 = rho0 * Math.pow(T / T0, g0 / (R * L) - 1);
    rho = rho11 * Math.exp((-g0 * (h - 11000)) / (R * T));
  }
  const aSound = Math.sqrt(1.4 * R * T);
  return { rho, aSound };
}
export function compute({ altKm, wingLoad, clMax, mCrit }) {
  const hKm = Math.max(2, Math.min(24, Number(altKm)));
  const ws = Math.max(800, Number(wingLoad)); // N/m^2
  const cl = Math.max(0.8, Number(clMax));
  const mc = Math.max(0.55, Math.min(0.95, Number(mCrit)));
  const { rho, aSound } = isa(hKm);
  const vStallMs = Math.sqrt((2 * ws) / (rho * cl));
  const vMachMs = mc * aSound;
  const stallMach = vStallMs / aSound;
  const machMargin = mc - stallMach;
  const knotMargin = (vMachMs - vStallMs) / 0.514444;
  // Exact stratospheric coffin-corner ceiling where vStallMs = mc * aSound(216.65K)
  const rhoCrit = (2 * ws) / (cl * Math.pow(mc * Math.sqrt(1.4 * 287.05 * 216.65), 2));
  const rho11 = isa(11).rho;
  const H = (287.05 * 216.65) / 9.80665;
  const ceilingKm = 11 + (H / 1000) * Math.log(rho11 / rhoCrit);
  return { stallMach, machMargin, knotMargin, ceilingKm };
}
