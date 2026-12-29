export function compute({ wheelbase, track, innerDeg }) {
  const L = Math.max(0.5, Number(wheelbase));
  const W = Math.max(0.5, Number(track));
  const dIn = Math.max(5, Math.min(65, Number(innerDeg))) * Math.PI / 180;
  const cotIn = 1 / Math.tan(dIn);
  const cotOut = cotIn + W / L;
  const outerDeg = Math.atan(1 / cotOut) * 180 / Math.PI;
  const diffDeg = Number(innerDeg) - outerDeg;
  const rCenter = L * (cotIn + W / (2 * L));
  const rOuter = Math.hypot(L, L * cotIn + W);
  return { outerDeg, diffDeg, rCenter, rOuter };
}
