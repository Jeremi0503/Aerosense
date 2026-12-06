export type AirQuality = "Good" | "Moderate" | "Poor" | "Unknown";
export type HumidityControlMode =
  | "idle"
  | "humidifying"
  | "dehumidifying"
  | "disabled"
  | "fault"
  | "unknown";
export type ApplianceState = "on" | "off" | "unknown";
export type DeviceHealth = "ok" | "fault" | "unknown";

export type HumidityControlConfig = {
  automaticEnabled: boolean;
  lowHumidityActivation: number;
  humidificationStop: number;
  dehumidificationStop: number;
  highHumidityActivation: number;
  confirmationPeriodSeconds: number;
  requiredConsecutiveReadings: number;
  minimumOffTimeMinutes: number;
  maximumRuntimeMinutes: number;
};

export const DEFAULT_HUMIDITY_CONTROL_CONFIG: HumidityControlConfig = {
  automaticEnabled: false,
  lowHumidityActivation: 40,
  humidificationStop: 45,
  dehumidificationStop: 55,
  highHumidityActivation: 60,
  confirmationPeriodSeconds: 300,
  requiredConsecutiveReadings: 3,
  minimumOffTimeMinutes: 10,
  maximumRuntimeMinutes: 120,
};

export type Device = {
  id: string;
  name: string;
  location: string;
  online: boolean;
  co2: number | null;
  pm25: number | null;
  pm10: number | null;
  temperature: number | null;
  humidity: number | null;
  airQuality: AirQuality;
  lastUpdated: string;
  humidityControlMode: HumidityControlMode;
  humidificationAvailable: boolean | null;
  dehumidificationAvailable: boolean | null;
  humidificationStatus: ApplianceState;
  dehumidificationStatus: ApplianceState;
  tankLevels: { humidifier: number; dehumidifier: number } | null;
  sensorHealth: DeviceHealth;
  applianceHealth: DeviceHealth;
  humidityControl: HumidityControlConfig;
};

export type AppPage = "Dashboard" | "Devices" | "Alerts";
