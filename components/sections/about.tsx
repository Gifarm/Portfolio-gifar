"use client";

import { Clock3, MapPin, MonitorSmartphone, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";

export default function About() {
  const { t } = useLanguage();

  const facts = [
    {
      icon: MapPin,
      label: t.about.factLocationLabel,
      value: t.about.factLocationValue,
      tone: "bg-brand-soft text-brand-deep",
    },
    {
      icon: MonitorSmartphone,
      label: t.about.factFocusLabel,
      value: t.about.factFocusValue,
      tone: "bg-sun-soft text-ink",
    },
    {
      icon: Clock3,
      label: t.about.factResponseLabel,
      value: t.about.factResponseValue,
      tone: "bg-brand-soft text-brand-deep",
    },
    {
      icon: Sparkles,
      label: t.about.factNowLabel,
      value: t.about.factNowValue,
      tone: "bg-paper-deep text-brand",
    },
  ];

  return (
    <section id="about" className="border-y border-line bg-paper-2 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <Reveal>
            <SectionLabel>{t.about.kicker}</SectionLabel>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.9rem]">
              {t.about.title}
            </h2>
            <p className="mt-5 text-lg font-medium leading-relaxed text-ink">
              {t.about.lead}
            </p>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-soft">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
            <p className="mt-7 inline-flex items-center gap-3 text-sm font-semibold text-ink">
              <span aria-hidden="true" className="h-px w-8 bg-sun" />
              {t.about.signature}
            </p>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            {facts.map((fact, index) => {
              const Icon = fact.icon;
              return (
                <Reveal key={fact.label} delay={index * 0.06}>
                  <div className="h-full rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-brand/25">
                    <span
                      className={`grid h-9 w-9 place-items-center rounded-xl ${fact.tone}`}
                    >
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <p className="mt-4 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold leading-snug text-ink">
                      {fact.value}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.05}>
          <div className="mt-16 border-t border-line pt-10">
            <h3 className="text-sm font-semibold text-ink">{t.about.journeyTitle}</h3>
            <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {t.about.journey.map((entry, index) => {
                const latest = index === t.about.journey.length - 1;
                return (
                  <li key={entry.year} className="relative border-t border-line pt-5">
                    <span
                      aria-hidden="true"
                      className={`absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full ${
                        latest ? "bg-sun" : "bg-brand"
                      }`}
                    />
                    <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-brand">
                      {entry.year}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-ink">{entry.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {entry.text}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
