export function compute({ speedKph = 100, mu = 0.35, gradePct = 0 } = {}) {
  const v = Math.max(10, Number.isFinite(Number(speedKph)) ? Number(speedKph) : 100) / 3.6;
  const f = Math.max(0.10, Number.isFinite(Number(mu)) ? Number(mu) : 0.35);
  const gr = (Number.isFinite(Number(gradePct)) ? Number(gradePct) : 0) / 100;
  const g = 9.80665, tr = 2.5; // AASHTO reaction time 2.5 s
  const reactM = v * tr;
  const brakeM = (v * v) / (2 * g * Math.max(0.05, f + gr));
  const totalM = reactM + brakeM;
  return { totalM, reactM, brakeM, brakeSharePct: (brakeM / totalM) * 100 };
}
