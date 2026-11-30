"use client";

import Image from "next/image";
import { MonitorSmartphone, PenTool, Server } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { TechIcon, techLabel } from "@/components/tech-icon";
import { ArrowDoodle } from "@/components/doodles";

const SKILL_GROUPS = [
  {
    key: "frontend",
    icon: MonitorSmartphone,
    accent: "#2E7EC2",
    techs: ["react", "nextjs", "typescript", "tailwind", "javascript", "git"],
  },
  {
    key: "backend",
    icon: Server,
    accent: "#A9C22F",
    techs: ["laravel", "php", "mysql", "nodejs", "postgresql", "prisma"],
  },
  {
    key: "design",
    icon: PenTool,
    accent: "#EF7A22",
    techs: ["figma", "framer", "canva", "obs", "gemini"],
  },
] as const;

const ALL_TECHS = Array.from(
  new Set(SKILL_GROUPS.flatMap((group) => [...group.techs])),
);

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-16 -z-10 hidden w-[680px] lg:block"
      >
        <Image
          src="/sectionskills.png"
          alt=""
          width={680}
          height={383}
          className="h-auto w-full opacity-[0.13]"
        />
      </div>

      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel>{t.skills.kicker}</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-black leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
              {t.skills.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              {t.skills.lead}
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = group.icon;
            const title = t.skills[`${group.key}Title` as const];
            const description = t.skills[`${group.key}Desc` as const];

            return (
              <Reveal key={group.key} delay={index * 0.07}>
                <article className="sketch-card group relative h-full overflow-hidden p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-2"
                    style={{ backgroundColor: group.accent }}
                  />
                  <div className="flex items-center gap-3">
                    <span
                      className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink"
                      style={{ backgroundColor: group.accent }}
                    >
                      <Icon size={19} className="text-ink" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-extrabold tracking-tight text-ink">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                    {description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.techs.map((tech) => (
                      <li
                        key={tech}
                        className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-paper px-2.5 py-1.5 text-[11px] font-bold text-ink"
                      >
                        <TechIcon name={tech} size={14} />
                        {techLabel(tech)}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
          <p className="flex items-end gap-2 font-hand text-xl text-ink-soft">
            <ArrowDoodle
              className="w-9 -rotate-12 text-crayon-orange"
              aria-hidden="true"
            />
            {t.skills.note}
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mt-14 border-y-2 border-dashed border-ink/20 bg-paper-2/40 py-4"
      >
        <div className="marquee-mask">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {ALL_TECHS.map((tech) => (
                  <span
                    key={`${copy}-${tech}`}
                    className="flex items-center gap-2 whitespace-nowrap px-5 text-xs font-extrabold uppercase tracking-[0.16em] text-ink"
                  >
                    <TechIcon name={tech} size={17} />
                    {techLabel(tech)}
                    <span className="pl-3 text-crayon-red">/</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
