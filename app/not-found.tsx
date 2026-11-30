"use client";

import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0" />
        <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-brand-soft/70 blur-[100px]" />
        <div className="absolute bottom-10 right-1/4 h-56 w-56 rounded-full bg-sun-soft/80 blur-[90px]" />
      </div>

      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="text-[6.5rem] font-semibold leading-none tracking-[-0.06em] text-ink sm:text-[9rem]">
          4<span className="gradient-text">0</span>4
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          {t.caseStudy.notFoundTitle}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-ink-soft">
          {t.caseStudy.notFoundText}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn btn-primary px-5 py-3">
            <Home size={16} aria-hidden="true" />
            {t.nav.home}
          </Link>
          <Link href="/#work" className="btn btn-secondary px-5 py-3">
            <ArrowLeft size={16} aria-hidden="true" />
            {t.caseStudy.back}
          </Link>
        </div>
      </div>
    </section>
  );
}
