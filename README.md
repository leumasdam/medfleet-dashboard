# MedFleet — Imaging Operations Dashboard

Interaktívna webová aplikácia na monitorovanie **zobrazovacích zariadení**
(CT, MRI, RTG, ultrazvuk, mamograf) v sieti nemocníc — stav fleetu, vyťaženie,
dostupnosť, alerty a plánovanie servisov.

Projekt je portfóliová ukážka UI/UX a frontend práce: viacstránková aplikácia
so smerovaním, zdieľaným stavom a reálnou interaktivitou — nie statický vizuál.
Dôraz je na hierarchiu informácií, prehľadnosť komplexných dát a použiteľné
rozhranie pre prevádzkový tím.

> Ukážkové dáta, nejde o produkt Siemens Healthineers — inšpirované kategóriou
> nástrojov na správu fleetu zobrazovacej techniky.

## Stránky a funkcie

- **Prehľad** — KPI fleetu, graf vyťaženia, vyšetrenia podľa modality,
  najvyťaženejšie zariadenia a aktívne alerty
- **Zariadenia** — zoznam s vyhľadávaním, filtrami (stav, modalita) a triedením;
  klik otvorí **detail zariadenia**
- **Detail zariadenia** — história vyťaženia, servisné záznamy, súvisiace alerty,
  nadchádzajúca údržba a plánovanie servisu
- **Alerty** — taby aktívne / vyriešené, filter závažnosti, **kvitovanie alertu**
  (mení KPI aj odznaky v celej aplikácii)
- **Údržba** — 14-dňová os, plán servisov, **plánovanie cez formulár** a posúvanie
  stavu (spustiť → dokončiť), čo prepína stav zariadenia
- **Reporty** — výber obdobia, súhrnné KPI, grafy vyťaženia, vyšetrení podľa
  pracoviska a uptime podľa zariadenia
- **Nastavenia** — predvoľby dashboardu a notifikácií

### Interaktivita

- Globálny **výber pracoviska** filtruje dáta naprieč všetkými stránkami
- Zdieľaný stav (zustand) — akcie sa okamžite prejavia v KPI, odznakoch a grafoch
- Modálne okná, toast notifikácie, prázdne stavy, responzívny layout s mobilným
  vysúvacím menu

## Tech stack

- React 19 + TypeScript
- Vite
- React Router (smerovanie)
- Zustand (správa stavu)
- Tailwind CSS v4
- Recharts (grafy)
- lucide-react (ikony)

## Spustenie

```bash
npm install
npm run dev      # vývojový server na http://localhost:5173
npm run build    # produkčný build
npm run preview  # náhľad produkčného buildu
```

## Štruktúra

```
src/
  types.ts            doménové typy (Device, Alert, MaintenanceJob, ...)
  data.ts             seed dáta + generátory histórie
  store.ts            zustand store a akcie
  ui.ts               mapovanie stavov na farby/popisy, formátovanie
  App.tsx             definícia smerovania
  layout/             AppLayout, Sidebar, Topbar
  components/         zdieľané komponenty (Panel, Modal, Toaster, grafy, ...)
  pages/              jednotlivé stránky aplikácie
```

## Možné ďalšie kroky

- Napojenie na reálne API namiesto mock dát
- Perzistencia stavu (localStorage / backend)
- Dark mode
- Detail alertu a história servisných reportov na export
