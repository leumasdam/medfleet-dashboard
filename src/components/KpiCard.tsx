import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface KpiCardProps {
  label: string;
  value: string;
  unit?: string;
  hint: string;
  icon: LucideIcon;
  accent: string; // tailwind text-* trieda pre ikonu
  // Trend: kladný = lepšie. Ak je trend o stave (napr. alerty), môže byť
  // "good" prevrátený cez invertTrend.
  trend?: number;
  trendLabel?: string;
  invertTrend?: boolean;
}

export default function KpiCard({
  label,
  value,
  unit,
  hint,
  icon: Icon,
  accent,
  trend,
  trendLabel,
  invertTrend = false,
}: KpiCardProps) {
  const hasTrend = typeof trend === "number";
  const up = (trend ?? 0) >= 0;
  const good = invertTrend ? !up : up;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between">
        <span className="text-sm text-slate-500">{label}</span>
        <Icon className={`h-[18px] w-[18px] ${accent}`} strokeWidth={2} />
      </div>

      <div className="mt-3 flex items-baseline gap-1">
        <span className="text-2xl font-semibold tracking-tight text-slate-900">
          {value}
        </span>
        {unit && <span className="text-sm text-slate-400">{unit}</span>}
      </div>

      <div className="mt-2 flex items-center gap-2">
        {hasTrend && (
          <span
            className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-semibold ${
              good ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
            }`}
          >
            {up ? (
              <ArrowUpRight className="h-3.5 w-3.5" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5" />
            )}
            {Math.abs(trend as number)}
            {trendLabel}
          </span>
        )}
        <span className="text-xs text-slate-400">{hint}</span>
      </div>
    </div>
  );
}
