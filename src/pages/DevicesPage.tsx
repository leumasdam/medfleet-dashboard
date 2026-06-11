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
    <div className="card card-hover flex items-center gap-3 rounded-2xl p-4">
      <div className={`grid h-11 w-11 place-items-center rounded-xl ${color}`}>
        <Icon className="h-5 w-5" strokeWidth={2.2} />
      </div>
      <div>
        <div className="tnum text-2xl font-extrabold tracking-tight text-petrol-950">
          {value}
        </div>
        <div className="text-xs font-medium text-slate-500">{label}</div>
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
          color="bg-petrol-50 text-petrol-600"
        />
        <SummaryCard
          label="V prevádzke"
          value={count("operational") + count("in-use")}
          icon={CheckCircle2}
          color="bg-success-50 text-success-600"
        />
        <SummaryCard
          label="V servise"
          value={count("maintenance")}
          icon={Wrench}
          color="bg-accent-50 text-accent-600"
        />
        <SummaryCard
          label="Mimo prevádzky"
          value={count("offline")}
          icon={CircleSlash}
          color="bg-danger-50 text-danger-600"
        />
      </div>

      <DeviceTable devices={devices} showSearch />

      <p className="text-xs text-slate-500">
        Klikni na zariadenie pre detail — históriu vyťaženia, servisné záznamy
        a súvisiace alerty.
      </p>
    </div>
  );
}
