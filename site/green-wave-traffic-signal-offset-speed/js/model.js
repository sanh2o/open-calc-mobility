export function offsetSec(blockM, designKmh) {
  return Math.max(10, blockM) / (Math.max(10, designKmh) / 3.6);
}
export function driftSec(blockM, designKmh, actualKmh, nBlocks = 5) {
  return nBlocks * (offsetSec(blockM, actualKmh) - offsetSec(blockM, designKmh));
}
