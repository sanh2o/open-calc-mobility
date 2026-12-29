export function compute({ diskLoad, airDensity, descentFpm }) {
  const dl = Math.max(50, Number(diskLoad));
  const rho = Math.max(0.5, Number(airDensity));
  const vdFpm = Math.max(0, Number(descentFpm));
  const vhMs = Math.sqrt(dl / (2 * rho));
  const vhFpm = vhMs * 196.8504;
  const onsetFpm = 0.70 * vhFpm;
  const exitFpm = 1.50 * vhFpm;
  const ratioVh = vdFpm / vhFpm;
  const inVrsZone = ratioVh >= 0.70 && ratioVh <= 1.50 ? 1 : 0;
  return { vhMs, vhFpm, onsetFpm, exitFpm, ratioVh, inVrsZone };
}
