export function compute({ wheelRadM, gaugeM, conicityInv, speedKmh }) {
  const r = Math.max(0.2, Number(wheelRadM));
  const b = Math.max(0.4, Number(gaugeM) / 2); // half contact spacing
  const gamma = 1 / Math.max(5, Number(conicityInv));
  const vMs = Math.max(1, Number(speedKmh)) / 3.6;
  const wavelengthM = 2 * Math.PI * Math.sqrt((r * b) / gamma);
  const huntHz = vMs / wavelengthM;
  return { gamma, wavelengthM, huntHz, periodSec: 1 / huntHz };
}
