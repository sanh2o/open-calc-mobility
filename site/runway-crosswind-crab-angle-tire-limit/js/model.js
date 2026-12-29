export function compute({ windKt, angleDeg, appKt, mu }) {
  const W = Math.max(0, Number(windKt));
  const rad = (Math.max(0, Math.min(90, Number(angleDeg))) * Math.PI) / 180;
  const Va = Math.max(60, Number(appKt));
  const fMu = Math.max(0.05, Math.min(0.60, Number(mu)));
  const crossKt = W * Math.sin(rad);
  const headKt = W * Math.cos(rad);
  const sinCrab = Math.min(0.95, crossKt / Va);
  const crabDeg = (Math.asin(sinCrab) * 180) / Math.PI;
  const groundKt = Math.max(20, Va * Math.cos(Math.asin(sinCrab)) - headKt);
  // Certified narrowbody dry crosswind limit (38 kt at mu=0.50) scaled by sqrt(mu/0.50)
  const limitKt = 38 * Math.sqrt(fMu / 0.50);
  const marginKt = limitKt - crossKt;
  return { crossKt, headKt, crabDeg, groundKt, limitKt, marginKt };
}
