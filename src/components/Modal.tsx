import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

// Univerzálny modál — používa ho napr. formulár na plánovanie servisu.
export default function Modal({ open, title, onClose, children }: ModalProps) {
  // Zavretie klávesou Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <div
        className="absolute inset-0 bg-petrol-950/45 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md rounded-2xl bg-white shadow-[0_32px_80px_-24px_rgba(10,40,44,0.5)]">
        <div className="flex items-center justify-between border-b border-mist-100 px-5 py-3.5">
          <h2 className="text-sm font-bold text-petrol-950">{title}</h2>
          <button
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-full text-slate-400 hover:bg-petrol-50 hover:text-petrol-700"
            aria-label="Zavrieť"
          >
            <X className="h-[18px] w-[18px]" />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
      </div>
    </div>
  );
}
