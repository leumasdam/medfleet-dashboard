import { useMemo } from "react";
import {
  CheckCircle2,
  CircleSlash,
  MonitorSmartphone,
  Wrench,
} from "lucide-react";
import DeviceTable from "../components/DeviceTable";
import { filterBySite, useStore } from "../store";
import type { DeviceStatus } from "../types";

interface SummaryCardProps {
  label: string;
  value: number;
  icon: typeof MonitorSmartphone;
  color: string;
}

function SummaryCard({ label, value, icon: Icon, color }: SummaryCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
      <div className={`grid h-10 w-10 place-items-center rounded-lg ${color}`}>
        <Icon className="h-5 w-5" strokeWidth={2} />
      </div>
      <div>
        <div className="text-xl font-semibold text-slate-900">{value}</div>
        <div className="text-xs text-slate-500">{label}</div>
      </div>
    </div>
  );
}

export default function DevicesPage() {
  const site = useStore((s) => s.selectedSite);
  const allDevices = useStore((s) => s.devices);
  const devices = useMemo(
    () => filterBySite(allDevices, site),
    [allDevices, site],
  );

  const count = (status: DeviceStatus) =>
    devices.filter((d) => d.status === status).length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <SummaryCard
          label="Zariadení celkom"
          value={devices.length}
          icon={MonitorSmartphone}
          color="bg-slate-100 text-slate-600"
        />
        <SummaryCard
          label="V prevádzke"
          value={count("operational") + count("in-use")}
          icon={CheckCircle2}
          color="bg-emerald-50 text-emerald-600"
        />
        <SummaryCard
          label="V servise"
          value={count("maintenance")}
          icon={Wrench}
          color="bg-amber-50 text-amber-600"
        />
        <SummaryCard
          label="Mimo prevádzky"
          value={count("offline")}
          icon={CircleSlash}
          color="bg-rose-50 text-rose-600"
        />
      </div>

      <DeviceTable devices={devices} showSearch />

      <p className="text-xs text-slate-400">
        Klikni na zariadenie pre detail — históriu vyťaženia, servisné záznamy
        a súvisiace alerty.
      </p>
    </div>
  );
}
