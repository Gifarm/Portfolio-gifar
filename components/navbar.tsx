"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Command, Menu, Search, X } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { site, type SectionId } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";

const NAV_ITEMS: { id: SectionId; key: keyof Dictionary["nav"] }[] = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "skills", key: "skills" },
  { id: "work", key: "work" },
  { id: "contact", key: "contact" },
];

function openPalette() {
  window.dispatchEvent(new Event("open-command-palette"));
}

export default function Navbar() {
  const { lang, setLang, toggle, t } = useLanguage();
  const pathname = usePathname();
  const [active, setActive] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (pathname !== "/") return;
    const elements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: [0, 0.15, 0.4] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-linear-to-r from-brand via-brand-sky to-sun"
      />
      <header className="fixed inset-x-0 top-3 z-50 px-4">
        <nav
          aria-label="Primary"
          className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 rounded-full border border-line/80 bg-white/85 px-2 py-2 shadow-[0_12px_40px_-24px_rgba(11,27,43,0.4)] backdrop-blur-xl"
        >
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 rounded-full pl-1 pr-2 text-ink"
            onClick={() => setMenuOpen(false)}
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-sm font-bold leading-none text-white">
              G
            </span>
            <span className="block truncate text-sm font-semibold tracking-tight">
              Muhammad Gifar
              <span className="text-sun-deep">.</span>
            </span>
          </Link>

          <div className="hidden items-center gap-0.5 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === "/" && active === item.id;
              return (
                <Link
                  key={item.id}
                  href={pathname === "/" ? `#${item.id}` : `/#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-brand-soft text-brand-deep"
                      : "text-ink-soft hover:bg-paper-deep hover:text-ink"
                  }`}
                >
                  {t.nav[item.key]}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <div
              className="hidden items-center rounded-full border border-line bg-paper p-0.5 sm:flex"
              role="group"
              aria-label={t.nav.language}
            >
              {(["en", "id"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest transition-colors ${
                    lang === code
                      ? "bg-brand text-white"
                      : "text-ink-faint hover:text-ink"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={openPalette}
              aria-label={t.nav.palette}
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-ink-soft transition-colors hover:border-brand/30 hover:text-brand sm:flex"
            >
              <Search size={15} aria-hidden="true" />
            </button>

            <Link
              href={pathname === "/" ? "#contact" : "/#contact"}
              className="btn btn-primary hidden px-4 py-2 text-xs sm:inline-flex"
            >
              {t.nav.talk}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t.nav.close : t.nav.menu}
              className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-ink md:hidden"
            >
              {menuOpen ? (
                <X size={18} aria-hidden="true" />
              ) : (
                <Menu size={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="mx-4 mt-20 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-line bg-white p-5 shadow-float"
              onClick={(event) => event.stopPropagation()}
            >
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                {t.nav.menu}
              </p>
              <ul className="mt-3 space-y-0.5">
                {NAV_ITEMS.map((item, index) => (
                  <li key={item.id}>
                    <Link
                      href={`/#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-baseline gap-3 rounded-xl px-2 py-2.5 text-xl font-semibold tracking-tight text-ink hover:bg-paper"
                    >
                      <span className="font-mono text-[10px] text-brand">
                        0{index + 1}
                      </span>
                      {t.nav[item.key]}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                <button
                  type="button"
                  onClick={toggle}
                  className="btn btn-secondary px-4 py-2 text-xs"
                >
                  {lang === "en" ? "Ganti ke Bahasa Indonesia" : "Switch to English"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openPalette();
                  }}
                  className="btn btn-primary px-4 py-2 text-xs"
                >
                  <Search size={14} aria-hidden="true" /> {t.nav.palette}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                {site.socials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chip"
                  >
                    {social.label}
                  </a>
                ))}
                <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-medium text-ink-faint">
                  <Command size={11} aria-hidden="true" />K
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
