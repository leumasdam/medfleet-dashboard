import type { DeviceStatus } from "../types";
import { statusMeta } from "../ui";

interface StatusPillProps {
  status: DeviceStatus;
  size?: "sm" | "md";
}

// Konzistentný odznak stavu zariadenia — použitý v tabuľkách aj detaile.
export default function StatusPill({ status, size = "md" }: StatusPillProps) {
  const s = statusMeta[status];
  const pad = size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full font-semibold ${pad} ${s.bg} ${s.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}
