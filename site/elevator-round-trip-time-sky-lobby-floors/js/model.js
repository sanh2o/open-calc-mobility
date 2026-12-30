export function compute({ floors = 15, speedMs = 3.0, stops = 6 } = {}) {
  const N = Math.max(4, Number(floors) || 15);
  const v = Math.max(1, Number(speedMs) || 3);
  const S = Math.max(1, Math.min(N, Number(stops) || 6));
  const floorH = 3.5; // m
  const flightS = (2 * N * floorH) / v;
  const stopDelayS = S * 10; // door open + close + accel/decel overhead per stop
  const transferS = S * 3.5; // avg pax load/unload
  const rttSec = flightS + stopDelayS + transferS;
  const tripsPer10Min = 600 / rttSec;
  return { rttSec, flightS, stopDelayS, tripsPer10Min };
}
