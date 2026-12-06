import {
  DEFAULT_HUMIDITY_CONTROL_CONFIG,
  type Device,
  type HumidityControlConfig,
} from "../types/device";

export function randomTankLevels() {
  return {
    humidifier: Math.floor(Math.random() * 101),
    dehumidifier: Math.floor(Math.random() * 101),
  };
}

export function getDemoHumidityControl(
  humidity: number | null,
  online = true,
  currentConfig: HumidityControlConfig = DEFAULT_HUMIDITY_CONTROL_CONFIG
) {
  const humidityControl = { ...currentConfig, automaticEnabled: true };

  if (!online) {
    return {
      humidityControl,
      humidityControlMode: "disabled" as const,
      humidificationAvailable: true,
      dehumidificationAvailable: true,
      humidificationStatus: "off" as const,
      dehumidificationStatus: "off" as const,
      sensorHealth: "unknown" as const,
      applianceHealth: "unknown" as const,
    };
  }

  if (humidity !== null && humidity < humidityControl.lowHumidityActivation) {
    return {
      humidityControl,
      humidityControlMode: "humidifying" as const,
      humidificationAvailable: true,
      dehumidificationAvailable: true,
      humidificationStatus: "on" as const,
      dehumidificationStatus: "off" as const,
      sensorHealth: "ok" as const,
      applianceHealth: "ok" as const,
    };
  }

  if (humidity !== null && humidity > humidityControl.highHumidityActivation) {
    return {
      humidityControl,
      humidityControlMode: "dehumidifying" as const,
      humidificationAvailable: true,
      dehumidificationAvailable: true,
      humidificationStatus: "off" as const,
      dehumidificationStatus: "on" as const,
      sensorHealth: "ok" as const,
      applianceHealth: "ok" as const,
    };
  }

  return {
    humidityControl,
    humidityControlMode: "idle" as const,
    humidificationAvailable: true,
    dehumidificationAvailable: true,
    humidificationStatus: "off" as const,
    dehumidificationStatus: "off" as const,
    sensorHealth: "ok" as const,
    applianceHealth: "ok" as const,
  };
}

export const initialDevices: Device[] = [
  {
    id: "AS-0001",
    name: "1st Floor Room 101",
    location: "Academic Building",
    online: true,
    co2: 680,
    pm25: 8,
    pm10: 16,
    temperature: 24.5,
    humidity: 38,
    airQuality: "Good",
    lastUpdated: "Just now",
    ...getDemoHumidityControl(38, true),
    tankLevels: { humidifier: 100, dehumidifier: 35 },
  },
  {
    id: "AS-0002",
    name: "1st Floor Room 102",
    location: "Academic Building",
    online: true,
    co2: 820,
    pm25: 13,
    pm10: 22,
    temperature: 25.1,
    humidity: 55,
    airQuality: "Good",
    lastUpdated: "1 min ago",
    ...getDemoHumidityControl(55, true),
    tankLevels: { humidifier: 65, dehumidifier: 100 },
  },
  {
    id: "AS-0003",
    name: "2nd Floor Laboratory",
    location: "Science Building",
    online: true,
    co2: 1240,
    pm25: 26,
    pm10: 41,
    temperature: 27.1,
    humidity: 68,
    airQuality: "Moderate",
    lastUpdated: "2 mins ago",
    ...getDemoHumidityControl(68, true),
    tankLevels: { humidifier: 20, dehumidifier: 72 },
  },
  {
    id: "AS-0004",
    name: "Faculty Room",
    location: "Administration Building",
    online: false,
    co2: 980,
    pm25: 18,
    pm10: 30,
    temperature: 26.2,
    humidity: 60,
    airQuality: "Moderate",
    lastUpdated: "18 mins ago",
    ...getDemoHumidityControl(60, false),
    tankLevels: { humidifier: 100, dehumidifier: 100 },
  },
];

export const humidityChartValues = [42, 49, 47, 53, 57, 51, 62, 58, 67, 65, 72, 69];
