import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { UtilizationPoint } from "../types";

interface UtilizationChartProps {
  data: UtilizationPoint[];
  title?: string;
  subtitle?: string;
}

interface TooltipPayload {
  active?: boolean;
  payload?: { payload: UtilizationPoint }[];
}

function ChartTooltip({ active, payload }: TooltipPayload) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm">
      <div className="font-semibold text-slate-700">{p.date}</div>
      <div className="mt-1 text-teal-600">
        Vyťaženie: <span className="font-semibold">{p.utilization}%</span>
      </div>
      <div className="text-slate-500">
        Vyšetrenia: <span className="font-semibold">{p.exams}</span>
      </div>
    </div>
  );
}

export default function UtilizationChart({
  data,
  title = "Vyťaženie fleetu",
  subtitle = "Posledných 14 dní",
}: UtilizationChartProps) {
  const avg = Math.round(
    data.reduce((sum, d) => sum + d.utilization, 0) / data.length,
  );

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
          <p className="text-xs text-slate-400">{subtitle}</p>
        </div>
        <div className="text-right">
          <div className="text-xl font-semibold text-slate-900">{avg}%</div>
          <div className="text-xs text-slate-400">priemer</div>
        </div>
      </div>

      <div className="mt-3 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 6, right: 6, bottom: 0, left: -22 }}>
            <defs>
              <linearGradient id="utilFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0d9488" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#0d9488" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "#94a3b8" }}
              tickLine={false}
              axisLine={{ stroke: "#e2e8f0" }}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#94a3b8" }}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{ stroke: "#cbd5e1", strokeDasharray: 4 }}
            />
            <Area
              type="monotone"
              dataKey="utilization"
              stroke="#0d9488"
              strokeWidth={2.4}
              fill="url(#utilFill)"
              dot={false}
              activeDot={{ r: 4, fill: "#0d9488" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
