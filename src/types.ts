// Doménové typy pre MedFleet — monitoring zobrazovacích zariadení.

export type Modality =
  | "CT"
  | "MRI"
  | "X-Ray"
  | "Ultrasound"
  | "Mammography";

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
  lastService: string; // ISO dátum
}

export type AlertSeverity = "critical" | "warning" | "info";

export interface Alert {
  id: string;
  severity: AlertSeverity;
  deviceName: string;
  site: string;
  message: string;
  minutesAgo: number;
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
