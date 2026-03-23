"use client";

import { useI18n } from "@/components/providers/I18nProvider";
import Link from "next/link";
import { tours } from "@/data/tours";

export default function FeaturedTrips() {
  const { lang, dict } = useI18n();

  // Pick first 3 for featured
  const featured = tours.slice(0, 3);

  return (
    <section className="bg-[#efeae2] py-24 md:py-36">
      <div className="container-site">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">{dict.featured.eyebrow}</span>
            <h2 className="font-headline mt-6 text-[36px] leading-[1] tracking-[-0.03em] text-[#171717] md:text-[52px]">
              {dict.featured.title}
            </h2>
          </div>
          <Link href={`/${lang}/tours`} className="btn-secondary whitespace-nowrap">
            {dict.featured.btn}
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((trip) => (
            <Link
              key={trip.slug}
              href={`/${lang}/tours/${trip.slug}`}
              className="group flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#dfd9ce]">
                <img
                  src={trip.image}
                  alt={trip.title[lang]}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="mt-5 flex flex-col">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-headline text-[22px] tracking-[-0.02em] text-[#171717]">
                    {trip.title[lang]}
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.1em] text-[#6b655d]">
                    {trip.nights[lang]}
                  </span>
                </div>
                
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#6b655d]">
                  {trip.description[lang]}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}