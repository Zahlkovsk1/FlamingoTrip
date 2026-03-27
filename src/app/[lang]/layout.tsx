import { getDictionary, Locale } from "@/i18n/getDictionary";
import { I18nProvider } from "@/components/providers/I18nProvider";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return [{ lang: "ru" }, { lang: "en" }, { lang: "uz" }];
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "ru" && lang !== "en" && lang !== "uz") return notFound();

  const dict = await getDictionary(lang as Locale);

  return (
    <I18nProvider lang={lang as Locale} dict={dict}>
      {children}
    </I18nProvider>
  );
}