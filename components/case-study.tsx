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
import { Squiggle, Star, Underline } from "@/components/doodles";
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
    <article className="relative overflow-hidden pb-20 pt-28 sm:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="paper-dots absolute inset-x-0 top-0 h-[34rem] opacity-30" />
        <Squiggle className="absolute -right-16 top-44 w-56 rotate-12 text-crayon-blue/30" />
      </div>

      <div className="mx-auto max-w-6xl px-5">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-extrabold text-ink-soft transition-colors hover:text-ink"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          {t.caseStudy.back}
        </Link>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <Reveal>
            <SectionLabel>
              {t.caseStudy.kicker} · {project.year}
            </SectionLabel>
            <h1 className="mt-5 font-display text-[2.4rem] font-black leading-[1.02] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.6rem]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              {copy.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-paper-2 px-2.5 py-1.5 text-[11px] font-bold text-ink"
                >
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
                className="sketch-button sketch-button-ink text-sm"
              >
                <Mail size={16} aria-hidden="true" />
                {t.caseStudy.ctaButton}
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sketch-button sketch-button-paper text-sm"
                >
                  {t.caseStudy.visit}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative mx-auto w-full max-w-xl">
              <span className="tape -top-3 left-10 -rotate-6" aria-hidden="true" />
              <span className="tape -top-3 right-10 rotate-6" aria-hidden="true" />
              <div className="sketch-card rotate-[0.8deg] p-3 transition-transform duration-500 hover:rotate-0">
                <div className="relative aspect-[16/11] overflow-hidden rounded-[1.15rem] border-2 border-ink">
                  <Image
                    src={project.img}
                    alt={project.alt}
                    fill
                    preload
                    sizes="(min-width: 1024px) 560px, 92vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-1 pb-1 pt-3">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink-faint">
                    {project.category}
                  </span>
                  <span className="font-hand text-xl text-crayon-blue-ink">
                    {project.year}
                  </span>
                </div>
              </div>
              <Star
                className="absolute -bottom-6 -left-6 w-14 -rotate-12 text-crayon-yellow"
                aria-hidden="true"
              />
            </div>
          </Reveal>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-3 border-y-2 border-ink py-5 sm:grid-cols-4">
          {meta.map((item) => (
            <div key={item.label} className="px-1">
              <dt className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink-faint">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-bold leading-snug text-ink">
                {item.value}
              </dd>
            </div>
          ))}
          <div className="col-span-2 px-1 sm:col-span-1">
            <dt className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink-faint">
              {t.caseStudy.stack}
            </dt>
            <dd className="mt-1 text-sm font-bold leading-snug text-ink">
              {project.stack.map((tech) => techLabel(tech)).join(" · ")}
            </dd>
          </div>
        </dl>

        <div className="mt-14 grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
            <p className="font-hand text-2xl text-crayon-blue-ink">
              {t.caseStudy.overview}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {copy.description}
            </p>
            <div className="mt-5 flex flex-col gap-2">
              {meta.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-3 border-b border-dashed border-ink/20 pb-2 text-xs"
                >
                  <span className="font-bold uppercase tracking-widest text-ink-faint">
                    {item.label}
                  </span>
                  <span className="text-right font-bold text-ink">{item.value}</span>
                </div>
              ))}
            </div>
          </aside>

          <div className="space-y-12">
            <Reveal>
              <section aria-labelledby="case-problem">
                <h2
                  id="case-problem"
                  className="flex items-center gap-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
                >
                  <span className="grid h-8 w-8 rotate-[-4deg] place-items-center rounded-lg border-2 border-ink bg-crayon-red font-mono text-sm font-black text-paper-2">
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
                  className="flex items-center gap-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
                >
                  <span className="grid h-8 w-8 rotate-[3deg] place-items-center rounded-lg border-2 border-ink bg-crayon-yellow font-mono text-sm font-black text-ink">
                    02
                  </span>
                  {t.caseStudy.approach}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">
                  {copy.solution}
                </p>
                <Underline
                  className="mt-2 w-40 text-crayon-orange"
                  aria-hidden="true"
                />
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="case-results">
                <h2
                  id="case-results"
                  className="flex items-center gap-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
                >
                  <span className="grid h-8 w-8 rotate-[-3deg] place-items-center rounded-lg border-2 border-ink bg-crayon-green font-mono text-sm font-black text-ink">
                    03
                  </span>
                  {t.caseStudy.results}
                </h2>
                <ul className="mt-5 space-y-3">
                  {copy.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 rounded-2xl border-2 border-ink/15 bg-paper-2 px-4 py-3.5"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-crayon-blue-ink"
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
              <div className="sketch-card relative overflow-hidden p-6 sm:p-8">
                <Star
                  className="pointer-events-none absolute -right-5 -top-5 w-16 rotate-12 text-crayon-yellow/80"
                  aria-hidden="true"
                />
                <p className="font-hand text-2xl text-crayon-blue-ink">
                  {t.caseStudy.ctaTitle}
                </p>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-soft">
                  {t.caseStudy.ctaText}
                </p>
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(
                    `Question about ${project.title}`,
                  )}`}
                  className="sketch-button sketch-button-ink mt-5 text-sm"
                >
                  <Mail size={16} aria-hidden="true" />
                  {t.caseStudy.ctaButton}
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <div className="mt-16 border-t-2 border-dashed border-ink/20 pt-8">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink-faint">
              {t.caseStudy.nextProject}
            </p>
            <Link
              href={`/work/${next.slug}`}
              className="group mt-3 grid items-center gap-4 rounded-3xl border-2 border-ink bg-paper-2 p-4 transition-transform hover:-translate-y-0.5 sm:grid-cols-[150px_1fr_auto]"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border-2 border-ink">
                <Image
                  src={next.img}
                  alt={next.alt}
                  fill
                  sizes="150px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink-faint">
                  {next.category} · {next.year}
                </p>
                <p className="mt-1 font-display text-xl font-extrabold tracking-tight text-ink">
                  {next.title}
                </p>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-crayon-yellow text-ink transition-transform group-hover:translate-x-1">
                <ArrowRight size={17} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
