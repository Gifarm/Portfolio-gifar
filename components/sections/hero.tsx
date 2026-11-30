"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { SOCIAL_ICONS } from "@/components/tech-icon";
import { site } from "@/lib/site";

export default function Hero() {
  const { t } = useLanguage();

  const stats = [
    { value: t.hero.statProjectsValue, label: t.hero.statProjects },
    { value: t.hero.statYearsValue, label: t.hero.statYears },
    { value: t.hero.statFocusValue, label: t.hero.statFocus },
  ];

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-40"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0" />
        <div className="absolute -left-40 top-0 h-[32rem] w-[32rem] rounded-full bg-brand-soft/70 blur-[110px]" />
        <div className="absolute -right-32 top-24 h-[26rem] w-[26rem] rounded-full bg-sun-soft/80 blur-[100px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-paper to-transparent" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-3.5 py-1.5 text-xs font-medium text-ink-soft shadow-sm backdrop-blur">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-sky opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            {t.hero.available}
          </span>

          <p className="mt-7 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            {t.hero.greeting}
          </p>

          <h1 className="mt-3 text-[2.7rem] font-semibold leading-[1.03] tracking-[-0.04em] text-ink sm:text-6xl lg:text-[4.4rem]">
            {t.hero.headline}{" "}
            <span className="gradient-text">{t.hero.headlineAccent}{t.hero.headlineEnd}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            {t.hero.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="#work" className="btn btn-primary px-5 py-3">
              {t.hero.ctaWork}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link href="#contact" className="btn btn-secondary px-5 py-3">
              {t.hero.ctaContact}
              <Mail size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              {site.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.key];
                return (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-ink-soft transition-colors hover:border-brand/30 hover:text-brand"
                  >
                    <Icon size={15} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
            <span aria-hidden="true" className="hidden h-5 w-px bg-line sm:block" />
            <span className="text-sm font-medium text-ink-soft">
              {t.hero.basedIn} <span className="text-sun-deep">·</span> {t.hero.since}
            </span>
          </div>

          <dl className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-5">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-brand sm:text-3xl">
                  {stat.value}
                </dd>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-faint">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[21rem] sm:max-w-[23rem] lg:max-w-[25rem]">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[2.5rem] bg-linear-to-tr from-brand/20 via-transparent to-sun/25 blur-2xl"
          />

          <div className="relative rounded-[2rem] bg-ink p-2.5 shadow-[0_40px_80px_-40px_rgba(11,27,43,0.6)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem]">
              <Image
                src="/pakealmet.webp"
                alt={t.hero.portraitAlt}
                fill
                preload
                sizes="(min-width: 1024px) 400px, 88vw"
                className="object-cover object-top grayscale-[35%] transition-all duration-700 hover:grayscale-0"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-ink/80 to-transparent"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                <p className="text-sm font-semibold text-white">{t.hero.basedIn}</p>
                <p className="mt-0.5 text-xs text-white/70">{t.hero.since}</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-3 top-8 rounded-full bg-sun px-3.5 py-2 text-[11px] font-bold text-ink shadow-lg shadow-sun/40">
            {t.hero.portraitNote}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-6xl items-center justify-center px-5">
        <Link
          href="#about"
          className="group inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint transition-colors hover:text-brand"
        >
          <ArrowDown
            size={14}
            className="transition-transform group-hover:translate-y-1"
            aria-hidden="true"
          />
          {t.hero.scroll}
        </Link>
      </div>
    </section>
  );
}
