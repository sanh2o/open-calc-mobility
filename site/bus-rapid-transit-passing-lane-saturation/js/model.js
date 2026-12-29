export function compute({ dwellSec, clearSec, berths, paxPerBus, bypass }) {
  const td = Math.max(5, Number(dwellSec));
  const tc = Math.max(5, Number(clearSec));
  const nb = Math.max(1, Math.min(5, Math.round(Number(berths))));
  const cap = Math.max(30, Number(paxPerBus));
  const hasPass = Number(bypass) >= 0.5;
  // TCQSM effective berth efficiency (linear inline drops sharply; passing lane keeps ~0.90 per berth)
  const inlineEff = [0, 1.0, 1.65, 2.05, 2.25, 2.35][nb];
  const passEff = 1 + (nb - 1) * 0.88;
  const effBerths = hasPass ? passEff : inlineEff;
  const satLimit = 0.60; // practical saturation ratio to prevent queue spillback
  const busesPerHr = (3600 / (td + tc)) * satLimit * effBerths;
  const pphpd = busesPerHr * cap;
  return { effBerths, busesPerHr, pphpd };
}
