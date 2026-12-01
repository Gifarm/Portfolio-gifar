"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="shell mt-4 border-t border-line-soft py-8">
      <div className="flex flex-col gap-3 text-[12px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>{t.footer.copyright}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="hidden sm:inline">{t.footer.builtWith}</span>
          <Link
            href="/#top"
            className="transition-colors duration-150 hover:text-ink"
          >
            {t.footer.backToTop} ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
