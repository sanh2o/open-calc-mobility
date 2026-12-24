export function vanKwhPerPkg(stops, routeKwh = 10) {
  return routeKwh / Math.max(1, stops);
}
export function crossoverStops(routeKwh = 10, droneKwh = 0.12) {
  return routeKwh / Math.max(0.01, droneKwh);
}
