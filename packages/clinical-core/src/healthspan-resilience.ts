/**
 * @file healthspan-resilience.ts
 * @description Deterministic Preventive Healthspan & Resilience Engine (Build 2036).
 *
 * Pure TypeScript. No LLM involvement in scoring. Combines psychometric load,
 * autonomic/circadian stability, and metabolic/cardio modifiers into a
 * single 0–100 index with risk tier and signal confidence.
 *
 * Chronobiological rationale (non-diagnostic): prolonged elevation of
 * cortisol/adrenaline from unresolved stress co-varies with reduced HRV,
 * higher resting heart rate, disrupted sleep efficiency, and adverse shifts
 * in glycaemic and blood-pressure markers. These combined patterns correlate
 * with greater long-term cardiometabolic risk. This index is intended for
 * patient-facing wellbeing guidance, not clinical diagnosis.
 */

import { zScoreDelta } from './longitudinal.js';

export type HealthspanIndex = number; // 0–100

export type NeuroMetabolicRiskTier =
  | 'OPTIMAL'
  | 'MODERATE_DRIFT'
  | 'ELEVATED_ALLOSTATIC_LOAD'
  | 'HIGH_CLINICAL_PRIORITY';

export interface WearableStreams {
  restingHeartRate: readonly number[];
  hrv: readonly number[];
  sleepEfficiency: readonly number[];
}

export interface MetabolicCardioFlags {
  hba1c?: number;
  fastingGlucose?: number;
  systolicBP?: number;
}

export interface HealthspanInput {
  phq9Score: number;
  gad7Score: number;
  scoffCount: number;
  psychometricVelocityDelta: number;
  wearables?: WearableStreams;
  metabolic?: MetabolicCardioFlags;
}

export interface HealthspanResult {
  index: HealthspanIndex;
  neuroMetabolicRiskTier: NeuroMetabolicRiskTier;
  signalConfidence: number;
  breakdown: {
    psychometricLoad: number;
    autonomicInstability: number;
    metabolicRisk: number;
  };
  missingSignals: string[];
  explanation: string;
}

/** Plain-language explanation generator — non-diagnostic. */
function generateExplanation(result: HealthspanResult): string {
  const tier = result.neuroMetabolicRiskTier;
  const base =
    'How chronic stress affects long-term metabolic and cardiovascular healthspan:\n\n' +
    'Chronic stress keeps the body in prolonged sympathetic (fight-or-flight) ' +
    'dominance, raising resting heart rate and blood pressure while lowering ' +
    'heart-rate variability and disrupting sleep efficiency. Over weeks to ' +
    'years this allostatic load correlates with insulin resistance, higher ' +
    'fasting glucose, elevated HbA1c, and increased cardiovascular strain.\n\n';

  const tierText =
    tier === 'OPTIMAL'
      ? 'Your current index suggests you are maintaining strong autonomic and metabolic balance. Keep protective daily habits.'
      : tier === 'MODERATE_DRIFT'
        ? 'Your current index shows mild drifting signals. Small preventive adjustments to sleep cadence, breathing, and CBT-style check-ins can help maintain resilience.'
        : tier === 'ELEVATED_ALLOSTATIC_LOAD'
          ? 'Your current index indicates elevated allostatic load with measurable psychometric, autonomic, and/or metabolic drift. Discuss these trends with a qualified clinician and prioritize preventive micro-habits.'
          : 'Your current index indicates high clinical priority risk. Prompt discussion with a healthcare professional is recommended, alongside urgent attention to sleep, breathing regulation, and CBT check-ins.';

  const wearableNote = result.missingSignals.length > 0
    ? `\nWearable signal note: ${result.missingSignals.join(', ')} stream(s) are not yet connected. Autonomic/circadian calculations use population baselines instead of your personal data, which lowers signal confidence from 100%. Connecting wearables improves precision.`
    : '';

  return base + tierText + wearableNote;
}

/** Clamp value into [0, 100]. */
const clamp0100 = (value: number): number =>
  Math.min(100, Math.max(0, Math.trunc(value)));

/**
 * Deterministically compute a 0–100 Preventive Healthspan & Resilience Index,
 * risk tier, and signal confidence.
 *
 * Weighting:
 *   Psychometric Load (50%): normalized PHQ-9 + GAD-7 + SCOFF severity and
 *                             14-day velocity delta.
 *   Autonomic & Circadian Stability (30%): 7-day rolling Z-score drift for
 *                             RHR, HRV, sleep efficiency. Gracefully redistributes
 *                             weights and decrements confidence when streams absent.
 *   Metabolic/Cardio Modifiers (20%): optional HbA1c / fasting glucose / systolic BP flags.
 */
