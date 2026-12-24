export function gridRatio(angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return Math.abs(Math.cos(rad)) + Math.abs(Math.sin(rad));
}
export const MEAN_GRID_RATIO = 4 / Math.PI;
