"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { TechIcon, techLabel } from "@/components/tech-icon";
import { site } from "@/lib/site";
import type { Project } from "@/lib/projects";

export default function CaseStudy({
  project,
  next,
}: {
  project: Project;
  next: Project;
}) {
  const { t, lang } = useLanguage();
  const copy =
    lang === "en"
      ? project.en
      : {
          description: project.description,
          problem: project.problem,
          solution: project.solution,
          highlights: project.highlights,
        };

  const meta = [
    { label: t.caseStudy.role, value: project.role },
    { label: t.caseStudy.year, value: project.year },
    { label: t.caseStudy.status, value: t.caseStudy.statusValue },
  ];

  return (
    <article className="pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-brand"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          {t.caseStudy.back}
        </Link>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <Reveal>
            <SectionLabel>
              {t.caseStudy.kicker} · {project.year}
            </SectionLabel>
            <h1 className="mt-5 text-[2.3rem] font-semibold leading-[1.04] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[3.5rem]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              {copy.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="chip">
                  <TechIcon name={tech} size={14} />
                  {techLabel(tech)}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(
                  `Question about ${project.title}`,
                )}`}
                className="btn btn-primary px-5 py-3"
              >
                <Mail size={16} aria-hidden="true" />
                {t.caseStudy.ctaButton}
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary px-5 py-3"
                >
                  {t.caseStudy.visit}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mx-auto w-full max-w-xl">
              <div className="rounded-3xl border border-line bg-white p-2 shadow-float">
                <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-paper-deep">
                  <Image
                    src={project.img}
                    alt={project.alt}
                    fill
                    preload
                    sizes="(min-width: 1024px) 560px, 92vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-3 py-3">
                  <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-ink-faint">
                    {project.category}
                  </span>
                  <span className="text-xs font-semibold text-brand">
                    {project.year}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-6 border-y border-line py-6 sm:grid-cols-4">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-semibold leading-snug text-ink">
                {item.value}
              </dd>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-1">
            <dt className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
              {t.caseStudy.stack}
            </dt>
            <dd className="mt-1 text-sm font-semibold leading-snug text-ink">
              {project.stack.map((tech) => techLabel(tech)).join(" · ")}
            </dd>
          </div>
        </dl>

        <div className="mt-14 grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
              {t.caseStudy.overview}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {copy.description}
            </p>
            <div className="mt-5 flex flex-col gap-2">
              {meta.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-3 border-b border-line pb-2 text-xs"
                >
                  <span className="font-medium text-ink-faint">{item.label}</span>
                  <span className="text-right font-semibold text-ink">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </aside>

          <div className="space-y-12">
            <Reveal>
              <section aria-labelledby="case-problem">
                <h2
                  id="case-problem"
                  className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-soft font-mono text-xs font-semibold text-brand-deep">
                    01
                  </span>
                  {t.caseStudy.problem}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">
                  {copy.problem}
                </p>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="case-approach">
                <h2
                  id="case-approach"
                  className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-sun-soft font-mono text-xs font-semibold text-ink">
                    02
                  </span>
                  {t.caseStudy.approach}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">
                  {copy.solution}
                </p>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="case-results">
                <h2
                  id="case-results"
                  className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-soft font-mono text-xs font-semibold text-brand-deep">
                    03
                  </span>
                  {t.caseStudy.results}
                </h2>
                <ul className="mt-5 space-y-3">
                  {copy.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 rounded-xl border border-line bg-paper px-4 py-3.5"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium leading-relaxed text-ink">
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>

            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-card sm:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-soft/70 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-sun-soft blur-3xl"
                />
                <div className="relative">
                  <h3 className="text-xl font-semibold tracking-tight text-ink">
                    {t.caseStudy.ctaTitle}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-soft">
                    {t.caseStudy.ctaText}
                  </p>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(
                      `Question about ${project.title}`,
                    )}`}
                    className="btn btn-primary mt-5 px-5 py-3 text-sm"
                  >
                    <Mail size={16} aria-hidden="true" />
                    {t.caseStudy.ctaButton}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <div className="mt-16 border-t border-line pt-8">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
              {t.caseStudy.nextProject}
            </p>
            <Link
              href={`/work/${next.slug}`}
              className="group mt-3 grid items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-float sm:grid-cols-[160px_1fr_auto]"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-paper-deep">
                <Image
                  src={next.img}
                  alt={next.alt}
                  fill
                  sizes="160px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-ink-faint">
                  {next.category} · {next.year}
                </p>
                <p className="mt-1 text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-brand">
                  {next.title}
                </p>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-full border border-line bg-paper text-brand transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                <ArrowRight size={17} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
