export function sampleSizeForClaim(errorRate, confidence = 0.95) {
  // Minimum zero-defect sample size n such that (1 - p)^n <= 1 - confidence
  const alpha = 1 - confidence;
  return Math.ceil(Math.log(alpha) / Math.log(1 - errorRate));
}
export function upperBound95(n, k = 0) {
  // Exact rule-of-three for k=0, normal-approx upper tail for small k
  if (k === 0) return 3 / Math.max(1, n);
  return (k + 1.645 * Math.sqrt(k) + 1) / Math.max(1, n);
}
export function auditBenchmarks(benchmarks, { dailyDeliveries = 200000, workDaysYr = 300, confidence = 0.95 } = {}) {
  const annualDeliveries = dailyDeliveries * workDaysYr;
  return benchmarks.map((b) => {
    const dpmo = b.error_rate * 1e6;
    const minSample = sampleSizeForClaim(b.error_rate, confidence);
    const yearsOfAuditing = minSample / annualDeliveries;
    const expectedAnnualErrors = annualDeliveries * b.error_rate;
    const daysPerError = 1 / Math.max(1e-9, dailyDeliveries * b.error_rate);
    return { ...b, dpmo, minSample, yearsOfAuditing, expectedAnnualErrors, daysPerError };
  });
}
