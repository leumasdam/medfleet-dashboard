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
    dot: "bg-success-600",
    text: "text-success-700",
    bg: "bg-success-50",
  },
  "in-use": {
    label: "Vyšetrenie",
    dot: "bg-petrol-500",
    text: "text-petrol-700",
    bg: "bg-petrol-50",
  },
  maintenance: {
    label: "Servis",
    dot: "bg-accent",
    text: "text-accent-700",
    bg: "bg-accent-50",
  },
  offline: {
    label: "Mimo prevádzky",
    dot: "bg-danger-600",
    text: "text-danger-700",
    bg: "bg-danger-50",
  },
};

export const severityMeta: Record<
  AlertSeverity,
  { label: string; text: string; bg: string; border: string }
> = {
  critical: {
    label: "Kritické",
    text: "text-danger-700",
    bg: "bg-danger-50",
    border: "border-danger-100",
  },
  warning: {
    label: "Upozornenie",
    text: "text-accent-700",
    bg: "bg-accent-50",
    border: "border-accent-100",
  },
  info: {
    label: "Info",
    text: "text-petrol-700",
    bg: "bg-petrol-50",
    border: "border-petrol-100",
  },
};

export const maintenanceStatusMeta: Record<
  MaintenanceStatus,
  { label: string; text: string; bg: string; dot: string }
> = {
  scheduled: {
    label: "Naplánované",
    text: "text-petrol-800",
    bg: "bg-mist-100",
    dot: "bg-petrol-300",
  },
  "in-progress": {
    label: "Prebieha",
    text: "text-accent-700",
    bg: "bg-accent-50",
    dot: "bg-accent",
  },
  completed: {
    label: "Dokončené",
    text: "text-success-700",
    bg: "bg-success-50",
    dot: "bg-success-600",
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
// Disciplinovaná kategorická paleta: petrolejová rodina + jedna teplá výnimka.
export const modalityColor: Record<Modality, string> = {
  CT: "#009999",
  MRI: "#0f3a3f",
  "X-Ray": "#4a8d93",
  Ultrasound: "#ec6602",
  Mammography: "#9d4a72",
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
