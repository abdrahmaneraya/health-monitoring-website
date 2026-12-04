export type Session = {
  id?: string;
  userId: string;
  heartRate: number;
  spO2: number;
  temperature: number;
  sleep: number;
};

export type SleepQuality = "POOR" | "FAIR" | "GOOD" | "EXCELENT";

export type LatestVitals = {
  heartRate: number;
  spO2: number;
  temperature: number;
  sleepHours: number;
  sleepQuality: SleepQuality;
};

export type HeartRateData = {
  heartRate: number;
  time: string;
};
export type TemperatureData = {
  temp: number;
  time: string;
};

export type AllVitalsData = {
  day: string;
  temp: number;
  heartRate: number;
  sleep: number;
  spO2: number;
};
