"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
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
      // Clipboard access can be blocked; the mailto link still works.
    }
  };

  const facts = [
    {
      label: t.contact.locationLabel,
      value: t.contact.locationValue,
    },
    {
      label: t.contact.responseLabel,
      value: t.contact.responseValue,
    },
    {
      label: t.contact.availabilityLabel,
      value: t.contact.availabilityValue,
    },
  ];

  return (
    <section id="contact" className="shell pb-20 pt-20 sm:pb-24 sm:pt-24">
      <h2 className="label">{t.contact.label}</h2>

      <p className="mt-4 max-w-[30rem] text-[clamp(1.35rem,3vw,1.6rem)] font-medium leading-[1.3] tracking-[-0.02em] text-ink">
        {t.contact.title}
      </p>
      <p className="mt-3 max-w-[30rem] text-[15px] leading-[1.7] text-ink-soft">
        {t.contact.lead}
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
        <a
          href={`mailto:${site.email}`}
          className="link text-ink hover:text-ink-soft"
        >
          {site.email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="text-ink-muted transition-colors duration-150 hover:text-ink"
        >
          {copied ? t.contact.copied : t.contact.copy}
        </button>
      </div>

      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-ink-soft">
        {site.socials.map((social) => (
          <li key={social.key}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 transition-colors duration-150 hover:text-ink"
            >
              {social.label}
              <ArrowUpRight
                size={12}
                strokeWidth={1.75}
                className="text-ink-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>

      <dl className="mt-12 grid max-w-[34rem] gap-6 border-t border-line-soft pt-5 text-[13px] sm:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-ink-muted">{fact.label}</dt>
            <dd className="mt-1 text-ink-soft">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <p aria-live="polite" className="sr-only">
        {copied ? t.contact.copied : ""}
      </p>
    </section>
  );
}
