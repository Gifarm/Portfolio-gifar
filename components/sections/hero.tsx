"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { SOCIAL_ICONS } from "@/components/tech-icon";
import { Star, Squiggle, Zigzag, Spiral, ArrowDoodle } from "@/components/doodles";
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
      className="relative overflow-hidden pb-14 pt-28 sm:pt-36 lg:pb-20 lg:pt-40"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="paper-dots absolute inset-0 opacity-40" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-paper to-transparent" />
        <Squiggle className="absolute -left-12 top-40 w-52 -rotate-12 text-crayon-orange/70" />
        <Zigzag className="absolute right-6 top-28 w-20 rotate-6 text-crayon-yellow" />
        <Spiral className="absolute bottom-10 left-[38%] w-24 -rotate-6 text-crayon-green/70" />
        <Star className="absolute right-[44%] top-24 w-11 -rotate-12 text-crayon-red" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="sticker bg-crayon-green/25 text-ink">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crayon-green opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-crayon-green" />
              </span>
              {t.hero.available}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mt-6 font-hand text-2xl text-crayon-blue-ink sm:text-3xl"
          >
            {t.hero.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 font-display text-[2.55rem] font-black leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.35rem]"
          >
            {t.hero.headline}{" "}
            <span
              className="text-crayon-blue-ink"
              style={{
                backgroundImage:
                  "linear-gradient(transparent 64%, rgba(243, 182, 31, 0.72) 64%)",
                boxDecorationBreak: "clone",
                WebkitBoxDecorationBreak: "clone",
              }}
            >
              {t.hero.headlineAccent}
            </span>
            {t.hero.headlineEnd}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
          >
            {t.hero.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link href="#work" className="sketch-button sketch-button-ink text-sm">
              {t.hero.ctaWork}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link href="#contact" className="sketch-button sketch-button-paper text-sm">
              {t.hero.ctaContact}
              <Mail size={16} aria-hidden="true" />
            </Link>
          </motion.div>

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
                    className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-paper-2 text-ink transition-transform hover:-translate-y-0.5 hover:bg-paper-deep"
                  >
                    <Icon size={15} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
            <span aria-hidden="true" className="hidden h-5 w-px bg-ink/20 sm:block" />
            <span className="text-sm font-medium text-ink-soft">{t.hero.basedIn}</span>
            <span aria-hidden="true" className="text-crayon-red">
              ·
            </span>
            <span className="text-sm font-medium text-ink-soft">{t.hero.since}</span>
          </div>

          <dl className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t-2 border-dashed border-ink/20 pt-5">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl font-black text-ink sm:text-3xl">
                  {stat.value}
                </dd>
                <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[22rem] lg:max-w-[25rem]"
        >
          <span className="tape -top-3 left-8 -rotate-6" aria-hidden="true" />
          <span className="tape -top-3 right-6 rotate-6" aria-hidden="true" />

          <div className="sketch-card p-3 pb-12 transition-transform duration-500 hover:rotate-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.15rem] border-2 border-ink">
              <Image
                src="/pakealmet.webp"
                alt={t.hero.portraitAlt}
                fill
                preload
                sizes="(min-width: 1024px) 400px, 88vw"
                className="object-cover object-top"
              />
            </div>
            <p className="absolute bottom-2.5 left-0 right-0 text-center font-hand text-2xl text-crayon-blue-ink">
              {t.hero.portraitNote}
            </p>
          </div>

          <span className="sticker absolute -left-5 -top-5 -rotate-6 bg-crayon-yellow text-ink shadow-sketch-sm">
            {t.hero.basedIn}
          </span>
          <Star
            className="absolute -bottom-7 -right-6 w-16 rotate-12 text-crayon-red"
            aria-hidden="true"
          />
          <ArrowDoodle
            className="absolute -left-9 bottom-24 w-14 -scale-x-100 text-crayon-orange"
            aria-hidden="true"
          />
        </motion.div>
      </div>

      <div className="mx-auto mt-14 flex max-w-6xl items-center justify-center px-5 lg:mt-20">
        <Link
          href="#about"
          className="group inline-flex items-center gap-2 font-hand text-xl text-ink-soft transition-colors hover:text-ink"
        >
          <ArrowDown
            size={16}
            className="transition-transform group-hover:translate-y-1"
            aria-hidden="true"
          />
          {t.hero.scroll}
        </Link>
      </div>
    </section>
  );
}
