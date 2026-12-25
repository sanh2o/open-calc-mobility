export function horizontalTensionMN(spanM, sagM, loadKnM) {
  return (loadKnM * spanM * spanM) / (8 * Math.max(1, sagM) * 1000);
}
export function maxCableTensionMN(spanM, sagM, loadKnM) {
  const H = horizontalTensionMN(spanM, sagM, loadKnM);
  const V = (loadKnM * spanM) / 2000;
  return Math.sqrt(H * H + V * V);
}
export function sagRatio(spanM, sagM) {
  return sagM / Math.max(1, spanM);
}
