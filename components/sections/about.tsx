"use client";

import Image from "next/image";
import { Clock3, MapPin, MonitorSmartphone, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { Sparkle } from "@/components/doodles";

export default function About() {
  const { t } = useLanguage();

  const facts = [
    {
      icon: MapPin,
      label: t.about.factLocationLabel,
      value: t.about.factLocationValue,
      color: "#E2554A",
      rotate: "-rotate-1",
    },
    {
      icon: MonitorSmartphone,
      label: t.about.factFocusLabel,
      value: t.about.factFocusValue,
      color: "#2E7EC2",
      rotate: "rotate-1",
    },
    {
      icon: Clock3,
      label: t.about.factResponseLabel,
      value: t.about.factResponseValue,
      color: "#A9C22F",
      rotate: "rotate-1",
    },
    {
      icon: Sparkles,
      label: t.about.factNowLabel,
      value: t.about.factNowValue,
      color: "#EF7A22",
      rotate: "-rotate-1",
    },
  ];

  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/bgabout.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-paper/55" />
      </div>

      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <SectionLabel>{t.about.kicker}</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-black leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
              {t.about.title}
            </h2>
            <p className="mt-4 font-hand text-2xl leading-snug text-crayon-blue-ink sm:text-3xl">
              {t.about.lead}
            </p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
            </div>
            <p className="mt-7 -rotate-2 font-hand text-3xl text-ink">
              {t.about.signature}
            </p>
          </Reveal>

          <div className="space-y-5">
            <div className="grid gap-3 sm:grid-cols-2">
              {facts.map((fact, index) => {
                const Icon = fact.icon;
                return (
                  <Reveal key={fact.label} delay={index * 0.06}>
                    <div className={`sketch-card-sm h-full p-4 ${fact.rotate}`}>
                      <span
                        className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink"
                        style={{ backgroundColor: fact.color }}
                      >
                        <Icon size={16} className="text-ink" aria-hidden="true" />
                      </span>
                      <p className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink-faint">
                        {fact.label}
                      </p>
                      <p className="mt-1 text-sm font-bold leading-snug text-ink">
                        {fact.value}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.12}>
              <div className="sketch-card relative overflow-hidden p-6 sm:p-7">
                <Sparkle
                  className="absolute -right-2 -top-2 w-14 rotate-12 text-crayon-yellow/70"
                  aria-hidden="true"
                />
                <h3 className="font-display text-xl font-extrabold tracking-tight text-ink">
                  {t.about.journeyTitle}
                </h3>
                <ol className="mt-5 space-y-4">
                  {t.about.journey.map((entry, index) => (
                    <li key={entry.year} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <span
                          className={`sticker shrink-0 ${
                            index === 0
                              ? "bg-crayon-yellow"
                              : index === 1
                                ? "bg-crayon-green/50"
                                : index === 2
                                  ? "bg-crayon-blue/20"
                                  : "bg-crayon-red/15"
                          }`}
                        >
                          {entry.year}
                        </span>
                        {index < t.about.journey.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="mt-1 w-px flex-1 border-l-2 border-dashed border-ink/20"
                          />
                        )}
                      </div>
                      <div className="pb-1">
                        <p className="text-sm font-extrabold text-ink">
                          {entry.title}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">
                          {entry.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
