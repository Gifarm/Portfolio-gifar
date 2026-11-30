"use client";

import { useLanguage } from "@/components/language-provider";
import { Star } from "@/components/doodles";

export default function Marquee() {
  const { t } = useLanguage();
  const items = t.marquee;

  return (
    <div
      aria-hidden="true"
      className="relative -rotate-1 border-y-2 border-ink bg-ink py-3 text-paper-2"
    >
      <div className="marquee-mask">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {items.map((item, index) => (
                <span
                  key={`${copy}-${index}`}
                  className="flex items-center gap-6 whitespace-nowrap pr-6 text-[11px] font-extrabold uppercase tracking-[0.28em]"
                >
                  {item}
                  <Star className="w-3.5 shrink-0 text-crayon-yellow" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
