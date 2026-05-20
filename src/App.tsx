import { useMemo, useState } from "react";
import { Activity, CalendarCheck2, ServerCog, TriangleAlert } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import KpiCard from "./components/KpiCard";
import DeviceTable from "./components/DeviceTable";
import AlertsPanel from "./components/AlertsPanel";
import UtilizationChart from "./components/UtilizationChart";
import ModalityChart from "./components/ModalityChart";
import {
  alerts,
  devices,
  modalityStats,
  utilizationTrend,
  type Site,
} from "./data";

export default function App() {
  const [site, setSite] = useState<Site>("Všetky pracoviská");
  const allSites = site === "Všetky pracoviská";

  // Výber pracoviska filtruje zariadenia aj alerty cez celý dashboard.
  const visibleDevices = useMemo(
    () => (allSites ? devices : devices.filter((d) => d.site === site)),
    [site, allSites],
  );
  const visibleAlerts = useMemo(
    () => (allSites ? alerts : alerts.filter((a) => a.site === site)),
    [site, allSites],
  );

  // KPI sa počítajú z aktuálne viditeľného fleetu.
  const kpis = useMemo(() => {
    const total = visibleDevices.length;
    const online = visibleDevices.filter(
      (d) => d.status === "operational" || d.status === "in-use",
    );
    const examsToday = visibleDevices.reduce((s, d) => s + d.examsToday, 0);
    const avgUtil = online.length
      ? Math.round(online.reduce((s, d) => s + d.utilization, 0) / online.length)
      : 0;
    const avgUptime = total
      ? visibleDevices.reduce((s, d) => s + d.uptime, 0) / total
      : 0;
    return { total, online: online.length, examsToday, avgUtil, avgUptime };
  }, [visibleDevices]);

  const criticalCount = visibleAlerts.filter(
    (a) => a.severity === "critical",
  ).length;

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          site={site}
          onSiteChange={setSite}
          alertCount={visibleAlerts.length}
        />

        <main className="flex-1 space-y-4 p-5 lg:p-8">
          {/* KPI riadok */}
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            <KpiCard
              label="Zariadenia online"
              value={`${kpis.online}`}
              unit={`/ ${kpis.total}`}
              hint="dostupné teraz"
              icon={ServerCog}
              accent="text-teal-600"
              trend={2}
              trendLabel=" vs. včera"
            />
            <KpiCard
              label="Vyťaženie fleetu"
              value={`${kpis.avgUtil}`}
              unit="%"
              hint="priemer aktívnych"
              icon={Activity}
              accent="text-indigo-600"
              trend={5}
              trendLabel=" %"
            />
            <KpiCard
              label="Uptime (30 dní)"
              value={kpis.avgUptime.toFixed(1)}
              unit="%"
              hint="cieľ 99,0 %"
              icon={CalendarCheck2}
              accent="text-sky-600"
              trend={-0.3}
              trendLabel=" %"
            />
            <KpiCard
              label="Otvorené alerty"
              value={`${visibleAlerts.length}`}
              hint={`${criticalCount} kritické`}
              icon={TriangleAlert}
              accent="text-rose-600"
              trend={1}
              trendLabel=" nové"
              invertTrend
            />
          </div>

          {/* Grafy */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <UtilizationChart data={utilizationTrend} />
            </div>
            <ModalityChart data={modalityStats} />
          </div>

          {/* Fleet + alerty */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <DeviceTable devices={visibleDevices} />
            </div>
            <AlertsPanel alerts={visibleAlerts} />
          </div>

          <p className="pt-1 text-center text-xs text-slate-400">
            MedFleet — koncepčný prototyp dashboardu · ukážkové dáta · nie je
            produkt Siemens Healthineers
          </p>
        </main>
      </div>
    </div>
  );
}
