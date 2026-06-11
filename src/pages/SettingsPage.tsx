import { useState } from "react";
import { Save } from "lucide-react";
import { sites, type Site } from "../data";
import { useStore } from "../store";

// Prepínač zap/vyp.
function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        checked ? "bg-petrol-500" : "bg-mist-300"
      }`}
      aria-pressed={checked}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
          checked ? "left-[22px]" : "left-0.5"
        }`}
      />
    </button>
  );
}

function SettingRow({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 px-4 py-3.5 lg:px-5">
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold text-petrol-950">{title}</div>
        <div className="text-xs text-slate-500">{description}</div>
      </div>
      {children}
    </div>
  );
}

const panelClass = "card overflow-hidden rounded-2xl";
const headClass =
  "border-b border-mist-100 px-4 py-3 text-sm font-bold text-petrol-950 lg:px-5";

export default function SettingsPage() {
  const site = useStore((s) => s.selectedSite);
  const setSite = useStore((s) => s.setSite);
  const pushToast = useStore((s) => s.pushToast);

  const [criticalAlerts, setCriticalAlerts] = useState(true);
  const [maintenanceAlerts, setMaintenanceAlerts] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [compact, setCompact] = useState(false);

  return (
    <div className="max-w-2xl space-y-4">
      {/* Profil */}
      <section className={panelClass}>
        <div className={headClass}>Profil</div>
        <div className="flex items-center gap-4 px-4 py-4 lg:px-5">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-petrol-500 to-petrol-800 text-base font-bold text-white">
            SK
          </div>
          <div>
            <div className="text-sm font-bold text-petrol-950">Samo K.</div>
            <div className="text-xs text-slate-500">
              Biomedicínsky inžinier · MedFleet Operations
            </div>
            <div className="text-xs text-slate-400">damnwern@gmail.com</div>
          </div>
        </div>
      </section>

      {/* Predvoľby */}
      <section className={panelClass}>
        <div className={headClass}>Predvoľby dashboardu</div>
        <div className="divide-y divide-mist-100">
          <SettingRow
            title="Predvolené pracovisko"
            description="Pracovisko zobrazené po otvorení dashboardu"
          >
            <select
              value={site}
              onChange={(e) => setSite(e.target.value as Site)}
              className="rounded-full border border-mist-200 bg-white px-3 py-1.5 text-sm font-medium text-petrol-900 focus:border-petrol-300 focus:outline-none focus:ring-2 focus:ring-petrol-500/25"
            >
              {sites.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </SettingRow>
          <SettingRow
            title="Automatické obnovovanie"
            description="Priebežná aktualizácia dát fleetu"
          >
            <Toggle checked={autoRefresh} onChange={setAutoRefresh} />
          </SettingRow>
          <SettingRow
            title="Kompaktné zobrazenie"
            description="Menšie rozostupy v tabuľkách"
          >
            <Toggle checked={compact} onChange={setCompact} />
          </SettingRow>
        </div>
      </section>

      {/* Notifikácie */}
      <section className={panelClass}>
        <div className={headClass}>Notifikácie</div>
        <div className="divide-y divide-mist-100">
          <SettingRow
            title="Kritické alerty"
            description="Okamžité upozornenie na kritické udalosti"
          >
            <Toggle checked={criticalAlerts} onChange={setCriticalAlerts} />
          </SettingRow>
          <SettingRow
            title="Plánovaná údržba"
            description="Pripomienky pred naplánovaným servisom"
          >
            <Toggle
              checked={maintenanceAlerts}
              onChange={setMaintenanceAlerts}
            />
          </SettingRow>
          <SettingRow
            title="Týždenný report"
            description="Súhrn výkonu fleetu e-mailom každý pondelok"
          >
            <Toggle checked={weeklyReport} onChange={setWeeklyReport} />
          </SettingRow>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          onClick={() => pushToast("success", "Nastavenia boli uložené.")}
          className="inline-flex items-center gap-1.5 rounded-full bg-petrol-500 px-4 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(0,153,153,0.8)] hover:bg-petrol-600"
        >
          <Save className="h-4 w-4" />
          Uložiť zmeny
        </button>
      </div>
    </div>
  );
}
