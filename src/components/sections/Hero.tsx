"use client";

import { useI18n } from "@/components/providers/I18nProvider";

export default function Hero() {
  const { dict } = useI18n();

  return (
    <section className="bg-[#f7f3ec] pt-32 md:pt-44">
      <div className="container-site">
        <div className="flex flex-col items-center py-14 text-center md:py-24">
          <span className="eyebrow">{dict.hero.sub}</span>

          <h1 className="font-headline mt-8 max-w-5xl text-[56px] leading-[0.94] tracking-[0.04em] text-[#111111] sm:text-[76px] md:text-[110px] lg:text-[132px]">
            {dict.hero.title1}
            <br />
            <span className="italic font-normal">{dict.hero.title2}</span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-7 text-[#6b655d] md:text-base">
            {dict.hero.desc1}
          </p>
        </div>
      </div>
    </section>
  );
}