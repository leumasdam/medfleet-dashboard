import { NavLink } from "react-router-dom";
import {
  Activity,
  CalendarClock,
  LayoutDashboard,
  LifeBuoy,
  MonitorSmartphone,
  Settings,
  TriangleAlert,
} from "lucide-react";
import { useStore } from "../store";

interface NavItem {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
}

const navItems: NavItem[] = [
  { to: "/", label: "Prehľad", icon: LayoutDashboard },
  { to: "/devices", label: "Zariadenia", icon: MonitorSmartphone },
  { to: "/alerts", label: "Alerty", icon: TriangleAlert },
  { to: "/maintenance", label: "Údržba", icon: CalendarClock },
  { to: "/reports", label: "Reporty", icon: Activity },
];

interface SidebarProps {
  onNavigate?: () => void;
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  // Odznak pri Alertoch sa odvíja od počtu aktívnych alertov v store.
  const activeAlerts = useStore((s) =>
    s.alerts.filter((a) => a.status === "active").length,
  );

  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center gap-2.5 px-6 py-5">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-teal-600 text-white">
          <Activity className="h-5 w-5" strokeWidth={2.4} />
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-slate-900">MedFleet</div>
          <div className="text-[11px] text-slate-400">Imaging Operations</div>
        </div>
      </div>

      <nav className="mt-2 flex flex-col gap-0.5 px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-teal-50 font-semibold text-teal-700"
                    : "text-slate-600 hover:bg-slate-50"
                }`
              }
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
              <span>{item.label}</span>
              {item.to === "/alerts" && activeAlerts > 0 && (
                <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[11px] font-semibold text-white">
                  {activeAlerts}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-0.5 border-t border-slate-100 px-3 py-3">
        <NavLink
          to="/settings"
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
              isActive
                ? "bg-teal-50 font-semibold text-teal-700"
                : "text-slate-600 hover:bg-slate-50"
            }`
          }
        >
          <Settings className="h-[18px] w-[18px]" strokeWidth={2} />
          Nastavenia
        </NavLink>
        <button className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
          <LifeBuoy className="h-[18px] w-[18px]" strokeWidth={2} />
          Podpora
        </button>
      </div>
    </aside>
  );
}
