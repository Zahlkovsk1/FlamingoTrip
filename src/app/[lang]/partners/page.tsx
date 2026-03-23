"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useI18n } from "@/components/providers/I18nProvider";

export default function PartnersPage() {
  const { dict } = useI18n();
  const d = dict.partnersPage;

  const airlines = [
    "Centrum Air",
    "Fly One",
    "Uzbekistan Airways",
    "Turkish Airlines",
    "Air Astana",
  ];

  const hotels = [
    "Rixos Hotels",
    "Vinpearl Resorts",
    "Wyndham Hotels",
    "Marriott International",
    "Pickalbatros Hotels",
    "Centara Hotels & Resorts",
  ];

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

            <p className="mt-8 max-w-2xl text-base leading-8 text-[#171717] md:text-lg">
              {d.desc}
            </p>
          </div>
        </section>

        <section className="bg-[#f7f3ec] py-24 md:py-36">
          <div className="container-site">
            <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:gap-24">
              <div>
                <h2 className="font-headline mb-10 text-[32px] tracking-[-0.02em] text-[#171717]">
                  Airlines
                </h2>
                <ul className="space-y-6">
                  {airlines.map((airline) => (
                    <li
                      key={airline}
                      className="border-b border-black/10 pb-6 text-lg text-[#171717]"
                    >
                      {airline}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-headline mb-10 text-[32px] tracking-[-0.02em] text-[#171717]">
                  Hotel Chains
                </h2>
                <ul className="space-y-6">
                  {hotels.map((hotel) => (
                    <li
                      key={hotel}
                      className="border-b border-black/10 pb-6 text-lg text-[#171717]"
                    >
                      {hotel}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
