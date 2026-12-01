/** Transparent illustrative response model; not calibrated to a specific component or lux level. */
export const MODEL = Object.freeze({ supplyVoltageV: 5, seriesResistanceOhm: 1000, darkResistanceKOhm: 120, brightResistanceKOhm: 0.8, intensityExponent: 4.2, distanceReferenceCm: 15, distanceExponent: 1.1 });

export function resistanceAtIntensity(percent, model = MODEL) {
  const x = Math.max(0, Math.min(100, Number(percent))) / 100;
  if (x === 0) return model.darkResistanceKOhm;
  return model.brightResistanceKOhm + (model.darkResistanceKOhm - model.brightResistanceKOhm) * Math.pow(1 - x, model.intensityExponent);
}

// An explicit teaching profile, not an inverse-square law or calibration.
export function resistanceAtDistance(distanceCm, intensityPercent, model = MODEL) {
  const d = Math.max(1, Number(distanceCm));
  const profile = Math.pow(model.distanceReferenceCm / d, model.distanceExponent);
  return resistanceAtIntensity(Math.min(100, Math.max(0, intensityPercent * profile)), model);
}

export function calculateSeriesCircuit(supplyVoltageV, fixedResistanceOhm, ldrResistanceKOhm) {
  const resistanceOhm = Math.max(0, ldrResistanceKOhm) * 1000;
  const currentA = supplyVoltageV / (fixedResistanceOhm + resistanceOhm);
  return { currentMa: currentA * 1000, voltageLdrV: currentA * resistanceOhm };
}

export function calculateResistanceKOhm(voltageLdrV, currentMa) {
  if (!(currentMa > 0)) return null;
  // V / mA is numerically kΩ.
  return voltageLdrV / currentMa;
}
