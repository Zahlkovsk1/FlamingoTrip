"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { useI18n } from "@/components/providers/I18nProvider";

export default function TransferPage() {
  const { lang, dict } = useI18n();
  const d = dict.transferPage;

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-[#efeae2] pt-36 pb-24 md:pt-48 md:pb-32">
          <div className="container-site">
            <span className="eyebrow">{d.eyebrow}</span>

            <h1 className="font-headline mt-7 max-w-4xl text-[46px] leading-[0.96] tracking-[-0.035em] text-[#171717] sm:text-[58px] md:text-[78px]">
              {d.title}
            </h1>

            <div className="mt-12 max-w-2xl">
              <p className="text-base leading-8 text-[#171717] md:text-lg md:leading-9">
                {d.desc1}
              </p>
              <p className="mt-6 text-sm leading-7 text-[#6b655d] md:text-[15px]">
                {d.desc2}
              </p>

              <div className="mt-10">
                <Link href={`/${lang}/contacts`} className="btn-secondary">
                  {d.btn}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f7f3ec] py-24 md:py-36">
          <div className="container-site">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-8">
              <div className="border border-black/5 bg-white p-10 md:p-16">
                <h3 className="font-headline text-[28px] tracking-[-0.02em] text-[#171717]">
                  {d.card1Title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#6b655d] md:text-[15px]">
                  {d.card1Desc}
                </p>
              </div>

              <div className="border border-black/5 bg-white p-10 md:p-16">
                <h3 className="font-headline text-[28px] tracking-[-0.02em] text-[#171717]">
                  {d.card2Title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#6b655d] md:text-[15px]">
                  {d.card2Desc}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
