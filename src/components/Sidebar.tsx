import {
  Activity,
  CalendarClock,
  LayoutDashboard,
  LifeBuoy,
  MonitorSmartphone,
  Settings,
  TriangleAlert,
} from "lucide-react";

interface NavItem {
  label: string;
  icon: typeof LayoutDashboard;
  badge?: number;
}

// Iba "Prehľad" je v tomto prototype funkčný — ostatné položky tvoria
// vierohodný kontext produktu (rovnako ako v reálnom dashboarde).
const navItems: NavItem[] = [
  { label: "Prehľad", icon: LayoutDashboard },
  { label: "Zariadenia", icon: MonitorSmartphone },
  { label: "Alerty", icon: TriangleAlert, badge: 2 },
  { label: "Údržba", icon: CalendarClock },
  { label: "Reporty", icon: Activity },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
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
        {navItems.map((item, i) => {
          const active = i === 0;
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                active
                  ? "bg-teal-50 font-semibold text-teal-700"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
              <span>{item.label}</span>
              {item.badge && (
                <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[11px] font-semibold text-white">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-0.5 border-t border-slate-100 px-3 py-3">
        <button className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
          <Settings className="h-[18px] w-[18px]" strokeWidth={2} />
          Nastavenia
        </button>
        <button className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
          <LifeBuoy className="h-[18px] w-[18px]" strokeWidth={2} />
          Podpora
        </button>
      </div>
    </aside>
  );
}
