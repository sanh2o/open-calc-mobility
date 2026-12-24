export function hsrHours(distKm, vRail = 300, ohMin = 30) {
  return ohMin / 60 + Math.max(0, distKm) / Math.max(80, vRail);
}
export function airHours(distKm, vAir = 800, ohMin = 150) {
  return ohMin / 60 + Math.max(0, distKm) / Math.max(200, vAir);
}
export function crossoverKm(vRail = 300, vAir = 800, ohRail = 30, ohAir = 150) {
  return ((ohAir - ohRail) / 60) / (1 / vRail - 1 / vAir);
}
