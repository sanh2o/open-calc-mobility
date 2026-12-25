export function bikePower(kmh, cda, crr = 0.004, massKg = 85, rho = 1.225) {
  const v = kmh / 3.6;
  const aeroW = 0.5 * rho * cda * v * v * v;
  const rollW = crr * massKg * 9.81 * v;
  const totalW = aeroW + rollW;
  return { v, aeroW, rollW, totalW, aeroShare: totalW > 0 ? aeroW / totalW : 0 };
}
