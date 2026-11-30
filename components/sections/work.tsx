"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { SOCIAL_ICONS, TechIcon, techLabel } from "@/components/tech-icon";
import { Star } from "@/components/doodles";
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

  const filters = [{ key: "all", label: t.work.all }, ...years.map((year) => ({ key: year, label: year }))];

  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <SectionLabel>{t.work.kicker}</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-black leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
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
                  className={`rounded-full border-2 border-ink px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-widest transition-colors ${
                    filter === item.key
                      ? "bg-ink text-paper-2"
                      : "bg-paper-2 text-ink hover:bg-paper-deep"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {visible.length === 0 ? (
          <p className="mt-12 font-hand text-2xl text-ink-soft">{t.work.noProjects}</p>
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
                      className="sketch-card block h-full overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-0.35deg]"
                    >
                      <div
                        className={`relative overflow-hidden border-b-2 border-ink ${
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
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
                        <span
                          className="sticker absolute left-4 top-4 bg-paper-2"
                          style={{ borderColor: "#1a181c" }}
                        >
                          {project.year}
                        </span>
                        {featured && (
                          <span className="sticker absolute right-4 top-4 bg-crayon-yellow">
                            {t.work.featured}
                          </span>
                        )}
                      </div>

                      <div className="p-5 sm:p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink-faint">
                              {project.category}
                            </p>
                            <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-ink transition-colors group-hover:text-crayon-blue-ink">
                              {project.title}
                            </h3>
                          </div>
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-paper-2 text-ink transition-transform duration-300 group-hover:rotate-45 group-hover:bg-crayon-yellow">
                            <ArrowUpRight size={17} aria-hidden="true" />
                          </span>
                        </div>

                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft line-clamp-3">
                          {project.description}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-2.5 py-1 text-[11px] font-bold text-ink"
                            >
                              <TechIcon name={tech} size={13} />
                              {techLabel(tech)}
                            </span>
                          ))}
                          <span className="ml-auto hidden items-center gap-1 text-xs font-extrabold text-ink sm:flex">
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

        <div className="mt-10 flex items-center justify-between gap-4">
          <Star className="w-8 -rotate-12 text-crayon-red" aria-hidden="true" />
          <a
            href={site.socials.find((social) => social.key === "github")?.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-extrabold text-ink underline decoration-crayon-yellow decoration-4 underline-offset-4 transition-colors hover:text-crayon-blue-ink"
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
