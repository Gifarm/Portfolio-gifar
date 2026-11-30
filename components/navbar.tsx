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
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-crayon-red"
      />
      <header className="fixed inset-x-0 top-3 z-50 px-4">
        <nav
          aria-label="Primary"
          className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 rounded-full border-2 border-ink bg-paper-2/95 px-2.5 py-2 shadow-sketch-sm backdrop-blur-md"
        >
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 rounded-full pl-1 pr-2 text-ink"
            onClick={() => setMenuOpen(false)}
          >
            <span className="grid h-9 w-9 -rotate-3 place-items-center rounded-full border-2 border-ink bg-crayon-yellow font-display text-lg font-black leading-none">
              G
            </span>
            <span className="hidden font-display text-sm font-extrabold tracking-tight sm:block">
              Muhammad Gifar
              <span className="text-crayon-red">.</span>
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
                  className={`rounded-full px-3.5 py-2 text-sm font-bold transition-colors ${
                    isActive
                      ? "bg-ink text-paper-2"
                      : "text-ink hover:bg-paper-deep"
                  }`}
                >
                  {t.nav[item.key]}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <div
              className="hidden overflow-hidden rounded-full border-2 border-ink sm:flex"
              role="group"
              aria-label={t.nav.language}
            >
              {(["en", "id"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`px-2.5 py-1.5 text-[11px] font-extrabold uppercase tracking-widest transition-colors ${
                    lang === code
                      ? "bg-ink text-paper-2"
                      : "bg-paper-2 text-ink hover:bg-paper-deep"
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
              className="hidden items-center gap-1.5 rounded-full border-2 border-ink bg-paper-2 px-2.5 py-1.5 text-ink transition-colors hover:bg-paper-deep sm:flex"
            >
              <Search size={14} aria-hidden="true" />
              <span className="hidden items-center gap-0.5 font-mono text-[11px] font-bold lg:flex">
                <Command size={11} aria-hidden="true" />K
              </span>
            </button>

            <Link
              href={pathname === "/" ? "#contact" : "/#contact"}
              className="hidden rounded-full border-2 border-ink bg-ink px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-paper-2 transition-transform hover:-translate-y-0.5 sm:block"
            >
              {t.nav.talk}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t.nav.close : t.nav.menu}
              className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-paper-2 text-ink md:hidden"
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
            className="fixed inset-0 z-40 bg-ink/35 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -16, rotate: -0.5 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.2 }}
              className="sketch-card mx-4 mt-24 max-h-[calc(100dvh-7rem)] overflow-y-auto p-6"
              onClick={(event) => event.stopPropagation()}
            >
              <p className="mb-4 font-hand text-2xl text-crayon-blue-ink">
                {t.nav.menu}
              </p>
              <ul className="space-y-1">
                {NAV_ITEMS.map((item, index) => (
                  <li key={item.id}>
                    <Link
                      href={`/#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-baseline gap-3 rounded-xl px-2 py-2.5 font-display text-2xl font-extrabold tracking-tight text-ink hover:bg-paper-deep"
                    >
                      <span className="font-mono text-xs text-ink-faint">
                        0{index + 1}
                      </span>
                      {t.nav[item.key]}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-ink/20 pt-5">
                <button
                  type="button"
                  onClick={toggle}
                  className="sketch-button sketch-button-paper text-xs"
                >
                  {lang === "en" ? "Ganti ke Bahasa Indonesia" : "Switch to English"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openPalette();
                  }}
                  className="sketch-button sketch-button-ink text-xs"
                >
                  <Search size={14} aria-hidden="true" /> {t.nav.palette}
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {site.socials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sticker bg-paper text-ink"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
