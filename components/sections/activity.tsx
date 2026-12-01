"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { site } from "@/lib/site";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[6.5rem] w-full items-center bg-line-soft/50 px-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
          GitHub
        </span>
      </div>
    ),
  },
);

const MONO_THEME = ["#f4f4f5", "#e4e4e7", "#d4d4d8", "#a1a1aa", "#3f3f46"];

export default function Activity() {
  const { t } = useLanguage();
  const github = site.socials.find((social) => social.key === "github")?.href;

  return (
    <section id="activity" className="shell pt-20 sm:pt-24">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="label">{t.activity.label}</h2>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-[12px] text-ink-muted transition-colors duration-150 hover:text-ink"
          >
            {t.activity.profile}
            <ArrowUpRight
              size={12}
              strokeWidth={1.75}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        )}
      </div>

      <p className="mt-4 max-w-[32rem] text-[13px] leading-relaxed text-ink-soft">
        {t.activity.description}
      </p>

      <div className="no-scrollbar mt-5 -mx-6 overflow-x-auto px-6 pb-1 sm:mx-0 sm:px-0">
        <GitHubCalendar
          username={site.githubUsername}
          colorScheme="light"
          theme={{ light: MONO_THEME }}
          errorMessage={t.activity.error}
          blockSize={9}
          blockMargin={2}
          blockRadius={2}
          fontSize={10}
          showWeekdayLabels={false}
          labels={{
            totalCount: t.activity.totalCount,
            legend: {
              less: t.activity.less,
              more: t.activity.more,
            },
          }}
        />
      </div>
    </section>
  );
}
