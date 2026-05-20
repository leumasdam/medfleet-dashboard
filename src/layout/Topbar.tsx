import { useLocation, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, Menu } from "lucide-react";
import { sites, type Site } from "../data";
import { useStore } from "../store";

// Popis stránky podľa cesty — pre záhlavie.
const pageTitle: Record<string, { title: string; subtitle: string }> = {
  "/": {
    title: "Prehľad prevádzky",
    subtitle: "Stav fleetu zobrazovacích zariadení v reálnom čase",
  },
  "/devices": {
    title: "Zariadenia",
    subtitle: "Kompletný fleet a stav jednotlivých prístrojov",
  },
  "/alerts": {
    title: "Alerty",
    subtitle: "Prevádzkové udalosti a ich riešenie",
  },
  "/maintenance": {
    title: "Údržba",
    subtitle: "Plán servisov a preventívnych prehliadok",
  },
  "/reports": {
    title: "Reporty",
    subtitle: "Súhrny výkonu a vyťaženia fleetu",
  },
  "/settings": {
    title: "Nastavenia",
    subtitle: "Predvoľby dashboardu a notifikácií",
  },
};

interface TopbarProps {
  onMenuClick: () => void;
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const site = useStore((s) => s.selectedSite);
  const setSite = useStore((s) => s.setSite);
  const activeAlerts = useStore((s) =>
    s.alerts.filter((a) => a.status === "active").length,
  );

  const key = pathname.startsWith("/devices/") ? "/devices" : pathname;
  const meta = pageTitle[key] ?? pageTitle["/"];

  return (
    <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 lg:gap-4 lg:px-8">
      <button
        onClick={onMenuClick}
        className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 lg:hidden"
        aria-label="Otvoriť menu"
      >
        <Menu className="h-[18px] w-[18px]" />
      </button>

      <div className="min-w-0">
        <h1 className="truncate text-base font-semibold text-slate-900">
          {meta.title}
        </h1>
        <p className="hidden truncate text-xs text-slate-400 sm:block">
          {meta.subtitle}
        </p>
      </div>

      {/* Výber pracoviska — filtruje dáta naprieč celou aplikáciou */}
      <div className="relative ml-auto">
        <select
          value={site}
          onChange={(e) => setSite(e.target.value as Site)}
          className="max-w-[150px] appearance-none truncate rounded-lg border border-slate-200 bg-white py-2 pl-3 pr-8 text-sm font-medium text-slate-700 hover:border-slate-300 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-100 sm:max-w-none"
        >
          {sites.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      </div>

      <button
        onClick={() => navigate("/alerts")}
        className="relative grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
        aria-label="Alerty"
      >
        <Bell className="h-[18px] w-[18px]" />
        {activeAlerts > 0 && (
          <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-semibold text-white">
            {activeAlerts}
          </span>
        )}
      </button>

      <div className="flex shrink-0 items-center gap-2.5">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 text-xs font-semibold text-white">
          SK
        </div>
        <div className="hidden leading-tight md:block">
          <div className="text-sm font-medium text-slate-800">Samo K.</div>
          <div className="text-[11px] text-slate-400">Biomed. inžinier</div>
        </div>
      </div>
    </header>
  );
}
