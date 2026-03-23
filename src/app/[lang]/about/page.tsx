"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useI18n } from "@/components/providers/I18nProvider";

export default function AboutPage() {
  const { dict } = useI18n();
  const d = dict.aboutPage;

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-[#f7f3ec] pt-36 pb-24 md:pt-48 md:pb-32">
          <div className="container-site grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-6 lg:col-span-5">
              <span className="eyebrow">{d.eyebrow}</span>

              <h1 className="font-headline mt-7 text-[46px] leading-[0.96] tracking-[-0.035em] text-[#171717] sm:text-[58px] md:text-[78px]">
                {d.title}
              </h1>

              <div className="mt-10 flex flex-col gap-6 text-base leading-8 text-[#171717] md:text-lg">
                <p>{d.desc1}</p>
                <p className="text-sm leading-7 text-[#6b655d] md:text-[15px]">
                  {d.desc2}
                </p>
                <p className="text-sm leading-7 text-[#6b655d] md:text-[15px]">
                  {d.desc3}
                </p>
              </div>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <div className="aspect-[4/5] overflow-hidden bg-[#ece7de]">
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
                  alt="Our agency"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-[#efeae2] py-24 md:py-36">
          <div className="container-site">
            <span className="eyebrow">{d.valEyebrow}</span>

            <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <h3 className="font-headline text-2xl tracking-[-0.02em] text-[#171717]">
                  {d.val1Title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#6b655d]">
                  {d.val1Desc}
                </p>
              </div>
              <div>
                <h3 className="font-headline text-2xl tracking-[-0.02em] text-[#171717]">
                  {d.val2Title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#6b655d]">
                  {d.val2Desc}
                </p>
              </div>
              <div>
                <h3 className="font-headline text-2xl tracking-[-0.02em] text-[#171717]">
                  {d.val3Title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#6b655d]">
                  {d.val3Desc}
                </p>
              </div>
              <div>
                <h3 className="font-headline text-2xl tracking-[-0.02em] text-[#171717]">
                  {d.val4Title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#6b655d]">
                  {d.val4Desc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="bg-[#111111] py-24 text-[#f7f3ec] md:py-36">
          <div className="container-site text-center">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#f7f3ec]/60">
              {d.locEyebrow}
            </span>

            <h2 className="font-headline mt-8 text-[36px] leading-[1.05] tracking-[-0.03em] text-white sm:text-[44px] md:text-[56px]">
              {d.locTitle}
            </h2>

            <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-[#f7f3ec]/70 md:text-[15px]">
              {d.locDesc}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
