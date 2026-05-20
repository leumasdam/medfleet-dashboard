// Doménové typy pre MedFleet — monitoring zobrazovacích zariadení.

export type Modality = "CT" | "MRI" | "X-Ray" | "Ultrasound" | "Mammography";

// operational = pripravené, in-use = práve prebieha vyšetrenie,
// maintenance = plánovaný servis, offline = mimo prevádzky / porucha
export type DeviceStatus = "operational" | "in-use" | "maintenance" | "offline";

export interface Device {
  id: string;
  name: string;
  modality: Modality;
  site: string;
  room: string;
  status: DeviceStatus;
  utilization: number; // priemerné využitie za deň v %
  uptime: number; // dostupnosť za posledných 30 dní v %
  examsToday: number;
  examsWeek: number;
  installedYear: number;
  lastService: string; // ISO dátum
}

export type AlertSeverity = "critical" | "warning" | "info";
export type AlertStatus = "active" | "resolved";

export interface Alert {
  id: string;
  severity: AlertSeverity;
  status: AlertStatus;
  deviceId: string;
  deviceName: string;
  site: string;
  message: string;
  minutesAgo: number;
  resolvedBy?: string;
}

export interface UtilizationPoint {
  date: string; // skrátený label, napr. "6. 5."
  utilization: number;
  exams: number;
}

export interface ModalityStat {
  modality: Modality;
  exams: number;
  devices: number;
}

// Servisný záznam v histórii zariadenia.
export type ServiceType =
  | "preventive"
  | "corrective"
  | "calibration"
  | "inspection";

export interface ServiceRecord {
  id: string;
  deviceId: string;
  date: string; // ISO
  type: ServiceType;
  technician: string;
  summary: string;
}

// Naplánovaná alebo prebiehajúca údržba.
export type MaintenanceStatus = "scheduled" | "in-progress" | "completed";

export interface MaintenanceJob {
  id: string;
  deviceId: string;
  type: ServiceType;
  status: MaintenanceStatus;
  scheduledDate: string; // ISO
  technician: string;
  note: string;
}

// Toast notifikácia (feedback po akcii).
export type ToastKind = "success" | "info" | "error";

export interface Toast {
  id: string;
  kind: ToastKind;
  message: string;
}
