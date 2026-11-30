"use client";

import { useState } from "react";
import { Check, Clock3, Copy, Mail, MapPin, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { SOCIAL_ICONS } from "@/components/tech-icon";
import { Star, Squiggle } from "@/components/doodles";
import { site } from "@/lib/site";

export default function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard can be blocked; the mailto link is still available.
    }
  };

  const facts = [
    {
      icon: MapPin,
      label: t.contact.locationLabel,
      value: t.contact.locationValue,
      color: "#E2554A",
    },
    {
      icon: Clock3,
      label: t.contact.responseLabel,
      value: t.contact.responseValue,
      color: "#EF7A22",
    },
    {
      icon: Sparkles,
      label: t.contact.availabilityLabel,
      value: t.contact.availabilityValue,
      color: "#A9C22F",
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <Squiggle
        className="pointer-events-none absolute -left-8 bottom-16 w-44 -rotate-12 text-crayon-orange/50"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="sketch-card relative overflow-hidden p-6 sm:p-10 lg:p-14">
            <Star
              className="pointer-events-none absolute -right-7 -top-7 w-20 rotate-12 text-crayon-yellow/80"
              aria-hidden="true"
            />

            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
              <div>
                <SectionLabel>{t.contact.kicker}</SectionLabel>
                <h2 className="mt-4 max-w-xl font-display text-4xl font-black leading-[1.03] tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.4rem]">
                  {t.contact.title}
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
                  {t.contact.lead}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${site.email}`}
                    className="sketch-button sketch-button-ink text-sm"
                  >
                    <Mail size={17} aria-hidden="true" />
                    {site.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="sketch-button sketch-button-yellow text-sm"
                  >
                    {copied ? (
                      <Check size={16} aria-hidden="true" />
                    ) : (
                      <Copy size={16} aria-hidden="true" />
                    )}
                    {copied ? t.contact.copied : t.contact.emailCta}
                  </button>
                </div>

                <p aria-live="polite" className="sr-only">
                  {copied ? t.contact.copied : ""}
                </p>

                <p className="mt-5 font-hand text-xl leading-snug text-crayon-blue-ink">
                  {t.contact.note}
                </p>

                <div className="mt-7 flex items-center gap-2 border-t-2 border-dashed border-ink/15 pt-5">
                  {site.socials.map((social) => {
                    const Icon = SOCIAL_ICONS[social.key];
                    return (
                      <a
                        key={social.key}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-paper text-ink transition-transform hover:-translate-y-0.5 hover:bg-paper-deep"
                      >
                        <Icon size={16} aria-hidden="true" />
                      </a>
                    );
                  })}
                  <span className="ml-1 hidden text-xs font-semibold uppercase tracking-[0.16em] text-ink-faint sm:inline">
                    {site.socials.map((social) => social.handle).join("  ·  ")}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-center gap-3">
                {facts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      className="flex items-start gap-3 rounded-2xl border-2 border-ink bg-paper px-4 py-3.5"
                    >
                      <span
                        className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink"
                        style={{ backgroundColor: fact.color }}
                      >
                        <Icon size={14} className="text-ink" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink-faint">
                          {fact.label}
                        </p>
                        <p className="mt-0.5 text-sm font-bold leading-snug text-ink">
                          {fact.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
