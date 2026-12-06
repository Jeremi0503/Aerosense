import StatCard from "../components/StatCard";
import TankIndicators from "../components/TankIndicators";
import { humidityChartValues } from "../data/devices";
import type { Device } from "../types/device";
import { getAirQualityClass, getStatusDot } from "../utils/devicePresentation";
import { getHumidityStatus, hasHumidityAlert } from "../utils/humidityControl";

type DashboardPageProps = {
  filteredDevices: Device[];
  selectedDevice: Device;
  search: string;
  darkMode: boolean;
  totalDevices: number;
  onlineDevices: number;
  warningDevices: number;
  onSearchChange: (search: string) => void;
  onSelectDevice: (deviceId: string) => void;
  onRenameDevice: () => void;
  onMockHumidityChange: (humidity: number) => void;
  onConfigureHumidity: () => void;
  settingsMessage: string;
};

export default function DashboardPage({
  filteredDevices,
  selectedDevice,
  search,
  darkMode,
  totalDevices,
  onlineDevices,
  warningDevices,
  onSearchChange,
  onSelectDevice,
  onRenameDevice,
  onMockHumidityChange,
  onConfigureHumidity,
  settingsMessage,
}: DashboardPageProps) {
  const secondaryText = darkMode ? "text-slate-400" : "text-slate-500";
  const cardBackground = darkMode
    ? "border-slate-800 bg-slate-900"
    : "border-slate-200 bg-white";
  const humidityConfig = selectedDevice.humidityControl;
  const humidityModeLabels = {
    idle: "NORMAL / IDLE",
    humidifying: "HUMIDIFYING",
    dehumidifying: "DEHUMIDIFYING",
    disabled: "DISABLED",
    fault: "FAULT",
    unknown: "UNKNOWN · NO DEVICE FEEDBACK",
  } as const;
  const availabilityLabel = (available: boolean | null) =>
    available === null ? "Unknown" : available ? "Available" : "Unavailable";
  const applianceStateLabel = (state: "on" | "off" | "unknown") =>
    state === "on" ? "Active" : state === "off" ? "Off" : "Unknown";
  const demoMode =
    !humidityConfig.automaticEnabled
      ? "DISABLED"
      : !selectedDevice.online ||
          selectedDevice.humidity === null ||
          !Number.isFinite(selectedDevice.humidity) ||
          selectedDevice.humidity < 0 ||
          selectedDevice.humidity > 100 ||
          selectedDevice.sensorHealth === "fault" ||
          selectedDevice.applianceHealth === "fault"
        ? "FAULT"
        : selectedDevice.humidity < humidityConfig.lowHumidityActivation
          ? "HUMIDIFYING"
          : selectedDevice.humidity > humidityConfig.highHumidityActivation
            ? "DEHUMIDIFYING"
            : "NORMAL / IDLE";

  return (
    <>
      <section
        className={`relative mb-6 overflow-hidden rounded-[28px] border p-5 sm:mb-8 sm:p-8 ${
          darkMode
            ? "border-slate-800 bg-slate-900"
            : "border-[#dfeaf6] bg-[linear-gradient(135deg,#edf6ff_0%,#f9fcff_65%,#eaf7ff_100%)]"
        }`}
      >
        <div className="absolute -right-24 -top-32 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="relative grid gap-6 lg:grid-cols-[1fr_260px] lg:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-blue-600">
              <span className={`h-2 w-2 rounded-full ${warningDevices > 0 ? "bg-amber-500" : "bg-cyan-400"}`} />
              Smart environment
            </div>
            <h3
              className={`max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-[42px] ${
                darkMode ? "text-white" : "text-[#10265f]"
              }`}
            >
              Breathe smarter with <span className="text-blue-600">AeroSense</span>
            </h3>
            <p className={`mt-3 max-w-xl text-sm leading-6 sm:text-base ${secondaryText}`}>
              Monitor every room and keep your indoor environment comfortable with live air-quality intelligence.
            </p>
          </div>

          <div
            className={`relative mx-auto w-full max-w-[250px] rounded-[26px] border p-5 shadow-[0_18px_45px_rgba(30,94,180,0.14)] ${
              darkMode ? "border-slate-700 bg-slate-800" : "border-white bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <img src="/aerosense-logo.png" alt="AeroSense" className="h-11 w-11 rounded-full object-contain" />
              <span className="rounded-full bg-cyan-50 px-2.5 py-1 text-[10px] font-bold text-cyan-600">LIVE</span>
            </div>
            <p className={`mt-5 text-xs font-semibold ${secondaryText}`}>Indoor comfort</p>
            <p className={`mt-1 text-3xl font-bold ${darkMode ? "text-white" : "text-[#10265f]"}`}>
              {selectedDevice.humidity === null ? "--" : selectedDevice.humidity.toFixed(0)}
              <span className="ml-1 text-base text-blue-500">% RH</span>
            </p>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600" />
            </div>
          </div>
        </div>
      </section>

      <section className="mb-6 grid grid-cols-2 gap-3 sm:mb-8 sm:gap-4 xl:grid-cols-4">
        <StatCard
          title="Total Devices"
          value={String(totalDevices)}
          unit="devices"
          icon="◉"
          accent={darkMode ? "bg-blue-500/15 text-blue-300" : "bg-blue-50 text-blue-600"}
          darkMode={darkMode}
        />
        <StatCard
          title="Online"
          value={String(onlineDevices)}
          unit="devices"
          icon="✓"
          accent={darkMode ? "bg-blue-500/15 text-blue-300" : "bg-blue-50 text-blue-600"}
          darkMode={darkMode}
        />
        <StatCard
          title="Needs Attention"
          value={String(warningDevices)}
          unit="devices"
          icon="!"
          accent={darkMode ? "bg-amber-500/15 text-amber-300" : "bg-amber-50 text-amber-600"}
          darkMode={darkMode}
        />
        <StatCard
          title="Current CO₂"
          value={selectedDevice.co2 === null ? "--" : String(selectedDevice.co2)}
          unit={selectedDevice.co2 === null ? "" : "ppm"}
          icon="CO₂"
          accent={darkMode ? "bg-violet-500/15 text-violet-300" : "bg-violet-50 text-violet-600"}
          darkMode={darkMode}
        />
      </section>

      <section className="grid min-w-0 gap-4 sm:gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className={`min-w-0 rounded-2xl border p-4 shadow-sm sm:p-5 ${cardBackground}`}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h4 className={`text-lg font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>
                Your Devices
              </h4>
              <p className={`mt-1 text-sm ${secondaryText}`}>
                Select a device to see its latest readings.
              </p>
            </div>

            <input
              type="text"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search devices..."
              className={`w-full rounded-xl border px-4 py-2.5 text-sm outline-none sm:w-56 ${
                darkMode
                  ? "border-slate-700 bg-slate-950 text-white placeholder:text-slate-500 focus:border-blue-500"
                  : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-blue-500"
              }`}
            />
          </div>

          <div className="mt-4 space-y-3 sm:mt-5">
            {filteredDevices.map((device) => {
              const active = selectedDevice.id === device.id;

              return (
                <button
                  key={device.id}
                  type="button"
                  onClick={() => onSelectDevice(device.id)}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    active
                      ? darkMode
                        ? "border-blue-500/50 bg-blue-500/10"
                        : "border-blue-300 bg-blue-50"
                      : darkMode
                      ? "border-slate-800 hover:border-slate-700 hover:bg-slate-800/50"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 sm:gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${getStatusDot(device.online)}`} />
                        <p className={`truncate font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>
                          {device.name}
                        </p>
                      </div>
                      <p className={`mt-1 break-words text-xs ${secondaryText}`}>
                        {device.id} · {device.location}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-2 py-1 text-[10px] font-medium sm:px-3 sm:text-xs ${getAirQualityClass(
                        device.airQuality,
                        darkMode
                      )}`}
                    >
                      {device.airQuality}
                    </span>
                  </div>
                </button>
              );
            })}

            {filteredDevices.length === 0 && (
              <div className={`rounded-xl border border-dashed p-8 text-center text-sm ${secondaryText}`}>
                No devices found.
              </div>
            )}
          </div>
        </div>

        <div className={`min-w-0 rounded-2xl border p-4 shadow-sm sm:p-5 ${cardBackground}`}>
          <div className="flex items-start justify-between gap-3 sm:gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${getStatusDot(selectedDevice.online)}`} />
                <span className={`text-xs font-medium ${selectedDevice.online ? "text-blue-500" : secondaryText}`}>
                  {selectedDevice.online ? "Online" : "Offline"}
                </span>
              </div>
              <h4 className={`mt-2 break-words text-lg font-bold sm:text-xl ${darkMode ? "text-white" : "text-slate-900"}`}>
                {selectedDevice.name}
              </h4>
              <p className={`mt-1 text-sm ${secondaryText}`}>{selectedDevice.id}</p>
              <p className={`mt-1 text-sm ${secondaryText}`}>{selectedDevice.location}</p>
            </div>

            <button
              type="button"
              onClick={onRenameDevice}
              className={`min-h-11 shrink-0 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                darkMode
                  ? "border-slate-700 text-slate-300 hover:bg-slate-800"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              Rename
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:gap-4">
            <StatCard
              title="CO₂"
              value={selectedDevice.co2 === null ? "--" : String(selectedDevice.co2)}
              unit={selectedDevice.co2 === null ? "" : "ppm"}
              icon="CO₂"
              accent={darkMode ? "bg-violet-500/15 text-violet-300" : "bg-violet-50 text-violet-600"}
              darkMode={darkMode}
            />
            <StatCard
              title="PM2.5"
              value={selectedDevice.pm25 === null ? "--" : String(selectedDevice.pm25)}
              unit={selectedDevice.pm25 === null ? "" : "µg/m³"}
              icon="PM"
              accent={darkMode ? "bg-amber-500/15 text-amber-300" : "bg-amber-50 text-amber-600"}
              darkMode={darkMode}
            />
            <StatCard
              title="Temperature"
              value={selectedDevice.temperature === null ? "--" : String(selectedDevice.temperature)}
              unit={selectedDevice.temperature === null ? "" : "°C"}
              icon="°"
              accent={darkMode ? "bg-red-500/15 text-red-300" : "bg-red-50 text-red-600"}
              darkMode={darkMode}
            />
            <StatCard
              title="Humidity"
              value={selectedDevice.humidity === null ? "--" : String(selectedDevice.humidity)}
              unit={selectedDevice.humidity === null ? "" : "%"}
              icon="%"
              accent={darkMode ? "bg-blue-500/15 text-blue-300" : "bg-blue-50 text-blue-600"}
              darkMode={darkMode}
            />
          </div>

          <div className={`mt-4 rounded-xl border p-3 sm:p-4 ${darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className={`text-xs font-medium uppercase tracking-wide ${secondaryText}`}>
                  Air Quality
                </p>
                <p className={`mt-1 text-lg font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>
                  {selectedDevice.airQuality}
                </p>
              </div>
              <span
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${getAirQualityClass(
                  selectedDevice.airQuality,
                  darkMode
                )}`}
              >
                {selectedDevice.airQuality}
              </span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <StatCard
              title="PM10"
              value={selectedDevice.pm10 === null ? "--" : String(selectedDevice.pm10)}
              unit={selectedDevice.pm10 === null ? "" : "µg/m³"}
              icon="PM"
              accent={darkMode ? "bg-amber-500/15 text-amber-300" : "bg-amber-50 text-amber-600"}
              darkMode={darkMode}
            />
            <div className={`rounded-xl border p-4 ${darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"}`}>
              <p className={`text-xs font-medium uppercase tracking-wide ${secondaryText}`}>
                Humidity status
              </p>
              <p className={`mt-2 font-bold ${
                hasHumidityAlert(selectedDevice)
                  ? "text-amber-500"
                  : darkMode
                  ? "text-white"
                  : "text-slate-900"
              }`}>
                {getHumidityStatus(selectedDevice)}
              </p>
            </div>
          </div>

          <div className={`mt-4 rounded-xl border p-3 sm:p-4 ${darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"}`}>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <p className={`text-xs font-medium uppercase tracking-wide ${secondaryText}`}>
                  Humidity control
                </p>
                <p className={`mt-2 break-words font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>
                  Operating mode: {humidityModeLabels[selectedDevice.humidityControlMode]}
                </p>
                <p className={`mt-1 break-words text-sm ${secondaryText}`}>
                  Automatic policy: {humidityConfig.automaticEnabled ? "Enabled in settings only" : "Disabled"}
                </p>
                <p className={`mt-1 break-words text-sm ${secondaryText}`}>
                  Humidification: {applianceStateLabel(selectedDevice.humidificationStatus)} ·{" "}
                  {availabilityLabel(selectedDevice.humidificationAvailable)}
                </p>
                <p className={`mt-1 break-words text-sm ${secondaryText}`}>
                  Dehumidification: {applianceStateLabel(selectedDevice.dehumidificationStatus)} ·{" "}
                  {availabilityLabel(selectedDevice.dehumidificationAvailable)}
                </p>
                <p className={`mt-1 break-words text-sm ${secondaryText}`}>
                  Sensor health: {selectedDevice.sensorHealth} · Appliance health: {selectedDevice.applianceHealth}
                </p>
                <p className={`mt-2 text-sm ${secondaryText}`}>
                  Starts below {humidityConfig.lowHumidityActivation}% RH; humidification stops at {humidityConfig.humidificationStop}% RH. Dehumidification stops at {humidityConfig.dehumidificationStop}% RH; starts above {humidityConfig.highHumidityActivation}% RH.
                </p>
                <p className={`mt-1 text-sm ${secondaryText}`}>
                  {humidityConfig.confirmationPeriodSeconds}s confirmation · {humidityConfig.requiredConsecutiveReadings} valid readings · {humidityConfig.minimumOffTimeMinutes} min minimum off · {humidityConfig.maximumRuntimeMinutes} min maximum runtime
                </p>
              </div>
              <button
                type="button"
                onClick={onConfigureHumidity}
                className={`min-h-11 shrink-0 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                  darkMode
                    ? "border-slate-700 text-slate-300 hover:bg-slate-800"
                    : "border-slate-200 text-slate-600 hover:bg-white"
                }`}
              >
                Configure
              </button>
            </div>
            <TankIndicators tankLevels={selectedDevice.tankLevels} darkMode={darkMode} />
            {hasHumidityAlert(selectedDevice) && (
              <p role="alert" className="mt-3 rounded-lg bg-amber-500/10 p-3 text-sm text-amber-600">
                Humidity is {getHumidityStatus(selectedDevice) === "Too Dry" ? "below" : "above"} the configured operating range. This prototype does not control appliances.
              </p>
            )}
            {settingsMessage && (
              <p role="status" className="mt-3 text-sm text-blue-600">
                {settingsMessage}
              </p>
            )}
          </div>

          <div className={`mt-4 rounded-xl border p-3 sm:p-4 ${darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"}`}>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className={`text-xs font-medium uppercase tracking-wide ${secondaryText}`}>
                  Demo control preview
                </p>
                <p className={`mt-1 font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>
                  Proposed mode: {demoMode}
                </p>
              </div>
              <label className={`flex items-center gap-2 text-sm ${secondaryText}`}>
                Mock humidity
                <input
                  type="number"
                  aria-label="Set mock humidity"
                  min="0"
                  max="100"
                  step="1"
                  value={selectedDevice.humidity ?? ""}
                  disabled={selectedDevice.humidity === null}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    if (event.target.value !== "" && Number.isFinite(value) && value >= 0 && value <= 100) {
                      onMockHumidityChange(value);
                    }
                  }}
                  className={`w-20 rounded-lg border px-2 py-1.5 ${
                    darkMode
                      ? "border-slate-700 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-900"
                  }`}
                />
                % RH
              </label>
            </div>
            <p className={`mt-2 text-xs ${secondaryText}`}>
              Adjust the mock reading to preview the threshold decision. This is
              not a live controller: it does not operate appliances or simulate
              confirmation periods, off-time, or runtime limits.
            </p>
          </div>

          <p className={`mt-4 text-xs ${secondaryText}`}>
            Last updated: {selectedDevice.lastUpdated}
          </p>
        </div>
      </section>

      <section className={`mt-5 min-w-0 rounded-2xl border p-4 shadow-sm sm:mt-6 sm:p-5 ${cardBackground}`}>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className={`text-lg font-bold ${darkMode ? "text-white" : "text-slate-900"}`}>
              Humidity Trend
            </h4>
            <p className={`text-sm ${secondaryText}`}>
              Illustrative sample values only; device history is not connected.
            </p>
          </div>
          <span className={`text-xs font-medium ${secondaryText}`}>
            Recent sample readings · % RH
          </span>
        </div>

        <div className="mt-5 overflow-x-auto rounded-xl sm:mt-6">
          <div
            className="relative h-56 min-w-[32rem] sm:h-64 sm:min-w-0"
            role="img"
            aria-label={`Illustrative humidity chart with a target range from ${humidityConfig.lowHumidityActivation} to ${humidityConfig.highHumidityActivation} percent relative humidity`}
          >
            <div className="absolute inset-x-0 top-0 bottom-6">
              <div
                className={`absolute inset-x-0 ${
                  darkMode ? "bg-blue-500/10" : "bg-blue-100/70"
                }`}
                style={{
                  bottom: `${humidityConfig.lowHumidityActivation}%`,
                  height: `${humidityConfig.highHumidityActivation - humidityConfig.lowHumidityActivation}%`,
                }}
              />
              {[humidityConfig.lowHumidityActivation, humidityConfig.highHumidityActivation].map(
                (threshold, index) => (
                  <div
                    key={threshold}
                    className={`absolute inset-x-0 z-10 border-t-2 border-dashed ${
                      index === 0 ? "border-amber-500" : "border-sky-500"
                    }`}
                    style={{ bottom: `${threshold}%` }}
                  />
                )
              )}
              <div className="absolute inset-0 flex flex-col justify-between">
              {[0, 1, 2, 3, 4].map((line) => (
                <div
                  key={line}
                  className={`border-t ${darkMode ? "border-slate-800" : "border-slate-200"}`}
                />
              ))}
              </div>
              <div className="absolute inset-0 flex items-end gap-2 px-2">
              {humidityChartValues.map((value, index) => (
                <div
                  key={index}
                  className="flex h-full flex-1 items-end justify-center"
                >
                  <div
                    className="w-full max-w-8 rounded-t-lg bg-blue-500/80 transition-all hover:bg-blue-400"
                    style={{ height: `${value}%` }}
                    title={`${value}% RH (sample)`}
                  />
                </div>
              ))}
              </div>
            </div>
            <div className="absolute inset-x-2 bottom-0 flex justify-between">
              {humidityChartValues.map((_, index) => (
                <span key={index} className={`text-[10px] ${secondaryText}`}>{index + 1}</span>
              ))}
            </div>
          </div>
        </div>
        <div className={`mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs ${secondaryText}`}>
          <span><span className="mr-1 inline-block h-2 w-2 rounded-full bg-blue-500" />Sample humidity</span>
          <span><span className="mr-1 inline-block h-2 w-2 rounded-full bg-amber-500" />Low activation: {humidityConfig.lowHumidityActivation}%</span>
          <span><span className="mr-1 inline-block h-2 w-2 rounded-full bg-sky-500" />High activation: {humidityConfig.highHumidityActivation}%</span>
          <span>Stops at {humidityConfig.humidificationStop}% / {humidityConfig.dehumidificationStop}% RH</span>
          <span>Target band: {humidityConfig.lowHumidityActivation}–{humidityConfig.highHumidityActivation}% RH</span>
        </div>
      </section>
    </>
  );
}
