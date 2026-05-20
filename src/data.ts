import type {
  Alert,
  Device,
  MaintenanceJob,
  ModalityStat,
  ServiceRecord,
  UtilizationPoint,
} from "./types";

// Sieť pracovísk — výber pracoviska filtruje celý dashboard.
export const sites = [
  "Všetky pracoviská",
  "Bratislava — Univerzitná",
  "Košice — Východ",
  "Žilina — Mestská",
  "Nitra — Fakultná",
] as const;

export type Site = (typeof sites)[number];

// ---------------------------------------------------------------------------
// Zariadenia (fleet). Mock dáta vyzerajú realisticky, aby bol dashboard
// použiteľný ako portfóliová ukážka aj bez napojenia na reálny backend.
// ---------------------------------------------------------------------------
export const seedDevices: Device[] = [
  {
    id: "CT-101",
    name: "Somatom Drive",
    modality: "CT",
    site: "Bratislava — Univerzitná",
    room: "Rádiológia A · 1.04",
    status: "in-use",
    utilization: 86,
    uptime: 99.4,
    examsToday: 31,
    examsWeek: 188,
    installedYear: 2021,
    lastService: "2026-04-22",
  },
  {
    id: "MR-204",
    name: "Magnetom Vida 3T",
    modality: "MRI",
    site: "Bratislava — Univerzitná",
    room: "Rádiológia A · 1.11",
    status: "in-use",
    utilization: 78,
    uptime: 98.1,
    examsToday: 18,
    examsWeek: 112,
    installedYear: 2020,
    lastService: "2026-03-30",
  },
  {
    id: "XR-330",
    name: "Ysio Max",
    modality: "X-Ray",
    site: "Bratislava — Univerzitná",
    room: "Urgentný príjem · 0.02",
    status: "operational",
    utilization: 64,
    uptime: 99.8,
    examsToday: 42,
    examsWeek: 271,
    installedYear: 2022,
    lastService: "2026-05-02",
  },
  {
    id: "MG-410",
    name: "Mammomat Revelation",
    modality: "Mammography",
    site: "Bratislava — Univerzitná",
    room: "Mamografický skríning · 2.06",
    status: "maintenance",
    utilization: 0,
    uptime: 96.3,
    examsToday: 0,
    examsWeek: 96,
    installedYear: 2019,
    lastService: "2026-05-19",
  },
  {
    id: "CT-118",
    name: "Somatom X.cite",
    modality: "CT",
    site: "Košice — Východ",
    room: "Rádiológia · 1.20",
    status: "operational",
    utilization: 71,
    uptime: 99.1,
    examsToday: 24,
    examsWeek: 161,
    installedYear: 2023,
    lastService: "2026-04-11",
  },
  {
    id: "MR-221",
    name: "Magnetom Sola 1.5T",
    modality: "MRI",
    site: "Košice — Východ",
    room: "Rádiológia · 1.22",
    status: "offline",
    utilization: 0,
    uptime: 91.7,
    examsToday: 4,
    examsWeek: 88,
    installedYear: 2018,
    lastService: "2026-02-18",
  },
  {
    id: "US-512",
    name: "Acuson Sequoia",
    modality: "Ultrasound",
    site: "Košice — Východ",
    room: "Interná ambulancia · 0.14",
    status: "in-use",
    utilization: 58,
    uptime: 99.9,
    examsToday: 27,
    examsWeek: 174,
    installedYear: 2022,
    lastService: "2026-04-28",
  },
  {
    id: "XR-341",
    name: "Multix Impact",
    modality: "X-Ray",
    site: "Žilina — Mestská",
    room: "Rádiológia · 1.07",
    status: "operational",
    utilization: 49,
    uptime: 99.5,
    examsToday: 19,
    examsWeek: 138,
    installedYear: 2021,
    lastService: "2026-05-09",
  },
  {
    id: "CT-126",
    name: "Somatom go.Top",
    modality: "CT",
    site: "Žilina — Mestská",
    room: "Onkológia · 2.03",
    status: "in-use",
    utilization: 81,
    uptime: 98.7,
    examsToday: 22,
    examsWeek: 152,
    installedYear: 2020,
    lastService: "2026-03-15",
  },
  {
    id: "US-528",
    name: "Acuson Redwood",
    modality: "Ultrasound",
    site: "Nitra — Fakultná",
    room: "Gynekológia · 1.30",
    status: "operational",
    utilization: 53,
    uptime: 99.6,
    examsToday: 16,
    examsWeek: 121,
    installedYear: 2023,
    lastService: "2026-05-06",
  },
  {
    id: "MR-238",
    name: "Magnetom Altea 1.5T",
    modality: "MRI",
    site: "Nitra — Fakultná",
    room: "Rádiológia · 1.18",
    status: "maintenance",
    utilization: 0,
    uptime: 97.4,
    examsToday: 6,
    examsWeek: 79,
    installedYear: 2019,
    lastService: "2026-05-20",
  },
  {
    id: "MG-417",
    name: "Mammomat Inspiration",
    modality: "Mammography",
    site: "Nitra — Fakultná",
    room: "Mamografia · 2.01",
    status: "operational",
    utilization: 44,
    uptime: 99.2,
    examsToday: 13,
    examsWeek: 84,
    installedYear: 2020,
    lastService: "2026-04-17",
  },
];

