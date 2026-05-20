import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Download } from "lucide-react";
import UtilizationChart from "../components/UtilizationChart";
import ModalityChart from "../components/ModalityChart";
import Panel from "../components/Panel";
import { modalityStats, utilizationTrend } from "../data";
import { filterBySite, useStore } from "../store";

type Period = 7 | 14;

function KpiTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
        {value}
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const site = useStore((s) => s.selectedSite);
  const allDevices = useStore((s) => s.devices);
  const maintenance = useStore((s) => s.maintenance);
  const pushToast = useStore((s) => s.pushToast);
  const [period, setPeriod] = useState<Period>(14);

  const devices = useMemo(
    () => filterBySite(allDevices, site),
    [allDevices, site],
  );

  const trend = utilizationTrend.slice(-period);

  const summary = useMemo(() => {
    const exams = devices.reduce((s, d) => s + d.examsWeek, 0);
    const avgUptime = devices.length
      ? devices.reduce((s, d) => s + d.uptime, 0) / devices.length
      : 0;
    const avgUtil = trend.length
      ? Math.round(
          trend.reduce((s, p) => s + p.utilization, 0) / trend.length,
        )
      : 0;
    const completed = maintenance.filter(
      (m) => m.status === "completed",
    ).length;
    return { exams, avgUptime, avgUtil, completed };
  }, [devices, trend, maintenance]);

  // Vyšetrenia podľa pracoviska (za týždeň).
  const examsBySite = useMemo(() => {
    const map = new Map<string, number>();
    for (const d of devices) {
      map.set(d.site, (map.get(d.site) ?? 0) + d.examsWeek);
    }
    return [...map.entries()]
      .map(([name, exams]) => ({ name: name.split(" — ")[0], exams }))
      .sort((a, b) => b.exams - a.exams);
  }, [devices]);

  // Uptime podľa zariadenia — zoradené od najnižšieho.
  const uptimeRanking = useMemo(
    () => [...devices].sort((a, b) => a.uptime - b.uptime).slice(0, 6),
    [devices],
  );

  return (
    <div className="space-y-4">
      {/* Výber obdobia + export */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex rounded-lg bg-slate-100 p-0.5">
          {([7, 14] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                period === p
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Posledných {p} dní
            </button>
          ))}
        </div>
        <button
          onClick={() =>
            pushToast(
              "info",
              "Report sa generuje — v plnej verzii by sa stiahol ako PDF.",
            )
          }
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          <Download className="h-4 w-4" />
          Exportovať report
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiTile label="Vyšetrenia / týždeň" value={`${summary.exams}`} />
        <KpiTile label="Priem. vyťaženie" value={`${summary.avgUtil} %`} />
        <KpiTile
          label="Priem. uptime"
          value={`${summary.avgUptime.toFixed(1)} %`}
        />
        <KpiTile label="Dokončené servisy" value={`${summary.completed}`} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <UtilizationChart
            data={trend}
            subtitle={`Posledných ${period} dní`}
          />
        </div>
        <ModalityChart data={modalityStats} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Vyšetrenia podľa pracoviska */}
        <Panel title="Vyšetrenia podľa pracoviska" bodyClassName="p-4">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={examsBySite}
                layout="vertical"
                margin={{ top: 4, right: 12, bottom: 0, left: 8 }}
              >
                <CartesianGrid stroke="#f1f5f9" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "#64748b" }}
                  axisLine={false}
                  tickLine={false}
                  width={72}
                />
                <Tooltip
                  cursor={{ fill: "#f8fafc" }}
                  contentStyle={{
                    fontSize: 12,
                    borderRadius: 8,
                    border: "1px solid #e2e8f0",
                  }}
                />
                <Bar dataKey="exams" fill="#0d9488" radius={[0, 4, 4, 0]} maxBarSize={26} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        {/* Uptime ranking */}
        <Panel title="Uptime podľa zariadenia" bodyClassName="divide-y divide-slate-50">
          {uptimeRanking.map((d) => {
            const tone =
              d.uptime >= 99
                ? "bg-emerald-500"
                : d.uptime >= 97
                  ? "bg-amber-500"
                  : "bg-rose-500";
            return (
              <div key={d.id} className="flex items-center gap-3 px-4 py-2.5">
                <div className="w-36 shrink-0">
                  <div className="truncate text-sm font-medium text-slate-700">
                    {d.name}
                  </div>
                  <div className="text-[11px] text-slate-400">{d.id}</div>
                </div>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${tone}`}
                    style={{ width: `${d.uptime}%` }}
                  />
                </div>
                <span className="w-12 text-right text-sm tabular-nums text-slate-600">
                  {d.uptime.toFixed(1)}%
                </span>
              </div>
            );
          })}
        </Panel>
      </div>
    </div>
  );
}
