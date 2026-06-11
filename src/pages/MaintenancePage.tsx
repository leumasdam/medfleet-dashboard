import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarPlus, ClipboardList, Play, CheckCheck } from "lucide-react";
import { useStore } from "../store";
import type { MaintenanceJob, MaintenanceStatus } from "../types";
import {
  formatDate,
  maintenanceStatusMeta,
  modalityColor,
  modalityShort,
  serviceTypeLabel,
} from "../ui";
import EmptyState from "../components/EmptyState";
import ScheduleMaintenanceModal from "../components/ScheduleMaintenanceModal";

type Filter = "all" | MaintenanceStatus;

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "Všetky" },
  { key: "in-progress", label: "Prebieha" },
  { key: "scheduled", label: "Naplánované" },
  { key: "completed", label: "Dokončené" },
];

export default function MaintenancePage() {
  const site = useStore((s) => s.selectedSite);
  const devices = useStore((s) => s.devices);
  const maintenance = useStore((s) => s.maintenance);
  const startMaintenance = useStore((s) => s.startMaintenance);
  const completeMaintenance = useStore((s) => s.completeMaintenance);

  const [filter, setFilter] = useState<Filter>("all");
  const [modalOpen, setModalOpen] = useState(false);

  const deviceMap = useMemo(
    () => new Map(devices.map((d) => [d.id, d])),
    [devices],
  );

  // Údržba viditeľná podľa pracoviska — cez zariadenie priradené k jobu.
  const visibleJobs = useMemo(() => {
    const withSite = maintenance
      .map((m) => ({ job: m, device: deviceMap.get(m.deviceId) }))
      .filter((x) => x.device);
    const filtered =
      site === "Všetky pracoviská"
        ? withSite
        : withSite.filter((x) => x.device!.site === site);
    return filtered.sort(
      (a, b) => a.job.scheduledDate.localeCompare(b.job.scheduledDate),
    );
  }, [maintenance, deviceMap, site]);

  const jobsForList = visibleJobs.filter(
    (x) => filter === "all" || x.job.status === filter,
  );

  const countBy = (s: MaintenanceStatus) =>
    visibleJobs.filter((x) => x.job.status === s).length;

  // 14-dňová os — počet plánovaných/prebiehajúcich servisov na deň.
  const timeline = useMemo(() => {
    const days: { iso: string; day: number; month: number; count: number }[] =
      [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() + i);
      const iso = d.toISOString().slice(0, 10);
      const count = visibleJobs.filter(
        (x) =>
          x.job.scheduledDate === iso && x.job.status !== "completed",
      ).length;
      days.push({ iso, day: d.getDate(), month: d.getMonth() + 1, count });
    }
    return days;
  }, [visibleJobs]);

  const renderJob = ({
    job,
  }: {
    job: MaintenanceJob;
  }) => {
    const device = deviceMap.get(job.deviceId)!;
    const sm = maintenanceStatusMeta[job.status];
    return (
      <div
        key={job.id}
        className="flex flex-wrap items-center gap-3 px-4 py-3.5 lg:px-5"
      >
        <span
          className="grid h-8 w-10 shrink-0 place-items-center rounded-lg text-[10px] font-bold text-white"
          style={{ backgroundColor: modalityColor[device.modality] }}
          title={device.modality}
        >
          {modalityShort[device.modality]}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={`/devices/${device.id}`}
              viewTransition
              className="text-sm font-bold text-petrol-950 hover:text-petrol-600"
            >
              {device.name}
            </Link>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${sm.bg} ${sm.text}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${sm.dot}`} />
              {sm.label}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">{job.note}</p>
          <div className="mt-0.5 text-[11px] text-slate-400">
            {serviceTypeLabel[job.type]} · {formatDate(job.scheduledDate)} ·{" "}
            {job.technician}
          </div>
        </div>
        <div className="shrink-0">
          {job.status === "scheduled" && (
            <button
              onClick={() => startMaintenance(job.id)}
              className="inline-flex items-center gap-1.5 rounded-full border border-mist-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-petrol-50 hover:text-petrol-700"
            >
              <Play className="h-3.5 w-3.5" />
              Spustiť
            </button>
          )}
          {job.status === "in-progress" && (
            <button
              onClick={() => completeMaintenance(job.id)}
              className="inline-flex items-center gap-1.5 rounded-full bg-success-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-success-700"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              Dokončiť
            </button>
          )}
          {job.status === "completed" && (
            <span className="text-xs font-semibold text-success-600">Hotovo</span>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Akčný riadok */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="grid flex-1 grid-cols-3 gap-3">
          <div className="card card-hover rounded-2xl p-3.5">
            <div className="tnum text-2xl font-extrabold tracking-tight text-accent-600">
              {countBy("in-progress")}
            </div>
            <div className="text-xs font-medium text-slate-500">Prebieha</div>
          </div>
          <div className="card card-hover rounded-2xl p-3.5">
            <div className="tnum text-2xl font-extrabold tracking-tight text-petrol-950">
              {countBy("scheduled")}
            </div>
            <div className="text-xs font-medium text-slate-500">Naplánované</div>
          </div>
          <div className="card card-hover rounded-2xl p-3.5">
            <div className="tnum text-2xl font-extrabold tracking-tight text-success-600">
              {countBy("completed")}
            </div>
            <div className="text-xs font-medium text-slate-500">Dokončené</div>
          </div>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full bg-petrol-500 px-4 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(0,153,153,0.8)] hover:bg-petrol-600"
        >
          <CalendarPlus className="h-4 w-4" />
          Naplánovať servis
        </button>
      </div>

      {/* Timeline najbližších 14 dní */}
      <section className="card rounded-2xl p-4 lg:p-5">
        <h2 className="text-sm font-bold text-petrol-950">
          Najbližších 14 dní
        </h2>
        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
          {timeline.map((d, i) => (
            <div
              key={d.iso}
              className={`flex min-w-[58px] flex-1 flex-col items-center rounded-xl border px-2 py-2 ${
                d.count > 0
                  ? "border-petrol-200 bg-petrol-50"
                  : "border-mist-100 bg-mist-50"
              } ${i === 0 ? "ring-1 ring-petrol-300" : ""}`}
            >
              <span
                className={`text-[10px] font-semibold uppercase ${
                  d.count > 0 ? "text-petrol-600" : "text-slate-400"
                }`}
              >
                {i === 0 ? "Dnes" : `${d.day}. ${d.month}.`}
              </span>
              <span
                className={`tnum mt-1 text-sm font-bold ${
                  d.count > 0 ? "text-petrol-700" : "text-mist-300"
                }`}
              >
                {d.count > 0 ? d.count : "—"}
              </span>
              <span className="text-[9px] text-petrol-500">
                {d.count > 0 ? "servis" : ""}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Zoznam servisov */}
      <section className="card overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center gap-3 border-b border-mist-100 px-4 py-3 lg:px-5">
          <h2 className="text-sm font-bold text-petrol-950">
            Plán servisov
          </h2>
          <span className="tnum rounded-full bg-petrol-50 px-2 py-0.5 text-xs font-bold text-petrol-700">
            {jobsForList.length}
          </span>
          <div className="ml-auto flex flex-wrap gap-1.5">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  filter === f.key
                    ? "bg-petrol-500 text-white shadow-[0_6px_14px_-6px_rgba(0,153,153,0.7)]"
                    : "bg-mist-100 text-slate-500 hover:bg-mist-200 hover:text-petrol-900"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className="divide-y divide-mist-100">
          {jobsForList.map(renderJob)}
          {jobsForList.length === 0 && (
            <EmptyState
              icon={ClipboardList}
              title="Žiadne servisy"
              hint="Pre tento filter alebo pracovisko nie je naplánovaná údržba."
            />
          )}
        </div>
      </section>

      <ScheduleMaintenanceModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