// ---------------------------------------------------------------------------
// Alerty — aktívne aj nedávno vyriešené (kvitovanie sa rieši v store).
// ---------------------------------------------------------------------------
export const seedAlerts: Alert[] = [
  {
    id: "a1",
    severity: "critical",
    status: "active",
    deviceId: "MR-221",
    deviceName: "Magnetom Sola 1.5T",
    site: "Košice — Východ",
    message: "Zariadenie offline — chyba chladenia hélia, nahlásený servis.",
    minutesAgo: 37,
  },
  {
    id: "a2",
    severity: "critical",
    status: "active",
    deviceId: "CT-101",
    deviceName: "Somatom Drive",
    site: "Bratislava — Univerzitná",
    message: "Teplota röntgenky nad limitom — odporúčané spomalenie záťaže.",
    minutesAgo: 68,
  },
  {
    id: "a3",
    severity: "warning",
    status: "active",
    deviceId: "MR-238",
    deviceName: "Magnetom Altea 1.5T",
    site: "Nitra — Fakultná",
    message: "Plánovaný servis prebieha dlhšie než okno údržby.",
    minutesAgo: 124,
  },
  {
    id: "a4",
    severity: "warning",
    status: "active",
    deviceId: "MG-410",
    deviceName: "Mammomat Revelation",
    site: "Bratislava — Univerzitná",
    message: "Kalibrácia detektora po servise čaká na potvrdenie technika.",
    minutesAgo: 152,
  },
  {
    id: "a5",
    severity: "info",
    status: "active",
    deviceId: "CT-126",
    deviceName: "Somatom go.Top",
    site: "Žilina — Mestská",
    message:
      "Vyťaženie nad 80 % tretí deň po sebe — zvážiť rozloženie objednávok.",
    minutesAgo: 210,
  },
  {
    id: "a6",
    severity: "info",
    status: "active",
    deviceId: "XR-330",
    deviceName: "Ysio Max",
    site: "Bratislava — Univerzitná",
    message: "Aktualizácia firmvéru dostupná — naplánovaná na nočné okno.",
    minutesAgo: 295,
  },
  {
    id: "a7",
    severity: "warning",
    status: "active",
    deviceId: "CT-118",
    deviceName: "Somatom X.cite",
    site: "Košice — Východ",
    message: "Spotreba kontrastnej látky nad očakávaním pre tento týždeň.",
    minutesAgo: 340,
  },
  {
    id: "a8",
    severity: "info",
    status: "resolved",
    deviceId: "US-512",
    deviceName: "Acuson Sequoia",
    site: "Košice — Východ",
    message: "Reštart pracovnej stanice po aktualizácii softvéru.",
    minutesAgo: 620,
    resolvedBy: "Samo K.",
  },
  {
    id: "a9",
    severity: "warning",
    status: "resolved",
    deviceId: "XR-341",
    deviceName: "Multix Impact",
    site: "Žilina — Mestská",
    message: "Krátkodobý výpadok sieťového úložiska obrazov (PACS).",
    minutesAgo: 880,
    resolvedBy: "J. Olejník",
  },
  {
    id: "a10",
    severity: "critical",
    status: "resolved",
    deviceId: "MR-204",
    deviceName: "Magnetom Vida 3T",
    site: "Bratislava — Univerzitná",
    message: "Pokles tlaku hélia — doplnené a skontrolované servisom.",
    minutesAgo: 1450,
    resolvedBy: "Servis Siemens",
  },
];

