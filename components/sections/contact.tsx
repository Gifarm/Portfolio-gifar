"use client";

import { useState } from "react";
import { Check, Clock3, Copy, Mail, MapPin, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";
import { SectionLabel } from "@/components/section-label";
import { SOCIAL_ICONS } from "@/components/tech-icon";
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
      tone: "bg-brand-soft text-brand-deep",
    },
    {
      icon: Clock3,
      label: t.contact.responseLabel,
      value: t.contact.responseValue,
      tone: "bg-sun-soft text-ink",
    },
    {
      icon: Sparkles,
      label: t.contact.availabilityLabel,
      value: t.contact.availabilityValue,
      tone: "bg-paper-deep text-brand",
    },
  ];

  return (
    <section id="contact" className="border-t border-line bg-paper-2 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white px-6 py-10 shadow-float sm:px-10 lg:px-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-soft/70 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-sun-soft/80 blur-3xl"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
              <div>
                <SectionLabel>{t.contact.kicker}</SectionLabel>
                <h2 className="gradient-ink mt-4 max-w-xl text-3xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-4xl lg:text-[3rem]">
                  {t.contact.title}
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
                  {t.contact.lead}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${site.email}`}
                    className="btn btn-primary px-5 py-3"
                  >
                    <Mail size={17} aria-hidden="true" />
                    {site.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="btn btn-secondary px-5 py-3"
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

                <p className="mt-5 text-sm leading-relaxed text-ink-faint">
                  {t.contact.note}
                </p>

                <div className="mt-7 flex items-center gap-2 border-t border-line pt-5">
                  {site.socials.map((social) => {
                    const Icon = SOCIAL_ICONS[social.key];
                    return (
                      <a
                        key={social.key}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-ink-soft transition-colors hover:border-brand/30 hover:text-brand"
                      >
                        <Icon size={16} aria-hidden="true" />
                      </a>
                    );
                  })}
                  <span className="ml-1 hidden text-xs text-ink-faint sm:inline">
                    {site.socials.map((social) => social.handle).join("  ·  ")}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <div className="divide-y divide-line rounded-2xl border border-line bg-paper px-5">
                  {facts.map((fact) => {
                    const Icon = fact.icon;
                    return (
                      <div key={fact.label} className="flex items-start gap-3 py-4">
                        <span
                          className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl ${fact.tone}`}
                        >
                          <Icon size={15} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
                            {fact.label}
                          </p>
                          <p className="mt-1 text-sm font-semibold leading-snug text-ink">
                            {fact.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
