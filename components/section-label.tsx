import type { ReactNode } from "react";

export function SectionLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`inline-flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-brand ${className}`}
    >
      <span aria-hidden="true" className="h-px w-7 bg-sun" />
      {children}
    </p>
  );
}
