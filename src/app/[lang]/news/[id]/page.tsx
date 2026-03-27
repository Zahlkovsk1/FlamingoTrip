import { newsArticles } from "@/data/news";
import NewsDetailClient from "./NewsDetailClient";

export function generateStaticParams() {
  const langs = ["ru", "en", "uz"];
  return langs.flatMap((lang) =>
    newsArticles.map((article) => ({ lang, id: String(article.id) }))
  );
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { id } = await params;
  return <NewsDetailClient id={id} />;
}
