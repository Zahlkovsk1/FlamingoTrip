"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useI18n } from "@/components/providers/I18nProvider";

export default function NewsPage() {
  const { lang, dict } = useI18n();
  const d = dict.newsPage;

  const articles = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
      date: lang === "ru" ? "12 Марта 2026" : "March 12, 2026",
      title: lang === "ru" ? "Гид по лучшим отелям Бодрума" : "Guide to the best hotels in Bodrum",
      excerpt: lang === "ru" ? "Обзор premium-отелей на Эгейском побережье." : "A review of premium hotels on the Aegean coast.",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      date: lang === "ru" ? "5 Марта 2026" : "March 5, 2026",
      title: lang === "ru" ? "Новые рейсы на Мальдивы" : "New flights to the Maldives",
      excerpt: lang === "ru" ? "Открываем сезон с прямыми перелетами." : "Opening the season with direct flights.",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
      date: lang === "ru" ? "28 Февраля 2026" : "February 28, 2026",
      title: lang === "ru" ? "Таиланд без визы" : "Thailand visa free",
      excerpt: lang === "ru" ? "Все подробности о новых правилах въезда." : "All details about the new entry rules.",
    },
  ];

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-[#f7f3ec] pt-36 pb-24 md:pt-48 md:pb-32">
          <div className="container-site">
            <span className="eyebrow">{d.eyebrow}</span>

            <h1 className="font-headline mt-7 text-[46px] leading-[0.96] tracking-[-0.035em] text-[#171717] sm:text-[58px] md:text-[78px]">
              {d.title}
            </h1>

            <p className="mt-8 max-w-xl text-sm leading-7 text-[#6b655d] md:text-[15px]">
              {d.desc}
            </p>
          </div>
        </section>

        <section className="bg-[#f7f3ec] pb-24 md:pb-36">
          <div className="container-site">
            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <article key={article.id} className="group cursor-pointer">
                  <div className="aspect-[4/3] overflow-hidden bg-[#ece7de]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-6 border-t border-black/10 pt-6">
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#6b655d]">
                      {article.date}
                    </span>
                    <h3 className="font-headline mt-4 text-[24px] leading-[1.2] tracking-[-0.02em] text-[#171717]">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#6b655d]">
                      {article.excerpt}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
