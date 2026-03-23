"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { tours } from "@/data/tours";
import Link from "next/link";
import { useI18n } from "@/components/providers/I18nProvider";

export default function ToursPage() {
  const [filter, setFilter] = useState<"all" | "foreign">("all");
  const { lang, dict } = useI18n();

  const filtered = filter === "all" ? tours : tours.filter((t) => t.category === filter);

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-[#f7f3ec] pt-36 pb-24 md:pt-48 md:pb-32">
          <div className="container-site">
            <span className="eyebrow">{dict.toursPage.eyebrow}</span>

            <h1 className="font-headline mt-7 text-[46px] leading-[0.96] tracking-[-0.035em] text-[#171717] sm:text-[58px] md:text-[78px]">
              {dict.toursPage.title}
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-7 text-[#6b655d] md:text-[15px]">
              {dict.toursPage.desc}
            </p>

            <div className="mt-12 flex items-center gap-4">
              <button
                onClick={() => setFilter("all")}
                className={`text-[10px] uppercase tracking-[0.16em] transition ${
                  filter === "all"
                    ? "text-[#171717] underline underline-offset-8"
                    : "text-[#6b655d] hover:text-[#171717]"
                }`}
              >
                {dict.common.all}
              </button>
              <span className="text-[#d1cdc6]">|</span>
              <button
                onClick={() => setFilter("foreign")}
                className={`text-[10px] uppercase tracking-[0.16em] transition ${
                  filter === "foreign"
                    ? "text-[#171717] underline underline-offset-8"
                    : "text-[#6b655d] hover:text-[#171717]"
                }`}
              >
                {dict.common.foreign}
              </button>
            </div>
          </div>
        </section>

        <section className="bg-[#f7f3ec] pb-24 md:pb-36">
          <div className="container-site">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((tour) => (
                <Link
                  key={tour.slug}
                  href={`/${lang}/tours/${tour.slug}`}
                  className="group block"
                >
                  <article>
                    <div className="overflow-hidden bg-[#ece7de]">
                      <img
                        src={tour.image}
                        alt={tour.title[lang]}
                        className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="pt-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-headline text-[22px] leading-[1.1] tracking-[-0.02em] text-[#171717] md:text-[26px]">
                          {tour.title[lang]}
                        </h3>
                        <span className="shrink-0 text-sm font-medium text-[#171717]">
                          {tour.price}
                        </span>
                      </div>

                      <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-[#6b655d]">
                        {tour.nights[lang]} / {tour.days[lang]}
                      </p>

                      <p className="mt-3 line-clamp-2 max-w-sm text-sm leading-6 text-[#6b655d]">
                        {tour.description[lang]}
                      </p>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
