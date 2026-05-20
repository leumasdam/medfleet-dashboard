import { Check, Info, ShieldAlert, ShieldCheck, TriangleAlert } from "lucide-react";
import { Link } from "react-router-dom";
import type { Alert, AlertSeverity } from "../types";
import { formatAgo, severityMeta } from "../ui";
import { useStore } from "../store";
import EmptyState from "./EmptyState";

interface AlertsPanelProps {
  alerts: Alert[];
  limit?: number;
}

const severityIcon: Record<AlertSeverity, typeof Info> = {
  critical: ShieldAlert,
  warning: TriangleAlert,
  info: Info,
};

// Kompaktný panel aktívnych alertov pre Prehľad — s rýchlym kvitovaním.
export default function AlertsPanel({ alerts, limit = 5 }: AlertsPanelProps) {
  const acknowledge = useStore((s) => s.acknowledgeAlert);
  const shown = alerts.slice(0, limit);
  const criticalCount = alerts.filter((a) => a.severity === "critical").length;

  return (
    <section className="flex h-full flex-col rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-900">Aktívne alerty</h2>
        {criticalCount > 0 && (
          <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-xs font-semibold text-rose-700">
            {criticalCount} kritické
          </span>
        )}
        <Link
          to="/alerts"
          className="ml-auto text-xs font-medium text-teal-600 hover:text-teal-700"
        >
          Všetky
        </Link>
      </div>

      <div className="flex flex-1 flex-col divide-y divide-slate-50">
        {shown.map((a) => {
          const meta = severityMeta[a.severity];
          const Icon = severityIcon[a.severity];
          return (
            <div key={a.id} className="group flex gap-3 px-4 py-3">
              <div
                className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${meta.bg} ${meta.border}`}
              >
                <Icon className={`h-4 w-4 ${meta.text}`} strokeWidth={2.2} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <Link
                    to={`/devices/${a.deviceId}`}
                    className="truncate text-sm font-medium text-slate-800 hover:text-teal-700"
                  >
                    {a.deviceName}
                  </Link>
                  <span className="shrink-0 text-[11px] text-slate-400">
                    {formatAgo(a.minutesAgo)}
                  </span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                  {a.message}
                </p>
                <div className="mt-1.5 flex items-center gap-2">
                  <span className="text-[11px] text-slate-400">{a.site}</span>
                  <button
                    onClick={() => acknowledge(a.id)}
                    className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                  >
                    <Check className="h-3 w-3" />
                    Vyriešiť
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {shown.length === 0 && (
          <EmptyState
            icon={ShieldCheck}
            title="Žiadne aktívne alerty"
            hint="Fleet je momentálne bez otvorených udalostí."
          />
        )}
      </div>
    </section>
  );
}
