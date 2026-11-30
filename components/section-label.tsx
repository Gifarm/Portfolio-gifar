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
      className={`inline-flex items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-ink-soft ${className}`}
    >
      <span
        aria-hidden="true"
        className="inline-block h-2.5 w-2.5 -rotate-12 rounded-[2px] bg-crayon-red"
      />
      {children}
    </p>
  );
}
