import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface KpiCardProps {
  label: string;
  value: string;
  unit?: string;
  hint: string;
  icon: LucideIcon;
  accent: string; // tailwind text-* + bg-* triedy pre ikonový chip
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
    <div className="card card-hover rounded-2xl p-4 lg:p-5">
      <div className="flex items-start justify-between gap-2">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        {/* Ikonový chip — farba prichádza zo stránky (petrol / orange). */}
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${accent}`}
        >
          <Icon className="h-[19px] w-[19px]" strokeWidth={2.2} />
        </span>
      </div>

      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="tnum text-4xl font-extrabold tracking-tight text-petrol-950">
          {value}
        </span>
        {unit && (
          <span className="tnum text-base font-semibold text-slate-400">
            {unit}
          </span>
        )}
      </div>

      <div className="mt-2.5 flex items-center gap-2">
        {hasTrend && (
          <span
            className={`tnum inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-bold ${
              good
                ? "bg-success-50 text-success-700"
                : "bg-danger-50 text-danger-700"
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
        <span className="text-xs text-slate-500">{hint}</span>
      </div>
    </div>
  );
}
