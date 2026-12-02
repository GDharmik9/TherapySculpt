export interface CameraVitalsResult {
  success: boolean;
  pulseBPM?: number;
  hrvRMSSD?: number;
  restingHeartRate?: number;
  sleepEfficiency?: number;
  signalQualityIndex: number;
  error?: string;
  mode: 'SIMULATED_DEMO';
}

export type CameraVitalsSelection = {
  pulseBPM: number;
  hrvRMSSD: number;
  restingHeartRate: number;
  sleepEfficiency: number;
  signalQuality: number;
};

/** Synthetic demo readings only. No camera or clinical rPPG measurement is performed. */
export class CameraVitalsService {
  static readonly SQI_THRESHOLD = 0.80;

  simulateScan(): CameraVitalsResult {
    return {
      success: true,
      pulseBPM: 72,
      hrvRMSSD: 44,
      restingHeartRate: 72,
      sleepEfficiency: 83,
      signalQualityIndex: 0.92,
      mode: 'SIMULATED_DEMO',
    };
  }

  static isSignalQualityAccepted(score: number): boolean {
    return score >= this.SQI_THRESHOLD;
  }
}

