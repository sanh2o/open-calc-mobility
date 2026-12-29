export function compute({ frontT, rearT, wheelMm, cadence }) {
  const f = Math.max(20, Number(frontT));
  const r = Math.max(9, Number(rearT));
  const dM = Math.max(0.3, Number(wheelMm) / 1000);
  const rpm = Math.max(20, Number(cadence));
  const ratio = f / r;
  const gearInches = (dM / 0.0254) * ratio;
  const devMeters = Math.PI * dM * ratio;
  const speedKmh = devMeters * rpm * 60 / 1000;
  return { ratio, gearInches, devMeters, speedKmh };
}
