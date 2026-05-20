import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarPlus,
  CheckCheck,
  ClipboardList,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { deviceServiceHistory, deviceUtilHistory } from "../data";
import { useStore } from "../store";
import {
  formatAgo,
  formatDate,
  maintenanceStatusMeta,
  modalityColor,
  modalityShort,
  serviceTypeLabel,
  severityMeta,
} from "../ui";
import StatusPill from "../components/StatusPill";
import UtilizationChart from "../components/UtilizationChart";
import Panel from "../components/Panel";
import EmptyState from "../components/EmptyState";
import ScheduleMaintenanceModal from "../components/ScheduleMaintenanceModal";

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="mt-1 text-lg font-semibold text-slate-900">{value}</div>
    </div>
  );
}

export default function DeviceDetailPage() {
  const { id } = useParams();
  const devices = useStore((s) => s.devices);
  const alerts = useStore((s) => s.alerts);
  const maintenance = useStore((s) => s.maintenance);
  const completeMaintenance = useStore((s) => s.completeMaintenance);
  const [modalOpen, setModalOpen] = useState(false);

  const device = devices.find((d) => d.id === id);

  const history = useMemo(
    () => (device ? deviceUtilHistory(device.id, device.utilization) : []),
    [device],
  );
  const services = useMemo(
    () => (device ? deviceServiceHistory(device.id) : []),
    [device],
  );

  if (!device) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-sm text-slate-600">Zariadenie sa nenašlo.</p>
        <Link
          to="/devices"
          className="mt-2 inline-block text-sm font-medium text-teal-600 hover:text-teal-700"
        >
          ← Späť na zariadenia
        </Link>
      </div>
    );
  }

  const deviceAlerts = alerts.filter((a) => a.deviceId === device.id);
  const deviceJobs = maintenance.filter(
    (m) => m.deviceId === device.id && m.status !== "completed",
  );
  const activeJob = deviceJobs.find((m) => m.status === "in-progress");

  return (
    <div className="space-y-4">
      <Link
        to="/devices"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Späť na zariadenia
      </Link>

      {/* Záhlavie zariadenia */}
      <div className="flex flex-wrap items-start gap-4 rounded-xl border border-slate-200 bg-white p-5">
        <div
          className="grid h-14 w-16 shrink-0 place-items-center rounded-xl text-sm font-bold text-white"
          style={{ backgroundColor: modalityColor[device.modality] }}
          title={device.modality}
        >
          {modalityShort[device.modality]}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-lg font-semibold text-slate-900">
              {device.name}
            </h2>
            <StatusPill status={device.status} />
          </div>
          <p className="mt-0.5 text-sm text-slate-500">
            {device.id} · {device.site}
          </p>
          <p className="text-xs text-slate-400">{device.room}</p>
        </div>
        <div className="flex gap-2">
          {activeJob && (
            <button
              onClick={() => completeMaintenance(activeJob.id)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <CheckCheck className="h-4 w-4" />
              Dokončiť servis
            </button>
          )}
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-teal-700"
          >
            <CalendarPlus className="h-4 w-4" />
            Naplánovať servis
          </button>
        </div>
      </div>

      {/* Štatistiky */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <StatTile label="Vyťaženie dnes" value={`${device.utilization} %`} />
        <StatTile label="Uptime 30 dní" value={`${device.uptime.toFixed(1)} %`} />
        <StatTile label="Vyšetrenia dnes" value={`${device.examsToday}`} />
        <StatTile label="Vyšetrenia / týždeň" value={`${device.examsWeek}`} />
        <StatTile label="Rok inštalácie" value={`${device.installedYear}`} />
        <StatTile label="Posledný servis" value={formatDate(device.lastService)} />
      </div>

      <UtilizationChart
        data={history}
        title="História vyťaženia zariadenia"
        subtitle="Posledných 14 dní"
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Servisná história */}
        <Panel
          title="Servisná história"
          count={services.length}
          bodyClassName="divide-y divide-slate-50"
        >
          {services.map((rec) => (
            <div key={rec.id} className="flex gap-3 px-4 py-3">
              <div className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-500">
                <Wrench className="h-3.5 w-3.5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-slate-800">
                    {serviceTypeLabel[rec.type]}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {formatDate(rec.date)}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500">{rec.summary}</p>
                <span className="text-[11px] text-slate-400">
                  Technik: {rec.technician}
                </span>
              </div>
            </div>
          ))}
        </Panel>

        {/* Súvisiace alerty + nadchádzajúca údržba */}
        <div className="space-y-4">
          <Panel
            title="Súvisiace alerty"
            count={deviceAlerts.length}
            bodyClassName="divide-y divide-slate-50"
          >
            {deviceAlerts.map((a) => {
              const meta = severityMeta[a.severity];
              return (
                <div key={a.id} className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${meta.bg} ${meta.text}`}
                    >
                      {meta.label}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {formatAgo(a.minutesAgo)}
                    </span>
                    {a.status === "resolved" && (
                      <span className="ml-auto text-[11px] font-medium text-emerald-600">
                        Vyriešené
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{a.message}</p>
                </div>
              );
            })}
            {deviceAlerts.length === 0 && (
              <EmptyState
                icon={ShieldCheck}
                title="Žiadne alerty"
                hint="Toto zariadenie nemá zaznamenané udalosti."
              />
            )}
          </Panel>

          <Panel
            title="Nadchádzajúca údržba"
            count={deviceJobs.length}
            bodyClassName="divide-y divide-slate-50"
          >
            {deviceJobs.map((m) => {
              const sm = maintenanceStatusMeta[m.status];
              return (
                <div key={m.id} className="flex items-center gap-3 px-4 py-3">
                  <span className={`h-2 w-2 rounded-full ${sm.dot}`} />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-slate-800">
                      {serviceTypeLabel[m.type]}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {formatDate(m.scheduledDate)} · {m.technician}
                    </div>
                  </div>
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[11px] font-medium ${sm.bg} ${sm.text}`}
                  >
                    {sm.label}
                  </span>
                </div>
              );
            })}
            {deviceJobs.length === 0 && (
              <EmptyState
                icon={ClipboardList}
                title="Žiadny plánovaný servis"
                hint="Pre toto zariadenie nie je naplánovaná údržba."
              />
            )}
          </Panel>
        </div>
      </div>

      <ScheduleMaintenanceModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        presetDeviceId={device.id}
      />
    </div>
  );
}
