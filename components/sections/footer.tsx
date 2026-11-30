"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Command, Mail } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { SOCIAL_ICONS } from "@/components/tech-icon";
import { site } from "@/lib/site";

const FOOTER_LINKS = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "skills", key: "skills" },
  { id: "work", key: "work" },
  { id: "activity", key: "activity" },
  { id: "contact", key: "contact" },
] as const;

export default function Footer() {
  const { t, lang } = useLanguage();
  const pathname = usePathname();
  const homeHref = pathname === "/" ? "#home" : "/#home";

  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 text-ink">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-sm font-bold leading-none text-white">
                G
              </span>
              <span className="text-base font-semibold tracking-tight">
                Muhammad Gifar<span className="text-sun-deep">.</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              {t.footer.tagline}
            </p>
            <p className="mt-2 text-sm font-medium text-ink-faint">
              {lang === "en"
                ? "Thanks for stopping by."
                : "Terima kasih sudah mampir."}
            </p>
            <div className="mt-4 flex items-center gap-2">
              {site.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.key];
                return (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-ink-soft transition-colors hover:border-brand/30 hover:text-brand"
                  >
                    <Icon size={15} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label={t.footer.navTitle}>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
              {t.footer.navTitle}
            </p>
            <ul className="mt-3 space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    href={`/#${link.id}`}
                    className="text-sm font-medium text-ink-soft transition-colors hover:text-brand"
                  >
                    {t.nav[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
              {t.footer.contactTitle}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand underline decoration-sun decoration-2 underline-offset-4 hover:text-brand-deep"
            >
              <Mail size={14} aria-hidden="true" />
              {site.email}
            </a>
            <p className="mt-2 text-sm text-ink-soft">{site.location}</p>

            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-medium text-ink-soft transition-colors hover:border-brand/30 hover:text-brand"
            >
              <Command size={12} aria-hidden="true" />
              {t.footer.paletteHint}
            </button>

            <div className="mt-5">
              <a
                href={homeHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-brand"
              >
                <ArrowUp size={14} aria-hidden="true" />
                {t.footer.backToTop}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-faint">{t.footer.copyright}</p>
          <p className="flex items-center gap-2 font-mono text-[10px] text-ink-faint">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-linear-to-r from-brand to-sun"
            />
            {t.footer.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
}