// Vyťaženie fleetu za posledných 14 dní (priemer + počet vyšetrení).
export const utilizationTrend: UtilizationPoint[] = [
  { date: "7. 5.", utilization: 61, exams: 198 },
  { date: "8. 5.", utilization: 64, exams: 211 },
  { date: "9. 5.", utilization: 58, exams: 184 },
  { date: "10. 5.", utilization: 42, exams: 121 },
  { date: "11. 5.", utilization: 39, exams: 108 },
  { date: "12. 5.", utilization: 66, exams: 224 },
  { date: "13. 5.", utilization: 69, exams: 238 },
  { date: "14. 5.", utilization: 72, exams: 251 },
  { date: "15. 5.", utilization: 70, exams: 244 },
  { date: "16. 5.", utilization: 45, exams: 132 },
  { date: "17. 5.", utilization: 41, exams: 119 },
  { date: "18. 5.", utilization: 68, exams: 233 },
  { date: "19. 5.", utilization: 74, exams: 261 },
  { date: "20. 5.", utilization: 67, exams: 239 },
];

// Rozdelenie vyšetrení podľa modality (dnešný deň).
export const modalityStats: ModalityStat[] = [
  { modality: "CT", exams: 77, devices: 3 },
  { modality: "X-Ray", exams: 61, devices: 2 },
  { modality: "Ultrasound", exams: 43, devices: 2 },
  { modality: "MRI", exams: 28, devices: 3 },
  { modality: "Mammography", exams: 13, devices: 2 },
];

// ---------------------------------------------------------------------------
// Naplánovaná a prebiehajúca údržba.
// ---------------------------------------------------------------------------
export const seedMaintenance: MaintenanceJob[] = [
  {
    id: "m1",
    deviceId: "MG-410",
    type: "calibration",
    status: "in-progress",
    scheduledDate: "2026-05-20",
    technician: "P. Vargová",
    note: "Kalibrácia detektora po výmene komponentu.",
  },
  {
    id: "m2",
    deviceId: "MR-238",
    type: "preventive",
    status: "in-progress",
    scheduledDate: "2026-05-20",
    technician: "Servis Siemens",
    note: "Pravidelná preventívna prehliadka — kvartálne okno.",
  },
  {
    id: "m3",
    deviceId: "MR-221",
    type: "corrective",
    status: "scheduled",
    scheduledDate: "2026-05-21",
    technician: "Servis Siemens",
    note: "Oprava chladiaceho okruhu hélia po hlásenom výpadku.",
  },
  {
    id: "m4",
    deviceId: "CT-101",
    type: "inspection",
    status: "scheduled",
    scheduledDate: "2026-05-23",
    technician: "M. Hraško",
    note: "Kontrola tepelného režimu röntgenky.",
  },
  {
    id: "m5",
    deviceId: "XR-330",
    type: "preventive",
    status: "scheduled",
    scheduledDate: "2026-05-25",
    technician: "T. Bezák",
    note: "Inštalácia firmvéru a preventívna prehliadka.",
  },
  {
    id: "m6",
    deviceId: "CT-126",
    type: "preventive",
    status: "scheduled",
    scheduledDate: "2026-05-28",
    technician: "M. Hraško",
    note: "Polročná preventívna prehliadka.",
  },
  {
    id: "m7",
    deviceId: "US-512",
    type: "calibration",
    status: "scheduled",
    scheduledDate: "2026-06-02",
    technician: "P. Vargová",
    note: "Kalibrácia sondy a kontrola obrazu.",
  },
  {
    id: "m8",
    deviceId: "MR-204",
    type: "preventive",
    status: "completed",
    scheduledDate: "2026-05-12",
    technician: "Servis Siemens",
    note: "Preventívna prehliadka dokončená bez nálezu.",
  },
  {
    id: "m9",
    deviceId: "US-528",
    type: "calibration",
    status: "completed",
    scheduledDate: "2026-05-08",
    technician: "J. Olejník",
    note: "Kalibrácia dokončená, zariadenie v prevádzke.",
  },
];

