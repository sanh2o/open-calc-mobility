export function compute({ cruiseMs, exhaustMs }) {
  const v0 = Math.max(10, Number(cruiseMs));
  const ve = Math.max(v0 + 1, Number(exhaustMs));
  const velRatio = ve / v0;
  const etaP = 2 / (1 + velRatio);
  const wasteFrac = 1 - etaP;
  const relMassFlow = 1 / (velRatio - 1); // relative air mass per unit thrust/v0
  return { velRatio, etaP, wasteFrac, relMassFlow };
}
