export function compute({ aspectRatio, cl, oswaldE }) {
  const AR = Math.max(1.5, Number(aspectRatio));
  const CL = Math.max(0.05, Number(cl));
  const e = Math.max(0.5, Math.min(1.0, Number(oswaldE)));
  const cdi = (CL * CL) / (Math.PI * e * AR);
  const cd0 = 0.018; // representative parasitic drag coeff
  const totalCd = cd0 + cdi;
  const ldRatio = CL / totalCd;
  const inducedSharePct = cdi / totalCd;
  return { cdi, totalCd, ldRatio, inducedSharePct };
}
