import type { Device } from "../types/device";

export default function TankIndicators({
  tankLevels,
  darkMode,
}: {
  tankLevels: Device["tankLevels"];
  darkMode: boolean;
}) {
  const tanks = [
    { label: "Humidifier tank", level: tankLevels?.humidifier },
    { label: "Dehumidifier tank", level: tankLevels?.dehumidifier },
  ];

  return (
    <dl aria-label="Simulated tank status" className="mt-4 grid grid-cols-2 gap-2">
      {tanks.map(({ label, level }) => (
        <div key={label} className={`rounded-xl border p-3 ${darkMode ? "border-slate-700" : "border-slate-200"}`}>
          <dt className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{label}</dt>
          <dd className="mt-1 text-sm">
            {level === undefined ? "Unknown" : (
              <>
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <strong className="tabular-nums">{level}%</strong>
                  <span className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                    {level === 100 ? "Full" : level === 0 ? "Empty" : "Not full"}
                  </span>
                </div>
                <div
                  role="meter"
                  aria-label={label}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={level}
                  aria-valuetext={`${level}% full`}
                  className={`mt-2 h-2 overflow-hidden rounded-full ${darkMode ? "bg-slate-700" : "bg-slate-200"}`}
                >
                  <div className="h-full rounded-full bg-blue-500" style={{ width: `${level}%` }} />
                </div>
              </>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
