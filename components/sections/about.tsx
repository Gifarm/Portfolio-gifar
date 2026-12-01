"use client";

import { TechIcon } from "@/components/tech-icon";
import { useLanguage } from "@/components/language-provider";
import { techLabel } from "@/lib/tech";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="shell pt-20 sm:pt-24">
      <h2 className="label">{t.about.label}</h2>

      <div className="mt-5 max-w-[34rem] space-y-4 text-[15px] leading-[1.7] text-ink-soft">
        <p>{t.about.p1}</p>
        <p>{t.about.p2}</p>
      </div>

      <dl className="mt-8 max-w-[34rem] border-t border-line-soft">
        {t.about.facts.map((fact) => (
          <div
            key={fact.label}
            className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line-soft py-2.5 text-[13px]"
          >
            <dt className="text-ink-muted">{fact.label}</dt>
            <dd className="text-ink-soft">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 max-w-[34rem]">
        <h3 className="label">{t.about.toolboxLabel}</h3>
        <dl className="mt-4 border-t border-line-soft text-[13px]">
          {t.about.groups.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line-soft py-3"
            >
              <dt className="pt-[2px] text-ink-muted">{group.label}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
                  {group.techs.map((tech) => (
                    <li
                      key={tech}
                      className="inline-flex items-center gap-1.5 text-ink-soft"
                    >
                      <TechIcon name={tech} />
                      <span>{techLabel(tech)}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[12px] leading-relaxed text-ink-muted">
          {t.about.note}
        </p>
      </div>
    </section>
  );
}
