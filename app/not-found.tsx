"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="shell flex min-h-[60vh] flex-col justify-center pb-20 pt-16">
      <p className="label">404</p>
      <h1 className="mt-3 text-[clamp(1.6rem,3.6vw,2rem)] font-medium leading-[1.2] tracking-[-0.02em] text-ink">
        {t.caseStudy.notFoundTitle}
      </h1>
      <p className="mt-3 max-w-[30rem] text-[15px] leading-[1.7] text-ink-soft">
        {t.caseStudy.notFoundText}
      </p>
      <Link
        href="/#work"
        className="mt-6 inline-flex w-fit items-center gap-1.5 text-[13px] text-ink link"
      >
        <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
        {t.caseStudy.back}
      </Link>
    </section>
  );
}
