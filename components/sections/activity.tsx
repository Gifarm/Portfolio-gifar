"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { SOCIAL_ICONS } from "@/components/tech-icon";
import { site } from "@/lib/site";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-40 items-center justify-center rounded-2xl border border-line bg-paper-deep/40">
        <span className="inline-flex items-center gap-2 text-sm font-medium text-ink-faint">
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
          GitHub
        </span>
      </div>
    ),
  },
);

const LIGHT_THEME = ["#eef2f7", "#dbeafe", "#93c5fd", "#3b82f6", "#1d4ed8"];

export default function Activity() {
  const { t } = useLanguage();
  const GithubIcon = SOCIAL_ICONS.github;

  return (
    <section id="activity" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl">
            <SectionLabel>{t.activity.kicker}</SectionLabel>
            <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-4xl lg:text-[2.9rem]">
              {t.activity.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              {t.activity.lead}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <a
              href={site.socials.find((social) => social.key === "github")?.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary px-4 py-2.5 text-xs"
            >
              <GithubIcon size={15} aria-hidden="true" />
              {t.activity.profile}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-2xl border border-line bg-white p-5 shadow-card sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium text-ink-soft">
                <GithubIcon size={14} aria-hidden="true" />
                github.com/{site.githubUsername}
              </p>
              <p className="text-sm text-ink-faint">{t.activity.leadShort}</p>
            </div>
            <div className="no-scrollbar mt-5 overflow-x-auto pb-2">
              <GitHubCalendar
                username={site.githubUsername}
                colorScheme="light"
                theme={{ light: LIGHT_THEME }}
                errorMessage={t.activity.error}
                blockSize={13}
                blockMargin={4}
                blockRadius={3}
                fontSize={13}
                showWeekdayLabels={["mon", "wed", "fri"]}
                labels={{
                  totalCount: t.activity.totalCount,
                  legend: {
                    less: t.activity.less,
                    more: t.activity.more,
                  },
                }}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
