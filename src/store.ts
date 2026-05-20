import { create } from "zustand";
import {
  seedAlerts,
  seedDevices,
  seedMaintenance,
  type Site,
} from "./data";
import type {
  Alert,
  Device,
  MaintenanceJob,
  ServiceType,
  Toast,
  ToastKind,
} from "./types";

// Kto je prihlásený — používa sa pri kvitovaní alertov a plánovaní servisu.
const CURRENT_USER = "Samo K.";

interface NewMaintenance {
  deviceId: string;
  type: ServiceType;
  scheduledDate: string;
  technician: string;
  note: string;
}

interface AppState {
  devices: Device[];
  alerts: Alert[];
  maintenance: MaintenanceJob[];
  selectedSite: Site;
  toasts: Toast[];

  setSite: (site: Site) => void;
  acknowledgeAlert: (id: string) => void;
  reopenAlert: (id: string) => void;
  scheduleMaintenance: (job: NewMaintenance) => void;
  startMaintenance: (id: string) => void;
  completeMaintenance: (id: string) => void;
  pushToast: (kind: ToastKind, message: string) => void;
  dismissToast: (id: string) => void;
}

export const useStore = create<AppState>((set, get) => ({
  devices: seedDevices,
  alerts: seedAlerts,
  maintenance: seedMaintenance,
  selectedSite: "Všetky pracoviská",
  toasts: [],

  setSite: (site) => set({ selectedSite: site }),

  // Kvitovanie alertu — presun do "vyriešené", prejaví sa v KPI aj odznakoch.
  acknowledgeAlert: (id) => {
    const alert = get().alerts.find((a) => a.id === id);
    set((s) => ({
      alerts: s.alerts.map((a) =>
        a.id === id
          ? { ...a, status: "resolved", resolvedBy: CURRENT_USER }
          : a,
      ),
    }));
    if (alert) {
      get().pushToast("success", `Alert pre ${alert.deviceName} vyriešený.`);
    }
  },

  reopenAlert: (id) =>
    set((s) => ({
      alerts: s.alerts.map((a) =>
        a.id === id ? { ...a, status: "active", resolvedBy: undefined } : a,
      ),
    })),

  // Naplánovanie servisu — pridá job a (ak je na dnes) prepne stav zariadenia.
  scheduleMaintenance: (job) => {
    const today = new Date().toISOString().slice(0, 10);
    const isToday = job.scheduledDate <= today;
    const newJob: MaintenanceJob = {
      id: crypto.randomUUID(),
      deviceId: job.deviceId,
      type: job.type,
      status: isToday ? "in-progress" : "scheduled",
      scheduledDate: job.scheduledDate,
      technician: job.technician,
      note: job.note,
    };
    set((s) => ({
      maintenance: [newJob, ...s.maintenance],
      devices: isToday
        ? s.devices.map((d) =>
            d.id === job.deviceId
              ? { ...d, status: "maintenance", utilization: 0, examsToday: 0 }
              : d,
          )
        : s.devices,
    }));
    const device = get().devices.find((d) => d.id === job.deviceId);
    get().pushToast(
      "success",
      `Servis naplánovaný — ${device?.name ?? job.deviceId}.`,
    );
  },

  // Spustenie naplánovaného servisu — zariadenie ide do stavu "servis".
  startMaintenance: (id) => {
    const job = get().maintenance.find((m) => m.id === id);
    set((s) => ({
      maintenance: s.maintenance.map((m) =>
        m.id === id ? { ...m, status: "in-progress" } : m,
      ),
      devices: job
        ? s.devices.map((d) =>
            d.id === job.deviceId
              ? { ...d, status: "maintenance", utilization: 0, examsToday: 0 }
              : d,
          )
        : s.devices,
    }));
  },

  // Dokončenie servisu — zariadenie sa vráti do prevádzky.
  completeMaintenance: (id) => {
    const job = get().maintenance.find((m) => m.id === id);
    set((s) => ({
      maintenance: s.maintenance.map((m) =>
        m.id === id ? { ...m, status: "completed" } : m,
      ),
      devices: job
        ? s.devices.map((d) =>
            d.id === job.deviceId ? { ...d, status: "operational" } : d,
          )
        : s.devices,
    }));
    const device = get().devices.find((d) => d.id === job?.deviceId);
    get().pushToast(
      "success",
      `Servis dokončený — ${device?.name ?? ""} späť v prevádzke.`,
    );
  },

  pushToast: (kind, message) => {
    const id = crypto.randomUUID();
    set((s) => ({ toasts: [...s.toasts, { id, kind, message }] }));
    setTimeout(() => get().dismissToast(id), 3800);
  },

  dismissToast: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

// --- Selektory: filtrovanie podľa zvoleného pracoviska -----------------------

export function filterBySite<T extends { site: string }>(
  items: T[],
  site: Site,
): T[] {
  return site === "Všetky pracoviská"
    ? items
    : items.filter((i) => i.site === site);
}
