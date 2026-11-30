"use client";

import { MonitorSmartphone, PenTool, Server } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { TechIcon, techLabel } from "@/components/tech-icon";

const SKILL_GROUPS = [
  {
    key: "frontend",
    icon: MonitorSmartphone,
    tone: "bg-brand-soft text-brand-deep",
    bar: "bg-brand",
    techs: ["react", "nextjs", "typescript", "tailwind", "javascript", "git"],
  },
  {
    key: "backend",
    icon: Server,
    tone: "bg-sun-soft text-ink",
    bar: "bg-sun",
    techs: ["laravel", "php", "mysql", "nodejs", "postgresql", "prisma"],
  },
  {
    key: "design",
    icon: PenTool,
    tone: "bg-paper-deep text-brand",
    bar: "bg-brand-sky",
    techs: ["figma", "framer", "canva", "obs", "gemini"],
  },
] as const;

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <SectionLabel>{t.skills.kicker}</SectionLabel>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.9rem]">
            {t.skills.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
            {t.skills.lead}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = group.icon;
            const title = t.skills[`${group.key}Title` as const];
            const description = t.skills[`${group.key}Desc` as const];

            return (
              <Reveal key={group.key} delay={index * 0.07}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-float">
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${group.bar}`}
                  />
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-xl ${group.tone}`}
                    >
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight text-ink">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                    {description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.techs.map((tech) => (
                      <li key={tech} className="chip">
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

        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-faint">
          {t.skills.note}
        </p>
      </div>
    </section>
  );
}
