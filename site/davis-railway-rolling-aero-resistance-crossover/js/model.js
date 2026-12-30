export function compute({ speedKph = 122.5, rollA = 1.5, aeroC = 0.00010 } = {}) {
  const v = Math.max(5, Number.isFinite(Number(speedKph)) ? Number(speedKph) : 122.5);
  const A = Math.max(0.5, Number.isFinite(Number(rollA)) ? Number(rollA) : 1.5);
  const B = 0.015;
  const C = Math.max(0.00002, Number.isFinite(Number(aeroC)) ? Number(aeroC) : 0.00010);
  const dragRoll = A;
  const dragFlange = B * v;
  const dragAero = C * v * v;
  const totalKgfT = dragRoll + dragFlange + dragAero;
  const aeroSharePct = (dragAero / totalKgfT) * 100;
  const crossKph = Math.sqrt(A / C);
  return { totalKgfT, dragAero, aeroSharePct, crossKph };
}
