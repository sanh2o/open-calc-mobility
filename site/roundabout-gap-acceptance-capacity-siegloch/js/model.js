export function compute({ circFlow, critSec, followSec, sigCap }) {
  const qc = Math.max(0, Number(circFlow));
  const tc = Math.max(2.5, Number(critSec));
  const tf = Math.max(1.5, Number(followSec));
  const cSig = Math.max(200, Number(sigCap));
  const freeCap = 3600 / tf;
  const decayRate = Math.max(0.5, tc - tf / 2) / 3600;
  const entryCap = freeCap * Math.exp(-qc * decayRate);
  const advantageVsSig = entryCap - cSig;
  const crossoverQc = freeCap > cSig ? Math.log(freeCap / cSig) / decayRate : 0;
  return { freeCap, entryCap, advantageVsSig, crossoverQc };
}
