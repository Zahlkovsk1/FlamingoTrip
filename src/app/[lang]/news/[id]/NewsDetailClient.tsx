"use client";

import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useI18n } from "@/components/providers/I18nProvider";
import { newsArticles } from "@/data/news";
import Link from "next/link";

export default function NewsDetailClient({ id }: { id: string }) {
  const { lang } = useI18n();

  const article = newsArticles.find((a) => a.id === Number(id));

  if (!article) {
    notFound();
  }

  const title = lang === "ru" ? article.title.ru : article.title.en;
  const date = lang === "ru" ? article.date.ru : article.date.en;
  const content = lang === "ru" ? article.content.ru : article.content.en;

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-[#f7f3ec] pt-36 pb-0 md:pt-48">
          <div className="container-site">
            <Link
              href={`/${lang}/news`}
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#6b655d] transition hover:opacity-70"
            >
              ← {lang === "ru" ? "Назад к новостям" : "Back to news"}
            </Link>

            <h1 className="font-headline mt-8 max-w-3xl text-[36px] leading-[1.05] tracking-[-0.03em] text-[#171717] sm:text-[48px] md:text-[60px]">
              {title}
            </h1>

            <div className="mt-6 flex items-center gap-4">
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#6b655d]">
                {date}
              </span>
            </div>
          </div>
        </section>

        {/* Cover image */}
        <section className="bg-[#f7f3ec] pt-10 pb-0">
          <div className="container-site">
            <div className="aspect-[16/7] w-full overflow-hidden bg-[#ece7de]">
              <img
                src={article.image}
                alt={title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="bg-[#f7f3ec] py-16 md:py-24">
          <div className="container-site">
            <div className="mx-auto max-w-2xl">
              {content.map((paragraph, i) => (
                <p
                  key={i}
                  className="mt-6 text-[15px] leading-8 text-[#3d3830] first:mt-0"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
