import { useMemo, useState } from "react";
import type { Device, DeviceStatus } from "../types";
import { modalityColor, statusMeta } from "../ui";

interface DeviceTableProps {
  devices: Device[];
}

type Filter = "all" | DeviceStatus;

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "Všetky" },
  { key: "in-use", label: "Vyšetrenie" },
  { key: "operational", label: "Pripravené" },
  { key: "maintenance", label: "Servis" },
  { key: "offline", label: "Mimo prevádzky" },
];

function UtilizationBar({ value }: { value: number }) {
  const tone =
    value >= 80 ? "bg-rose-500" : value >= 60 ? "bg-amber-500" : "bg-teal-500";
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${tone}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="w-9 text-xs tabular-nums text-slate-500">{value}%</span>
    </div>
  );
}

export default function DeviceTable({ devices }: DeviceTableProps) {
  const [filter, setFilter] = useState<Filter>("all");

  const rows = useMemo(
    () => (filter === "all" ? devices : devices.filter((d) => d.status === filter)),
    [devices, filter],
  );

  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-900">Fleet zariadení</h2>
        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-500">
          {rows.length}
        </span>
        <div className="ml-auto flex flex-wrap gap-1">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                filter === f.key
                  ? "bg-slate-900 text-white"
                  : "bg-slate-50 text-slate-500 hover:bg-slate-100"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
              <th className="px-4 py-2.5 font-medium">Zariadenie</th>
              <th className="px-4 py-2.5 font-medium">Umiestnenie</th>
              <th className="px-4 py-2.5 font-medium">Stav</th>
              <th className="px-4 py-2.5 font-medium">Vyťaženie</th>
              <th className="px-4 py-2.5 text-right font-medium">Dnes</th>
              <th className="px-4 py-2.5 text-right font-medium">Uptime 30d</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((d) => {
              const s = statusMeta[d.status];
              return (
                <tr
                  key={d.id}
                  className="border-b border-slate-50 last:border-0 hover:bg-slate-50/70"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="grid h-7 w-9 shrink-0 place-items-center rounded-md text-[10px] font-bold text-white"
                        style={{ backgroundColor: modalityColor[d.modality] }}
                      >
                        {d.modality}
                      </span>
                      <div className="leading-tight">
                        <div className="font-medium text-slate-800">
                          {d.name}
                        </div>
                        <div className="text-xs text-slate-400">{d.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500">
                    <div className="text-slate-700">{d.site}</div>
                    <div className="text-xs text-slate-400">{d.room}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${s.bg} ${s.text}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
                      {s.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <UtilizationBar value={d.utilization} />
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-slate-700">
                    {d.examsToday}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-slate-500">
                    {d.uptime.toFixed(1)}%
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-sm text-slate-400"
                >
                  Žiadne zariadenia v tomto stave.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
