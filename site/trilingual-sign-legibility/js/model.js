// Pure ES module kinematics model for trilingual-sign-legibility (IRC:67 + FHWA).

export function legibilityDistanceM(capHeightMm, legibilityIndex = 0.48, scriptFactor = 1.0) {
  return capHeightMm * legibilityIndex * scriptFactor;
}

export function cutoffDistanceM(lateralOffsetM = 6.5, cutoffAngleDeg = 10.0) {
  const rad = (cutoffAngleDeg * Math.PI) / 180;
  return lateralOffsetM / Math.tan(rad);
}

export function availableTimeS({ speedKmh = 100, capHeightMm = 280, legibilityIndex = 0.48, scriptFactor = 1.0, lateralOffsetM = 6.5, cutoffAngleDeg = 10.0 } = {}) {
  const v = speedKmh / 3.6;
  const dLeg = legibilityDistanceM(capHeightMm, legibilityIndex, scriptFactor);
  const dCut = cutoffDistanceM(lateralOffsetM, cutoffAngleDeg);
  const dist = Math.max(0, dLeg - dCut);
  return { v, dLeg, dCut, usableDistM: dist, availableS: v > 0 ? dist / v : 0 };
}

export function requiredReadingTimeS({ scripts = 3, destinations = 4, baseS = 1.0, perWordS = 0.50, extraScriptS = 0.35 } = {}) {
  // Each destination has ~1.1 words; extra scripts add search + visual-block switching overhead
  const totalWords = destinations * (1 + (scripts - 1) * 0.75);
  return baseS + totalWords * perWordS + Math.max(0, scripts - 1) * extraScriptS;
}

export function evaluateSign(params) {
  const kin = availableTimeS(params);
  const reqS = requiredReadingTimeS(params);
  const marginS = kin.availableS - reqS;
  const maxSafeSpeedKmh = reqS > 0 ? (kin.usableDistM / reqS) * 3.6 : 0;
  return {
    ...kin,
    requiredS: reqS,
    marginS,
    passes: marginS >= 0,
    maxSafeSpeedKmh,
    glancesNeeded: Math.ceil(reqS / 2.0),
  };
}
