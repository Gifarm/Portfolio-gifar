"use client";

import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Spiral, Star, Squiggle } from "@/components/doodles";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="paper-dots absolute inset-0 opacity-35" />
        <Squiggle className="absolute -left-10 top-24 w-48 -rotate-12 text-crayon-orange/60" />
        <Spiral className="absolute -right-8 bottom-16 w-36 rotate-12 text-crayon-green/60" />
      </div>

      <div className="mx-auto max-w-3xl px-5 text-center">
        <div className="relative inline-block">
          <p className="font-display text-[7rem] font-black leading-none tracking-[-0.06em] text-ink sm:text-[10rem]">
            4<span className="text-crayon-red">0</span>4
          </p>
          <Star
            className="absolute -right-6 top-2 w-14 rotate-12 text-crayon-yellow"
            aria-hidden="true"
          />
        </div>

        <p className="mt-2 font-hand text-3xl text-crayon-blue-ink">
          {t.caseStudy.notFoundTitle}
        </p>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-soft">
          {t.caseStudy.notFoundText}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="sketch-button sketch-button-ink text-sm">
            <Home size={16} aria-hidden="true" />
            {t.nav.home}
          </Link>
          <Link href="/#work" className="sketch-button sketch-button-paper text-sm">
            <ArrowLeft size={16} aria-hidden="true" />
            {t.caseStudy.back}
          </Link>
        </div>
      </div>
    </section>
  );
}