export function calculateHealthspanResilienceIndex(
  input: HealthspanInput
): HealthspanResult {
  const missingSignals: string[] = [];

  // ---- 1. Psychometric Load (50% weight) ----
  const phq9Norm = Math.round((input.phq9Score / 27) * 100);
  const gad7Norm = Math.round((input.gad7Score / 21) * 100);
  const scoffNorm = Math.round((input.scoffCount / 5) * 100);

  const velocityNorm = clamp0100(50 + input.psychometricVelocityDelta * 10);

  const psychometricLoadRaw =
    phq9Norm * 0.34 + gad7Norm * 0.33 + scoffNorm * 0.17 + velocityNorm * 0.16;
  const psychometricLoad = clamp0100(Math.round(psychometricLoadRaw));

  // ---- 2. Autonomic & Circadian Stability (30% weight) ----
  let wearableCount = 0;

  const streamPair = (
    label: string,
    values: readonly number[] | undefined
  ): number => {
    if (!values || values.length === 0) {
      missingSignals.push(label);
      return 50;
    }
    wearableCount++;
    const zScores = values
      .map((v) => zScoreDelta(v, values))
      .filter((z): z is number => z !== null);
    const drift =
      zScores.length === 0
        ? 0
        : zScores.reduce((sum, z) => sum + Math.abs(z), 0) / zScores.length;
    return clamp0100(Math.round(drift * 25));
  };

  const rhrInstability = streamPair('RHR', input.wearables?.restingHeartRate);
  const hrvInstability = streamPair('HRV', input.wearables?.hrv);
  const sleepInstability = streamPair(
    'Sleep efficiency',
    input.wearables?.sleepEfficiency
  );

  const autonomicInstability = wearableCount > 0
    ? Math.round((rhrInstability + hrvInstability + sleepInstability) / wearableCount)
    : 50; // neutral centre

  // ---- 3. Metabolic/Cardio Modifiers (20% weight) ----
  let metabolicScore = 0;
  let metabolicFlagCount = 0;

  if (input.metabolic?.hba1c !== undefined) {
    metabolicFlagCount++;
    if (input.metabolic.hba1c >= 6.5) metabolicScore += 40;
    else if (input.metabolic.hba1c >= 5.7) metabolicScore += 20;
  }
  if (input.metabolic?.fastingGlucose !== undefined) {
    metabolicFlagCount++;
    if (input.metabolic.fastingGlucose >= 126) metabolicScore += 40;
    else if (input.metabolic.fastingGlucose >= 100) metabolicScore += 20;
  }
  if (input.metabolic?.systolicBP !== undefined) {
    metabolicFlagCount++;
    if (input.metabolic.systolicBP >= 140) metabolicScore += 40;
    else if (input.metabolic.systolicBP >= 130) metabolicScore += 20;
  }

  const metabolicRisk =
    metabolicFlagCount === 0
      ? 50 // neutral when no markers provided
      : clamp0100(Math.round(metabolicScore));

  // ---- Composite index (higher = worse healthspan) ----
  const weightedTotal =
    psychometricLoad * 0.5 +
    autonomicInstability * 0.3 +
    metabolicRisk * 0.2;

  const index = clamp0100(Math.round(weightedTotal));

  // ---- Signal confidence ----
  const wearablePresenceRatio = input.wearables
    ? wearableCount / 3
    : 0;
  const metabolicPresenceRatio = input.metabolic ? 1 : 0;
  const confidenceRaw = 70 + wearablePresenceRatio * 20 + metabolicPresenceRatio * 10;
  const signalConfidence = clamp0100(Math.round(confidenceRaw));

  // ---- Risk tier ----
  const tier: NeuroMetabolicRiskTier = resolveTier(index);

  const explanation = generateExplanation({
    index,
    neuroMetabolicRiskTier: tier,
    signalConfidence,
    breakdown: { psychometricLoad, autonomicInstability, metabolicRisk },
    missingSignals,
    explanation: '',
  });

  return {
    index,
    neuroMetabolicRiskTier: tier,
    signalConfidence,
    breakdown: { psychometricLoad, autonomicInstability, metabolicRisk },
    missingSignals,
    explanation,
  };
}

function resolveTier(index: number): NeuroMetabolicRiskTier {
  if (index >= 80) return 'HIGH_CLINICAL_PRIORITY';
  if (index >= 60) return 'ELEVATED_ALLOSTATIC_LOAD';
  if (index >= 40) return 'MODERATE_DRIFT';
  return 'OPTIMAL';
}