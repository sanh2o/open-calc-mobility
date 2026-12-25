export function pedDelay(cycleSec, walkSec) {
  const red = Math.max(0, cycleSec - walkSec);
  const avgWait = (red * red) / (2 * cycleSec);
  const probWait = red / cycleSec;
  return { cycleSec, walkSec, red, avgWait, maxWait: red, probWait };
}
