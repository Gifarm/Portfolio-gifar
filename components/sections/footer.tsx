"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Command, Mail } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { SOCIAL_ICONS } from "@/components/tech-icon";
import { Star } from "@/components/doodles";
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
    <footer className="relative border-t-2 border-ink bg-paper-deep">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 text-ink">
              <span className="grid h-10 w-10 -rotate-3 place-items-center rounded-full border-2 border-ink bg-crayon-yellow font-display text-lg font-black">
                G
              </span>
              <span className="font-display text-lg font-extrabold tracking-tight">
                Muhammad Gifar<span className="text-crayon-red">.</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              {t.footer.tagline}
            </p>
            <p className="mt-3 font-hand text-2xl text-crayon-blue-ink">
              {lang === "en"
                ? "thanks for stopping by!"
                : "terima kasih sudah mampir!"}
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
                    className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-paper-2 text-ink transition-transform hover:-translate-y-0.5 hover:bg-crayon-yellow"
                  >
                    <Icon size={15} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label={t.footer.navTitle}>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink-faint">
              {t.footer.navTitle}
            </p>
            <ul className="mt-3 space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    href={`/#${link.id}`}
                    className="text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
                  >
                    {t.nav[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ink-faint">
              {t.footer.contactTitle}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-ink underline decoration-crayon-yellow decoration-4 underline-offset-4 hover:text-crayon-blue-ink"
            >
              <Mail size={14} aria-hidden="true" />
              {site.email}
            </a>
            <p className="mt-3 text-sm text-ink-soft">{site.location}</p>

            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
              className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper-2 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-ink transition-colors hover:bg-crayon-yellow"
            >
              <Command size={12} aria-hidden="true" />
              {t.footer.paletteHint}
            </button>

            <div className="mt-5">
              <a
                href={homeHref}
                className="inline-flex items-center gap-2 text-sm font-bold text-ink-soft transition-colors hover:text-ink"
              >
                <ArrowUp size={14} aria-hidden="true" />
                {t.footer.backToTop}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t-2 border-dashed border-ink/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-ink-soft">{t.footer.copyright}</p>
          <p className="flex items-center gap-2 font-mono text-[10px] text-ink-faint">
            <Star className="w-3 text-crayon-red" aria-hidden="true" />
            {t.footer.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
}
