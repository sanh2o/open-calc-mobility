export function corePenalty(d, floors, { plateM2 = d.floorplate_m2, skyLobbyDiv = 1.0 } = {}) {
  const travelM = floors * d.floor_height_m;
  const speedMs = Math.min(10, 2.0 + floors * 0.08);
  const stops = Math.min(14, 4 + floors * 0.12);
  const rttSec = ((2 * travelM) / speedMs + stops * 9.5 + 35) / skyLobbyDiv;
  const pop = (floors * plateM2) / d.m2_per_person;
  const demand5Min = pop * (d.handling_pct / 100);
  const cab5MinCap = (300 / rttSec) * d.cab_cap * 0.8;
  const shaftsNeeded = Math.ceil(demand5Min / Math.max(1, cab5MinCap));
  const shaftAreaM2 = shaftsNeeded * d.shaft_m2;
  const corePct = (shaftAreaM2 / plateM2) * 100;
  return { floors, travelM, speedMs, rttSec, pop, shaftsNeeded, shaftAreaM2, corePct };
}
