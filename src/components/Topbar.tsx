import { Bell, ChevronDown, Search } from "lucide-react";
import { sites, type Site } from "../data";

interface TopbarProps {
  site: Site;
  onSiteChange: (site: Site) => void;
  alertCount: number;
}

export default function Topbar({ site, onSiteChange, alertCount }: TopbarProps) {
  return (
    <header className="flex items-center gap-4 border-b border-slate-200 bg-white px-5 py-3 lg:px-8">
      <div>
        <h1 className="text-base font-semibold text-slate-900">
          Prehľad prevádzky
        </h1>
        <p className="text-xs text-slate-400">
          Stav fleetu zobrazovacích zariadení v reálnom čase
        </p>
      </div>

      {/* Výber pracoviska — filtruje celý dashboard */}
      <div className="relative ml-auto">
        <select
          value={site}
          onChange={(e) => onSiteChange(e.target.value as Site)}
          className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3 pr-9 text-sm font-medium text-slate-700 hover:border-slate-300 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-100"
        >
          {sites.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      </div>

      <button className="hidden h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 sm:grid">
        <Search className="h-[18px] w-[18px]" />
      </button>

      <button className="relative grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50">
        <Bell className="h-[18px] w-[18px]" />
        {alertCount > 0 && (
          <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-semibold text-white">
            {alertCount}
          </span>
        )}
      </button>

      <div className="flex items-center gap-2.5">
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
