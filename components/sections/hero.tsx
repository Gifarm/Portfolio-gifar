"use client";

import { useLanguage } from "@/components/language-provider";
import { site } from "@/lib/site";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="shell pb-40 pt-16 sm:pb-20 sm:pt-24">
      <div className="enter">
        <p className="label">{t.hero.role}</p>
        <h1 className="mt-5 max-w-[34rem] text-[clamp(1.75rem,4.4vw,2.35rem)] font-medium leading-[1.24] tracking-[-0.025em] text-ink">
          {t.hero.headline}
        </h1>
        <p className="mt-5 max-w-[32rem] text-[15px] leading-[1.7] text-ink-soft">
          {t.hero.intro}
        </p>
      </div>

      <div
        className="enter mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-ink-muted"
        style={{ animationDelay: "90ms" }}
      >
        <span className="inline-flex items-center gap-2 text-ink-soft">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-emerald-500"
          />
          {t.hero.available}
        </span>
        <span aria-hidden="true" className="hidden text-line sm:inline">
          /
        </span>
        <span>{t.hero.location}</span>
        <span aria-hidden="true" className="hidden text-line sm:inline">
          /
        </span>
        <a href={`mailto:${site.email}`} className="link hover:text-ink">
          {site.email}
        </a>
      </div>
    </section>
  );
}
