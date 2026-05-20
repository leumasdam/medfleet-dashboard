import { CheckCircle2, Info, X, XCircle } from "lucide-react";
import { useStore } from "../store";
import type { ToastKind } from "../types";

const kindMeta: Record<
  ToastKind,
  { icon: typeof Info; ring: string; iconColor: string }
> = {
  success: {
    icon: CheckCircle2,
    ring: "border-emerald-200",
    iconColor: "text-emerald-600",
  },
  info: { icon: Info, ring: "border-sky-200", iconColor: "text-sky-600" },
  error: { icon: XCircle, ring: "border-rose-200", iconColor: "text-rose-600" },
};

// Toast notifikácie — feedback po akciách (kvitovanie alertu, plánovanie...).
export default function Toaster() {
  const toasts = useStore((s) => s.toasts);
  const dismiss = useStore((s) => s.dismissToast);

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-[330px] max-w-[calc(100vw-2.5rem)] flex-col gap-2">
      {toasts.map((t) => {
        const meta = kindMeta[t.kind];
        const Icon = meta.icon;
        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-xl border bg-white px-3.5 py-3 shadow-lg ${meta.ring}`}
          >
            <Icon
              className={`mt-0.5 h-5 w-5 shrink-0 ${meta.iconColor}`}
              strokeWidth={2.2}
            />
            <p className="flex-1 text-sm text-slate-700">{t.message}</p>
            <button
              onClick={() => dismiss(t.id)}
              className="text-slate-400 hover:text-slate-600"
              aria-label="Zavrieť"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
