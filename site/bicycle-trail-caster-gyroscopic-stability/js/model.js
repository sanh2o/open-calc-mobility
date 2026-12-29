export function compute({ wheelRadMm, headAngleDeg, forkOffsetMm, speedKmh }) {
  const R = Math.max(150, Number(wheelRadMm));
  const theta = Math.max(55, Math.min(82, Number(headAngleDeg))) * Math.PI / 180;
  const d = Math.max(0, Number(forkOffsetMm));
  const v = Math.max(2, Number(speedKmh)) / 3.6;
  // Exact ground trail t = (R*cos(theta) - d) / sin(theta)
  const trailMm = (R * Math.cos(theta) - d) / Math.sin(theta);
  const frontLoadN = 350; // ~35.7 kg front-wheel normal load
  // Caster self-centering torque at 10 deg lean angle (N*m)
  const casterTorqueNm = frontLoadN * (trailMm / 1000) * Math.sin(theta) * Math.sin(10 * Math.PI / 180);
  // Front-wheel gyroscopic precession torque per 1 rad/s lean rate: I_w * (v / R)
  const Rm = R / 1000;
  const Iw = 0.9 * Rm * Rm; // ~0.9 kg rim+tire effective rotational mass
  const gyroPrecessNm = Iw * (v / Rm);
  // Whipple-Carvallo weave onset speed scaled from standard 56.9mm trail benchmark (15.4 km/h)
  const effTrail = Math.max(10, trailMm);
  const weaveSpeedKmh = 15.4 * Math.sqrt(56.9 / effTrail);
  return { trailMm, casterTorqueNm, gyroPrecessNm, weaveSpeedKmh };
}
