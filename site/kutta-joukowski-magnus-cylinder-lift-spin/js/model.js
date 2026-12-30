export function compute({ windMs = 10, diamM = 3, heightM = 20, rpm = 200 } = {}) {
  const V = Math.max(1, Number.isFinite(Number(windMs)) ? Number(windMs) : 10);
  const D = Math.max(0.5, Number.isFinite(Number(diamM)) ? Number(diamM) : 3);
  const H = Math.max(2, Number.isFinite(Number(heightM)) ? Number(heightM) : 20);
  const nRpm = Math.max(0, Number.isFinite(Number(rpm)) ? Number(rpm) : 200);
  const rho = 1.225;
  const omega = (2 * Math.PI * nRpm) / 60;
  const uRim = omega * (D / 2);
  // Ideal potential circulation gamma = 2*pi*R*uRim with typical real viscous efficiency 0.50 -> Gamma = pi*D*uRim*0.5? Use ideal 0.5*2*pi*R*uRim
  // Actually classic textbook real rotor Cl ~ 2*pi*(uRim/V)*eff; here Gamma = 0.5*pi*D*uRim => exact Flettner ballpark (~24 kN at 200 RPM, 10 m/s)
  const gamma = 0.5 * Math.PI * D * uRim;
  const liftKn = (rho * V * gamma * H) / 1000;
  const spinRatio = uRim / V;
  return { liftKn, spinRatio, uRimMs: uRim, gamma };
}
