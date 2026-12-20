export function escalatorPph({ count = 2, standWalk = true, speedMs = 0.5 } = {}) {
  const basePerEsc = 6000 * (speedMs / 0.5);
  const factor = standWalk ? 0.68 : 0.92; // stand-right/walk-left leaves gaps vs double-standing
  return count * basePerEsc * factor;
}
export function stationFlow(st, { standWalk = true, speedMs = 0.5, extraEsc = 0, headwayOverride = null } = {}) {
  const hw = headwayOverride || st.headway_min;
  const arrivalPph = st.alight_pax * (60 / hw);
  const escPph = escalatorPph({ count: st.escalators + extraEsc, standWalk, speedMs });
  const stairsPph = st.stairs_pph;
  const vertPph = escPph + stairsPph;
  const afcPph = st.afc_gates * 30 * 60; // 30 pax/min/gate
  const capPph = Math.min(vertPph, afcPph);
  const deficitPph = Math.max(0, arrivalPph - capPph);
  const clearsPerTrain = capPph >= arrivalPph;
  const drainMin = (st.alight_pax / capPph) * 60;
  return {
    hw,
    arrivalPph,
    escPph,
    stairsPph,
    vertPph,
    afcPph,
    capPph,
    deficitPph,
    bottleneck: afcPph < vertPph ? 'AFC gates' : 'Vertical (esc + stairs)',
    clearsPerTrain,
    drainMin,
    utilization: arrivalPph / Math.max(1, capPph),
    queuePerCycle: deficitPph * (hw / 60),
  };
}
