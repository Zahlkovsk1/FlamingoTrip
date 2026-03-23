import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { tours, getTourBySlug } from "@/data/tours";
import { notFound } from "next/navigation";
import { getDictionary, Locale } from "@/i18n/getDictionary";
import Link from "next/link";

export function generateStaticParams() {
  const params: { lang: string; slug: string }[] = [];
  tours.forEach((tour) => {
    params.push({ lang: "ru", slug: tour.slug });
    params.push({ lang: "en", slug: tour.slug });
  });
  return params;
}

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const tour = getTourBySlug(slug);
  const locale = lang as Locale;

  if (!tour) {
    notFound();
  }

  const dict = await getDictionary(locale);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative bg-[#f7f3ec] pt-28 md:pt-36">
          <div className="container-site">
            <div className="relative overflow-hidden bg-[#ece7de]">
              <img
                src={tour.image}
                alt={tour.title[locale]}
                className="h-[300px] w-full object-cover md:h-[480px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

              <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
                <p className="text-[10px] uppercase tracking-[0.16em] text-white/75">
                  {tour.country[locale]}
                </p>
                <h1 className="font-headline mt-2 text-[34px] leading-[1.02] tracking-[-0.03em] text-white md:text-[56px]">
                  {tour.title[locale]}
                </h1>
              </div>

              <div className="absolute bottom-6 right-6 text-right md:bottom-10 md:right-10">
                <p className="font-headline text-2xl text-white md:text-4xl">
                  {tour.price}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/75">
                  {tour.nights[locale]} / {tour.days[locale]}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="bg-[#f7f3ec] py-16 md:py-24">
          <div className="container-site grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-10">
            {/* Left: Description */}
            <div className="md:col-span-5">
              <span className="eyebrow">{dict.tourDetail.descTitle}</span>

              <p className="mt-6 text-base leading-8 text-[#171717] md:text-lg md:leading-9">
                {tour.description[locale]}
              </p>

              <div className="mt-10">
                <Link href={`/${lang}/contacts`} className="btn-primary">
                  {dict.common.book}
                </Link>
              </div>
            </div>

            {/* Right: Details */}
            <div className="md:col-span-7 flex flex-col gap-12">
              {/* Included */}
              <div>
                <h2 className="font-headline text-[28px] leading-[1.1] tracking-[-0.03em] text-[#171717] md:text-[34px]">
                  {dict.tourDetail.includedTitle}
                </h2>

                <ul className="mt-6 space-y-3">
                  {tour.included[locale].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-7 text-[#6b655d] md:text-[15px]"
                    >
                      <span className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Route */}
              {tour.route && tour.route[locale].length > 0 && (
                <div>
                  <h2 className="font-headline text-[28px] leading-[1.1] tracking-[-0.03em] text-[#171717] md:text-[34px]">
                    {dict.tourDetail.routeTitle}
                  </h2>

                  <ul className="mt-6 space-y-3">
                    {tour.route[locale].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-7 text-[#6b655d] md:text-[15px]"
                      >
                        <span className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Extras */}
              {tour.extras && tour.extras[locale].length > 0 && (
                <div>
                  <h2 className="font-headline text-[28px] leading-[1.1] tracking-[-0.03em] text-[#171717] md:text-[34px]">
                    {tour.slug.includes("borjomi")
                      ? dict.tourDetail.treatmentTitle
                      : tour.slug.includes("georgia") || tour.slug.includes("trabzon")
                      ? dict.tourDetail.giftsTitle
                      : dict.tourDetail.extrasTitle}
                  </h2>

                  <ul className="mt-6 space-y-3">
                    {tour.extras[locale].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-7 text-[#6b655d] md:text-[15px]"
                      >
                        <span className="mt-2 block h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Hotels */}
              {tour.hotels[locale].length > 0 && (
                <div>
                  <h2 className="font-headline text-[28px] leading-[1.1] tracking-[-0.03em] text-[#171717] md:text-[34px]">
                    {dict.tourDetail.hotelsTitle}
                  </h2>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {tour.hotels[locale].map((hotel, i) => (
                      <div
                        key={i}
                        className="border-b border-black/8 py-3 text-sm text-[#6b655d] md:text-[15px]"
                      >
                        {hotel}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#efeae2] py-16 md:py-24">
          <div className="container-site text-center">
            <span className="eyebrow">{dict.tourDetail.ctaEyebrow}</span>

            <h2 className="font-headline mx-auto mt-7 max-w-2xl text-[36px] leading-[1] tracking-[-0.03em] text-[#171717] md:text-[52px]">
              {dict.tourDetail.ctaTitle}
            </h2>

            <div className="mt-10">
              <Link href={`/${lang}/contacts`} className="btn-primary">
                {dict.common.request}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
