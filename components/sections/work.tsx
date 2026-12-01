"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { getProjectYears, projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function Work() {
  const { t } = useLanguage();
  const years = getProjectYears();
  const github = site.socials.find((social) => social.key === "github")?.href;

  return (
    <section id="work" className="shell pt-4 sm:pt-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="label">{t.work.label}</h2>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden items-center gap-1 text-[12px] text-ink-muted transition-colors duration-150 hover:text-ink sm:inline-flex"
          >
            {t.work.moreOnGithub}
            <ArrowUpRight
              size={12}
              strokeWidth={1.75}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        )}
      </div>

      <div className="mt-5">
        {years.map((year) => {
          const entries = projects.filter((project) => project.year === year);

          return (
            <div
              key={year}
              className="grid grid-cols-[2.75rem_1fr] gap-x-4 border-t border-line-soft py-3"
            >
              <p className="pt-1 font-mono text-[11px] leading-none tabular-nums text-ink-muted">
                {year}
              </p>
              <ul className="-my-1">
                {entries.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/work/${project.slug}`}
                      className="group -mx-2 flex items-baseline justify-between gap-4 rounded px-2 py-1.5 transition-colors duration-150 hover:bg-line-soft"
                    >
                      <span className="text-[15px] leading-snug text-ink decoration-line underline-offset-4 group-hover:underline">
                        {project.title}
                      </span>
                      <span className="hidden shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted transition-colors duration-150 group-hover:text-ink-soft sm:flex">
                        {project.category}
                        <ArrowUpRight
                          size={12}
                          strokeWidth={1.75}
                          className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-1.5 text-[12px] text-ink-muted transition-colors duration-150 hover:text-ink sm:hidden"
        >
          {t.work.moreOnGithub}
          <ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
        </a>
      )}
    </section>
  );
}
