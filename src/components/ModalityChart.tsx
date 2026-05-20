import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ModalityStat } from "../types";
import { modalityColor } from "../ui";

interface ModalityChartProps {
  data: ModalityStat[];
}

interface TooltipPayload {
  active?: boolean;
  payload?: { payload: ModalityStat }[];
}

function ChartTooltip({ active, payload }: TooltipPayload) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm">
      <div className="font-semibold text-slate-700">{p.modality}</div>
      <div className="mt-1 text-slate-500">
        Vyšetrenia dnes: <span className="font-semibold">{p.exams}</span>
      </div>
      <div className="text-slate-500">
        Zariadenia: <span className="font-semibold">{p.devices}</span>
      </div>
    </div>
  );
}

export default function ModalityChart({ data }: ModalityChartProps) {
  const total = data.reduce((sum, d) => sum + d.exams, 0);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Vyšetrenia podľa modality
          </h2>
          <p className="text-xs text-slate-400">Dnešný deň</p>
        </div>
        <div className="text-right">
          <div className="text-xl font-semibold text-slate-900">{total}</div>
          <div className="text-xs text-slate-400">spolu</div>
        </div>
      </div>

      <div className="mt-3 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 6, bottom: 0, left: -24 }}>
            <XAxis
              dataKey="modality"
              tick={{ fontSize: 11, fill: "#94a3b8" }}
              tickLine={false}
              axisLine={{ stroke: "#e2e8f0" }}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#94a3b8" }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{ fill: "#f8fafc" }}
            />
            <Bar dataKey="exams" radius={[4, 4, 0, 0]} maxBarSize={44}>
              {data.map((d) => (
                <Cell key={d.modality} fill={modalityColor[d.modality]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
