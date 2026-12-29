export function compute({ speedKmh, blockLenM, trainLenM, dwellSec }) {
  const v = Math.max(10, Number(speedKmh)) / 3.6;
  const Lblk = Math.max(200, Number(blockLenM));
  const Ltrn = Math.max(60, Number(trainLenM));
  const td = Math.max(15, Number(dwellSec));
  const decel = 0.8; // service braking (m/s^2)
  const accel = 1.0; // departure acceleration (m/s^2)
  const tSys = 10;   // signal reaction, door close & safety buffer (s)
  const cbtcMargin = 60; // moving-block safety envelope (m)
  const brakeDist = (v * v) / (2 * decel);
  const effBlock = Math.max(Lblk, brakeDist);
  const kinTerm = v / (2 * decel) + v / (2 * accel);
  const fixedHeadwaySec = td + tSys + (Ltrn + effBlock) / v + kinTerm;
  const cbtcHeadwaySec = td + tSys + (Ltrn + cbtcMargin) / v + kinTerm;
  const fixedTph = 3600 / fixedHeadwaySec;
  const cbtcTph = 3600 / cbtcHeadwaySec;
  const capacityGainPct = cbtcTph / fixedTph - 1;
  return { fixedHeadwaySec, cbtcHeadwaySec, fixedTph, cbtcTph, capacityGainPct };
}
