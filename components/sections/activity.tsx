"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { SOCIAL_ICONS } from "@/components/tech-icon";
import { Spiral } from "@/components/doodles";
import { site } from "@/lib/site";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((mod) => mod.GitHubCalendar),
  {
    ssr: false,
    loading: () => (
      <div className="h-40 animate-pulse rounded-2xl border-2 border-ink/10 bg-paper-deep/50" />
    ),
  },
);

const LIGHT_THEME = ["#e9e1d1", "#cfe0ef", "#9dc0dc", "#5b93bd", "#1d5e96"];

export default function Activity() {
  const { t } = useLanguage();
  const GithubIcon = SOCIAL_ICONS.github;

  return (
    <section id="activity" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl">
            <SectionLabel>{t.activity.kicker}</SectionLabel>
            <h2 className="mt-4 font-display text-4xl font-black leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl">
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
              className="sketch-button sketch-button-paper text-xs"
            >
              <GithubIcon size={15} aria-hidden="true" />
              {t.activity.profile}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="sketch-card relative mt-10 overflow-hidden p-5 sm:p-7">
            <Spiral
              className="pointer-events-none absolute -bottom-8 -right-4 w-28 text-crayon-green/40"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-ink/15 pb-4">
                <p className="font-mono text-xs font-bold text-ink-soft">
                  github.com/{site.githubUsername}
                </p>
                <p className="font-hand text-lg text-crayon-blue-ink">
                  {t.activity.leadShort}
                </p>
              </div>
              <div className="mt-5 overflow-x-auto pb-2">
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
