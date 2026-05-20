import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpDown, ChevronRight, MonitorSmartphone, Search } from "lucide-react";
import type { Device, DeviceStatus, Modality } from "../types";
import { modalityColor, modalityShort } from "../ui";
import StatusPill from "./StatusPill";
import EmptyState from "./EmptyState";

interface DeviceTableProps {
  devices: Device[];
  showSearch?: boolean;
  limit?: number;
}

type StatusFilter = "all" | DeviceStatus;
type SortKey = "name" | "utilization" | "examsToday" | "uptime";

const statusFilters: { key: StatusFilter; label: string }[] = [
  { key: "all", label: "Všetky" },
  { key: "in-use", label: "Vyšetrenie" },
  { key: "operational", label: "Pripravené" },
  { key: "maintenance", label: "Servis" },
  { key: "offline", label: "Mimo prevádzky" },
];

const modalities: Modality[] = ["CT", "MRI", "X-Ray", "Ultrasound", "Mammography"];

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

export default function DeviceTable({
  devices,
  showSearch = false,
  limit,
}: DeviceTableProps) {
  const navigate = useNavigate();
  const [status, setStatus] = useState<StatusFilter>("all");
  const [modality, setModality] = useState<Modality | "all">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("utilization");
  const [asc, setAsc] = useState(false);

  const rows = useMemo(() => {
    let r = devices;
    if (status !== "all") r = r.filter((d) => d.status === status);
    if (modality !== "all") r = r.filter((d) => d.modality === modality);
    if (query.trim()) {
      const q = query.toLowerCase();
      r = r.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.id.toLowerCase().includes(q) ||
          d.site.toLowerCase().includes(q) ||
          d.room.toLowerCase().includes(q),
      );
    }
    const sorted = [...r].sort((a, b) => {
      const diff =
        sort === "name"
          ? a.name.localeCompare(b.name)
          : a[sort] - b[sort];
      return asc ? diff : -diff;
    });
    return limit ? sorted.slice(0, limit) : sorted;
  }, [devices, status, modality, query, sort, asc, limit]);

  const toggleSort = (key: SortKey) => {
    if (sort === key) setAsc(!asc);
    else {
      setSort(key);
      setAsc(key === "name");
    }
  };

  const SortHeader = ({ label, k, right }: { label: string; k: SortKey; right?: boolean }) => (
    <th className={`px-4 py-2.5 font-medium ${right ? "text-right" : ""}`}>
      <button
        onClick={() => toggleSort(k)}
        className={`inline-flex items-center gap-1 hover:text-slate-700 ${
          sort === k ? "text-slate-700" : ""
        }`}
      >
        {label}
        <ArrowUpDown className="h-3 w-3" />
      </button>
    </th>
  );

  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-900">Fleet zariadení</h2>
        <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-500">
          {rows.length}
        </span>
        <div className="ml-auto flex flex-wrap items-center gap-1.5">
          {statusFilters.map((f) => (
            <button
              key={f.key}
              onClick={() => setStatus(f.key)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                status === f.key
                  ? "bg-slate-900 text-white"
                  : "bg-slate-50 text-slate-500 hover:bg-slate-100"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {showSearch && (
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 px-4 py-2.5">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Hľadať zariadenie, ID alebo umiestnenie…"
              className="w-full rounded-lg border border-slate-200 py-1.5 pl-8 pr-3 text-sm placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-100"
            />
          </div>
          <select
            value={modality}
            onChange={(e) => setModality(e.target.value as Modality | "all")}
            className="rounded-lg border border-slate-200 py-1.5 pl-2.5 pr-7 text-sm text-slate-600 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-100"
          >
            <option value="all">Všetky modality</option>
            {modalities.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wide text-slate-400">
              <SortHeader label="Zariadenie" k="name" />
              <th className="px-4 py-2.5 font-medium">Umiestnenie</th>
              <th className="px-4 py-2.5 font-medium">Stav</th>
              <SortHeader label="Vyťaženie" k="utilization" />
              <SortHeader label="Dnes" k="examsToday" right />
              <SortHeader label="Uptime 30d" k="uptime" right />
              <th className="w-8 px-2 py-2.5" />
            </tr>
          </thead>
          <tbody>
            {rows.map((d) => (
              <tr
                key={d.id}
                onClick={() => navigate(`/devices/${d.id}`)}
                className="group cursor-pointer border-b border-slate-50 last:border-0 hover:bg-slate-50/70"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="grid h-7 w-9 shrink-0 place-items-center rounded-md text-[10px] font-bold text-white"
                      style={{ backgroundColor: modalityColor[d.modality] }}
                      title={d.modality}
                    >
                      {modalityShort[d.modality]}
                    </span>
                    <div className="leading-tight">
                      <div className="font-medium text-slate-800">{d.name}</div>
                      <div className="text-xs text-slate-400">{d.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="text-slate-700">{d.site}</div>
                  <div className="text-xs text-slate-400">{d.room}</div>
                </td>
                <td className="px-4 py-3">
                  <StatusPill status={d.status} />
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
                <td className="px-2 py-3">
                  <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-slate-500" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <EmptyState
            icon={MonitorSmartphone}
            title="Žiadne zariadenia"
            hint="Skús zmeniť filter alebo výber pracoviska."
          />
        )}
      </div>
    </section>
  );
}
