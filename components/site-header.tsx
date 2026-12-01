"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { site } from "@/lib/site";

export default function SiteHeader() {
  const { lang, toggle, t } = useLanguage();

  return (
    <header className="shell flex items-center justify-between gap-6 pb-2 pt-8">
      <Link
        href="/"
        aria-label={site.name}
        className="group flex items-center gap-2.5"
      >
        <Image
          src="/pakealmet.webp"
          alt=""
          width={32}
          height={32}
          className="h-8 w-8 rounded-full object-cover object-top grayscale transition-[filter] duration-300 group-hover:grayscale-0"
        />
        <span className="hidden text-[13px] font-medium tracking-tight text-ink sm:inline">
          {site.name}
        </span>
      </Link>

      <div className="flex items-center gap-5">
        <nav
          aria-label="Primary"
          className="flex items-center gap-4 text-[13px] text-ink-soft sm:gap-5"
        >
          <Link
            href="/#work"
            className="transition-colors duration-150 hover:text-ink"
          >
            {t.nav.work}
          </Link>
          <Link
            href="/#about"
            className="transition-colors duration-150 hover:text-ink"
          >
            {t.nav.about}
          </Link>
          <Link
            href="/#contact"
            className="transition-colors duration-150 hover:text-ink"
          >
            {t.nav.contact}
          </Link>
        </nav>

        <button
          type="button"
          onClick={toggle}
          aria-label={t.nav.language}
          className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em]"
        >
          <span
            className={
              lang === "en"
                ? "text-ink"
                : "text-ink-muted transition-colors hover:text-ink-soft"
            }
          >
            EN
          </span>
          <span aria-hidden="true" className="text-line">
            /
          </span>
          <span
            className={
              lang === "id"
                ? "text-ink"
                : "text-ink-muted transition-colors hover:text-ink-soft"
            }
          >
            ID
          </span>
        </button>
      </div>
    </header>
  );
}
