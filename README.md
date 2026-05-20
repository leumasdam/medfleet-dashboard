# MedFleet — Imaging Operations Dashboard

Koncepčný prototyp dashboardu na monitorovanie **zobrazovacích zariadení**
(CT, MRI, RTG, ultrazvuk, mamograf) v sieti nemocníc — stav fleetu, vyťaženie,
dostupnosť a alerty na jednom mieste.

Projekt je portfóliová ukážka UI/UX práce: dôraz na hierarchiu informácií,
prehľadnosť komplexných dát a reálne použiteľné rozhranie, nie len statický
vizuál. Postavený ako funkčná aplikácia, aby slúžil aj ako základ pre debatu
s vývojovým tímom.

> Ukážkové dáta, nejde o produkt Siemens Healthineers — inšpirované kategóriou
> nástrojov na správu fleetu zobrazovacej techniky.

## Funkcie

- **KPI prehľad** — zariadenia online, vyťaženie fleetu, uptime za 30 dní,
  otvorené alerty (vrátane kritických)
- **Filter podľa pracoviska** — výber nemocnice prepočíta celý dashboard
- **Fleet zariadení** — tabuľka so stavmi a filtrovaním (vyšetrenie / pripravené
  / servis / mimo prevádzky), vyťaženie a uptime per zariadenie
- **Grafy** — vyťaženie fleetu za 14 dní (area chart) a vyšetrenia podľa
  modality (bar chart)
- **Panel alertov** — radený podľa závažnosti, s kontextom zariadenia a času
- Responzívny layout

## Tech stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Recharts (grafy)
- lucide-react (ikony)

## Spustenie

```bash
npm install
npm run dev      # vývojový server na http://localhost:5173
npm run build    # produkčný build
```

## Štruktúra

```
src/
  types.ts            doménové typy (Device, Alert, ...)
  data.ts             ukážkové dáta fleetu
  ui.ts               mapovanie stavov na farby/popisy
  components/
    Sidebar.tsx       bočná navigácia
    Topbar.tsx        hlavička + výber pracoviska
    KpiCard.tsx       KPI karta s trendom
    DeviceTable.tsx   tabuľka fleetu s filtrami
    AlertsPanel.tsx   panel alertov
    UtilizationChart.tsx   graf vyťaženia
    ModalityChart.tsx      graf vyšetrení podľa modality
  App.tsx             skladá Overview stránku
```

## Možné ďalšie kroky

- Detail zariadenia (drill-down)
- Stránky Údržba a Reporty
- Napojenie na reálne API namiesto mock dát
- Dark mode
