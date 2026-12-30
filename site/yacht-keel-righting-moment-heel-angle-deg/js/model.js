export function compute({ heelDeg = 30, keelT = 4, armM = 2.5 } = {}) {
  const th = Math.max(1, Math.min(130, Number(heelDeg) || 30)) * Math.PI / 180;
  const m = Math.max(0.5, Number(keelT) || 4) * 1000;
  const d = Math.max(0.5, Number(armM) || 2.5);
  const g = 9.80665;
  const maxTorqueKnM = (m * g * d) / 1000;
  const torqueKnM = maxTorqueKnM * Math.sin(th);
  const horizArmM = d * Math.sin(th);
  const shareMaxPct = Math.sin(th) * 100;
  return { torqueKnM, maxTorqueKnM, horizArmM, shareMaxPct };
}
