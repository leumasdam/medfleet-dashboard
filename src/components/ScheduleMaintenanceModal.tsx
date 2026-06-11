import { useState } from "react";
import Modal from "./Modal";
import { useStore } from "../store";
import type { ServiceType } from "../types";
import { serviceTypeLabel } from "../ui";

interface ScheduleMaintenanceModalProps {
  open: boolean;
  onClose: () => void;
  presetDeviceId?: string;
}

const serviceTypes: ServiceType[] = [
  "preventive",
  "corrective",
  "calibration",
  "inspection",
];
const technicians = [
  "M. Hraško",
  "J. Olejník",
  "P. Vargová",
  "T. Bezák",
  "Servis Siemens",
];

const inputClass =
  "w-full rounded-xl border border-mist-200 bg-white px-3 py-2 text-sm text-petrol-950 focus:border-petrol-300 focus:outline-none focus:ring-2 focus:ring-petrol-500/25";
const labelClass = "mb-1 block text-xs font-semibold text-slate-500";

// Formulár na naplánovanie servisu — zdieľaný detailom zariadenia aj Údržbou.
export default function ScheduleMaintenanceModal({
  open,
  onClose,
  presetDeviceId,
}: ScheduleMaintenanceModalProps) {
  const devices = useStore((s) => s.devices);
  const scheduleMaintenance = useStore((s) => s.scheduleMaintenance);

  const today = new Date().toISOString().slice(0, 10);
  const [deviceId, setDeviceId] = useState(presetDeviceId ?? devices[0]?.id);
  const [type, setType] = useState<ServiceType>("preventive");
  const [date, setDate] = useState(today);
  const [technician, setTechnician] = useState(technicians[0]);
  const [note, setNote] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    scheduleMaintenance({
      deviceId: presetDeviceId ?? deviceId,
      type,
      scheduledDate: date,
      technician,
      note: note.trim() || serviceTypeLabel[type],
    });
    setNote("");
    onClose();
  };

  const preset = devices.find((d) => d.id === presetDeviceId);

  return (
    <Modal open={open} title="Naplánovať servis" onClose={onClose}>
      <form onSubmit={submit} className="space-y-3.5">
        <div>
          <label className={labelClass}>Zariadenie</label>
          {preset ? (
            <div className="rounded-xl border border-mist-200 bg-mist-50 px-3 py-2 text-sm font-medium text-petrol-900">
              {preset.name} · {preset.id}
            </div>
          ) : (
            <select
              value={deviceId}
              onChange={(e) => setDeviceId(e.target.value)}
              className={inputClass}
            >
              {devices.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} · {d.id}
                </option>
              ))}
            </select>
          )}
        </div>

        <div>
          <label className={labelClass}>Typ servisu</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as ServiceType)}
            className={inputClass}
          >
            {serviceTypes.map((t) => (
              <option key={t} value={t}>
                {serviceTypeLabel[t]}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Dátum</label>
            <input
              type="date"
              value={date}
              min={today}
              onChange={(e) => setDate(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label className={labelClass}>Technik</label>
            <select
              value={technician}
              onChange={(e) => setTechnician(e.target.value)}
              className={inputClass}
            >
              {technicians.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>Poznámka</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            placeholder="Voliteľný popis servisného zásahu…"
            className={`${inputClass} resize-none`}
          />
        </div>

        {date <= today && (
          <p className="rounded-xl bg-accent-50 px-3 py-2 text-xs font-medium text-accent-700">
            Servis s dnešným dátumom prepne zariadenie rovno do stavu „Servis".
          </p>
        )}

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-mist-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-mist-50"
          >
            Zrušiť
          </button>
          <button
            type="submit"
            className="rounded-full bg-petrol-500 px-4 py-2 text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(0,153,153,0.8)] hover:bg-petrol-600"
          >
            Naplánovať
          </button>
        </div>
      </form>
    </Modal>
  );
}
