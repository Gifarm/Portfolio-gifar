"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { techLabel } from "@/lib/tech";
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
    {
      label: t.caseStudy.stack,
      value: project.stack.map(techLabel).join(", "),
    },
    { label: t.caseStudy.status, value: t.caseStudy.statusValue },
  ];

  return (
    <article className="shell pb-16 pt-10 sm:pt-12">
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 text-[13px] text-ink-muted transition-colors duration-150 hover:text-ink"
      >
        <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
        {t.caseStudy.back}
      </Link>

      <header className="mt-8 max-w-[36rem]">
        <p className="label">
          {project.category} · {project.year}
        </p>
        <h1 className="mt-3 text-[clamp(1.85rem,4.5vw,2.6rem)] font-medium leading-[1.15] tracking-[-0.03em] text-ink">
          {project.title}
        </h1>
        <p className="mt-4 text-[15px] leading-[1.7] text-ink-soft">
          {copy.description}
        </p>
      </header>

      <div className="mt-8 overflow-hidden rounded-lg border border-line-soft bg-line-soft">
        <Image
          src={project.img}
          alt={project.alt}
          width={1600}
          height={900}
          sizes="(min-width: 704px) 640px, 100vw"
          preload
          className="h-auto w-full object-cover"
        />
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-line-soft py-5 sm:grid-cols-4">
        {meta.map((item) => (
          <div key={item.label}>
            <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
              {item.label}
            </dt>
            <dd className="mt-1 text-[13px] leading-snug text-ink-soft">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 max-w-[36rem] space-y-10">
        <section>
          <h2 className="text-[15px] font-medium text-ink">
            {t.caseStudy.context}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.7] text-ink-soft">
            {copy.problem}
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-ink">
            {t.caseStudy.approach}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.7] text-ink-soft">
            {copy.solution}
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-medium text-ink">
            {t.caseStudy.outcome}
          </h2>
          <ul className="mt-3 space-y-2.5">
            {copy.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-[15px] leading-[1.65] text-ink-soft"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.65em] h-1 w-1 shrink-0 rounded-full bg-ink-muted"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 inline-flex items-center gap-1.5 text-[13px] text-ink link"
        >
          {t.caseStudy.visit}
          <ArrowUpRight
            size={13}
            strokeWidth={1.75}
            className="text-ink-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      )}

      <div className="mt-14 border-t border-line-soft pt-6">
        <p className="label">{t.caseStudy.nextProject}</p>
        <Link
          href={`/work/${next.slug}`}
          className="group mt-2 flex items-baseline justify-between gap-4 rounded py-2 transition-colors duration-150"
        >
          <span className="text-[15px] text-ink decoration-line underline-offset-4 group-hover:underline">
            {next.title}
          </span>
          <span className="hidden shrink-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted sm:flex">
            {next.category}
            <ArrowRight
              size={13}
              strokeWidth={1.75}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </Link>
      </div>
    </article>
  );
}
