"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import {
  Briefcase,
  Code2,
  Home,
  Mail,
  Search,
  User,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { type SectionId } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";

const NAV_ITEMS: {
  id: SectionId;
  key: keyof Dictionary["nav"];
  icon: LucideIcon;
}[] = [
  { id: "home", key: "home", icon: Home },
  { id: "about", key: "about", icon: User },
  { id: "skills", key: "skills", icon: Code2 },
  { id: "work", key: "work", icon: Briefcase },
  { id: "contact", key: "contact", icon: Mail },
];

function openPalette() {
  window.dispatchEvent(new Event("open-command-palette"));
}

export default function Navbar() {
  const { lang, setLang, toggle, t } = useLanguage();
  const pathname = usePathname();
  const [active, setActive] = useState<string>("home");
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();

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

  const isOnWork = pathname.startsWith("/work");

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-linear-to-r from-brand via-brand-sky to-sun"
      />

      <header className="fixed inset-x-0 top-5 z-50 flex justify-center px-4">
        <motion.nav
          aria-label="Primary"
          initial={reduce ? false : { y: -10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-fit items-center gap-0.5 rounded-2xl border border-line/80 bg-white/85 p-1.5 shadow-[0_18px_45px_-28px_rgba(11,27,43,0.5)] backdrop-blur-xl"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.id === "work"
                ? isOnWork || (pathname === "/" && active === "work")
                : pathname === "/" && active === item.id;
            const label = t.nav[item.key];

            return (
              <Link
                key={item.id}
                href={pathname === "/" ? `#${item.id}` : `/#${item.id}`}
                aria-label={label}
                aria-current={isActive ? "location" : undefined}
                className={`group relative grid h-10 w-10 place-items-center rounded-xl transition-colors ${
                  isActive
                    ? "text-brand-deep"
                    : "text-ink-soft hover:bg-paper-deep/70 hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-xl bg-brand-soft"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                )}
                <Icon
                  size={18}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="relative"
                />
                <span className="pointer-events-none absolute left-1/2 top-full mt-2.5 hidden -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg border border-line bg-white px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft opacity-0 shadow-sm transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:block">
                  {label}
                </span>
              </Link>
            );
          })}

          <span aria-hidden="true" className="mx-1 h-6 w-px bg-line" />

          <div
            className="hidden items-center rounded-xl border border-line bg-paper p-0.5 sm:flex"
            role="group"
            aria-label={t.nav.language}
          >
            {(["en", "id"] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`rounded-lg px-2 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                  lang === code
                    ? "bg-brand-soft text-brand-deep"
                    : "text-ink-faint hover:text-ink"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggle}
            aria-label={t.nav.language}
            className="grid h-10 min-w-9 place-items-center rounded-xl border border-line bg-paper px-2 text-[10px] font-bold uppercase tracking-wider text-ink-soft transition-colors hover:text-ink sm:hidden"
          >
            {lang}
          </button>

          <button
            type="button"
            onClick={openPalette}
            aria-label={t.nav.palette}
            className="group relative hidden h-10 w-10 place-items-center rounded-xl text-ink-soft transition-colors hover:bg-paper-deep/70 hover:text-brand sm:grid"
          >
            <Search size={17} strokeWidth={2} aria-hidden="true" />
            <span className="pointer-events-none absolute left-1/2 top-full mt-2.5 hidden -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg border border-line bg-white px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-soft opacity-0 shadow-sm transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 sm:block">
              {t.nav.palette}
              <span className="ml-1 text-ink-faint">⌘K</span>
            </span>
          </button>
        </motion.nav>
      </header>
    </>
  );
}
