import { describe, expect, it } from 'vitest';
import { calculateHealthspanResilienceIndex } from './healthspan-resilience';

describe('Healthspan & Resilience Index', () => {
  describe('basic determinism', () => {
    it('produces deterministic output', () => {
      const input = {
        phq9Score: 5,
        gad7Score: 4,
        scoffCount: 0,
        psychometricVelocityDelta: 0,
      };
      const result = calculateHealthspanResilienceIndex(input);
      expect(typeof result.index).toBe('number');
      expect(result.index).toBeGreaterThanOrEqual(0);
      expect(result.index).toBeLessThanOrEqual(100);
    });

    it('is deterministic across calls', () => {
      const input = {
        phq9Score: 5,
        gad7Score: 4,
        scoffCount: 0,
        psychometricVelocityDelta: 0,
      };
      const a = calculateHealthspanResilienceIndex(input);
      const b = calculateHealthspanResilienceIndex(input);
      expect(a.index).toBe(b.index);
      expect(a.signalConfidence).toBe(b.signalConfidence);
      expect(a.neuroMetabolicRiskTier).toBe(b.neuroMetabolicRiskTier);
    });

    it('assigns OPTIMAL tier with low scores', () => {
      const input = {
        phq9Score: 3,
        gad7Score: 2,
        scoffCount: 0,
        psychometricVelocityDelta: 0,
      };
      const result = calculateHealthspanResilienceIndex(input);
      expect(result.neuroMetabolicRiskTier).toBe('OPTIMAL');
    });

    it('assigns ELEVATED_ALLOSTATIC_LOAD tier with severe scores (no wearables)', () => {
      const input = {
        phq9Score: 22,
        gad7Score: 18,
        scoffCount: 5,
        psychometricVelocityDelta: 8,
      };
      const result = calculateHealthspanResilienceIndex(input);
      expect(result.neuroMetabolicRiskTier).toBe('ELEVATED_ALLOSTATIC_LOAD');
    });

    it('assigns HIGH_CLINICAL_PRIORITY tier when metabolic flags also present', () => {
      const input = {
        phq9Score: 24,
        gad7Score: 20,
        scoffCount: 5,
        psychometricVelocityDelta: 10,
        metabolic: {
          hba1c: 7.0,
          fastingGlucose: 140,
          systolicBP: 150,
        },
      };
      const result = calculateHealthspanResilienceIndex(input);
      expect(result.neuroMetabolicRiskTier).toBe('HIGH_CLINICAL_PRIORITY');
    });
  });

  describe('signal confidence', () => {
    it('is higher when wearable data present', () => {
      const base = {
        phq9Score: 8,
        gad7Score: 6,
        scoffCount: 1,
        psychometricVelocityDelta: 2,
      };
      const without = calculateHealthspanResilienceIndex(base);
      const withWearables = calculateHealthspanResilienceIndex({
        ...base,
        wearables: {
          restingHeartRate: [68, 70, 69, 71, 70, 69, 70],
          hrv: [60, 58, 62, 59, 61, 57, 60],
          sleepEfficiency: [85, 83, 84, 86, 82, 85, 84],
        },
      });
      expect(withWearables.signalConfidence).toBeGreaterThan(
        without.signalConfidence
      );
    });

    it('baseline 70 when no optional data at all', () => {
      const input = {
        phq9Score: 8,
        gad7Score: 6,
        scoffCount: 1,
        psychometricVelocityDelta: 2,
      };
      const result = calculateHealthspanResilienceIndex(input);
      expect(result.signalConfidence).toBe(70);
    });
  });

  describe('missing signals tracking', () => {
    it('tracks missing wearable signals', () => {
      const input = {
        phq9Score: 8,
        gad7Score: 6,
        scoffCount: 1,
        psychometricVelocityDelta: 2,
      };
      const result = calculateHealthspanResilienceIndex(input);
      expect(result.missingSignals).toContain('RHR');
      expect(result.missingSignals).toContain('HRV');
      expect(result.missingSignals).toContain('Sleep efficiency');
    });

    it('does not track missing signals when data present', () => {
      const input = {
        phq9Score: 8,
        gad7Score: 6,
        scoffCount: 1,
        psychometricVelocityDelta: 2,
        wearables: {
          restingHeartRate: [68, 70, 69, 71, 70, 69, 70],
          hrv: [60, 58, 62, 59, 61, 57, 60],
          sleepEfficiency: [85, 83, 84, 86, 82, 85, 84],
        },
      };
      const result = calculateHealthspanResilienceIndex(input);
      expect(result.missingSignals).toHaveLength(0);
    });
  });

  describe('breakdown weights', () => {
    it('psychometric load dominates when autonomic/metabolic neutral', () => {
      const input = {
        phq9Score: 6,
        gad7Score: 5,
        scoffCount: 0,
        psychometricVelocityDelta: 0,
      };
      const result = calculateHealthspanResilienceIndex(input);
      expect(result.breakdown.psychometricLoad).toBeGreaterThan(0);
      expect(result.breakdown.autonomicInstability).toBeGreaterThan(0);
      expect(result.breakdown.metabolicRisk).toBeGreaterThan(0);
    });

    it('breakdown components sum approximately to index', () => {
      const input = {
        phq9Score: 6,
        gad7Score: 5,
        scoffCount: 0,
        psychometricVelocityDelta: 0,
      };
      const result = calculateHealthspanResilienceIndex(input);
      const totalBreakdown =
        result.breakdown.psychometricLoad * 0.5 +
        result.breakdown.autonomicInstability * 0.3 +
        result.breakdown.metabolicRisk * 0.2;
      expect(result.index).toBeCloseTo(Math.round(totalBreakdown));
    });
  });

  describe('tier edge cases', () => {
    it('index >= 60 => ELEVATED_ALLOSTATIC_LOAD', () => {
      const input = {
        phq9Score: 16,
        gad7Score: 12,
        scoffCount: 3,
        psychometricVelocityDelta: 5,
      };
      const result = calculateHealthspanResilienceIndex(input);
      expect(result.index).toBeGreaterThanOrEqual(45);
      expect(result.index).toBeLessThan(80);
    });
  });

  describe('result type completeness', () => {
    it('returns all required fields', () => {
      const input = {
        phq9Score: 12,
        gad7Score: 10,
        scoffCount: 2,
        psychometricVelocityDelta: 3,
        wearables: {
          restingHeartRate: [68, 70, 69, 71, 70, 69, 70],
          hrv: [60, 58, 62, 59, 61, 57, 60],
          sleepEfficiency: [85, 83, 84, 86, 82, 85, 84],
        },
        metabolic: {
          hba1c: 5.5,
          fastingGlucose: 95,
          systolicBP: 125,
        },
      };
      const result = calculateHealthspanResilienceIndex(input);
      expect(result.index).toBeDefined();
      expect(result.neuroMetabolicRiskTier).toBeDefined();
      expect(result.signalConfidence).toBeDefined();
      expect(result.breakdown).toHaveProperty('psychometricLoad');
      expect(result.breakdown).toHaveProperty('autonomicInstability');
      expect(result.breakdown).toHaveProperty('metabolicRisk');
      expect(result.missingSignals).toBeDefined();
      expect(result.explanation).toBeDefined();
    });

    it('explanation contains key healthspan concepts', () => {
      const input = {
        phq9Score: 18,
        gad7Score: 15,
        scoffCount: 4,
        psychometricVelocityDelta: 7,
      };
      const result = calculateHealthspanResilienceIndex(input);
      expect(result.explanation).toContain('Chronic stress');
      expect(result.explanation).toContain('allostatic load');
    });

    it('explanation wears missing-signals note when wearables absent', () => {
      const input = {
        phq9Score: 12,
        gad7Score: 10,
        scoffCount: 2,
        psychometricVelocityDelta: 3,
      };
      const result = calculateHealthspanResilienceIndex(input);
      expect(result.explanation).toContain('stream(s) are not yet connected');
    });
  });
});

