export function hydroplaneMph(psi) {
  return 10.35 * Math.sqrt(Math.max(0, psi));
}
export function hydroplaneKmh(psi) {
  return hydroplaneMph(psi) * 1.609344;
}
export function pressureNeededForKmh(kmh) {
  const mph = kmh / 1.609344;
  return Math.pow(mph / 10.35, 2);
}
