export function compute({ thermalMs = 2.0, headwindMs = 0 } = {}) {
  const mc = Math.max(0.2, Number(thermalMs) || 2.0);
  const hw = Number(headwindMs) || 0; // positive = headwind
  // Quadratic glider polar: sink(v) = a*v^2 + b*v + c (m/s, v in m/s)
  // Typical 15m class: best L/D ~40 at v0=27 m/s (sink 0.67 m/s)
  const a = 0.0014, b = -0.025, c = 0.34;
  // Optimal V_mc minimizes (sink(v) + mc)/(v - hw): exact derivative => a*v^2 - 2*a*hw*v - (c + mc + b*hw) = 0
  const disc = Math.max(1e-9, a * a * hw * hw + a * (c + mc + b * hw));
  const vOptMs = Math.max(20, Math.min(68, (a * hw + Math.sqrt(disc)) / a));
  const sinkMs = a * vOptMs * vOptMs + b * vOptMs + c;
  const gSpeedMs = Math.max(5, vOptMs - hw);
  const xcSpeedKph = (gSpeedMs * (mc / (mc + sinkMs))) * 3.6;
  return { vOptKph: vOptMs * 3.6, sinkMs, xcSpeedKph, ldEffective: vOptMs / sinkMs };
}
