export function compute({ speedKmh, yellowSec, reactSec, decel, interWidth }) {
  const v = Math.max(1, Number(speedKmh)) / 3.6;
  const tau = Math.max(0.5, Number(yellowSec));
  const tr = Math.max(0.2, Number(reactSec));
  const a = Math.max(1.0, Number(decel));
  const W = Math.max(5, Number(interWidth)) + 4.5; // + vehicle length 4.5m
  const xStop = v * tr + (v * v) / (2 * a);
  const xClear = v * tau - W;
  const dilemmaWidth = Math.max(0, xStop - xClear);
  const minSafeYellow = tr + v / (2 * a) + W / v;
  return { xStop, xClear, dilemmaWidth, minSafeYellow };
}