// ---------------------------------------------------------------------------
// Servisná história — generovaná deterministicky, aby mal každý detail
// zariadenia vierohodné záznamy bez stoviek riadkov ručných dát.
// ---------------------------------------------------------------------------
const technicians = [
  "M. Hraško",
  "J. Olejník",
  "P. Vargová",
  "T. Bezák",
  "Servis Siemens",
];

const serviceSummary: Record<ServiceRecord["type"], string[]> = {
  preventive: [
    "Pravidelná preventívna prehliadka, bez nálezu.",
    "Preventívna kontrola mechaniky a chladenia.",
    "Plánovaná údržba — výmena filtrov a kontrola káblov.",
  ],
  corrective: [
    "Oprava po hlásenej poruche, výmena komponentu.",
    "Odstránenie chyby snímača, otestované.",
    "Riešenie výpadku napájacieho modulu.",
  ],
  calibration: [
    "Kalibrácia detektora a kontrola kvality obrazu.",
    "Rekalibrácia po servisnom zásahu.",
    "Kalibrácia geometrie a dávkového profilu.",
  ],
  inspection: [
    "Bezpečnostná inšpekcia podľa normy.",
    "Kontrola tieniaceho krytu a tepelného režimu.",
    "Revízia elektrických parametrov.",
  ],
};

function hashId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return Math.abs(h);
}

// Jednoduchý seeded generátor (Lehmer) — rovnaký vstup, rovnaký výstup.
function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const serviceTypes: ServiceRecord["type"][] = [
  "preventive",
  "corrective",
  "calibration",
  "inspection",
];

export function deviceServiceHistory(deviceId: string): ServiceRecord[] {
  const rnd = seeded(hashId(deviceId) + 11);
  const records: ServiceRecord[] = [];
  let daysBack = 24 + Math.floor(rnd() * 40);
  for (let i = 0; i < 4; i++) {
    const type = serviceTypes[Math.floor(rnd() * serviceTypes.length)];
    const summaries = serviceSummary[type];
    const date = new Date(2026, 4, 20);
    date.setDate(date.getDate() - daysBack);
    records.push({
      id: `${deviceId}-svc-${i}`,
      deviceId,
      date: date.toISOString().slice(0, 10),
      type,
      technician: technicians[Math.floor(rnd() * technicians.length)],
      summary: summaries[Math.floor(rnd() * summaries.length)],
    });
    daysBack += 38 + Math.floor(rnd() * 55);
  }
  return records;
}

// 14-dňová história vyťaženia pre konkrétne zariadenie.
export function deviceUtilHistory(
  deviceId: string,
  base: number,
): UtilizationPoint[] {
  const rnd = seeded(hashId(deviceId) + 7);
  const labels = utilizationTrend.map((p) => p.date);
  const anchor = Math.max(base, 52);
  return labels.map((date) => {
    const swing = (rnd() - 0.5) * 34;
    const utilization = Math.min(
      97,
      Math.max(8, Math.round(anchor + swing)),
    );
    return { date, utilization, exams: Math.round(utilization * 0.42) };
  });
}
