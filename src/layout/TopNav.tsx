import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Activity,
  Bell,
  CalendarClock,
  ChevronDown,
  Hospital,
  LayoutDashboard,
  Menu,
  MonitorSmartphone,
  Settings,
  TriangleAlert,
  X,
} from "lucide-react";
import { sites, type Site } from "../data";
import { useStore } from "../store";
import { setNavDirection } from "../lib/viewTransition";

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

const settingsItem: NavItem = {
  to: "/settings",
  label: "Nastavenia",
  icon: Settings,
};

// Dotted „spark" v duchu Siemens Healthineers loga.
function BrandMark() {
  return (
    <span className="relative grid h-9 w-9 shrink-0 place-items-center">
      <span className="absolute left-0 top-1 h-1.5 w-1.5 rounded-full bg-accent/50" />
      <span className="absolute left-1.5 top-0 h-2 w-2 rounded-full bg-accent/70" />
      <span className="absolute right-0 top-2.5 h-2.5 w-2.5 rounded-full bg-accent" />
      <span className="absolute bottom-1 left-1 h-2 w-2 rounded-full bg-accent/80" />
      <span className="absolute bottom-0 right-2 h-1.5 w-1.5 rounded-full bg-accent/60" />
    </span>
  );
}

// Názov aktuálnej sekcie pre topbar — odvodený z cesty.
function sectionTitle(pathname: string): string {
  if (pathname.startsWith("/devices")) return "Zariadenia";
  if (pathname.startsWith("/alerts")) return "Alerty";
  if (pathname.startsWith("/maintenance")) return "Údržba";
  if (pathname.startsWith("/reports")) return "Reporty";
  if (pathname.startsWith("/settings")) return "Nastavenia";
  return "Prehľad";
}

// Navigačný rám aplikácie: tmavý petrolejový sidebar (desktop)
// + svetlý topbar s výberom pracoviska. Na mobile sa sidebar
// skladá do topbaru s rozbaľovacím menu.
export default function TopNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const site = useStore((s) => s.selectedSite);
  const setSite = useStore((s) => s.setSite);
  const activeAlerts = useStore(
    (s) => s.alerts.filter((a) => a.status === "active").length,
  );
  const [menuOpen, setMenuOpen] = useState(false);

  const sideLinkClass = ({ isActive }: { isActive: boolean }) =>
    `group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? "bg-petrol-500 text-white shadow-[0_10px_24px_-12px_rgba(0,153,153,0.9)]"
        : "text-petrol-100/75 hover:bg-white/8 hover:text-white"
    }`;

  const renderSideLink = (item: NavItem) => {
    const Icon = item.icon;
    return (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.to === "/"}
        viewTransition
        onClick={() => setNavDirection(pathname, item.to)}
        className={sideLinkClass}
      >
        <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
        {item.label}
        {item.to === "/alerts" && activeAlerts > 0 && (
          <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1.5 text-[11px] font-bold tabular-nums text-white">
            {activeAlerts}
          </span>
        )}
      </NavLink>
    );
  };

  return (
    <>
      {/* ── Sidebar — desktop ─────────────────────────────────────────── */}
      <aside className="vt-nav sidebar fixed inset-y-0 left-0 z-40 hidden w-64 flex-col px-4 pb-5 pt-6 lg:flex">
        <NavLink
          to="/"
          onClick={() => setNavDirection(pathname, "/")}
          viewTransition
          className="flex shrink-0 items-center gap-2.5 px-1.5"
        >
          <BrandMark />
          <span className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight text-white">
              MedFleet
            </span>
            <span className="block text-[11px] font-medium text-petrol-200/70">
              Imaging Operations
            </span>
          </span>
        </NavLink>

        <nav className="mt-8 flex flex-col gap-1">
          <span className="px-3.5 pb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-petrol-200/45">
            Prevádzka
          </span>
          {navItems.map(renderSideLink)}
        </nav>

        <div className="mt-auto flex flex-col gap-1">
          {renderSideLink(settingsItem)}
          <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-white/6 px-3 py-2.5">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-petrol-500 text-xs font-bold text-white">
              SK
            </div>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-sm font-semibold text-white">
                Samo K.
              </div>
              <div className="truncate text-[11px] text-petrol-200/70">
                Biomed. inžinier
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Topbar ────────────────────────────────────────────────────── */}
      <header className="vt-topbar topbar sticky top-0 z-30 lg:pl-64">
        <div className="flex items-center gap-3 px-4 py-3 lg:px-8">
          {/* Brand — len mobil */}
          <NavLink
            to="/"
            onClick={() => setNavDirection(pathname, "/")}
            viewTransition
            className="flex shrink-0 items-center gap-2 lg:hidden"
          >
            <BrandMark />
            <span className="text-sm font-bold tracking-tight text-petrol-950">
              MedFleet
            </span>
          </NavLink>

          <h1 className="hidden text-lg font-bold tracking-tight text-petrol-950 lg:block">
            {sectionTitle(pathname)}
          </h1>

          {/* Pravá strana */}
          <div className="ml-auto flex items-center gap-2 lg:gap-3">
            <div className="relative hidden sm:block">
              <Hospital className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-petrol-600" />
              <select
                value={site}
                onChange={(e) => setSite(e.target.value as Site)}
                className="max-w-[210px] cursor-pointer appearance-none truncate rounded-full border border-mist-200 bg-white py-2 pl-9 pr-8 text-sm font-medium text-petrol-900 shadow-sm hover:border-mist-300 focus:outline-none focus:ring-2 focus:ring-petrol-500/30"
              >
                {sites.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-petrol-400" />
            </div>

            <button
              onClick={() => {
                setNavDirection(pathname, "/alerts");
                navigate("/alerts", { viewTransition: true });
              }}
              className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full border border-mist-200 bg-white text-petrol-700 shadow-sm hover:border-mist-300 hover:bg-petrol-50"
              aria-label="Alerty"
            >
              <Bell className="h-[18px] w-[18px]" />
              {activeAlerts > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {activeAlerts}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-mist-200 bg-white text-petrol-800 shadow-sm lg:hidden"
              aria-label="Menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="border-t border-mist-200 bg-white px-3 py-2 lg:hidden">
            <nav className="flex flex-col gap-1">
              {[...navItems, settingsItem].map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    viewTransition
                    onClick={() => {
                      setNavDirection(pathname, item.to);
                      setMenuOpen(false);
                    }}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-petrol-500 text-white"
                          : "text-petrol-900 hover:bg-petrol-50"
                      }`
                    }
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
                    {item.label}
                    {item.to === "/alerts" && activeAlerts > 0 && (
                      <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold text-white">
                        {activeAlerts}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
