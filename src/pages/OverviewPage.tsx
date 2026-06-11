import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Activity,
  CalendarCheck2,
  ServerCog,
  Stethoscope,
  TriangleAlert,
} from "lucide-react";
import KpiCard from "../components/KpiCard";
import DeviceTable from "../components/DeviceTable";
import AlertsPanel from "../components/AlertsPanel";
import UtilizationChart from "../components/UtilizationChart";
import ModalityChart from "../components/ModalityChart";
import { modalityStats, utilizationTrend } from "../data";
import { filterBySite, useStore } from "../store";
import { setNavDirection } from "../lib/viewTransition";

export default function OverviewPage() {
  const { pathname } = useLocation();
  const site = useStore((s) => s.selectedSite);
  const allDevices = useStore((s) => s.devices);
  const allAlerts = useStore((s) => s.alerts);

  const devices = useMemo(
    () => filterBySite(allDevices, site),
    [allDevices, site],
  );
  const activeAlerts = useMemo(
    () =>
      filterBySite(
        allAlerts.filter((a) => a.status === "active"),
        site,
      ),
    [allAlerts, site],
  );

  const kpis = useMemo(() => {
    const total = devices.length;
    const online = devices.filter(
      (d) => d.status === "operational" || d.status === "in-use",
    );
    const examsToday = devices.reduce((s, d) => s + d.examsToday, 0);
    const avgUtil = online.length
      ? Math.round(
          online.reduce((s, d) => s + d.utilization, 0) / online.length,
        )
      : 0;
    const avgUptime = total
      ? devices.reduce((s, d) => s + d.uptime, 0) / total
      : 0;
    return { total, online: online.length, examsToday, avgUtil, avgUptime };
  }, [devices]);

  const criticalCount = activeAlerts.filter(
    (a) => a.severity === "critical",
  ).length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <KpiCard
          label="Zariadenia online"
          value={`${kpis.online}`}
          unit={`/ ${kpis.total}`}
          hint="dostupné teraz"
          icon={ServerCog}
          accent="bg-petrol-50 text-petrol-600"
          trend={2}
          trendLabel=" vs. včera"
        />
        <KpiCard
          label="Vyšetrenia dnes"
          value={`${kpis.examsToday}`}
          hint="naprieč fleetom"
          icon={Stethoscope}
          accent="bg-petrol-50 text-petrol-600"
          trend={6}
          trendLabel=" %"
        />
        <KpiCard
          label="Vyťaženie fleetu"
          value={`${kpis.avgUtil}`}
          unit="%"
          hint="priemer aktívnych"
          icon={Activity}
          accent="bg-petrol-50 text-petrol-600"
          trend={5}
          trendLabel=" %"
        />
        <KpiCard
          label="Otvorené alerty"
          value={`${activeAlerts.length}`}
          hint={`${criticalCount} kritické`}
          icon={TriangleAlert}
          accent="bg-accent-50 text-accent-600"
          trend={1}
          trendLabel=" nové"
          invertTrend
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <UtilizationChart data={utilizationTrend} />
        </div>
        <ModalityChart data={modalityStats} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-2 lg:col-span-2">
          <DeviceTable devices={devices} limit={6} />
          <div className="text-right">
            <Link
              to="/devices"
              viewTransition
              onClick={() => setNavDirection(pathname, "/devices")}
              className="text-xs font-bold text-petrol-600 hover:text-petrol-700"
            >
              Zobraziť všetky zariadenia →
            </Link>
          </div>
        </div>
        <AlertsPanel alerts={activeAlerts} />
      </div>

      <div className="flex items-center gap-2.5 rounded-2xl border border-petrol-100 bg-petrol-50/70 px-4 py-2.5">
        <CalendarCheck2 className="h-4 w-4 shrink-0 text-petrol-600" />
        <p className="text-xs font-medium text-petrol-800">
          MedFleet — koncepčný prototyp dashboardu s ukážkovými dátami. Nejde
          o produkt Siemens Healthineers.
        </p>
      </div>
    </div>
  );
}
