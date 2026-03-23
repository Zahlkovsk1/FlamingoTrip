"use client";

import { useI18n } from "@/components/providers/I18nProvider";
import Link from "next/link";

export default function Journal() {
  const { lang, dict } = useI18n();

  return (
    <section className="bg-[#f7f3ec] py-20 md:py-32">
      <div className="container-site">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="relative md:col-span-8">
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#ebe6de] md:aspect-[16/9]">
              <img
                src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80"
                alt="Journal cover"
                className="h-full w-full object-cover opacity-95 transition-transform duration-1000 hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-black/10 transition-opacity hover:opacity-0" />
            
            <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12">
              <span className="text-[10px] uppercase tracking-[0.2em] text-white">
                Retreat series
              </span>
              <h3 className="font-headline mt-3 text-[32px] leading-[1.1] text-white md:text-[44px]">
                Tracing the Aegean
              </h3>
            </div>
          </div>

          <div className="flex flex-col justify-between md:col-span-4 md:pl-8">
            <div>
              <span className="eyebrow">{dict.journal.eyebrow}</span>
              <h2 className="font-headline mt-6 text-[32px] leading-[1.1] tracking-[-0.03em] text-[#171717] md:text-[40px]">
                {dict.journal.title}
              </h2>
              
              <div className="mt-10">
                <Link href={`/${lang}/news`} className="btn-secondary">
                  {dict.journal.btn}
                </Link>
              </div>
            </div>

            <div className="mt-16 border-t border-black/10 pt-8 md:mt-0">
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#6b655d]">
                {dict.journal.membership.eyebrow}
              </span>
              <h3 className="font-headline mt-4 text-[24px] tracking-[-0.02em] text-[#171717]">
                {dict.journal.membership.title}
              </h3>
              <p className="mt-4 text-sm leading-6 text-[#6b655d]">
                {dict.journal.membership.desc}
              </p>
              <div className="mt-6">
                <Link href={`/${lang}/contacts`} className="text-[11px] uppercase tracking-[0.16em] text-[#171717] underline underline-offset-4 transition hover:opacity-70">
                  {dict.journal.membership.btn}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}