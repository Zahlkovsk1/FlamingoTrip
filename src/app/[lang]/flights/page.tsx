"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { useI18n } from "@/components/providers/I18nProvider";

export default function FlightsPage() {
  const { lang, dict } = useI18n();
  const d = dict.flightsPage;

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-[#f7f3ec] pt-36 pb-24 md:pt-48 md:pb-32">
          <div className="container-site">
            <span className="eyebrow">{d.eyebrow}</span>

            <h1 className="font-headline mt-7 max-w-3xl text-[46px] leading-[0.96] tracking-[-0.035em] text-[#171717] sm:text-[58px] md:text-[78px]">
              {d.title}
            </h1>

            <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-8">
              <div>
                <p className="text-base leading-8 text-[#171717] md:text-lg md:leading-9">
                  {d.desc1}
                </p>
                <p className="mt-6 text-sm leading-7 text-[#6b655d] md:text-[15px]">
                  {d.desc2}
                </p>

                <div className="mt-10">
                  <Link href={`/${lang}/contacts`} className="btn-primary">
                    {d.btn}
                  </Link>
                </div>
              </div>

              <div className="flex flex-col justify-center border-l-0 border-black/10 pl-0 md:border-l md:pl-16">
                <div className="space-y-8">
                  <div>
                    <span className="font-headline text-3xl text-[#171717]">
                      150+
                    </span>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[#6b655d]">
                      {d.stat1}
                    </p>
                  </div>
                  <div>
                    <span className="font-headline text-3xl text-[#171717]">
                      24/7
                    </span>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[#6b655d]">
                      {d.stat2}
                    </p>
                  </div>
                  <div>
                    <span className="font-headline text-3xl text-[#171717]">
                      Best
                    </span>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[#6b655d]">
                      {d.stat3}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
