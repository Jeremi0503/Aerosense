import { Plus, Trash2 } from "lucide-react";
import TankIndicators from "../components/TankIndicators";
import type { Device } from "../types/device";
import { getAirQualityClass, getStatusDot } from "../utils/devicePresentation";
import { getHumidityStatus, hasHumidityAlert } from "../utils/humidityControl";

type DevicesPageProps = {
  devices: Device[];
  darkMode: boolean;
  onAddDevice: () => void;
  onSelectDevice: (deviceId: string) => void;
  onDeleteDevice: (device: Device) => void;
};

export default function DevicesPage({
  devices,
  darkMode,
  onAddDevice,
  onSelectDevice,
  onDeleteDevice,
}: DevicesPageProps) {
  const secondaryText = darkMode ? "text-slate-400" : "text-slate-500";
  const cardBackground = darkMode
    ? "border-slate-800 bg-slate-900"
    : "border-slate-200 bg-white";

  return (
    <section>
      <div className="mb-5 flex flex-col justify-between gap-3 sm:mb-6 sm:flex-row sm:items-center sm:gap-4">
        <div>
          <h3 className={`text-2xl font-bold sm:text-3xl ${darkMode ? "text-white" : "text-slate-900"}`}>
            All Devices
          </h3>
          <p className={`mt-2 ${secondaryText}`}>
            Manage and monitor your AeroSense devices.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddDevice}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add test device
        </button>
      </div>

      <p className={`mb-4 text-sm sm:mb-5 ${secondaryText}`}>
        Test devices are created locally in this page and do not connect to hardware.
      </p>

      {devices.length === 0 && (
        <div className={`mb-4 rounded-2xl border p-6 text-center ${cardBackground}`}>
          <p className={`font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>
            No devices yet
          </p>
          <p className={`mt-1 text-sm ${secondaryText}`}>
            Add a test device to continue your presentation.
          </p>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {devices.map((device) => (
          <article
            key={device.id}
            className={`min-w-0 rounded-2xl border p-4 shadow-sm sm:p-5 ${cardBackground}`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`flex items-center gap-2 text-xs font-medium ${
                    device.online ? "text-blue-500" : secondaryText
                  }`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${getStatusDot(device.online)}`} />
                  {device.online ? "Online" : "Offline"}
                </span>
                <span
                  className={`shrink-0 rounded-full border px-2 py-1 text-[10px] font-medium sm:px-3 sm:text-xs ${getAirQualityClass(
                    device.airQuality,
                    darkMode
                  )}`}
                >
                  {device.airQuality}
                </span>
              </div>
              <button
                type="button"
                aria-label={`Delete ${device.name}`}
                title="Delete device"
                onClick={() => onDeleteDevice(device)}
                className={`flex min-h-11 min-w-11 items-center justify-center rounded-lg border transition ${
                  darkMode
                    ? "border-slate-700 text-slate-400 hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-300"
                    : "border-slate-200 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                }`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onSelectDevice(device.id)}
              className="mt-4 block w-full rounded-lg text-left transition hover:opacity-80"
            >
              <h4 className={`break-words text-lg font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>
                {device.name}
              </h4>
              <p className={`mt-1 text-sm ${secondaryText}`}>{device.id}</p>
              <p className={`mt-1 text-sm ${secondaryText}`}>{device.location}</p>
            </button>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-3">
              <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                <p className={`text-xs ${secondaryText}`}>CO₂</p>
                <p className={`mt-1 break-words text-sm font-bold sm:text-base ${darkMode ? "text-white" : "text-slate-900"}`}>
                  {device.co2 === null ? "--" : `${device.co2} ppm`}
                </p>
              </div>
              <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                <p className={`text-xs ${secondaryText}`}>PM2.5</p>
                <p className={`mt-1 break-words text-sm font-bold sm:text-base ${darkMode ? "text-white" : "text-slate-900"}`}>
                  {device.pm25 === null ? "--" : `${device.pm25} µg/m³`}
                </p>
              </div>
              <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                <p className={`text-xs ${secondaryText}`}>Temperature</p>
                <p className={`mt-1 break-words text-sm font-bold sm:text-base ${darkMode ? "text-white" : "text-slate-900"}`}>
                  {device.temperature === null ? "--" : `${device.temperature} °C`}
                </p>
              </div>
              <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                <p className={`text-xs ${secondaryText}`}>PM10</p>
                <p className={`mt-1 break-words text-sm font-bold sm:text-base ${darkMode ? "text-white" : "text-slate-900"}`}>
                  {device.pm10 === null ? "--" : `${device.pm10} µg/m³`}
                </p>
              </div>
              <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                <p className={`text-xs ${secondaryText}`}>Humidity</p>
                <p className={`mt-1 break-words text-sm font-bold sm:text-base ${darkMode ? "text-white" : "text-slate-900"}`}>
                  {device.humidity === null ? "--" : `${device.humidity}% RH`}
                </p>
              </div>
              <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                <p className={`text-xs ${secondaryText}`}>Humidity classification</p>
                <p className={`mt-1 font-bold ${
                  hasHumidityAlert(device)
                    ? "text-amber-500"
                    : darkMode
                    ? "text-white"
                    : "text-slate-900"
                }`}>
                  {getHumidityStatus(device)}
                </p>
              </div>
            </div>
            <TankIndicators tankLevels={device.tankLevels} darkMode={darkMode} />
            <div className="mt-4 flex items-center justify-between gap-3">
              <p className={`break-words text-xs ${secondaryText}`}>
                Control mode
              </p>
              <p
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  !device.online
                    ? "bg-slate-100 text-slate-500"
                    : device.humidityControlMode === "humidifying"
                    ? "bg-cyan-100 text-cyan-700"
                    : device.humidityControlMode === "dehumidifying"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {!device.online
                  ? "Offline"
                  : device.humidityControlMode === "humidifying"
                  ? "Humidifier Running"
                  : device.humidityControlMode === "dehumidifying"
                  ? "Dehumidifier Running"
                  : "System Idle"}
              </p>
            </div>
            <p className={`mt-1 break-words text-xs ${secondaryText}`}>
              Humidifier: {device.humidificationStatus} ·{" "}
              {device.humidificationAvailable === null
                ? "availability unknown"
                : device.humidificationAvailable
                ? "available"
                : "unavailable"}
              {" · "}Dehumidifier: {device.dehumidificationStatus} ·{" "}
              {device.dehumidificationAvailable === null
                ? "availability unknown"
                : device.dehumidificationAvailable
                ? "available"
                : "unavailable"}
            </p>
            <p className={`mt-1 break-words text-xs ${secondaryText}`}>
              Sensor health: {device.sensorHealth} · Appliance health: {device.applianceHealth}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
