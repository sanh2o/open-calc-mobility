export function spillback(d, loadSec, { bays = d.bays } = {}) {
  const arrivalRate = d.cars / d.burst_min; // cars/min
  const serviceRate = (bays * 60) / loadSec; // cars/min
  const netBuildRate = Math.max(0, arrivalRate - serviceRate);
  const peakQueueCars = netBuildRate * d.burst_min;
  const queueM = peakQueueCars * d.car_len_m;
  const spillM = Math.max(0, queueM - d.driveway_m);
  const spills = spillM > 0;
  return { loadSec, bays, arrivalRate, serviceRate, peakQueueCars, queueM, spillM, spills };
}
