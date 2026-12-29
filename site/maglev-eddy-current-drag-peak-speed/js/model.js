export function compute({ speedKmh, vPeakKmh, peakMagKn, cdaM2 }) {
  const vKmh = Math.max(5, Number(speedKmh));
  const vc = Math.max(10, Number(vPeakKmh));
  const fPeak = Math.max(5, Number(peakMagKn));
  const cda = Math.max(0.1, Number(cdaM2));
  const u = vKmh / vc;
  const vMs = vKmh / 3.6;
  // Classic EDS RL-coil magnetic drag Lorentzian peak: 2u / (1 + u^2)
  const magDragKn = fPeak * (2 * u) / (1 + u * u);
  const aeroDragKn = (0.5 * 1.225 * cda * vMs * vMs) / 1000;
  const totalDragKn = magDragKn + aeroDragKn;
  const aeroSharePct = aeroDragKn / totalDragKn;
  const powerMw = (totalDragKn * vMs) / 1000;
  return { magDragKn, aeroDragKn, totalDragKn, aeroSharePct, powerMw };
}
