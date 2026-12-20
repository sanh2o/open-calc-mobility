export function lineCapacity(d, dwellSec, { moveSec = d.move_sec } = {}) {
  const headwaySec = moveSec + dwellSec;
  const trainsPerHr = 3600 / headwaySec;
  const pphpd = trainsPerHr * d.train_cap;
  return { dwellSec, headwaySec, trainsPerHr, pphpd };
}
