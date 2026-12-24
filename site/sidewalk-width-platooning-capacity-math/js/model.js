export function stripCapacity(widthM, ratePer3m) {
  return (Math.max(0.5, widthM) / 3.0) * Math.max(0, ratePer3m);
}
export function ratioVsCar(ratePer3m, carRate = 1500) {
  return Math.max(0, ratePer3m) / Math.max(1, carRate);
}
