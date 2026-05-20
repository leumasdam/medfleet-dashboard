import { Info, ShieldAlert, TriangleAlert } from "lucide-react";
import type { Alert, AlertSeverity } from "../types";
import { formatAgo, severityMeta } from "../ui";

interface AlertsPanelProps {
  alerts: Alert[];
}

const severityIcon: Record<AlertSeverity, typeof Info> = {
  critical: ShieldAlert,
  warning: TriangleAlert,
  info: Info,
};

export default function AlertsPanel({ alerts }: AlertsPanelProps) {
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
        <button className="ml-auto text-xs font-medium text-teal-600 hover:text-teal-700">
          Všetky
        </button>
      </div>

      <div className="flex flex-col divide-y divide-slate-50 overflow-y-auto">
        {alerts.map((a) => {
          const meta = severityMeta[a.severity];
          const Icon = severityIcon[a.severity];
          return (
            <div key={a.id} className="flex gap-3 px-4 py-3">
              <div
                className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${meta.bg} ${meta.border}`}
              >
                <Icon className={`h-4 w-4 ${meta.text}`} strokeWidth={2.2} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium text-slate-800">
                    {a.deviceName}
                  </span>
                  <span className="shrink-0 text-[11px] text-slate-400">
                    {formatAgo(a.minutesAgo)}
                  </span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                  {a.message}
                </p>
                <span className="mt-1 inline-block text-[11px] text-slate-400">
                  {a.site}
                </span>
              </div>
            </div>
          );
        })}
        {alerts.length === 0 && (
          <div className="px-4 py-10 text-center text-sm text-slate-400">
            Žiadne aktívne alerty pre toto pracovisko.
          </div>
        )}
      </div>
    </section>
  );
}
