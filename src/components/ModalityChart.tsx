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
    <div className="rounded-xl border border-mist-200 bg-white px-3 py-2 text-xs shadow-[0_12px_32px_-12px_rgba(15,58,63,0.35)]">
      <div className="font-bold text-petrol-950">{p.modality}</div>
      <div className="tnum mt-1 text-slate-500">
        Vyšetrenia dnes: <span className="font-bold text-petrol-700">{p.exams}</span>
      </div>
      <div className="tnum text-slate-500">
        Zariadenia: <span className="font-bold text-petrol-700">{p.devices}</span>
      </div>
    </div>
  );
}

export default function ModalityChart({ data }: ModalityChartProps) {
  const total = data.reduce((sum, d) => sum + d.exams, 0);

  return (
    <section className="card rounded-2xl p-4 lg:p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-petrol-950">
            Vyšetrenia podľa modality
          </h2>
          <p className="text-xs text-slate-500">Dnešný deň</p>
        </div>
        <div className="text-right">
          <div className="tnum text-2xl font-extrabold tracking-tight text-petrol-600">
            {total}
          </div>
          <div className="text-xs text-slate-500">spolu</div>
        </div>
      </div>

      <div className="mt-3 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 6, bottom: 0, left: -24 }}>
            <XAxis
              dataKey="modality"
              tick={{ fontSize: 11, fill: "#7d9699" }}
              tickLine={false}
              axisLine={{ stroke: "#dce8e8" }}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#7d9699" }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{ fill: "rgba(0,153,153,0.07)" }}
            />
            <Bar dataKey="exams" radius={[6, 6, 0, 0]} maxBarSize={44}>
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
