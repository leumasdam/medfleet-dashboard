import type {
  AlertSeverity,
  DeviceStatus,
  MaintenanceStatus,
  Modality,
  ServiceType,
} from "./types";

// Jedno miesto, kde žije význam stavov — komponenty len siahajú sem,
// aby farba a slovenský popis stavu boli všade konzistentné.

export const statusMeta: Record<
  DeviceStatus,
  { label: string; dot: string; text: string; bg: string }
> = {
  operational: {
    label: "Pripravené",
    dot: "bg-emerald-500",
    text: "text-emerald-700",
    bg: "bg-emerald-50",
  },
  "in-use": {
    label: "Vyšetrenie",
    dot: "bg-sky-500",
    text: "text-sky-700",
    bg: "bg-sky-50",
  },
  maintenance: {
    label: "Servis",
    dot: "bg-amber-500",
    text: "text-amber-700",
    bg: "bg-amber-50",
  },
  offline: {
    label: "Mimo prevádzky",
    dot: "bg-rose-500",
    text: "text-rose-700",
    bg: "bg-rose-50",
  },
};

export const severityMeta: Record<
  AlertSeverity,
  { label: string; text: string; bg: string; border: string }
> = {
  critical: {
    label: "Kritické",
    text: "text-rose-700",
    bg: "bg-rose-50",
    border: "border-rose-200",
  },
  warning: {
    label: "Upozornenie",
    text: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  info: {
    label: "Info",
    text: "text-slate-600",
    bg: "bg-slate-50",
    border: "border-slate-200",
  },
};

export const maintenanceStatusMeta: Record<
  MaintenanceStatus,
  { label: string; text: string; bg: string; dot: string }
> = {
  scheduled: {
    label: "Naplánované",
    text: "text-slate-600",
    bg: "bg-slate-100",
    dot: "bg-slate-400",
  },
  "in-progress": {
    label: "Prebieha",
    text: "text-amber-700",
    bg: "bg-amber-50",
    dot: "bg-amber-500",
  },
  completed: {
    label: "Dokončené",
    text: "text-emerald-700",
    bg: "bg-emerald-50",
    dot: "bg-emerald-500",
  },
};

export const serviceTypeLabel: Record<ServiceType, string> = {
  preventive: "Preventívna prehliadka",
  corrective: "Oprava poruchy",
  calibration: "Kalibrácia",
  inspection: "Inšpekcia",
};

// Krátky kód modality pre kompaktné farebné odznaky.
export const modalityShort: Record<Modality, string> = {
  CT: "CT",
  MRI: "MR",
  "X-Ray": "XR",
  Ultrasound: "US",
  Mammography: "MG",
};

// Farby modalít — používa ich graf aj odznaky pri zariadeniach.
export const modalityColor: Record<Modality, string> = {
  CT: "#0d9488",
  MRI: "#4f46e5",
  "X-Ray": "#0ea5e9",
  Ultrasound: "#d97706",
  Mammography: "#db2777",
};

export function formatAgo(minutes: number): string {
  if (minutes < 60) return `pred ${minutes} min`;
  const h = Math.floor(minutes / 60);
  if (h < 24) {
    const m = minutes % 60;
    return m === 0 ? `pred ${h} h` : `pred ${h} h ${m} min`;
  }
  const d = Math.floor(h / 24);
  return `pred ${d} ${d === 1 ? "dňom" : "dňami"}`;
}

// Dátum ISO -> slovenský formát "20. 5. 2026".
export function formatDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`;
}
