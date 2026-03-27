"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useI18n } from "@/components/providers/I18nProvider";
import { newsArticles } from "@/data/news";
import Link from "next/link";

export default function NewsPage() {
  const { lang, dict } = useI18n();
  const d = dict.newsPage;

  const articles = newsArticles.map(article => ({
    id: article.id,
    image: article.image,
    date: lang === "ru" ? article.date.ru : article.date.en,
    title: lang === "ru" ? article.title.ru : article.title.en,
    excerpt: lang === "ru" ? article.excerpt.ru : article.excerpt.en,
  }));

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
                <Link key={article.id} href={`/${lang}/news/${article.id}`}>
                  <article className="group cursor-pointer">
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
