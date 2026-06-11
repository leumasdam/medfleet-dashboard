import type { ReactNode } from "react";

interface PanelProps {
  title?: string;
  count?: number | string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

// Karta-panel s voliteľným záhlavím — základný stavebný blok stránok.
export default function Panel({
  title,
  count,
  action,
  children,
  className = "",
  bodyClassName = "",
}: PanelProps) {
  return (
    <section className={`card overflow-hidden rounded-2xl ${className}`}>
      {(title || action) && (
        <div className="flex flex-wrap items-center gap-3 border-b border-mist-100 px-4 py-3 lg:px-5">
          {title && (
            <h2 className="text-sm font-bold text-petrol-950">{title}</h2>
          )}
          {count !== undefined && (
            <span className="tnum rounded-full bg-petrol-50 px-2 py-0.5 text-xs font-bold text-petrol-700">
              {count}
            </span>
          )}
          {action && <div className="ml-auto flex items-center gap-2">{action}</div>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}
