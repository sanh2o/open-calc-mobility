export function compute({ railC, neutC, critKn }) {
  const Tr = Number(railC);
  const Tn = Number(neutC);
  const fCrit = Math.max(700, Number(critKn)); // lateral ballast buckling threshold (kN)
  const E = 210e9;       // steel Young's modulus (Pa)
  const alpha = 11.5e-6; // thermal expansion coeff (1/C)
  const Arail = 76.7e-4; // UIC 60 single-rail cross-section (m^2)
  const dT = Math.max(0, Tr - Tn);
  const stressMpa = (E * alpha * dT) / 1e6;
  const trackForceKn = (2 * Arail * E * alpha * dT) / 1000;
  const knPerDeg = (2 * Arail * E * alpha) / 1000;
  const buckleTempC = Tn + fCrit / knPerDeg;
  const marginKn = fCrit - trackForceKn;
  return { dT, stressMpa, trackForceKn, buckleTempC, marginKn };
}
