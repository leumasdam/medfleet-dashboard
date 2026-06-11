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
    <div className="rounded-xl border border-mist-200 bg-white px-3 py-2 text-xs shadow-[0_12px_32px_-12px_rgba(15,58,63,0.35)]">
      <div className="font-bold text-petrol-950">{p.date}</div>
      <div className="tnum mt-1 text-petrol-600">
        Vyťaženie: <span className="font-bold">{p.utilization}%</span>
      </div>
      <div className="tnum text-slate-500">
        Vyšetrenia: <span className="font-bold">{p.exams}</span>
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
    <section className="card rounded-2xl p-4 lg:p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-petrol-950">{title}</h2>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>
        <div className="text-right">
          <div className="tnum text-2xl font-extrabold tracking-tight text-petrol-600">
            {avg}%
          </div>
          <div className="text-xs text-slate-500">priemer</div>
        </div>
      </div>

      <div className="mt-3 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 6, right: 6, bottom: 0, left: -22 }}>
            <defs>
              <linearGradient id="utilFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#009999" stopOpacity={0.22} />
                <stop offset="100%" stopColor="#009999" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e7efef" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "#7d9699" }}
              tickLine={false}
              axisLine={{ stroke: "#dce8e8" }}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#7d9699" }}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{ stroke: "#a8d9d9", strokeDasharray: 4 }}
            />
            <Area
              type="monotone"
              dataKey="utilization"
              stroke="#009999"
              strokeWidth={2.4}
              fill="url(#utilFill)"
              dot={false}
              activeDot={{ r: 4, fill: "#009999", stroke: "#ffffff", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
