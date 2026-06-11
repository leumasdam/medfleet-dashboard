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
    <div className="card card-hover rounded-2xl p-4 lg:p-5">
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className="tnum mt-1.5 text-3xl font-extrabold tracking-tight text-petrol-950">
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
        <div className="flex rounded-full border border-mist-200 bg-mist-100 p-0.5">
          {([7, 14] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`tnum rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                period === p
                  ? "bg-white text-petrol-900 shadow-sm"
                  : "text-slate-500 hover:text-petrol-900"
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
          className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-petrol-500 px-4 py-2 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(0,153,153,0.8)] hover:bg-petrol-600"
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
                <CartesianGrid stroke="#e7efef" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 11, fill: "#7d9699" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "#5d7a7d" }}
                  axisLine={false}
                  tickLine={false}
                  width={72}
                />
                <Tooltip
                  cursor={{ fill: "rgba(0,153,153,0.07)" }}
                  contentStyle={{
                    fontSize: 12,
                    borderRadius: 12,
                    background: "#ffffff",
                    color: "#112e33",
                    border: "1px solid #e1ebeb",
                    boxShadow: "0 12px 32px -12px rgba(15,58,63,0.35)",
                  }}
                />
                <Bar dataKey="exams" fill="#009999" radius={[0, 6, 6, 0]} maxBarSize={26} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        {/* Uptime ranking */}
        <Panel title="Uptime podľa zariadenia" bodyClassName="divide-y divide-mist-100">
          {uptimeRanking.map((d) => {
            const tone =
              d.uptime >= 99
                ? "bg-success-600"
                : d.uptime >= 97
                  ? "bg-accent"
                  : "bg-danger-600";
            return (
              <div key={d.id} className="flex items-center gap-3 px-4 py-2.5 lg:px-5">
                <div className="w-36 shrink-0">
                  <div className="truncate text-sm font-semibold text-petrol-950">
                    {d.name}
                  </div>
                  <div className="text-[11px] text-slate-400">{d.id}</div>
                </div>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-mist-100">
                  <div
                    className={`h-full rounded-full ${tone}`}
                    style={{ width: `${d.uptime}%` }}
                  />
                </div>
                <span className="tnum w-12 text-right text-sm font-semibold text-slate-600">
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
