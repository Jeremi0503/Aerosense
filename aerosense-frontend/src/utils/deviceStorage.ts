import { initialDevices, randomTankLevels } from "../data/devices";
import {
  DEFAULT_HUMIDITY_CONTROL_CONFIG,
  type ApplianceState,
  type Device,
  type DeviceHealth,
  type HumidityControlConfig,
  type HumidityControlMode,
} from "../types/device";
import { validateHumidityControlConfig } from "./humidityControl";

const DEVICE_STORAGE_KEY = "airosense-devices-v2";
const LEGACY_DEVICE_STORAGE_KEY = "airosense-devices-v1";

export type StoredDeviceState = {
  devices: Device[];
  error: string | null;
  recoveryAction: "replace" | "retry" | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNullableNumber(value: unknown): value is number | null {
  return value === null || (typeof value === "number" && Number.isFinite(value));
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isHumidityControlConfig(
  value: unknown
): value is HumidityControlConfig {
  if (!isRecord(value)) {
    return false;
  }

  const automaticEnabled = value.automaticEnabled;
  const lowHumidityActivation = value.lowHumidityActivation;
  const humidificationStop = value.humidificationStop;
  const dehumidificationStop = value.dehumidificationStop;
  const highHumidityActivation = value.highHumidityActivation;
  const confirmationPeriodSeconds = value.confirmationPeriodSeconds;
  const requiredConsecutiveReadings = value.requiredConsecutiveReadings;
  const minimumOffTimeMinutes = value.minimumOffTimeMinutes;
  const maximumRuntimeMinutes = value.maximumRuntimeMinutes;

  if (
    typeof automaticEnabled !== "boolean" ||
    !isFiniteNumber(lowHumidityActivation) ||
    !isFiniteNumber(humidificationStop) ||
    !isFiniteNumber(dehumidificationStop) ||
    !isFiniteNumber(highHumidityActivation) ||
    !isFiniteNumber(confirmationPeriodSeconds) ||
    !isFiniteNumber(requiredConsecutiveReadings) ||
    !isFiniteNumber(minimumOffTimeMinutes) ||
    !isFiniteNumber(maximumRuntimeMinutes)
  ) {
    return false;
  }

  const config: HumidityControlConfig = {
    automaticEnabled,
    lowHumidityActivation,
    humidificationStop,
    dehumidificationStop,
    highHumidityActivation,
    confirmationPeriodSeconds,
    requiredConsecutiveReadings,
    minimumOffTimeMinutes,
    maximumRuntimeMinutes,
  };

  return validateHumidityControlConfig(config) === null;
}

function migrateLegacyHumidityControlConfig(
  value: unknown
): HumidityControlConfig | null {
  if (!isRecord(value)) {
    return null;
  }

  const applianceType = value.applianceType;
  if (
    applianceType !== "humidifier" &&
    applianceType !== "dehumidifier" &&
    applianceType !== "none"
  ) {
    return null;
  }

  const activationHumidity = value.activationHumidity;
  const shutdownHumidity = value.shutdownHumidity;
  const highHumidityLimit = value.highHumidityLimit;
  const confirmationPeriodSeconds = value.confirmationPeriodSeconds;
  const requiredConsecutiveReadings = value.requiredConsecutiveReadings;
  const minimumOffTimeMinutes = value.minimumOffTimeMinutes;
  const maximumRuntimeMinutes = value.maximumRuntimeMinutes;
  if (
    typeof value.automaticEnabled !== "boolean" ||
    !isFiniteNumber(activationHumidity) ||
    !isFiniteNumber(shutdownHumidity) ||
    (highHumidityLimit !== null && !isFiniteNumber(highHumidityLimit)) ||
    !isFiniteNumber(confirmationPeriodSeconds) ||
    !isFiniteNumber(requiredConsecutiveReadings) ||
    !isFiniteNumber(minimumOffTimeMinutes) ||
    !isFiniteNumber(maximumRuntimeMinutes)
  ) {
    return null;
  }

  const config: HumidityControlConfig = {
    ...DEFAULT_HUMIDITY_CONTROL_CONFIG,
    automaticEnabled: applianceType === "none" ? false : value.automaticEnabled,
    confirmationPeriodSeconds,
    requiredConsecutiveReadings,
    minimumOffTimeMinutes,
    maximumRuntimeMinutes,
  };

  if (applianceType === "humidifier") {
    config.lowHumidityActivation = activationHumidity;
    config.humidificationStop = shutdownHumidity;
  }
  if (applianceType === "dehumidifier") {
    config.highHumidityActivation = activationHumidity;
    config.dehumidificationStop = shutdownHumidity;
  }

  return validateHumidityControlConfig(config) === null ? config : null;
}

function isHumidityControlMode(value: unknown): value is HumidityControlMode {
  return (
    value === "idle" ||
    value === "humidifying" ||
    value === "dehumidifying" ||
    value === "disabled" ||
    value === "fault" ||
    value === "unknown"
  );
}

function isApplianceState(value: unknown): value is ApplianceState {
  return value === "on" || value === "off" || value === "unknown";
}

function isDeviceHealth(value: unknown): value is DeviceHealth {
  return value === "ok" || value === "fault" || value === "unknown";
}

function isAvailability(value: unknown): value is boolean | null {
  return value === null || typeof value === "boolean";
}

function isTankLevel(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 100;
}

function loadTankLevels(device: Record<string, unknown>): Device["tankLevels"] {
  const levels = device.tankLevels;
  if (levels !== undefined) {
    return isRecord(levels) && isTankLevel(levels.humidifier) && isTankLevel(levels.dehumidifier)
      ? { humidifier: levels.humidifier, dehumidifier: levels.dehumidifier }
      : null;
  }
  const full = device.tankFull;
  if (isRecord(full) && typeof full.humidifier === "boolean" && typeof full.dehumidifier === "boolean") {
    return {
      humidifier: full.humidifier ? 100 : Math.floor(Math.random() * 100),
      dehumidifier: full.dehumidifier ? 100 : Math.floor(Math.random() * 100),
    };
  }
  // Older sample devices used AS-number IDs and had no tank readings.
  return full === undefined && typeof device.id === "string" && /^AS-\d+$/.test(device.id)
    ? randomTankLevels()
    : null;
}

function migrateDevice(value: unknown): Device | null {
  if (!isRecord(value)) {
    return null;
  }

  const humidityControl =
    isHumidityControlConfig(value.humidityControl)
      ? value.humidityControl
      : migrateLegacyHumidityControlConfig(value.humidityControl);
  const airQuality = value.airQuality;
  if (
    typeof value.id !== "string" ||
    value.id.length === 0 ||
    typeof value.name !== "string" ||
    typeof value.location !== "string" ||
    typeof value.online !== "boolean" ||
    !isNullableNumber(value.co2) ||
    !isNullableNumber(value.pm25) ||
    !isNullableNumber(value.pm10) ||
    !isNullableNumber(value.temperature) ||
    !isNullableNumber(value.humidity) ||
    (airQuality !== "Good" &&
      airQuality !== "Moderate" &&
      airQuality !== "Poor" &&
      airQuality !== "Unknown") ||
    typeof value.lastUpdated !== "string" ||
    humidityControl === null
  ) {
    return null;
  }

  return {
    id: value.id,
    name: value.name,
    location: value.location,
    online: value.online,
    co2: value.co2,
    pm25: value.pm25,
    pm10: value.pm10,
    temperature: value.temperature,
    humidity: value.humidity,
    tankLevels: loadTankLevels(value),
    airQuality,
    lastUpdated: value.lastUpdated,
    humidityControl,
    humidityControlMode: isHumidityControlMode(value.humidityControlMode)
      ? value.humidityControlMode
      : "unknown",
    humidificationAvailable: isAvailability(value.humidificationAvailable)
      ? value.humidificationAvailable
      : null,
    dehumidificationAvailable: isAvailability(value.dehumidificationAvailable)
      ? value.dehumidificationAvailable
      : null,
    humidificationStatus: isApplianceState(value.humidificationStatus)
      ? value.humidificationStatus
      : "unknown",
    dehumidificationStatus: isApplianceState(value.dehumidificationStatus)
      ? value.dehumidificationStatus
      : "unknown",
    sensorHealth: isDeviceHealth(value.sensorHealth)
      ? value.sensorHealth
      : "unknown",
    applianceHealth: isDeviceHealth(value.applianceHealth)
      ? value.applianceHealth
      : "unknown",
  };
}

export function loadStoredDevices(): StoredDeviceState {
  let serialized: string | null;
  try {
    serialized = localStorage.getItem(DEVICE_STORAGE_KEY);
    if (serialized === null) {
      serialized = localStorage.getItem(LEGACY_DEVICE_STORAGE_KEY);
    }
  } catch {
    return {
      devices: initialDevices,
      error: "Could not access browser storage. Device changes are not being saved.",
      recoveryAction: "retry",
    };
  }

  if (serialized === null) {
    return { devices: initialDevices, error: null, recoveryAction: null };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(serialized);
  } catch {
    return {
      devices: initialDevices,
      error:
        "Saved device data could not be read. It has been preserved; choose Replace saved data to start over.",
      recoveryAction: "replace",
    };
  }

  if (!Array.isArray(parsed)) {
    return {
      devices: initialDevices,
      error:
        "Saved device data is invalid. It has been preserved; choose Replace saved data to start over.",
      recoveryAction: "replace",
    };
  }

  const devices = parsed.map(migrateDevice);
  if (
    devices.some((device) => device === null) ||
    new Set(devices.map((device) => device?.id)).size !== devices.length
  ) {
    return {
      devices: initialDevices,
      error:
        "Saved device data is invalid. It has been preserved; choose Replace saved data to start over.",
      recoveryAction: "replace",
    };
  }

  const validDevices = devices.filter(
    (device): device is Device => device !== null
  );
  return {
    devices: validDevices,
    error: null,
    recoveryAction: null,
  };
}

export function saveStoredDevices(devices: Device[]): string | null {
  try {
    localStorage.setItem(DEVICE_STORAGE_KEY, JSON.stringify(devices));
    return null;
  } catch {
    return "Could not save device changes to browser storage. Check available storage and retry.";
  }
}
