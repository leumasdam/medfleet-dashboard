import { useMemo, useState } from "react";
import { useLocation, useNavigate, useViewTransitionState } from "react-router-dom";
import { ArrowUpDown, ChevronRight, MonitorSmartphone, Search } from "lucide-react";
import type { Device, DeviceStatus, Modality } from "../types";
import { modalityColor, modalityShort } from "../ui";
import { setNavDirection } from "../lib/viewTransition";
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
  // Petrol = bežná prevádzka; oranžová/červená len pri reálnom preťažení.
  const tone =
    value >= 90 ? "bg-danger-600" : value >= 80 ? "bg-accent" : "bg-petrol-500";
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-mist-100">
        <div
          className={`h-full rounded-full ${tone}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="tnum w-9 text-xs font-medium text-slate-500">
        {value}%
      </span>
    </div>
  );
}

// Riadok zariadenia. Pri prechode do detailu dostane badge zhodný
// view-transition-name → prehliadač ho „premorfuje" na hero v detaile.
function DeviceRow({ d }: { d: Device }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const to = `/devices/${d.id}`;
  const isTransitioning = useViewTransitionState(to);

  return (
    <tr
      onClick={() => {
        setNavDirection(pathname, to); // rovnaká sekcia → cross-fade + morph
        navigate(to, { viewTransition: true });
      }}
      className="group cursor-pointer border-b border-mist-100 transition-colors last:border-0 hover:bg-petrol-50/60"
    >
      <td className="px-4 py-3 lg:px-5">
        <div className="flex items-center gap-2.5">
          <span
            className="grid h-7 w-9 shrink-0 place-items-center rounded-lg text-[10px] font-bold text-white"
            style={{
              backgroundColor: modalityColor[d.modality],
              viewTransitionName: isTransitioning ? "device-hero" : undefined,
            }}
            title={d.modality}
          >
            {modalityShort[d.modality]}
          </span>
          <div className="leading-tight">
            <div className="font-semibold text-petrol-950">{d.name}</div>
            <div className="text-xs text-slate-500">{d.id}</div>
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <div className="font-medium text-slate-600">{d.site}</div>
        <div className="text-xs text-slate-400">{d.room}</div>
      </td>
      <td className="px-4 py-3">
        <StatusPill status={d.status} />
      </td>
      <td className="px-4 py-3">
        <UtilizationBar value={d.utilization} />
      </td>
      <td className="tnum px-4 py-3 text-right font-semibold text-petrol-950">
        {d.examsToday}
      </td>
      <td className="tnum px-4 py-3 text-right text-slate-500">
        {d.uptime.toFixed(1)}%
      </td>
      <td className="px-2 py-3">
        <ChevronRight className="h-4 w-4 text-mist-300 transition-colors group-hover:text-petrol-500" />
      </td>
    </tr>
  );
}

export default function DeviceTable({
  devices,
  showSearch = false,
  limit,
}: DeviceTableProps) {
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
    <th className={`px-4 py-2.5 font-semibold ${right ? "text-right" : ""}`}>
      <button
        onClick={() => toggleSort(k)}
        className={`inline-flex items-center gap-1 hover:text-petrol-700 ${
          sort === k ? "text-petrol-700" : ""
        }`}
      >
        {label}
        <ArrowUpDown className="h-3 w-3" />
      </button>
    </th>
  );

  return (
    <section className="card overflow-hidden rounded-2xl">
      <div className="flex flex-wrap items-center gap-3 border-b border-mist-100 px-4 py-3 lg:px-5">
        <h2 className="text-sm font-bold text-petrol-950">Fleet zariadení</h2>
        <span className="tnum rounded-full bg-petrol-50 px-2 py-0.5 text-xs font-bold text-petrol-700">
          {rows.length}
        </span>
        <div className="ml-auto flex flex-wrap items-center gap-1.5">
          {statusFilters.map((f) => (
            <button
              key={f.key}
              onClick={() => setStatus(f.key)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                status === f.key
                  ? "bg-petrol-500 text-white shadow-[0_6px_14px_-6px_rgba(0,153,153,0.7)]"
                  : "bg-mist-100 text-slate-500 hover:bg-mist-200 hover:text-petrol-900"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {showSearch && (
        <div className="flex flex-wrap items-center gap-2 border-b border-mist-100 bg-mist-50 px-4 py-2.5 lg:px-5">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-petrol-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Hľadať zariadenie, ID alebo umiestnenie…"
              className="w-full rounded-full border border-mist-200 bg-white py-2 pl-9 pr-3 text-sm text-petrol-950 placeholder:text-slate-400 focus:border-petrol-300 focus:outline-none focus:ring-2 focus:ring-petrol-500/25"
            />
          </div>
          <select
            value={modality}
            onChange={(e) => setModality(e.target.value as Modality | "all")}
            className="rounded-full border border-mist-200 bg-white py-2 pl-3.5 pr-7 text-sm font-medium text-petrol-900 focus:border-petrol-300 focus:outline-none focus:ring-2 focus:ring-petrol-500/25"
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
            <tr className="border-b border-mist-100 bg-mist-50 text-left text-[11px] uppercase tracking-wider text-slate-400">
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
              <DeviceRow key={d.id} d={d} />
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
