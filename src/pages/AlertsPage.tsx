import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  Info,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { filterBySite, useStore } from "../store";
import type { Alert, AlertSeverity } from "../types";
import { formatAgo, severityMeta } from "../ui";
import EmptyState from "../components/EmptyState";

const severityIcon: Record<AlertSeverity, typeof Info> = {
  critical: ShieldAlert,
  warning: TriangleAlert,
  info: Info,
};

type Tab = "active" | "resolved";
type SevFilter = "all" | AlertSeverity;

const sevFilters: { key: SevFilter; label: string }[] = [
  { key: "all", label: "Všetky" },
  { key: "critical", label: "Kritické" },
  { key: "warning", label: "Upozornenia" },
  { key: "info", label: "Info" },
];

function StatTile({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: string;
}) {
  return (
    <div className="card card-hover rounded-2xl p-4">
      <div className={`tnum text-3xl font-extrabold tracking-tight ${tone}`}>
        {value}
      </div>
      <div className="mt-0.5 text-xs font-medium text-slate-500">{label}</div>
    </div>
  );
}

export default function AlertsPage() {
  const site = useStore((s) => s.selectedSite);
  const allAlerts = useStore((s) => s.alerts);
  const acknowledge = useStore((s) => s.acknowledgeAlert);
  const reopen = useStore((s) => s.reopenAlert);

  const [tab, setTab] = useState<Tab>("active");
  const [sev, setSev] = useState<SevFilter>("all");

  const alerts = useMemo(
    () => filterBySite(allAlerts, site),
    [allAlerts, site],
  );

  const active = alerts.filter((a) => a.status === "active");
  const resolved = alerts.filter((a) => a.status === "resolved");

  const list = useMemo(() => {
    const base = tab === "active" ? active : resolved;
    return sev === "all" ? base : base.filter((a) => a.severity === sev);
  }, [tab, sev, active, resolved]);

  const renderRow = (a: Alert) => {
    const meta = severityMeta[a.severity];
    const Icon = severityIcon[a.severity];
    return (
      <div key={a.id} className="flex gap-3 px-4 py-3.5 lg:px-5">
        <div
          className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border ${meta.bg} ${meta.border}`}
        >
          <Icon className={`h-4 w-4 ${meta.text}`} strokeWidth={2.2} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={`/devices/${a.deviceId}`}
              viewTransition
              className="text-sm font-bold text-petrol-950 hover:text-petrol-600"
            >
              {a.deviceName}
            </Link>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${meta.bg} ${meta.text}`}
            >
              {meta.label}
            </span>
            <span className="text-[11px] text-slate-400">
              {formatAgo(a.minutesAgo)}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-600">{a.message}</p>
          <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-400">
            <span>{a.site}</span>
            {a.resolvedBy && (
              <span className="font-medium text-success-600">
                · vyriešil {a.resolvedBy}
              </span>
            )}
          </div>
        </div>
        <div className="flex shrink-0 items-start">
          {a.status === "active" ? (
            <button
              onClick={() => acknowledge(a.id)}
              className="inline-flex items-center gap-1.5 rounded-full bg-petrol-500 px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_8px_18px_-8px_rgba(0,153,153,0.8)] hover:bg-petrol-600"
            >
              <Check className="h-3.5 w-3.5" />
              Vyriešiť
            </button>
          ) : (
            <button
              onClick={() => reopen(a.id)}
              className="inline-flex items-center gap-1.5 rounded-full border border-mist-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-mist-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Znovu otvoriť
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile
          label="Aktívne alerty"
          value={active.length}
          tone="text-petrol-950"
        />
        <StatTile
          label="Kritické"
          value={active.filter((a) => a.severity === "critical").length}
          tone="text-danger-600"
        />
        <StatTile
          label="Upozornenia"
          value={active.filter((a) => a.severity === "warning").length}
          tone="text-accent-600"
        />
        <StatTile
          label="Vyriešené"
          value={resolved.length}
          tone="text-success-600"
        />
      </div>

      <section className="card overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center gap-3 border-b border-mist-100 px-4 py-3 lg:px-5">
          {/* Taby */}
          <div className="flex rounded-full bg-mist-100 p-0.5">
            <button
              onClick={() => setTab("active")}
              className={`tnum rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                tab === "active"
                  ? "bg-white text-petrol-900 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Aktívne ({active.length})
            </button>
            <button
              onClick={() => setTab("resolved")}
              className={`tnum rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                tab === "resolved"
                  ? "bg-white text-petrol-900 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Vyriešené ({resolved.length})
            </button>
          </div>

          {/* Filter závažnosti */}
          <div className="ml-auto flex flex-wrap gap-1.5">
            {sevFilters.map((f) => (
              <button
                key={f.key}
                onClick={() => setSev(f.key)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  sev === f.key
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
          {list.map(renderRow)}
          {list.length === 0 && (
            <EmptyState
              icon={ShieldCheck}
              title={
                tab === "active"
                  ? "Žiadne aktívne alerty"
                  : "Žiadne vyriešené alerty"
              }
              hint="Skús zmeniť filter alebo výber pracoviska."
            />
          )}
        </div>
      </section>
    </div>
  );
}
