export function compute({ totalFlow = 1000, slopeB = 0.02, bypassMin = 30 } = {}) {
  const Q = Math.max(100, Number(totalFlow) || 1000);
  const b = Math.max(0.005, Number(slopeB) || 0.02);
  const t2 = Math.max(15, Number(bypassMin) || 30);
  const t10 = 10; // free-flow highway time
  // User Equilibrium (UE): 10 + b*x = t2 => xUE = min(Q, (t2 - t10)/b)
  const xUE = Math.max(0, Math.min(Q, (t2 - t10) / b));
  // System Optimum (SO): marginal cost 10 + 2*b*x = t2 => xSO = min(Q, (t2 - t10)/(2*b))
  const xSO = Math.max(0, Math.min(Q, (t2 - t10) / (2 * b)));
  const costUE = xUE * (t10 + b * xUE) + (Q - xUE) * t2;
  const costSO = xSO * (t10 + b * xSO) + (Q - xSO) * t2;
  const savedMin = Math.max(0, costUE - costSO);
  const poa = costSO > 0 ? costUE / costSO : 1;
  const tollMin = b * xSO;
  return { xUE, xSO, savedMin, poa, tollMin };
}
