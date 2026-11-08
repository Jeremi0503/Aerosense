import type { Device, HumidityControlConfig } from "../types/device";

export type HumidityStatus = "Too Dry" | "Normal" | "Too Humid" | "Unavailable";

export function getHumidityStatus(device: Device): HumidityStatus {
  const { humidity, humidityControl } = device;

  if (
    !device.online ||
    humidity === null ||
    !Number.isFinite(humidity) ||
    humidity < 0 ||
    humidity > 100
  ) {
    return "Unavailable";
  }

  if (humidity < humidityControl.lowHumidityActivation) {
    return "Too Dry";
  }
  if (humidity > humidityControl.highHumidityActivation) {
    return "Too Humid";
  }

  return "Normal";
}

export function validateHumidityControlConfig(
  config: HumidityControlConfig
): string | null {
  const humidityValues = [
    config.lowHumidityActivation,
    config.humidificationStop,
    config.dehumidificationStop,
    config.highHumidityActivation,
  ];
  if (
    humidityValues.some(
      (value) => !Number.isFinite(value) || value < 0 || value > 100
    )
  ) {
    return "Humidity thresholds must be between 0 and 100% RH.";
  }

  if (
    config.lowHumidityActivation >= config.humidificationStop ||
    config.humidificationStop >= config.dehumidificationStop ||
    config.dehumidificationStop >= config.highHumidityActivation
  ) {
    return "Thresholds must be ordered: low activation, humidification stop, dehumidification stop, then high activation.";
  }

  if (
    !Number.isInteger(config.confirmationPeriodSeconds) ||
    config.confirmationPeriodSeconds < 0 ||
    !Number.isInteger(config.requiredConsecutiveReadings) ||
    config.requiredConsecutiveReadings < 1 ||
    !Number.isInteger(config.minimumOffTimeMinutes) ||
    config.minimumOffTimeMinutes < 0 ||
    !Number.isInteger(config.maximumRuntimeMinutes) ||
    config.maximumRuntimeMinutes < 1
  ) {
    return "Timing settings must be whole numbers; readings must be at least 1 and maximum runtime must be positive.";
  }

  return null;
}

export function hasHumidityAlert(device: Device): boolean {
  const status = getHumidityStatus(device);
  return status === "Too Dry" || status === "Too Humid";
}
