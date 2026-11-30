"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { SOCIAL_ICONS, TechIcon, techLabel } from "@/components/tech-icon";
import { getProjectYears, projects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function Work() {
  const { t } = useLanguage();
  const GithubIcon = SOCIAL_ICONS.github;
  const years = useMemo(() => getProjectYears(), []);
  const [filter, setFilter] = useState<string>("all");

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.year === filter)),
    [filter],
  );

  const filters = [
    { key: "all", label: t.work.all },
    ...years.map((year) => ({ key: year, label: year })),
  ];

  return (
    <section id="work" className="border-y border-line bg-paper-2 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <SectionLabel>{t.work.kicker}</SectionLabel>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.9rem]">
              {t.work.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              {t.work.lead}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label={t.work.kicker}
            >
              {filters.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  aria-pressed={filter === item.key}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    filter === item.key
                      ? "border-brand bg-brand text-white shadow-sm"
                      : "border-line bg-white text-ink-soft hover:border-brand/30 hover:text-brand"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {visible.length === 0 ? (
          <p className="mt-12 text-sm text-ink-faint">{t.work.noProjects}</p>
        ) : (
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {visible.map((project, index) => {
              const featured = index === 0 && filter === "all";
              const wide =
                filter === "all" &&
                (index === 0 || index === visible.length - 1);
              return (
                <Reveal
                  key={project.slug}
                  delay={index * 0.05}
                  className={wide ? "md:col-span-2" : undefined}
                >
                  <article className="group h-full">
                    <Link
                      href={`/work/${project.slug}`}
                      className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-float"
                    >
                      <div
                        className={`relative overflow-hidden ${
                          wide ? "aspect-[16/8]" : "aspect-[16/10]"
                        }`}
                      >
                        <Image
                          src={project.img}
                          alt={project.alt}
                          fill
                          sizes={
                            wide
                              ? "(min-width: 768px) 1100px, 100vw"
                              : "(min-width: 768px) 540px, 100vw"
                          }
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-linear-to-t from-ink/35 via-transparent to-transparent opacity-80"
                        />
                        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink backdrop-blur">
                          {project.year}
                        </span>
                        {featured && (
                          <span className="absolute right-4 top-4 rounded-full bg-sun px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                            {t.work.featured}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                          {project.category}
                        </p>
                        <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-brand">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink-soft line-clamp-3">
                          {project.description}
                        </p>

                        <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                          {project.stack.map((tech) => (
                            <span key={tech} className="chip">
                              <TechIcon name={tech} size={13} />
                              {techLabel(tech)}
                            </span>
                          ))}
                          <span className="ml-auto hidden items-center gap-1 text-xs font-semibold text-brand sm:flex">
                            {t.work.viewCase}
                            <ArrowRight size={14} aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        <div className="mt-10 flex justify-end border-t border-line pt-6">
          <a
            href={site.socials.find((social) => social.key === "github")?.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brand"
          >
            <GithubIcon size={16} aria-hidden="true" />
            {t.work.moreOnGithub}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
